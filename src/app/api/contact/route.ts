import { createHash } from "node:crypto";
import nodemailer from "nodemailer";
import {
  buildContactEmailTemplates,
  CONTACT_EMAIL,
  CONTACT_MAX_BODY_BYTES,
  formatContactIstTimestamp,
  parseContactSubmission,
} from "@/lib/contact";
import { checkContactRateLimit } from "@/lib/rate-limit";
import { getSiteUrl } from "@/lib/site";

const DEDUP_WINDOW_MS = 60_000;
const recentSubmissions = new Map<string, { expiresAt: number; provider: string }>();
const inFlightSubmissions = new Map<string, Promise<void>>();

function getAllowedOrigins(request: Request): Set<string> {
  const allowed = new Set<string>([getSiteUrl()]);

  const host =
    request.headers.get("x-forwarded-host")?.trim() ||
    request.headers.get("host")?.trim();
  const proto = request.headers.get("x-forwarded-proto")?.trim() || "https";

  if (host) {
    allowed.add(`${proto}://${host}`);
    allowed.add(`https://${host}`);
    if (process.env.NODE_ENV !== "production") {
      allowed.add(`http://${host}`);
    }
  }

  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    allowed.add(`https://${process.env.VERCEL_URL.trim()}`);
  }

  if (process.env.NODE_ENV !== "production") {
    allowed.add("http://localhost:3000");
    allowed.add("http://127.0.0.1:3000");
  }

  return allowed;
}

function isAllowedRequestOrigin(request: Request): boolean {
  const originHeader = request.headers.get("origin")?.trim();
  if (!originHeader) {
    return true;
  }

  try {
    const requestOrigin = new URL(originHeader).origin;
    return getAllowedOrigins(request).has(requestOrigin);
  } catch {
    return false;
  }
}

function sanitizeErrorCode(error: unknown): string {
  if (error && typeof error === "object") {
    const err = error as { code?: unknown; name?: unknown };
    if (typeof err.code === "string" && err.code) return err.code;
    if (typeof err.name === "string" && err.name) return err.name;
  }
  return "UnknownError";
}

