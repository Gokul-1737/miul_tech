import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About miul_tech",
  description:
    "Learn about miul_tech's editorial mission, independent directory standards, and transparent content policies.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-8">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
            About miul_tech
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#64748B] text-pretty">
            An independent, content-focused directory designed to help readers find practical AI software, structured prompts, open-source repositories, and document utilities without hype.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#111827]">What We Publish</h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#334155] text-pretty">
            miul_tech is an informational publication and directory platform. We do not build, host, or operate the third-party AI tools, repositories, or PDF utilities cataloged on this site. Instead, each entry provides concise summaries, licensing notes, pros and cons, and direct links to official provider sites.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#111827]">Editorial Standards</h2>
          <ul className="space-y-2.5 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
            <li>
              <strong className="text-[#111827]">Plain-language descriptions:</strong> Every listing summarizes what a tool does, who it suits, and where its limits lie.
            </li>
            <li>
              <strong className="text-[#111827]">Clear separation from advertising:</strong> If advertising is enabled after publisher approval, ad units are always labeled and separated from editorial listings and buttons.
            </li>
            <li>
              <strong className="text-[#111827]">Verified facts &amp; dates:</strong> We avoid fabricated popularity scores and check official product websites, LICENSE files, and upstream GitHub telemetry, displaying explicit review dates on listings.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#111827]">Questions or Corrections</h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
            Spotted an outdated description, broken link, or license change? Reach out via our{" "}
            <Link href="/contact" className="font-medium text-[#2563EB] hover:underline">
              Contact page
            </Link>{" "}
            so our editorial team can review and update the listing.
          </p>
        </section>
      </article>
    </div>
  );
}
