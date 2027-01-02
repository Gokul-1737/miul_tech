import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Disclaimer",
  description:
    "Editorial and third-party directory disclaimer for miul_tech.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Disclaimer" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-7 text-[15px] sm:text-base leading-relaxed text-[#334155]">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl">
            Disclaimer
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Last updated: January 1, 2027
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">Independent Directory Notice</h2>
          <p>
            miul_tech is an independent directory and editorial resource. We do not develop, host, or operate the external AI tools, open-source repositories, or PDF utilities referenced across our pages. Product names, logos, and trademarks remain the property of their respective owners.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">Accuracy &amp; Periodic Verification</h2>
          <p>
            Software capabilities, API pricing, open-source licenses, and repository metrics evolve continuously. Listings display review dates and link directly to upstream provider sites or GitHub repositories; always verify current terms, privacy policies, and LICENSE files with the provider before relying on a tool for commercial or regulated work.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">No Professional Advice</h2>
          <p>
            Content published in our guides and prompt library is provided for educational and workflow reference only and does not constitute legal, security, financial, or compliance advice.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">Report an Issue</h2>
          <p>
            If any listing contains outdated details, please notify us via the{" "}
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
