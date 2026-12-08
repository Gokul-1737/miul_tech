import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { AITool } from "@/types/directory";
import { ShareButton } from "@/components/ui/ShareButton";

interface ToolCardProps {
  tool: AITool;
  linkMode?: "visit-first" | "details-first";
}

export function ToolCard({ tool, linkMode = "details-first" }: ToolCardProps) {
  const isOpenSource =
    tool.sourceStatus === "Open Source" || tool.sourceStatus === "Open Weights";

  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-5 transition-colors hover:border-[#CBD5E1]">
      <div>
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] text-xs font-semibold tracking-tight text-[#111827]"
            style={{ backgroundColor: tool.accentTint }}
            aria-hidden="true"
          >
            {tool.monogram}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-[#111827]">
              <Link
                href={`/ai-tools/${tool.slug}`}
                className="hover:text-[#2563EB] transition-colors"
              >
                {tool.name}
              </Link>
            </h3>
            <p className="text-xs text-[#64748B] truncate">{tool.category}</p>
          </div>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-[#64748B] line-clamp-3 text-pretty">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#E5E7EB]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-[#64748B]">
            <span
              className={`size-2 rounded-full ${
                isOpenSource ? "bg-[#84CC16]" : "bg-[#94A3B8]"
              }`}
              aria-hidden="true"
            />
            <span>{tool.sourceStatus}</span>
          </span>
          {tool.featured && (
            <span className="inline-flex items-center gap-1 rounded bg-[#ECFCCB] px-1.5 py-0.5 text-[11px] font-medium text-[#365314]">
              <Sparkles className="size-3" aria-hidden="true" />
              Featured
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          {linkMode === "visit-first" ? (
            <>
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#2563EB] px-3 text-xs sm:text-[13px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Visit Website</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <Link
                href={`/ai-tools/${tool.slug}`}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#E5E7EB] bg-white px-3 text-xs sm:text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#F8FAFC]"
              >
                Details
              </Link>
            </>
          ) : (
            <>
              <Link
                href={`/ai-tools/${tool.slug}`}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 text-xs sm:text-[13px] font-medium text-[#111827] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
              >
                View Details
              </Link>
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${tool.name} official website`}
                className="inline-flex min-h-11 items-center justify-center gap-1 rounded-md px-2.5 text-xs sm:text-[13px] font-medium text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
              >
                <span>Visit</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </>
          )}
          <ShareButton
            title={tool.name}
            text={tool.shortDescription}
            path={`/ai-tools/${tool.slug}`}
            variant="icon"
          />
        </div>
      </div>
    </article>
  );
}
