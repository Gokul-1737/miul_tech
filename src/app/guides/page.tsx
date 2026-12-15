import type { Metadata } from "next";
import { GUIDES } from "@/data/guides";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GuideCard } from "@/components/cards/GuideCard";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { AdSlot } from "@/components/ui/AdSlot";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Editorial Guides",
  description:
    "Original practical articles on evaluating AI software, building reusable prompts, open-source licensing, and safe PDF workflows.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Guides" },
        ]}
      />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
          Editorial Guides
        </h1>
        <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#64748B] text-pretty">
          Practical workflows, evaluation checklists, and plain-English explanations for working with AI tools and open-source utilities.
        </p>
      </header>

      <div className="mt-6">
        <SampleDataNotice context="Editorial guides below are initial sample articles structured for readability and search clarity." />
      </div>

      <section aria-labelledby="guides-directory-heading" className="mt-8">
        <h2 id="guides-directory-heading" className="sr-only">
          Published guides
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <AdSlot slotId="guides-index-bottom" />
    </div>
  );
}
