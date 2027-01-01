import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MinusCircle } from "lucide-react";
import { AI_TOOLS, getToolBySlug } from "@/data/ai-tools";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { ShareButton } from "@/components/ui/ShareButton";
import { ToolCard } from "@/components/cards/ToolCard";
import { AdSlot } from "@/components/ui/AdSlot";
import { createPageMetadata } from "@/lib/site";
import { isToolIndexable } from "@/lib/indexing";

export function generateStaticParams() {
  return AI_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata(
  props: PageProps<"/ai-tools/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return {
      title: "Tool Not Found",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: `${tool.name} — ${tool.category}`,
    description: tool.shortDescription,
    path: `/ai-tools/${tool.slug}`,
    index: isToolIndexable(tool),
    follow: true,
  });
}

export default async function AiToolDetailPage(
  props: PageProps<"/ai-tools/[slug]">,
) {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = tool.relatedSlugs
    .map((relSlug) => getToolBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "AI Tools", href: "/ai-tools" },
          { label: tool.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Editorial Column */}
        <article className="lg:col-span-8 space-y-8">
          <header className="border-b border-[#E5E7EB] pb-6">
            <div className="flex items-start gap-4">
              <div
                className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-base font-semibold text-[#111827]"
                style={{ backgroundColor: tool.accentTint }}
                aria-hidden="true"
              >
                {tool.monogram}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Link
                    href={`/ai-tools?category=${encodeURIComponent(tool.category)}`}
                    className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#111827] hover:bg-[#E2E8F0] transition-colors"
                  >
                    {tool.category}
                  </Link>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 font-medium text-[#64748B]">
                    <span
                      className={`size-2 rounded-full ${
                        tool.sourceStatus === "Proprietary" ? "bg-[#94A3B8]" : "bg-[#84CC16]"
                      }`}
                      aria-hidden="true"
                    />
                    {tool.sourceStatus}
                  </span>
                </div>

                <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
                  {tool.name}
                </h1>
                <p className="mt-2 text-base leading-relaxed text-[#64748B] text-pretty">
                  {tool.tagline}
                </p>
              </div>
            </div>
          </header>

          {tool.isSampleData && (
            <SampleDataNotice context="This tool profile contains curated sample editorial data. Confirm current capabilities and terms on the provider's official website." />
          )}

          <ShareButton
            title={tool.name}
            text={tool.shortDescription}
            path={`/ai-tools/${tool.slug}`}
            variant="bar"
          />

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Overview</h2>
            <p className="max-w-[68ch] text-[15px] sm:text-base leading-relaxed text-[#334155] text-pretty">
              {tool.overview}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Key Features</h2>
            <ul className="space-y-2.5 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5">
              {tool.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#111827]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Best Use Cases</h2>
            <ul className="space-y-2.5">
              {tool.bestUseCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#84CC16]" aria-hidden="true" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Source &amp; Licensing</h2>
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5 space-y-2">
              <p className="text-sm font-medium text-[#111827]">
                Status: {tool.sourceStatus} · License: {tool.license}
              </p>
              <p className="text-sm leading-relaxed text-[#64748B] text-pretty">
                Visit the official website to review current documentation, usage limits, and licensing terms.
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <h2 className="text-base font-semibold text-[#111827]">Advantages</h2>
              <ul className="mt-3 space-y-2.5">
                {tool.advantages.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#334155]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <h2 className="text-base font-semibold text-[#111827]">Limitations</h2>
              <ul className="mt-3 space-y-2.5">
                {tool.limitations.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#334155]">
                    <MinusCircle className="mt-0.5 size-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-[#111827]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={tool.faqs} />
          </section>

          <AdSlot slotId="tool-detail-bottom" />
        </article>

        {/* Sidebar Metadata & Official Link */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5 lg:sticky lg:top-24">
            <h2 className="text-sm font-semibold text-[#111827]">
              Official Resource
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
              miul_tech does not host or operate {tool.name}. Open the official site to verify current plans and documentation.
            </p>

            <a
              href={tool.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>Visit Official Website</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <dl className="mt-5 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">Category</dt>
                <dd className="font-medium text-[#111827]">{tool.category}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">Status</dt>
                <dd className="font-medium text-[#111827]">{tool.sourceStatus}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">License</dt>
                <dd className="font-medium text-[#111827]">{tool.license}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">Reviewed</dt>
                <dd className="font-medium text-[#111827] tabular-nums">{tool.updatedAt}</dd>
              </div>
            </dl>

            {tool.sourceNote && (
              <p className="border-t border-[#E5E7EB] pt-3 text-xs leading-relaxed text-[#64748B]">
                {tool.sourceNote}
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="text-xl font-semibold text-[#111827]">Related AI Tools</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} linkMode="details-first" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
