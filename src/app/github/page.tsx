import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { AdSlot } from "@/components/ui/AdSlot";
import { GitHubDirectoryClient } from "@/components/directory/GitHubDirectoryClient";

export const metadata: Metadata = {
  title: "Open Source Resources",
  description:
    "Explore useful open-source developer projects, local LLM runners, and AI repositories with license metadata.",
};

export default function GitHubPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "GitHub Resources" },
        ]}
      />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
          Open Source Resources
        </h1>
        <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#64748B] text-pretty">
          Explore useful developer projects and AI repositories.
        </p>
      </header>

      <div className="mt-6">
        <SampleDataNotice context="Stars, forks, and update labels shown here are sample snapshot summaries—not live GitHub API figures. Open the official GitHub link for real-time repository metrics and license terms." />
      </div>

      <div className="mt-6">
        <GitHubDirectoryClient />
      </div>

      <AdSlot slotId="github-directory-bottom" />
    </div>
  );
}
