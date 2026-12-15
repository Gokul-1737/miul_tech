import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CONTACT_EMAIL } from "@/lib/contact";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for miul_tech detailing data collection, external links, analytics, and Google AdSense disclosures.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-7 text-[15px] sm:text-base leading-relaxed text-[#334155]">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Last updated: December 2026 (Template ready for publisher legal review)
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">1. Information We Collect</h2>
          <p>
            miul_tech is a public informational directory. You can browse tool descriptions, prompts, repository summaries, and guides without creating an account. If you choose to contact us via our contact form or email, we collect only the name, email address, and message details you submit to respond to your inquiry.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">2. Log Data &amp; Essential Storage</h2>
          <p>
            Standard web hosting servers may record technical request logs (such as IP address, browser type, referring URL, and timestamps) for security, abuse prevention, and site reliability.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">3. Advertising &amp; Google AdSense</h2>
          <p>
            When Google AdSense is enabled on this site, Google and its partners may use cookies or similar technologies to serve ads based on prior visits to this website or other websites. Users may opt out of personalized advertising by visiting Google Ads Settings or industry opt-out portals. No advertisements are displayed until valid publisher configuration and approval are active.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">4. Third-Party Links</h2>
          <p>
            Listings on miul_tech link to external websites, GitHub repositories, and third-party PDF utilities. Once you leave miul_tech, those providers&apos; own privacy policies and terms govern any data or files you submit to them.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">5. Contact</h2>
          <p>
            For privacy questions or data removal requests, email us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-[#2563EB] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or visit our{" "}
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
