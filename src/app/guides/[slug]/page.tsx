import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuideBySlug } from "@/data/guides";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShareButton } from "@/components/ui/ShareButton";
import { GuideCard } from "@/components/cards/GuideCard";
import { AdSlot } from "@/components/ui/AdSlot";
import { createPageMetadata } from "@/lib/site";
import { isGuideIndexable } from "@/lib/indexing";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata(
  props: PageProps<"/guides/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return {
      title: "Guide Not Found",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guides/${guide.slug}`,
    index: isGuideIndexable(guide),
    follow: true,
  });
}

export default async function GuideDetailPage(
  props: PageProps<"/guides/[slug]">,
) {
  const { slug } = await props.params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const otherGuides = GUIDES.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.title },
        ]}
      />

      <article className="mx-auto max-w-3xl">
        <header className="border-b border-[#E5E7EB] pb-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
            <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#111827]">
              {guide.category}
            </span>
            <span className="tabular-nums">{guide.readingTime}</span>
            <span>·</span>
            <time dateTime={guide.publishedAt} className="tabular-nums">
              {guide.publishedAt}
            </time>
            <span>·</span>
            <span>{guide.author}</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#111827] sm:text-4xl text-balance">
            {guide.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#64748B] text-pretty">
            {guide.excerpt}
          </p>
        </header>

        <ShareButton
          title={guide.title}
          text={guide.excerpt}
          path={`/guides/${guide.slug}`}
          variant="bar"
          className="mt-6"
        />

        <section className="mt-8 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#111827]">
            Key Takeaways
          </h2>
          <ul className="mt-3 space-y-2">
            {guide.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#84CC16]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-[#111827] text-balance">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] sm:text-base leading-[1.7] text-[#334155] text-pretty"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-3 space-y-2 rounded-lg border border-[#E5E7EB] bg-white p-4">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <AdSlot slotId="guide-article-bottom" />

        <div className="mt-10 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#111827]">
              Ready to compare tools in practice?
            </p>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Browse our categorized AI tools or copy-ready prompt templates.
            </p>
          </div>
          <Link
            href="/ai-tools"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors"
          >
            Explore AI Tools
          </Link>
        </div>
      </article>

      {otherGuides.length > 0 && (
        <section className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="text-xl font-semibold text-[#111827]">More Guides</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherGuides.map((item) => (
              <GuideCard key={item.slug} guide={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
