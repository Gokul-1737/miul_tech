import nodemailer from "nodemailer";
import {
  CONTACT_EMAIL,
  CONTACT_MAX_BODY_BYTES,
  parseContactSubmission,
} from "@/lib/contact";
import { checkContactRateLimit } from "@/lib/rate-limit";
import { getSiteUrl } from "@/lib/site";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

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
  const subject = `[miul_tech] ${topic} — from ${name}`;

  const plainTextBody = [
    "New contact inquiry on miul_tech",
    "==================================",
    `Name:  ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; color: #111827; max-width: 600px; line-height: 1.6;">
      <h2 style="font-size: 18px; margin: 0 0 12px;">New contact inquiry on miul_tech</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #E5E7EB; background: #F8FAFC; font-weight: 600; width: 100px;">Name</td>
          <td style="padding: 8px 12px; border: 1px solid #E5E7EB;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #E5E7EB; background: #F8FAFC; font-weight: 600;">Email</td>
          <td style="padding: 8px 12px; border: 1px solid #E5E7EB;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #E5E7EB; background: #F8FAFC; font-weight: 600;">Topic</td>
          <td style="padding: 8px 12px; border: 1px solid #E5E7EB;">${escapeHtml(topic)}</td>
        </tr>
      </table>
      <div style="padding: 14px; border: 1px solid #E5E7EB; border-radius: 8px; background: #FFFFFF; white-space: pre-wrap; font-size: 14px;">${escapeHtml(
        message,
      )}</div>
    </div>
  `.trim();

  let mailProviderAttempted = false;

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
      });

      if (resendRes.ok) {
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
    try {
      const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
      const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"miul_tech Contact" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: `"${name.replaceAll('"', "")}" <${email}>`,
        subject,
        text: plainTextBody,
        html: htmlBody,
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
          error:
            "Server mail delivery failed. Please use your email app below to contact us directly.",
        },
        { status: 502, headers: rateLimitHeaders },
      );
    }
  }

  if (mailProviderAttempted) {
    return Response.json(
      {
        ok: false,
        error:
          "Email service is temporarily unavailable. Please try again shortly or use your email app below.",
      },
      { status: 502, headers: rateLimitHeaders },
    );
  }

  // No server credentials configured yet: hand off to FormSubmit browser relay
  return Response.json(
    {
      ok: false,
      fallback: "formsubmit",
    },
    { status: 200, headers: rateLimitHeaders },
  );
}
