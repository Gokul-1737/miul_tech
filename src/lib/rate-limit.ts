import { createHash } from "node:crypto";

export const CONTACT_RATE_LIMIT_MAX = 5;
export const CONTACT_RATE_LIMIT_WINDOW_SECONDS = 600; // 10 minutes

export interface RateLimitDecision {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  provider: "upstash" | "memory-fallback";
}

interface MemoryBucket {
  count: number;
  resetAtMs: number;
}

const memoryBuckets = new Map<string, MemoryBucket>();
const MAX_MEMORY_BUCKETS = 1000;
let warnedMissingUpstash = false;

export function extractClientIp(request: Request): string {
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }

  return "unknown";
}

function hashClientKey(ip: string): string {
  return createHash("sha256").update(`miul:contact:${ip}`).digest("hex").slice(0, 24);
}

function checkMemoryRateLimit(key: string): RateLimitDecision {
  const now = Date.now();
  const existing = memoryBuckets.get(key);

  if (!existing || existing.resetAtMs <= now) {
    if (memoryBuckets.size >= MAX_MEMORY_BUCKETS) {
      for (const [k, v] of memoryBuckets.entries()) {
        if (v.resetAtMs <= now) memoryBuckets.delete(k);
      }
      if (memoryBuckets.size >= MAX_MEMORY_BUCKETS) {
        const oldestKey = memoryBuckets.keys().next().value;
        if (oldestKey) memoryBuckets.delete(oldestKey);
      }
    }

    const resetAtMs = now + CONTACT_RATE_LIMIT_WINDOW_SECONDS * 1000;
    memoryBuckets.set(key, { count: 1, resetAtMs });
    return {
      allowed: true,
      limit: CONTACT_RATE_LIMIT_MAX,
      remaining: CONTACT_RATE_LIMIT_MAX - 1,
      retryAfterSeconds: CONTACT_RATE_LIMIT_WINDOW_SECONDS,
      provider: "memory-fallback",
    };
  }

  existing.count += 1;
  const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAtMs - now) / 1000));
  const allowed = existing.count <= CONTACT_RATE_LIMIT_MAX;

  return {
    allowed,
    limit: CONTACT_RATE_LIMIT_MAX,
    remaining: Math.max(0, CONTACT_RATE_LIMIT_MAX - existing.count),
    retryAfterSeconds,
    provider: "memory-fallback",
  };
}

async function checkUpstashRateLimit(
  key: string,
  restUrl: string,
  restToken: string,
): Promise<RateLimitDecision | null> {
  const redisKey = `miul:ratelimit:contact:${key}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch(`${restUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${restToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, CONTACT_RATE_LIMIT_WINDOW_SECONDS, "NX"],
        ["TTL", redisKey],
      ]),
      signal: controller.signal,
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const ttlRaw = Number(data?.[2]?.result ?? CONTACT_RATE_LIMIT_WINDOW_SECONDS);
    const retryAfterSeconds =
      ttlRaw > 0 ? ttlRaw : CONTACT_RATE_LIMIT_WINDOW_SECONDS;

    return {
      allowed: count <= CONTACT_RATE_LIMIT_MAX,
      limit: CONTACT_RATE_LIMIT_MAX,
      remaining: Math.max(0, CONTACT_RATE_LIMIT_MAX - count),
      retryAfterSeconds,
      provider: "upstash",
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function checkContactRateLimit(
  request: Request,
): Promise<RateLimitDecision> {
  const ipHash = hashClientKey(extractClientIp(request));
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken) {
    const upstashDecision = await checkUpstashRateLimit(
      ipHash,
      upstashUrl,
      upstashToken,
    );
    if (upstashDecision) {
      return upstashDecision;
    }
  } else if (process.env.NODE_ENV === "production" && !warnedMissingUpstash) {
    warnedMissingUpstash = true;
    console.warn(
      "[contact-rate-limit] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN not set; using instance-local fallback only.",
    );
  }

  return checkMemoryRateLimit(ipHash);
}
