import type { Metadata } from "next";
import { Mail, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/directory/ContactForm";
import { CopyEmailButton } from "@/components/directory/CopyEmailButton";
import { CONTACT_EMAIL } from "@/lib/contact";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact miul_tech at miultech0512@gmail.com for listing corrections, editorial inquiries, or privacy and removal requests.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <div className="mx-auto max-w-4xl">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
            Contact miul_tech
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#64748B] text-pretty">
            Submit listing corrections, report broken external links, or ask editorial and privacy questions.
          </p>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                <Mail className="size-4 text-[#2563EB]" aria-hidden="true" />
                <h2>Direct Contact Email</h2>
              </div>
              <p className="text-sm leading-relaxed text-[#64748B] text-pretty">
                All contact form submissions go straight to our editorial inbox, or you can email us directly anytime:
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-11 items-center break-all font-mono text-sm font-medium text-[#2563EB] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Write email</span>
                </a>
                <CopyEmailButton email={CONTACT_EMAIL} />
              </div>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                <ShieldCheck className="size-4 text-[#16A34A]" aria-hidden="true" />
                <h2>Listing Updates &amp; Removals</h2>
              </div>
              <p className="text-sm leading-relaxed text-[#64748B] text-pretty">
                Tool maintainers can request updates to descriptions, metadata labels, or official URLs at any time. Please include your official domain email or repository link for verification.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
