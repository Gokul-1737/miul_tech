import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { AdSlot } from "@/components/ui/AdSlot";
import { ToolsDirectoryClient } from "@/components/directory/ToolsDirectoryClient";

export const metadata: Metadata = {
  title: "Discover AI Tools",
  description:
    "Explore useful AI platforms for writing, coding, image generation, video, research, and productivity.",
};

function ToolsGridFallback() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-56 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5"
        />
      ))}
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

      <div className="mt-6">
        <Suspense fallback={<ToolsGridFallback />}>
          <ToolsDirectoryClient />
        </Suspense>
      </div>

      <AdSlot slotId="ai-tools-directory-bottom" />
    </div>
  );
}
