"use client";

import Link from "next/link";
import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("[global-error]", error.digest ?? "unexpected-error");
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-[#111827] font-sans antialiased">
        <main className="mx-auto flex max-w-[1200px] flex-col items-start px-4 py-20 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Application Error
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Unable to render miul_tech right now.
          </h1>
          <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-[#64748B]">
            Please try reloading the page. If the issue persists, contact miultech0512@gmail.com.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors"
            >
              Reload page
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm font-medium text-[#111827] hover:bg-[#F8FAFC] transition-colors"
            >
              Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
