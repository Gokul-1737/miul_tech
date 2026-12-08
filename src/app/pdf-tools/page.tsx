import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { AdSlot } from "@/components/ui/AdSlot";
import { PdfDirectoryClient } from "@/components/directory/PdfDirectoryClient";

export const metadata: Metadata = {
  title: "PDF Tools & Resources",
  description:
    "Discover informational listings of external online and desktop tools for merging, splitting, compressing, and converting PDF documents.",
};

export default function PdfToolsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "PDF Tools" },
        ]}
      />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
          PDF Tools &amp; Resources
        </h1>
        <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#64748B] text-pretty">
          Discover useful online tools for managing PDF documents.
        </p>
      </header>

      <div className="mt-6">
        <SampleDataNotice context="These are informational directory listings only. miul_tech does not upload, convert, or process your PDF files directly." />
      </div>

      <div className="mt-6">
        <PdfDirectoryClient />
      </div>

      <AdSlot slotId="pdf-tools-directory-bottom" />
    </div>
  );
}
