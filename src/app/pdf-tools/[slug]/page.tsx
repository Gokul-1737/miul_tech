import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MinusCircle } from "lucide-react";
import { PDF_TOOLS, getPdfToolBySlug } from "@/data/pdf-tools";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { ShareButton } from "@/components/ui/ShareButton";
import { PdfToolCard } from "@/components/cards/PdfToolCard";
import { AdSlot } from "@/components/ui/AdSlot";
import { createPageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return PDF_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata(
  props: PageProps<"/pdf-tools/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const tool = getPdfToolBySlug(slug);
  if (!tool) {
    return {
      title: "PDF Tool Not Found",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: `${tool.name} — ${tool.taskCategory}`,
    description: tool.shortDescription,
    path: `/pdf-tools/${tool.slug}`,
    index: false,
    follow: true,
  });
}

export default async function PdfToolDetailPage(
  props: PageProps<"/pdf-tools/[slug]">,
) {
  const { slug } = await props.params;
  const tool = getPdfToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = tool.relatedSlugs
    .map((relSlug) => getPdfToolBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "PDF Tools", href: "/pdf-tools" },
          { label: tool.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8 space-y-8">
          <header className="border-b border-[#E5E7EB] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#111827]">
                {tool.taskCategory}
              </span>
              <span className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 font-medium text-[#64748B]">
                Processing: {tool.processingMode}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
              {tool.name}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-[#64748B] text-pretty">
              {tool.shortDescription}
            </p>
          </header>

          <SampleDataNotice context="This page is an informational listing only. miul_tech does not upload or process PDF files—follow the official external link to use the provider's utility." />

          <ShareButton
            title={tool.name}
            text={tool.shortDescription}
            path={`/pdf-tools/${tool.slug}`}
            variant="bar"
          />

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Overview</h2>
            <p className="max-w-[68ch] text-[15px] sm:text-base leading-relaxed text-[#334155] text-pretty">
              {tool.overview}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Features</h2>
            <ul className="space-y-2.5 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5">
              {tool.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#111827]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <h2 className="text-base font-semibold text-[#111827]">Pros</h2>
              <ul className="mt-3 space-y-2.5">
                {tool.pros.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#334155]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <h2 className="text-base font-semibold text-[#111827]">Cons</h2>
              <ul className="mt-3 space-y-2.5">
                {tool.cons.map((item) => (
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

          <AdSlot slotId="pdf-detail-bottom" />
        </article>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5 lg:sticky lg:top-24">
            <h2 className="text-sm font-semibold text-[#111827]">
              Official External Tool
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
              Review the provider&apos;s privacy policy before uploading sensitive documents.
            </p>

            <a
              href={tool.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>Visit Tool</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <dl className="mt-5 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">Workflow</dt>
                <dd className="font-medium text-[#111827]">{tool.taskCategory}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">Processing</dt>
                <dd className="font-medium text-[#111827]">{tool.processingMode}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {relatedTools.length > 0 && (
        <section className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="text-xl font-semibold text-[#111827]">Related PDF Tools</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rel) => (
              <PdfToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
