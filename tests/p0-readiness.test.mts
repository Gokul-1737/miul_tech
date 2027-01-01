import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SITE_URL,
  buildAbsoluteUrl,
  createPageMetadata,
  getCanonicalPath,
  getSiteUrl,
} from "../src/lib/site.ts";
import {
  buildContactEmailTemplates,
  CONTACT_TOPICS,
  formatContactIstTimestamp,
  parseContactSubmission,
} from "../src/lib/contact.ts";
import {
  isGuideIndexable,
  isPromptIndexable,
  isRepoIndexable,
  isToolIndexable,
} from "../src/lib/indexing.ts";
import {
  CONTACT_RATE_LIMIT_MAX,
  checkContactRateLimit,
  extractClientIp,
} from "../src/lib/rate-limit.ts";
import { GET as getAdsTxt } from "../src/app/ads.txt/route.ts";
import { AI_TOOLS } from "../src/data/ai-tools.ts";
import { PROMPTS } from "../src/data/prompts.ts";
import { GITHUB_REPOS } from "../src/data/github-repos.ts";
import { GUIDES } from "../src/data/guides.ts";

test("getSiteUrl resolves NEXT_PUBLIC_SITE_URL, preview VERCEL_URL, and https://www.miultech.top fallback", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalVercelEnv = process.env.VERCEL_ENV;
  const originalVercelUrl = process.env.VERCEL_URL;

  try {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.VERCEL_ENV;
    delete process.env.VERCEL_URL;
    assert.equal(getSiteUrl(), DEFAULT_SITE_URL);
    assert.equal(getSiteUrl(), "https://www.miultech.top");

    process.env.VERCEL_ENV = "preview";
    process.env.VERCEL_URL = "miul-tech-git-feature.vercel.app";
    assert.equal(getSiteUrl(), "https://miul-tech-git-feature.vercel.app");

    process.env.NEXT_PUBLIC_SITE_URL = "https://miultech.com/extra-path/";
    assert.equal(getSiteUrl(), "https://miultech.com");
    assert.equal(getCanonicalPath("ai-tools"), "/ai-tools");
    assert.equal(buildAbsoluteUrl("/prompts"), "https://miultech.com/prompts");
  } finally {
    if (originalSiteUrl !== undefined) {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    } else {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    }
    if (originalVercelEnv !== undefined) {
      process.env.VERCEL_ENV = originalVercelEnv;
    } else {
      delete process.env.VERCEL_ENV;
    }
    if (originalVercelUrl !== undefined) {
      process.env.VERCEL_URL = originalVercelUrl;
    } else {
      delete process.env.VERCEL_URL;
    }
  }
});

test("parseContactSubmission rejects null, non-objects, unexpected fields, CRLF injection, and invalid lengths", () => {
  assert.equal(parseContactSubmission(null).ok, false);
  assert.equal(parseContactSubmission([]).ok, false);

  const extraField = parseContactSubmission({
    name: "Gokul",
    email: "user@example.com",
    topic: CONTACT_TOPICS[0],
    message: "This message is long enough to pass validation.",
    admin: true,
  });
  assert.equal(extraField.ok, false);

  const crlfInjection = parseContactSubmission({
    name: "Gokul\r\nBcc: evil@example.com",
    email: "user@example.com",
    topic: CONTACT_TOPICS[0],
    message: "This message is long enough to pass validation.",
  });
  assert.equal(crlfInjection.ok, false);

  const invalidTopic = parseContactSubmission({
    name: "Gokul",
    email: "user@example.com",
    topic: "Arbitrary custom header",
    message: "This message is long enough to pass validation.",
  });
  assert.equal(invalidTopic.ok, false);

  const botPayload = parseContactSubmission({
    name: "Bot",
    email: "bot@example.com",
    topic: CONTACT_TOPICS[0],
    message: "Automated spam message with sufficient length.",
    website: "https://spam.example",
  });
  assert.equal(botPayload.ok, true);
  if (botPayload.ok) {
    assert.equal(botPayload.isBot, true);
  }

  const valid = parseContactSubmission({
    name: "Gokul",
    email: "reader@example.com",
    topic: CONTACT_TOPICS[1],
    message: "Please review this open-source documentation update.",
  });
  assert.equal(valid.ok, true);
  if (valid.ok && !valid.isBot) {
    assert.equal(valid.data.name, "Gokul");
    assert.equal(valid.data.topic, CONTACT_TOPICS[1]);
  }
});

