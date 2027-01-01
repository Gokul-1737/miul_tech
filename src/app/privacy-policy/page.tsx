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
            Last updated: January 1, 2027
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">1. Information We Collect</h2>
          <p>
            miul_tech (https://www.miultech.top) is a public informational directory. You can browse tool profiles, prompts, repository references, PDF checklists, and guides without creating an account. If you submit our contact form, we process only the name, email address, topic, and message you enter solely to deliver your inquiry to {CONTACT_EMAIL} and reply to you.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">2. Server Logs, Spam Protection &amp; Essential Storage</h2>
          <p>
            Our hosting infrastructure may record standard technical request logs (IP address, user agent, timestamps) for security and uptime. Contact form submissions use a one-way cryptographic hash of the requester IP address solely for temporary rate-limiting and abuse prevention; raw contact messages are not stored in a user database.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">3. Analytics, Advertising &amp; Consent</h2>
          <p>
            When Google Analytics, Google Ads conversion measurement, or Google AdSense is enabled with valid publisher configuration and consent controls, Google and its partners may use cookies or local identifiers in accordance with applicable regional consent choices (including EEA, UK, and Switzerland Consent Mode signals). You can review or adjust advertising preferences via Google Ads Settings or your browser settings. No third-party advertisements are displayed unless publisher review and consent requirements are active.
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
