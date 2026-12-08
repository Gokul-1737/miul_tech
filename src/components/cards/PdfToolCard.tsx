import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import type { PdfToolItem } from "@/types/directory";
import { ShareButton } from "@/components/ui/ShareButton";

export function PdfToolCard({ tool }: { tool: PdfToolItem }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-5 transition-colors hover:border-[#CBD5E1]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F1F5F9] px-2 py-0.5 text-xs font-medium text-[#111827]">
            <FileText className="size-3.5 text-[#2563EB]" aria-hidden="true" />
            {tool.taskCategory}
          </span>
          <span className="text-xs text-[#64748B]">
            {tool.processingMode}
          </span>
        </div>

        <h3 className="mt-3 text-base font-semibold text-[#111827] text-balance">
          <Link
            href={`/pdf-tools/${tool.slug}`}
            className="hover:text-[#2563EB] transition-colors"
          >
            {tool.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#64748B] text-pretty">
          {tool.shortDescription}
        </p>

        <ul className="mt-3.5 space-y-1.5 text-xs text-[#475569]">
          {tool.features.slice(0, 2).map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#84CC16]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 pt-3.5 border-t border-[#E5E7EB]">
        <Link
          href={`/pdf-tools/${tool.slug}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 text-xs sm:text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#F1F5F9]"
        >
          Details
        </Link>
        <a
          href={tool.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 text-xs sm:text-[13px] font-medium text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
        >
          <span>Visit Tool</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
        <ShareButton
          title={tool.name}
          text={tool.shortDescription}
          path={`/pdf-tools/${tool.slug}`}
          variant="icon"
        />
      </div>
    </article>
  );
}
