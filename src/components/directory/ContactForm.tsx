"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, Send } from "lucide-react";
import {
  buildContactMailtoHref,
  CONTACT_EMAIL,
  CONTACT_TOPICS,
  parseContactSubmission,
  type ContactFieldErrors,
} from "@/lib/contact";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent"; message: string }
  | { status: "activation_required"; message: string; mailtoHref: string }
  | { status: "error"; message: string; mailtoHref: string };

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  async function submitViaFormSubmit(payload: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          _replyto: payload.email,
          _subject: `[miul_tech] ${payload.topic} — from ${payload.name}`,
          topic: payload.topic,
          message: payload.message,
          _template: "table",
        }),
      },
    );

    const data = (await response.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };

    const isSuccess = data.success === true || data.success === "true";
    if (response.ok && isSuccess) {
      return { status: "sent" as const };
    }

    const msg = String(data.message ?? "");
    if (msg.toLowerCase().includes("activation")) {
      return { status: "activation_required" as const, message: msg };
    }

    return {
      status: "error" as const,
      message:
        msg ||
        `Could not forward the message automatically right now. Please send directly to ${CONTACT_EMAIL}.`,
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validation = parseContactSubmission({
      name,
      email,
      topic,
      message,
      website,
    });

    if (!validation.ok) {
      setErrors(validation.fieldErrors);
      setSubmitState({ status: "idle" });
      return;
    }

    setErrors({});

    if (validation.isBot) {
      setSubmitState({
        status: "error",
        message: "Submission could not be verified. Please refresh and try again.",
        mailtoHref: buildContactMailtoHref({}),
      });
      return;
    }

    const cleanPayload = {
      name: validation.data.name,
      email: validation.data.email,
      topic: validation.data.topic,
      message: validation.data.message,
      website,
    };

    const mailtoHref = buildContactMailtoHref(cleanPayload);
    setSubmitState({ status: "submitting" });

    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanPayload),
      });

      const apiData = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        provider?: string;
        fallback?: string;
        error?: string;
        fieldErrors?: ContactFieldErrors;
        retryAfterSeconds?: number;
      };

      if (apiRes.status === 429) {
        const retryMinutes = Math.max(
          1,
          Math.ceil(
            Number(
              apiData.retryAfterSeconds ??
                apiRes.headers.get("Retry-After") ??
                60,
            ) / 60,
          ),
        );
        setSubmitState({
          status: "error",
          message:
            apiData.error ||
            `Too many submissions from your connection. Please wait about ${retryMinutes} minute(s) or use your email app below.`,
          mailtoHref,
        });
        return;
      }

      if (apiRes.ok && apiData.ok) {
        if (apiData.provider === "filtered") {
          setSubmitState({
            status: "error",
            message: "Submission could not be verified. Please refresh and try again.",
            mailtoHref,
          });
          return;
        }

        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
        setSubmitState({
          status: "sent",
          message: `Your message has been delivered to ${CONTACT_EMAIL}. We will reply to ${cleanPayload.email}.`,
        });
        return;
      }

      if (apiData.fieldErrors && Object.keys(apiData.fieldErrors).length > 0) {
        setErrors(apiData.fieldErrors);
        setSubmitState({ status: "idle" });
        return;
      }

      if (apiData.fallback === "formsubmit") {
        const relayResult = await submitViaFormSubmit(cleanPayload);
        if (relayResult.status === "sent") {
          setName("");
          setEmail("");
          setMessage("");
          setErrors({});
          setSubmitState({
            status: "sent",
            message: `Your message has been sent to ${CONTACT_EMAIL}. We will reply to ${cleanPayload.email}.`,
          });
          return;
        }

        if (relayResult.status === "activation_required") {
          setSubmitState({
            status: "activation_required",
            message: `Form relay needs one-time confirmation in ${CONTACT_EMAIL}. Open the activation email sent there, or send directly from your email app below.`,
            mailtoHref,
          });
          return;
        }

        setSubmitState({
          status: "error",
          message: relayResult.message,
          mailtoHref,
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          apiData.error ||
          `Unable to send message right now. Please email ${CONTACT_EMAIL} directly.`,
        mailtoHref,
      });
    } catch {
      setSubmitState({
        status: "error",
        message: `Network issue while sending. You can send the pre-filled email directly to ${CONTACT_EMAIL}.`,
        mailtoHref,
      });
    }
  }

  const isSubmitting = submitState.status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-5"
    >
      {/* Honeypot field to filter automated spam submissions */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {submitState.status === "sent" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-[#16A34A]/30 bg-[#F0FDF4] p-4 text-sm text-[#14532D]"
        >
          <CheckCircle2
            className="mt-0.5 size-4 shrink-0 text-[#16A34A]"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">Message sent</p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#166534] text-pretty">
              {submitState.message}
            </p>
          </div>
        </div>
      )}

      {submitState.status === "activation_required" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-[#2563EB]/30 bg-[#EFF6FF] p-4 text-sm text-[#1E3A8A]"
        >
          <Info
            className="mt-0.5 size-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <div className="space-y-2.5">
            <p className="font-medium">One-time inbox activation sent</p>
            <p className="text-xs sm:text-sm text-[#1E40AF] text-pretty">
              {submitState.message}
            </p>
            <a
              href={submitState.mailtoHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Send via email app</span>
            </a>
          </div>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-[#DC2626]/30 bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D]"
        >
          <AlertCircle
            className="mt-0.5 size-4 shrink-0 text-[#DC2626]"
            aria-hidden="true"
          />
          <div className="space-y-2.5">
            <p className="font-medium">Could not send via form</p>
            <p className="text-xs sm:text-sm text-[#991B1B] text-pretty">
              {submitState.message}
            </p>
            <a
              href={submitState.mailtoHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#FCA5A5] bg-white px-4 text-xs sm:text-sm font-medium text-[#991B1B] transition-colors hover:bg-[#FEF2F2]"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Open in email app</span>
            </a>
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-[#111827]"
        >
          Name <span className="text-[#64748B]">(required)</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={120}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="mt-1.5 min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
          placeholder="Your full name"
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1.5 text-xs text-[#DC2626]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-[#111827]"
        >
          Email <span className="text-[#64748B]">(required)</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={160}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className="mt-1.5 min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
          placeholder="you@example.com"
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-1.5 text-xs text-[#DC2626]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-sm font-medium text-[#111827]"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={errors.topic ? "contact-topic-error" : undefined}
          className="mt-1.5 min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
        >
          {CONTACT_TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p id="contact-topic-error" className="mt-1.5 text-xs text-[#DC2626]">
            {errors.topic}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#111827]"
        >
          Message <span className="text-[#64748B]">(required)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={5000}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : "contact-message-help"
          }
          className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
          placeholder="Share tool URLs, listing corrections, or editorial feedback..."
        />
        <p id="contact-message-help" className="mt-1.5 text-xs text-[#64748B]">
          Delivered directly to {CONTACT_EMAIL}. Include official links when suggesting a listing update.
        </p>
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs text-[#DC2626]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Sending message...</span>
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" />
            <span>Send message</span>
          </>
        )}
      </button>
    </form>
  );
}
