import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdSlot } from "@/components/ui/AdSlot";
import { DocumentsLibraryClient } from "@/components/directory/DocumentsLibraryClient";

export const metadata: Metadata = {
  title: "Documents",
  description:
    "View PDF reference documents directly in your browser, download copies, and share them easily.",
};

function DocumentsFallback() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div key={idx} className="h-52 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5" />
      ))}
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

      <div className="mt-8">
        <Suspense fallback={<DocumentsFallback />}>
          <DocumentsLibraryClient />
        </Suspense>
      </div>

      <AdSlot slotId="documents-library-bottom" />
    </div>
  );
}
