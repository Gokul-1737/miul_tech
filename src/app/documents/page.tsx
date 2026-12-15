import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdSlot } from "@/components/ui/AdSlot";
import { DocumentsLibraryClient } from "@/components/directory/DocumentsLibraryClient";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Documents",
  description:
    "View PDF reference documents directly in your browser, download copies, and share them easily.",
  path: "/documents",
});

function DocumentsFallback() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading documents">
      <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white" />
        <div className="flex flex-wrap items-center gap-2">
          <div className="h-11 sm:h-10 w-32 rounded-md border border-[#E5E7EB] bg-white" />
          <div className="h-11 sm:h-10 w-20 rounded-md border border-[#E5E7EB] bg-white" />
          <div className="h-11 sm:h-10 w-20 rounded-md border border-[#E5E7EB] bg-white" />
          <div className="h-11 sm:h-10 w-20 rounded-md border border-[#E5E7EB] bg-white" />
        </div>
      </div>
      <div className="h-5 w-36 rounded bg-[#F1F5F9]" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="h-60 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5" />
        ))}
      </div>
    </div>
  );
}

export default function DocumentsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Documents" },
        ]}
      />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
          Documents
        </h1>
        <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#64748B] text-pretty">
          Read PDF checklists and reference documents directly, download copies, or share them with others.
        </p>
      </header>

      <section aria-labelledby="documents-directory-heading" className="mt-8">
        <h2 id="documents-directory-heading" className="sr-only">
          Reference documents
        </h2>
        <Suspense fallback={<DocumentsFallback />}>
          <DocumentsLibraryClient />
        </Suspense>
      </section>

      <AdSlot slotId="documents-library-bottom" />
    </div>
  );
}
