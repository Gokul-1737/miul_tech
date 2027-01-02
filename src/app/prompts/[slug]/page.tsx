import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PROMPTS, getPromptBySlug } from "@/data/prompts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CopyPromptButton } from "@/components/ui/CopyPromptButton";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { ShareButton } from "@/components/ui/ShareButton";
import { PromptCard } from "@/components/cards/PromptCard";
import { AdSlot } from "@/components/ui/AdSlot";
import { createPageMetadata } from "@/lib/site";
import { isPromptIndexable } from "@/lib/indexing";

export function generateStaticParams() {
  return PROMPTS.map((prompt) => ({ slug: prompt.slug }));
}

export async function generateMetadata(
  props: PageProps<"/prompts/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const prompt = getPromptBySlug(slug);
  if (!prompt) {
    return {
      title: "Prompt Not Found",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: prompt.title,
    description: prompt.shortDescription,
    path: `/prompts/${prompt.slug}`,
    index: isPromptIndexable(prompt),
    follow: true,
  });
}

export default async function PromptDetailPage(
  props: PageProps<"/prompts/[slug]">,
) {
  const { slug } = await props.params;
  const prompt = getPromptBySlug(slug);

  if (!prompt) {
    notFound();
  }

  const relatedPrompts = prompt.relatedSlugs
    .map((relSlug) => getPromptBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Prompts", href: "/prompts" },
          { label: prompt.title },
        ]}
      />

      <article className="mx-auto max-w-4xl space-y-8">
        <header className="border-b border-[#E5E7EB] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#111827]">
              {prompt.category}
            </span>
            <span className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 font-medium text-[#64748B]">
              Platform: {prompt.platform}
            </span>
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-[#F8FAFC] px-2 py-1 text-[#64748B]"
              >
                #{tag}
              </span>
            ))}
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
            {prompt.title}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#64748B] text-pretty">
            {prompt.shortDescription}
          </p>
        </header>

        <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC]">
          <Image
            src={prompt.coverImage}
            alt={prompt.coverAlt}
            width={640}
            height={400}
            preload
            className="aspect-[16/10] w-full object-cover"
          />
        </div>

        {prompt.isSampleData && (
          <SampleDataNotice context="This prompt template and its sample output are curated editorial examples—verify any AI output before publishing or deploying." />
        )}

        <ShareButton
          title={prompt.title}
          text={prompt.shortDescription}
          path={`/prompts/${prompt.slug}`}
          variant="bar"
        />

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-[#111827]">
              Complete Prompt
            </h2>
            <CopyPromptButton text={prompt.promptText} label="Copy full prompt" />
          </div>

          <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-6">
            <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-sm leading-relaxed text-[#111827]">
              {prompt.promptText}
            </pre>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
            <h2 className="text-base font-semibold text-[#111827]">Example Input</h2>
            <pre className="mt-3 whitespace-pre-wrap break-words rounded-md bg-[#F8FAFC] p-3.5 font-mono text-xs leading-relaxed text-[#334155]">
              {prompt.exampleInput}
            </pre>
          </div>

          <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
            <h2 className="text-base font-semibold text-[#111827]">Example Output</h2>
            <pre className="mt-3 whitespace-pre-wrap break-words rounded-md bg-[#F8FAFC] p-3.5 font-mono text-xs leading-relaxed text-[#334155]">
              {prompt.exampleOutput}
            </pre>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#111827]">
            Usage Instructions
          </h2>
          <ol className="space-y-2.5 rounded-lg border border-[#E5E7EB] bg-white p-5">
            {prompt.instructions.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded bg-[#F1F5F9] font-mono text-xs font-semibold text-[#111827] tabular-nums">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <AdSlot slotId="prompt-detail-bottom" />
      </article>

      {relatedPrompts.length > 0 && (
        <section className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="text-xl font-semibold text-[#111827]">Related Prompts</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedPrompts.map((rel) => (
              <PromptCard key={rel.slug} prompt={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
