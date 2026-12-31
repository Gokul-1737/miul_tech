import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { AdSlot } from "@/components/ui/AdSlot";
import { ToolsDirectoryClient } from "@/components/directory/ToolsDirectoryClient";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Discover AI Tools",
  description:
    "Explore useful AI platforms for writing, coding, image generation, video, research, and productivity.",
  path: "/ai-tools",
});

export default function AiToolsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "AI Tools" },
        ]}
      />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
          Discover AI Tools
        </h1>
        <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#64748B] text-pretty">
          Explore useful AI platforms for work, learning, creativity and development.
        </p>
      </header>

      <div className="mt-6">
        <SampleDataNotice context="Tool listings and popularity rankings currently reflect curated sample entries pending live editorial verification." />
      </div>

      <section aria-labelledby="ai-tools-directory-heading" className="mt-6">
        <h2 id="ai-tools-directory-heading" className="sr-only">
          AI tools directory
        </h2>
        <ToolsDirectoryClient />
      </section>

      <AdSlot slotId="ai-tools-directory-bottom" />
    </div>
  );
}