test("extractClientIp and checkContactRateLimit enforce 5 requests per window per IP", async () => {
  const req = new Request("https://miultech.vercel.app/api/contact", {
    method: "POST",
    headers: {
      "x-vercel-forwarded-for": "203.0.113.42, 10.0.0.1",
    },
  });

  assert.equal(extractClientIp(req), "203.0.113.42");

  for (let i = 0; i < CONTACT_RATE_LIMIT_MAX; i++) {
    const decision = await checkContactRateLimit(req);
    assert.equal(decision.allowed, true);
  }

  const blocked = await checkContactRateLimit(req);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSeconds > 0);
});

test("indexing rules keep verified editorial pages and repositories indexable", () => {
  assert.ok(AI_TOOLS.every(isToolIndexable));
  assert.ok(PROMPTS.every(isPromptIndexable));
  assert.ok(GUIDES.every(isGuideIndexable));
  assert.ok(GITHUB_REPOS.every(isRepoIndexable));
});

test("ads.txt returns 404 without real publisher ID and 200 when valid AdSense ID is configured", async () => {
  const origClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const origRecord = process.env.ADSENSE_ADS_TXT_RECORD;
  try {
    delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
    delete process.env.ADSENSE_ADS_TXT_RECORD;
    const unconfigured = getAdsTxt();
    assert.equal(unconfigured.status, 404);

    process.env.NEXT_PUBLIC_ADSENSE_CLIENT = "ca-pub-1234567890123456";
    const configured = getAdsTxt();
    assert.equal(configured.status, 200);
    assert.equal(
      (await configured.text()).trim(),
      "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0",
    );
  } finally {
    if (origClient !== undefined) process.env.NEXT_PUBLIC_ADSENSE_CLIENT = origClient;
    else delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
    if (origRecord !== undefined) process.env.ADSENSE_ADS_TXT_RECORD = origRecord;
    else delete process.env.ADSENSE_ADS_TXT_RECORD;
  }
});

test("createPageMetadata populates canonical, OpenGraph, Twitter, and robots directives", () => {
  const meta = createPageMetadata({
    title: "Cursor AI Code Editor",
    description: "Editorial directory overview of Cursor.",
    path: "ai-tools/cursor-editor",
  });

  assert.equal(meta.alternates?.canonical, "/ai-tools/cursor-editor");
  assert.equal(meta.openGraph?.title, "Cursor AI Code Editor");
  assert.equal(meta.openGraph?.url, "/ai-tools/cursor-editor");
  assert.equal((meta.openGraph as { siteName?: string })?.siteName, "miul_tech");
  assert.ok(Array.isArray(meta.openGraph?.images) && meta.openGraph.images.length > 0);
  assert.equal((meta.twitter as { card?: string })?.card, "summary_large_image");
  assert.equal(meta.twitter?.title, "Cursor AI Code Editor");
  assert.ok(Array.isArray(meta.twitter?.images) && meta.twitter.images.length > 0);
  assert.equal((meta.robots as { index?: boolean })?.index, true);
});

test("buildContactEmailTemplates escapes HTML and embeds IST timestamp and all fields", () => {
  const ist = formatContactIstTimestamp(new Date("2026-12-31T18:30:00Z"));
  assert.ok(ist.endsWith("IST"));

  const rendered = buildContactEmailTemplates(
    {
      name: "Asha <Tester>",
      email: "asha@example.com",
      topic: CONTACT_TOPICS[0],
      message: "Line 1 with <script>alert(1)</script>\nLine 2.",
    },
    ist,
  );

  assert.equal(rendered.subject, "[miul_tech] Tool correction or update — from Asha <Tester>");
  assert.ok(rendered.text.includes(ist));
  assert.ok(rendered.html.includes("Asha &lt;Tester&gt;"));
  assert.ok(!rendered.html.includes("<script>alert(1)</script>"));
  assert.ok(rendered.html.includes("asha@example.com"));
  assert.ok(rendered.html.includes("Submitted (IST)"));
});
