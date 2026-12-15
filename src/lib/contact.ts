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
