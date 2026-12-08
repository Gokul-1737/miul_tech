"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy, Link2, Share2 } from "lucide-react";

interface ShareButtonProps {
  title: string;
  text: string;
  path: string;
  variant?: "icon" | "bar";
  className?: string;
}

const emptySubscribe = () => () => {};

function buildShareUrl(path: string): string {
  if (typeof window === "undefined") {
    return path;
  }
  return new URL(path, window.location.origin).toString();
}

export function ShareButton({
  title,
  text,
  path,
  variant = "icon",
  className = "",
}: ShareButtonProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const origin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "",
  );
  const shareUrl = origin ? new URL(path, origin).toString() : path;
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  async function copyCurrentUrl() {
    const fullUrl = buildShareUrl(path);
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function handleShareAction() {
    const fullUrl = buildShareUrl(path);

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text,
          url: fullUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    if (variant === "icon") {
      setMenuOpen((prev) => !prev);
    } else {
      await copyCurrentUrl();
    }
  }

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(`${title} — ${text}`);

  const socialLinks = [
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${shareUrl}`)}`,
    },
  ];

  if (variant === "bar") {
    return (
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 ${className}`}
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111827]">
          <Share2 className="size-4 text-[#2563EB]" aria-hidden="true" />
          <span>Share this resource</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShareAction}
            className="inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 text-xs sm:text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#F1F5F9]"
          >
            <Share2 className="size-3.5 text-[#64748B]" aria-hidden="true" />
            <span>Share</span>
          </button>

          <button
            type="button"
            onClick={copyCurrentUrl}
            aria-live="polite"
            className={`inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-md border px-3 text-xs sm:text-[13px] font-medium transition-colors ${
              copied
                ? "border-[#16A34A]/30 bg-[#F0FDF4] text-[#16A34A]"
                : "border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F1F5F9]"
            }`}
          >
            {copied ? (
              <>
                <Check className="size-3.5" aria-hidden="true" />
                <span>Copied link</span>
              </>
            ) : (
              <>
                <Link2 className="size-3.5 text-[#64748B]" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>

          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share ${title} on ${item.name}`}
              className="inline-flex min-h-11 sm:min-h-10 items-center rounded-md border border-[#E5E7EB] bg-white px-3 text-xs sm:text-[13px] font-medium text-[#64748B] transition-colors hover:text-[#111827] hover:bg-[#F1F5F9]"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={handleShareAction}
        aria-label={`Share ${title}`}
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? menuId : undefined}
        className="inline-flex size-11 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#111827]"
      >
        {copied ? (
          <Check className="size-4 text-[#16A34A]" aria-hidden="true" />
        ) : (
          <Share2 className="size-4" aria-hidden="true" />
        )}
      </button>

      {menuOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={`Share options for ${title}`}
          className="absolute right-0 bottom-full z-30 mb-2 w-44 rounded-lg border border-[#E5E7EB] bg-white p-1.5"
        >
          <button
            type="button"
            role="menuitem"
            onClick={async () => {
              await copyCurrentUrl();
              setMenuOpen(false);
            }}
            className="flex min-h-10 w-full items-center gap-2 rounded-md px-2.5 text-left text-xs sm:text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#F8FAFC]"
          >
            <Copy className="size-3.5 text-[#64748B]" aria-hidden="true" />
            <span>{copied ? "Copied link" : "Copy link"}</span>
          </button>

          {socialLinks.map((item) => (
            <a
              key={item.name}
              role="menuitem"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-10 w-full items-center rounded-md px-2.5 text-xs sm:text-[13px] font-medium text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#111827]"
            >
              Share on {item.name}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
