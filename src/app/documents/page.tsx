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
        <DocumentsLibraryClient />
      </section>

      <AdSlot slotId="documents-library-bottom" />
    </div>
  );
}
