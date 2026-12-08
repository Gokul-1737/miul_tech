import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GuideArticle } from "@/types/directory";
import { ShareButton } from "@/components/ui/ShareButton";

export function GuideCard({ guide }: { guide: GuideArticle }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-5 transition-colors hover:border-[#CBD5E1]">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
          <span className="font-medium text-[#111827]">{guide.category}</span>
          <span className="tabular-nums">{guide.readingTime}</span>
        </div>

        <h3 className="mt-2.5 text-base font-semibold leading-snug text-[#111827] text-balance">
          <Link
            href={`/guides/${guide.slug}`}
            className="hover:text-[#2563EB] transition-colors"
          >
            {guide.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#64748B] text-pretty">
          {guide.excerpt}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 pt-3.5 border-t border-[#E5E7EB] text-xs text-[#64748B]">
        <time dateTime={guide.publishedAt} className="tabular-nums">
          {guide.publishedAt}
        </time>
        <div className="flex items-center gap-1.5">
          <Link
            href={`/guides/${guide.slug}`}
            className="inline-flex min-h-11 items-center gap-1 px-1.5 font-medium text-[#2563EB] hover:underline"
          >
            <span>Read guide</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <ShareButton
            title={guide.title}
            text={guide.excerpt}
            path={`/guides/${guide.slug}`}
            variant="icon"
          />
        </div>
      </div>
    </article>
  );
}
