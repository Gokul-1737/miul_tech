export const CONTACT_EMAIL = "miultech0512@gmail.com";

export const CONTACT_MAX_BODY_BYTES = 16_384; // 16 KB

export const CONTACT_TOPICS = [
  "Tool correction or update",
  "Suggest a resource",
  "Privacy or removal request",
  "General editorial inquiry",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export interface ValidatedContactData {
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
}

export type ContactValidationResult =
  | { ok: true; isBot: true }
  | { ok: true; isBot: false; data: ValidatedContactData }
  | { ok: false; error: string; fieldErrors: ContactFieldErrors };

const ALLOWED_KEYS = new Set(["name", "email", "topic", "message", "website"]);
const HEADER_BREAK_PATTERN = /[\r\n]/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function isValidEmailAddress(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 160) return false;
  if (HEADER_BREAK_PATTERN.test(trimmed)) return false;
  return EMAIL_PATTERN.test(trimmed);
}

export function parseContactSubmission(rawPayload: unknown): ContactValidationResult {
  if (
    typeof rawPayload !== "object" ||
    rawPayload === null ||
    Array.isArray(rawPayload)
  ) {
    return {
      ok: false,
      error: "Invalid request payload. Expected a JSON object.",
      fieldErrors: {},
    };
  }

  const record = rawPayload as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!ALLOWED_KEYS.has(key)) {
      return {
        ok: false,
        error: `Unexpected field "${key}" in request body.`,
        fieldErrors: {},
      };
    }
  }

  if (
    record.website !== undefined &&
    typeof record.website !== "string"
  ) {
    return {
      ok: false,
      error: "Invalid form field types.",
      fieldErrors: {},
    };
  }

  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return { ok: true, isBot: true };
  }

  if (
    typeof record.name !== "string" ||
    typeof record.email !== "string" ||
    typeof record.topic !== "string" ||
    typeof record.message !== "string"
  ) {
    return {
      ok: false,
      error: "Name, email, topic, and message must be text values.",
      fieldErrors: {},
    };
  }

  if (
    HEADER_BREAK_PATTERN.test(record.name) ||
    HEADER_BREAK_PATTERN.test(record.email) ||
    HEADER_BREAK_PATTERN.test(record.topic)
  ) {
    return {
      ok: false,
      error: "Invalid characters detected in contact header fields.",
      fieldErrors: {},
    };
  }

  const name = stripHeaderBreaks(record.name);
  const email = stripHeaderBreaks(record.email);
  const topic = stripHeaderBreaks(record.topic);
  const message = record.message.trim();

  const fieldErrors: ContactFieldErrors = {};

  if (name.length < 2 || name.length > 120) {
    fieldErrors.name =
      "Enter your name (2 to 120 characters) so we know how to address our reply.";
  }

  if (!isValidEmailAddress(email)) {
    fieldErrors.email =
      "Enter a valid email address (for example, name@domain.com).";
  }

  if (!CONTACT_TOPICS.includes(topic as ContactTopic)) {
    fieldErrors.topic = "Select a valid contact topic.";
  }

  if (message.length < 20 || message.length > 5000) {
    fieldErrors.message =
      "Write a message between 20 and 5000 characters describing your request or correction.";
  }

  const firstError =
    fieldErrors.name ??
    fieldErrors.email ??
    fieldErrors.topic ??
    fieldErrors.message;

  if (firstError) {
    return {
      ok: false,
      error: firstError,
      fieldErrors,
    };
  }

  return {
    ok: true,
    isBot: false,
    data: {
      name,
      email,
      topic: topic as ContactTopic,
      message,
    },
  };
}

export function buildContactMailtoHref(params: {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}): string {
  const subject = `[miul_tech] ${params.topic?.trim() || "Contact inquiry"}`;
  const lines = [
    params.name?.trim() ? `Name: ${params.name.trim()}` : null,
    params.email?.trim() ? `Reply email: ${params.email.trim()}` : null,
    params.topic?.trim() ? `Topic: ${params.topic.trim()}` : null,
    "",
    params.message?.trim() || "",
  ].filter((line): line is string => line !== null);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join("\n"),
  )}`;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Formats submission date & time in Indian Standard Time (Asia/Kolkata). */
export function formatContactIstTimestamp(date: Date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);

  return `${formatted} IST`;
}

/** Builds plain-text and HTML email bodies containing all contact fields and IST timestamp. */
export function buildContactEmailTemplates(
  data: ValidatedContactData,
  submittedAtIst: string = formatContactIstTimestamp(),
): { subject: string; text: string; html: string } {
  const { name, email, topic, message } = data;
  const subject = `[miul_tech] ${topic} — from ${name}`;

  const text = [
    "New contact inquiry on miul_tech",
    "==================================",
    `Name:         ${name}`,
    `Email:        ${email}`,
    `Topic:        ${topic}`,
    `Submitted at: ${submittedAtIst}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  const html = `
<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#F8FAFC;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111827;">
  <div style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E7EB;border-radius:10px;overflow:hidden;">
    <div style="padding:20px 24px;border-bottom:1px solid #E5E7EB;background-color:#F8FAFC;">
      <p style="margin:0 0 4px;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#64748B;">miul_tech Contact Form</p>
      <h1 style="margin:0;font-size:18px;font-weight:600;color:#111827;">New inquiry: ${escapeHtml(topic)}</h1>
    </div>
    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
        <tr>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;background-color:#F8FAFC;font-weight:600;width:130px;color:#334155;">Name</td>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;color:#111827;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;background-color:#F8FAFC;font-weight:600;color:#334155;">Email</td>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;"><a href="mailto:${escapeHtml(email)}" style="color:#2563EB;text-decoration:none;">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;background-color:#F8FAFC;font-weight:600;color:#334155;">Topic</td>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;color:#111827;">${escapeHtml(topic)}</td>
        </tr>
        <tr>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;background-color:#F8FAFC;font-weight:600;color:#334155;">Submitted (IST)</td>
          <td style="padding:9px 12px;border:1px solid #E5E7EB;color:#475569;">${escapeHtml(submittedAtIst)}</td>
        </tr>
      </table>

      <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#64748B;">Message</p>
      <div style="padding:14px 16px;border:1px solid #E5E7EB;border-radius:8px;background-color:#F8FAFC;white-space:pre-wrap;font-size:14px;line-height:1.6;color:#111827;">${escapeHtml(
        message,
      )}</div>

      <div style="margin-top:20px;">
        <a href="${replyHref}" style="display:inline-block;padding:10px 16px;border-radius:6px;background-color:#2563EB;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">Reply to ${escapeHtml(name)}</a>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();

  return { subject, text, html };
}
