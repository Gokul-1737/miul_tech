import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Use",
  description:
    "Terms of Use governing access to miul_tech's informational directory, prompt templates, and external links.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Terms" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-7 text-[15px] sm:text-base leading-relaxed text-[#334155]">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl">
            Terms of Use
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Last updated: January 1, 2027
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">1. Informational Purpose</h2>
          <p>
            miul_tech (https://www.miultech.top) provides curated descriptions, prompt examples, repository references, downloadable checklists, and educational guides for general informational purposes. By accessing this website, you agree to use its content responsibly and verify pricing, licensing, and terms directly on official third-party websites before relying on external tools.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">2. External Services</h2>
          <p>
            We do not own, operate, or warrant the availability, accuracy, or security of external AI tools, GitHub repositories, or online PDF platforms linked from this directory. Your use of third-party services is subject to their respective terms.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">3. Intellectual Property</h2>
          <p>
            Third-party product names, trademarks, and open-source licenses belong to their respective owners. Original editorial commentary and prompt templates published on miul_tech may be adapted for personal or team workflows unless otherwise stated.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">4. Updates to Terms</h2>
          <p>
            We may revise these terms as the directory evolves. Questions can be directed to our team via the{" "}
            <Link href="/contact" className="font-medium text-[#2563EB] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
