"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  Share2,
  X,
} from "lucide-react";
import { PUBLIC_DOCUMENTS } from "@/data/stored-documents";
import { formatFileSize } from "@/lib/document-vault";
import { trackDocumentDownload } from "@/lib/analytics";
import { buildAbsoluteUrl } from "@/lib/site";
import type { StoredDocumentItem } from "@/types/directory";
import { SearchInput } from "@/components/ui/SearchInput";
import { DocumentCard } from "@/components/cards/DocumentCard";
import { trapDialogFocus } from "@/lib/focus-trap";

const CATEGORIES = Array.from(
  new Set(PUBLIC_DOCUMENTS.map((doc) => doc.category)),
);

function DocumentViewSync({
  onSync,
}: {
  onSync: (viewId: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const viewId = searchParams.get("view");
  const prevViewIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (viewId === prevViewIdRef.current) return;
    prevViewIdRef.current = viewId;
    onSync(viewId);
  }, [viewId, onSync]);

  return null;
}

export function DocumentsLibraryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [activeDoc, setActiveDoc] = useState<StoredDocumentItem | null>(null);

  const handleViewSync = useCallback((viewId: string | null) => {
    setActiveDoc(
      viewId ? (PUBLIC_DOCUMENTS.find((doc) => doc.id === viewId) ?? null) : null,
    );
  }, []);
  const [modalShareStatus, setModalShareStatus] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeDoc) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setActiveDoc(null);
        return;
      }
      trapDialogFocus(dialogRef.current, e);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocused?.focus();
    };
  }, [activeDoc]);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLIC_DOCUMENTS.filter((doc) => {
      if (category !== "All" && doc.category !== category) return false;
      if (q) {
        const hay = `${doc.title} ${doc.fileName} ${doc.category} ${doc.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, category]);

  function resetFilters() {
    setQuery("");
    setCategory("All");
  }

  async function handleModalShare(doc: StoredDocumentItem) {
    if (!doc.publicUrl) return;
    const fullUrl = buildAbsoluteUrl(doc.publicUrl);

    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        const res = await fetch(doc.publicUrl);
        if (res.ok) {
          const blob = await res.blob();
          const file = new File([blob], doc.fileName, { type: doc.mimeType });
          if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: doc.title,
              text: doc.description,
            });
            setModalShareStatus("Shared");
            window.setTimeout(() => setModalShareStatus(null), 2000);
            return;
          }
        }
        await navigator.share({
          title: doc.title,
          text: doc.description,
          url: fullUrl,
        });
        setModalShareStatus("Shared");
        window.setTimeout(() => setModalShareStatus(null), 2000);
        return;
      }

      await navigator.clipboard.writeText(fullUrl);
      setModalShareStatus("Link copied");
      window.setTimeout(() => setModalShareStatus(null), 2000);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(fullUrl);
        setModalShareStatus("Link copied");
        window.setTimeout(() => setModalShareStatus(null), 2000);
      } catch {
        setModalShareStatus(null);
      }
    }
  }

  const hasFilters = query !== "" || category !== "All";

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <DocumentViewSync onSync={handleViewSync} />
      </Suspense>
      {/* Search & Category Filter */}
      <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <SearchInput
          id="documents-search"
          value={query}
          onChange={setQuery}
          placeholder="Search documents by title, filename, or topic..."
          label="Search documents"
        />

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter documents by category">
          <button
            type="button"
            onClick={() => setCategory("All")}
            aria-pressed={category === "All"}
            className={`inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-md border px-3 text-xs sm:text-[13px] font-medium transition-colors ${
              category === "All"
                ? "border-[#84CC16] bg-[#ECFCCB] text-[#365314]"
                : "border-[#E5E7EB] bg-white text-[#64748B] hover:text-[#111827]"
            }`}
          >
            {category === "All" && (
              <span className="size-1.5 rounded-full bg-[#84CC16]" aria-hidden="true" />
            )}
            <span>All Documents</span>
          </button>

          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-md border px-3 text-xs sm:text-[13px] font-medium transition-colors ${
                  active
                    ? "border-[#84CC16] bg-[#ECFCCB] text-[#365314]"
                    : "border-[#E5E7EB] bg-white text-[#64748B] hover:text-[#111827]"
                }`}
              >
                {active && (
                  <span className="size-1.5 rounded-full bg-[#84CC16]" aria-hidden="true" />
                )}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Count & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#64748B]">
        <p className="tabular-nums">
          Showing <span className="font-medium text-[#111827]">{filteredDocs.length}</span>{" "}
          {filteredDocs.length === 1 ? "document" : "documents"}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2.5 text-xs sm:text-sm font-medium text-[#2563EB] hover:bg-[#EFF6FF]"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Document Cards Grid */}
      {filteredDocs.length === 0 ? (
        <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-12 text-center">
          <p className="text-base font-medium text-[#111827]">
            No documents matched your search
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8]"
          >
            Show all documents
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} onView={setActiveDoc} />
          ))}
        </div>
      )}

      {/* Inline PDF Viewer Modal */}
      {activeDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-viewer-title"
          onClick={() => setActiveDoc(null)}
        >
          <div
            ref={dialogRef}
            className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 sm:px-5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1 rounded bg-[#FEF2F2] px-2 py-0.5 font-semibold text-[#991B1B]">
                    <FileText className="size-3" aria-hidden="true" />
                    {activeDoc.format}
                  </span>
                  <span className="tabular-nums">{formatFileSize(activeDoc.sizeBytes)}</span>
                </div>
                <h2
                  id="doc-viewer-title"
                  className="mt-1 truncate text-base sm:text-lg font-semibold text-[#111827]"
                >
                  {activeDoc.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close document viewer"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F1F5F9]"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-white px-4 py-2.5 sm:px-5">
              <div className="flex flex-wrap items-center gap-2">
                {activeDoc.publicUrl && (
                  <a
                    href={activeDoc.publicUrl}
                    download={activeDoc.fileName}
                    onClick={() => trackDocumentDownload(activeDoc)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-[#2563EB] px-3.5 text-xs sm:text-[13px] font-medium text-white hover:bg-[#1D4ED8] transition-colors"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => handleModalShare(activeDoc)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3.5 text-xs sm:text-[13px] font-medium text-[#111827] hover:bg-[#F8FAFC] transition-colors"
                >
                  <Share2 className="size-3.5 text-[#64748B]" aria-hidden="true" />
                  <span>Share</span>
                </button>

                {activeDoc.publicUrl && (
                  <a
                    href={activeDoc.publicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3.5 text-xs sm:text-[13px] font-medium text-[#111827] hover:bg-[#F8FAFC] transition-colors"
                  >
                    <ExternalLink className="size-3.5 text-[#64748B]" aria-hidden="true" />
                    <span>Open tab</span>
                  </a>
                )}
              </div>

              {modalShareStatus && (
                <p
                  aria-live="polite"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#16A34A]"
                >
                  <Check className="size-3.5" aria-hidden="true" />
                  <span>{modalShareStatus}</span>
                </p>
              )}
            </div>

            {/* Viewer Content */}
            <div
              tabIndex={0}
              aria-label={`${activeDoc.title} preview`}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:-outline-offset-2"
            >
              {activeDoc.publicUrl && activeDoc.format === "PDF" && (
                <iframe
                  src={activeDoc.publicUrl}
                  title={activeDoc.title}
                  className="h-[48dvh] sm:h-[58dvh] w-full rounded-md border border-[#E5E7EB] bg-[#F8FAFC]"
                />
              )}

              {activeDoc.previewPoints && activeDoc.previewPoints.length > 0 && (
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                    Document Summary
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm leading-relaxed text-[#334155]">
                    {activeDoc.previewPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
