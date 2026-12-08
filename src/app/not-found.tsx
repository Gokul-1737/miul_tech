import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col items-start px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
        This directory page does not exist.
      </h1>
      <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-[#64748B]">
        The tool, prompt, or guide URL may have moved. Browse the full directory or return to the homepage.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/ai-tools"
          className="inline-flex min-h-11 items-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm font-medium text-[#111827] hover:bg-[#F8FAFC] transition-colors"
        >
          Explore AI Tools
        </Link>
      </div>
    </div>
  );
}
