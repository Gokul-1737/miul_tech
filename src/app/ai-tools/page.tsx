import { Suspense } from "react";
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

function ToolsGridFallback() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading AI tools">
      <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="h-11 flex-1 rounded-lg border border-[#E5E7EB] bg-white" />
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:w-auto">
            <div className="h-11 w-full md:w-36 rounded-lg border border-[#E5E7EB] bg-white" />
            <div className="h-11 w-full md:w-40 rounded-lg border border-[#E5E7EB] bg-white" />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="h-11 sm:h-10 w-24 rounded-md border border-[#E5E7EB] bg-white" />
          <div className="h-11 sm:h-10 w-24 rounded-md border border-[#E5E7EB] bg-white" />
          <div className="h-11 sm:h-10 w-24 rounded-md border border-[#E5E7EB] bg-white" />
          <div className="h-11 sm:h-10 w-24 rounded-md border border-[#E5E7EB] bg-white" />
        </div>
      </div>
      <div className="h-5 w-44 rounded bg-[#F1F5F9]" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-56 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5"
          />
        ))}
      </div>
    </div>
  );
}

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
        <Suspense fallback={<ToolsGridFallback />}>
          <ToolsDirectoryClient />
        </Suspense>
      </section>

      <AdSlot slotId="ai-tools-directory-bottom" />
    </div>
  );
}
