"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Tool correction or update");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = "Enter your name so we know how to address our reply.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address (for example, name@domain.com).";
    }
    if (message.trim().length < 20) {
      next.message = "Write at least 20 characters describing your request or correction.";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-5"
    >
      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-[#16A34A]/30 bg-[#F0FDF4] p-4 text-sm text-[#14532D]"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
          <div>
            <p className="font-medium">Form preview validated</p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#166534]">
              This frontend preview validated your message locally. Connect a backend email handler (such as Resend or an API route) before going live.
            </p>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-[#111827]">
          Name <span className="text-[#64748B]">(required)</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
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
        <label htmlFor="contact-email" className="block text-sm font-medium text-[#111827]">
          Email <span className="text-[#64748B]">(required)</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className="mt-1.5 min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
          placeholder="you@domain.example"
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-1.5 text-xs text-[#DC2626]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-topic" className="block text-sm font-medium text-[#111827]">
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
        >
          <option value="Tool correction or update">Tool correction or update</option>
          <option value="Suggest a resource">Suggest an AI tool, repo, or guide</option>
          <option value="Privacy or removal request">Privacy or listing removal request</option>
          <option value="General editorial inquiry">General editorial inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#111827]">
          Message <span className="text-[#64748B]">(required)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : "contact-message-help"}
          className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
          placeholder="Share tool URLs, listing corrections, or editorial feedback..."
        />
        <p id="contact-message-help" className="mt-1.5 text-xs text-[#64748B]">
          Include official links when suggesting a listing update or correction.
        </p>
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs text-[#DC2626]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
      >
        Send message
      </button>
    </form>
  );
}
