import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PromptItem } from "@/types/directory";
import { CopyPromptButton } from "@/components/ui/CopyPromptButton";
import { ShareButton } from "@/components/ui/ShareButton";

export function PromptCard({ prompt }: { prompt: PromptItem }) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-[#E5E7EB] bg-white transition-colors hover:border-[#CBD5E1]">
      {/* Visual Cover Preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-lg border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <Link
          href={`/prompts/${prompt.slug}`}
          aria-label={`Open ${prompt.title}`}
          className="block size-full"
        >
          <Image
            src={prompt.coverImage}
            alt={prompt.coverAlt}
            width={640}
            height={400}
            className="size-full object-cover transition-transform duration-150 group-hover:scale-[1.02]"
          />
        </Link>
        <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center rounded-md border border-[#E5E7EB] bg-white/95 px-2 py-0.5 text-[11px] font-medium text-[#111827]">
          {prompt.category} · {prompt.platform}
        </span>
      </div>

      {/* Actions & Compact Prompt Box Directly Below Image */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
            <div className="flex items-center gap-2">
              <CopyPromptButton text={prompt.promptText} label="Copy" />
              <ShareButton
                title={prompt.title}
                text={prompt.shortDescription}
                path={`/prompts/${prompt.slug}`}
                variant="icon"
              />
            </div>

            <Link
              href={`/prompts/${prompt.slug}`}
              className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 text-xs sm:text-[13px] font-medium text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
            >
              <span>View</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <h3 className="mt-3 text-[15px] sm:text-base font-semibold leading-snug text-[#111827] text-balance">
            <Link
              href={`/prompts/${prompt.slug}`}
              className="hover:text-[#2563EB] transition-colors"
            >
              {prompt.title}
            </Link>
          </h3>

          {/* Compact Prompt Box */}
          <div className="mt-2.5 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2.5">
            <pre className="line-clamp-2 whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#334155]">
              {prompt.promptText.replace(/\n+/g, " ")}
            </pre>
          </div>
        </div>
      </div>
    </article>
  );
}