export async function POST(request: Request) {
  if (!isAllowedRequestOrigin(request)) {
    return Response.json(
      { ok: false, error: "Forbidden request origin." },
      { status: 403 },
    );
  }

  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > CONTACT_MAX_BODY_BYTES) {
      return Response.json(
        { ok: false, error: "Request body exceeds the 16 KB limit." },
        { status: 413 },
      );
    }
  }

  const rateLimit = await checkContactRateLimit(request);
  const rateLimitHeaders = {
    "X-RateLimit-Limit": String(rateLimit.limit),
    "X-RateLimit-Remaining": String(rateLimit.remaining),
    "Retry-After": String(rateLimit.retryAfterSeconds),
  };

  if (!rateLimit.allowed) {
    return Response.json(
      {
        ok: false,
        error: `Too many requests. Please wait ${Math.ceil(rateLimit.retryAfterSeconds / 60)} minute(s) before trying again.`,
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: rateLimitHeaders,
      },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return Response.json(
      { ok: false, error: "Unable to read request body." },
      { status: 400, headers: rateLimitHeaders },
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > CONTACT_MAX_BODY_BYTES) {
    return Response.json(
      { ok: false, error: "Request body exceeds the 16 KB limit." },
      { status: 413, headers: rateLimitHeaders },
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return Response.json(
      { ok: false, error: "Malformed JSON request body." },
      { status: 400, headers: rateLimitHeaders },
    );
  }

  const validation = parseContactSubmission(parsedJson);
  if (!validation.ok) {
    return Response.json(
      {
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
      { status: 400, headers: rateLimitHeaders },
    );
  }

  if (validation.isBot) {
    return Response.json(
      { ok: true, provider: "filtered" },
      { status: 200, headers: rateLimitHeaders },
    );
  }

  const { name, email, topic, message } = validation.data;
  const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_EMAIL;
  const dedupKey = createHash("sha256")
    .update(`${email.toLowerCase()}|${topic}|${message}`)
    .digest("hex")
    .slice(0, 32);

  const now = Date.now();
  for (const [k, v] of recentSubmissions.entries()) {
    if (v.expiresAt <= now) recentSubmissions.delete(k);
  }

  const cached = recentSubmissions.get(dedupKey);
  if (cached && cached.expiresAt > now) {
    return Response.json(
      { ok: true, provider: cached.provider, deduplicated: true },
      { headers: rateLimitHeaders },
    );
  }

  const existingInFlight = inFlightSubmissions.get(dedupKey);
  if (existingInFlight) {
    await existingInFlight.catch(() => {});
    const afterFlight = recentSubmissions.get(dedupKey);
    if (afterFlight) {
      return Response.json(
        { ok: true, provider: afterFlight.provider, deduplicated: true },
        { headers: rateLimitHeaders },
      );
    }
  }

  const submittedAtIst = formatContactIstTimestamp(new Date());
  const { subject, text: plainTextBody, html: htmlBody } =
    buildContactEmailTemplates(validation.data, submittedAtIst);

  let mailProviderAttempted = false;
  let resolveFlight!: () => void;
  const flightPromise = new Promise<void>((res) => {
    resolveFlight = res;
  });
  inFlightSubmissions.set(dedupKey, flightPromise);

  try {
    // Provider 1: Resend API if configured
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      mailProviderAttempted = true;
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": `${dedupKey}-${Math.floor(now / DEDUP_WINDOW_MS)}`,
          },
          body: JSON.stringify({
            from:
              process.env.RESEND_FROM_EMAIL?.trim() ||
              "miul_tech Contact <onboarding@resend.dev>",
            to: [recipientEmail],
            reply_to: email,
            subject,
            text: plainTextBody,
            html: htmlBody,
          }),
          signal: AbortSignal.timeout(8000),
        });

        if (resendRes.ok) {
          recentSubmissions.set(dedupKey, {
            expiresAt: Date.now() + DEDUP_WINDOW_MS,
            provider: "resend",
          });
          return Response.json(
            { ok: true, provider: "resend" },
            { headers: rateLimitHeaders },
          );
        }
        console.error("[contact] Resend provider returned status:", resendRes.status);
      } catch (error) {
        console.error("[contact] Resend request error:", sanitizeErrorCode(error));
      }
    }

    // Provider 2: Gmail / SMTP via Nodemailer if configured
    const smtpPass =
      process.env.GMAIL_APP_PASSWORD?.trim() || process.env.SMTP_PASS?.trim();
    const smtpUser = process.env.SMTP_USER?.trim() || recipientEmail;

    if (smtpPass && smtpUser) {
      mailProviderAttempted = true;
      const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
      const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      try {
        await transporter.sendMail({
          from: `"miul_tech Contact" <${smtpUser}>`,
          to: recipientEmail,
          replyTo: {
            name: name.replaceAll('"', ""),
            address: email,
          },
          subject,
          text: plainTextBody,
          html: htmlBody,
        });

        recentSubmissions.set(dedupKey, {
          expiresAt: Date.now() + DEDUP_WINDOW_MS,
          provider: "smtp",
        });
        return Response.json(
          { ok: true, provider: "smtp" },
          { headers: rateLimitHeaders },
        );
      } catch (error) {
        console.error("[contact] SMTP delivery error:", sanitizeErrorCode(error));
        return Response.json(
          {
            ok: false,
            code: "SMTP_FAILED",
            error:
              "Server mail delivery failed. Please use your email app below to contact us directly.",
          },
          { status: 502, headers: rateLimitHeaders },
        );
      } finally {
        transporter.close();
      }
    }

    if (mailProviderAttempted) {
      return Response.json(
        {
          ok: false,
          code: "PROVIDER_UNAVAILABLE",
          error:
            "Email service is temporarily unavailable. Please try again shortly or use your email app below.",
        },
        { status: 502, headers: rateLimitHeaders },
      );
    }

    console.error(
      "[contact] No server email credentials configured (set GMAIL_APP_PASSWORD or RESEND_API_KEY).",
    );
    return Response.json(
      {
        ok: false,
        code: "MAIL_NOT_CONFIGURED",
        error: `Direct form relay is not configured on the server yet. Please use your email app below to message ${CONTACT_EMAIL}.`,
      },
      { status: 503, headers: rateLimitHeaders },
    );
  } finally {
    inFlightSubmissions.delete(dedupKey);
    resolveFlight();
  }
}
