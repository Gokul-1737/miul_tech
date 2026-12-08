"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyPromptButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyPromptButton({
  text,
  label = "Copy prompt",
  className = "",
}: CopyPromptButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-3.5 text-xs sm:text-[13px] font-medium transition-colors ${
        copied
          ? "border-[#16A34A]/30 bg-[#F0FDF4] text-[#16A34A]"
          : "border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F8FAFC]"
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="size-3.5" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5 text-[#64748B]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
