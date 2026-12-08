import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { AdSlot } from "@/components/ui/AdSlot";
import { PromptsDirectoryClient } from "@/components/directory/PromptsDirectoryClient";

export const metadata: Metadata = {
  title: "Explore AI Prompts",
  description:
    "Practical, structured prompts with example inputs, outputs, and copy-ready templates for ChatGPT, Claude, and Gemini.",
};

export default function PromptsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Prompts" },
        ]}
      />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
          Explore AI Prompts
        </h1>
        <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#64748B] text-pretty">
          Practical prompts for better results with AI.
        </p>
      </header>

      <div className="mt-6">
        <SampleDataNotice context="Prompt templates and example outputs are curated sample editorial entries ready to adapt to your workflow." />
      </div>

      <div className="mt-6">
        <PromptsDirectoryClient />
      </div>

      <AdSlot slotId="prompts-directory-bottom" />
    </div>
  );
}
