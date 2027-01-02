import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Cookie Information",
  description:
    "How miul_tech uses essential storage and how third-party advertising cookies work if AdSense is enabled.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Cookie Information" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-7 text-[15px] sm:text-base leading-relaxed text-[#334155]">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl">
            Cookie Information
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Last updated: January 1, 2027
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored in your web browser by websites you visit. They help remember interface preferences, maintain basic security checks, and measure site performance.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">2. How miul_tech Uses Cookies</h2>
          <p>
            By default, miul_tech keeps browsing lightweight and does not require user login cookies to explore tools, prompts, repositories, or guides.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">3. Analytics &amp; Advertising Cookies (When Enabled)</h2>
          <p>
            When Google Analytics, Google Ads conversion measurement, or Google AdSense is enabled via site configuration, Google may use cookies or storage signals to measure campaign performance or deliver relevant ads. In regions requiring consent (such as the EEA, UK, and Switzerland), consent defaults remain denied for non-essential storage until granted through an active consent banner.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-semibold text-[#111827]">4. Managing Preferences</h2>
          <p>
            You can clear or block cookies anytime through your browser settings. For more details, read our{" "}
            <Link href="/privacy-policy" className="font-medium text-[#2563EB] hover:underline">
              Privacy Policy
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="font-medium text-[#2563EB] hover:underline">
              contact us
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
