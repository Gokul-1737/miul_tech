import nodemailer from "nodemailer";
import { CONTACT_EMAIL } from "@/lib/contact";

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  website?: string;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function validatePayload(body: ContactPayload):
  | {
      valid: true;
      data: {
        name: string;
        email: string;
        topic: string;
        message: string;
        isBot: boolean;
      };
    }
  | { valid: false; error: string } {
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return {
      valid: true,
      data: { name: "", email: "", topic: "", message: "", isBot: true },
    };
  }

  const name = stripHeaderBreaks(String(body.name ?? ""));
  const email = stripHeaderBreaks(String(body.email ?? ""));
  const topic = stripHeaderBreaks(String(body.topic ?? "General editorial inquiry")) || "General editorial inquiry";
  const message = String(body.message ?? "").trim();

  if (!name || name.length > 120) {
    return { valid: false, error: "Please enter your name (1 to 120 characters)." };
  }

  if (!email || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  if (message.length < 20 || message.length > 5000) {
    return {
      valid: false,
      error: "Please write a message between 20 and 5000 characters.",
    };
  }

  return {
    valid: true,
    data: { name, email, topic: topic.slice(0, 120), message, isBot: false },
  };
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validatePayload(payload);
  if (!validation.valid) {
    return Response.json(
      { ok: false, error: validation.error },
      { status: 400 }
    );
  }

  if (validation.data.isBot) {
    return Response.json({ ok: true, provider: "filtered" });
  }

  const { name, email, topic, message } = validation.data;
  const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_EMAIL;
  const subject = `[miul_tech] ${topic} — from ${name}`;

  const plainTextBody = [
    `New contact inquiry on miul_tech`,
    `==================================`,
    `Name:  ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    ``,
    `Message:`,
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
        message
      )}</div>
    </div>
  `.trim();

  // Provider 1: Resend API if configured
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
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
        return Response.json({ ok: true, provider: "resend" });
      }
      const errText = await resendRes.text();
      console.error("Resend delivery failed:", resendRes.status, errText);
    } catch (error) {
      console.error("Resend request error:", error);
    }
  }

  // Provider 2: Gmail / SMTP via Nodemailer if configured
  const smtpPass =
    process.env.GMAIL_APP_PASSWORD?.trim() || process.env.SMTP_PASS?.trim();
  const smtpUser = process.env.SMTP_USER?.trim() || recipientEmail;

  if (smtpPass && smtpUser) {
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

      return Response.json({ ok: true, provider: "smtp" });
    } catch (error) {
      console.error("SMTP delivery failed:", error);
      return Response.json(
        {
          ok: false,
          error:
            "Server mail delivery failed. Please check SMTP credentials or use the email fallback below.",
        },
        { status: 502 }
      );
    }
  }

  // No server credentials configured yet: hand off to FormSubmit browser relay
  return Response.json({
    ok: false,
    fallback: "formsubmit",
    recipient: recipientEmail,
  });
}
