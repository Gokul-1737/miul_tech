"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Download, Eye, FileText, Share2 } from "lucide-react";
import type { StoredDocumentItem } from "@/types/directory";
import { formatFileSize } from "@/lib/document-vault";
import { trackDocumentDownload } from "@/lib/analytics";
import { buildAbsoluteUrl } from "@/lib/site";

interface DocumentCardProps {
  doc: StoredDocumentItem;
  onView?: (doc: StoredDocumentItem) => void;
}

export function DocumentCard({ doc, onView }: DocumentCardProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const isPdf = doc.format === "PDF";

  function showStatus(msg: string) {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 2200);
  }

  async function handleShare() {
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
            showStatus("Shared");
            return;
          }
        }

        await navigator.share({
          title: doc.title,
          text: doc.description,
          url: fullUrl,
        });
        showStatus("Shared");
        return;
      }

      await navigator.clipboard.writeText(fullUrl);
      showStatus("Link copied");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      try {
        await navigator.clipboard.writeText(fullUrl);
        showStatus("Link copied");
      } catch {
        showStatus("Copy failed");
      }
    }
  }

  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-5 transition-colors hover:border-[#CBD5E1]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-semibold ${
              isPdf
                ? "bg-[#FEF2F2] text-[#991B1B]"
                : "bg-[#EFF6FF] text-[#1D4ED8]"
            }`}
          >
            <FileText className="size-3.5" aria-hidden="true" />
            {doc.format}
          </span>

          <span className="rounded border border-[#E5E7EB] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
            {doc.category}
          </span>
        </div>

        <h3 className="mt-3 text-base font-semibold text-[#111827] text-balance">
          {onView ? (
            <button
              type="button"
              onClick={() => onView(doc)}
              className="text-left hover:text-[#2563EB] transition-colors"
            >
              {doc.title}
            </button>
          ) : (
            <Link
              href={`/documents?view=${encodeURIComponent(doc.id)}`}
              className="hover:text-[#2563EB] transition-colors"
            >
              {doc.title}
            </Link>
          )}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#64748B] text-pretty">
          {doc.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B] tabular-nums">
          <span className="max-w-[180px] truncate font-mono text-[11px] text-[#475569]">
            {doc.fileName}
          </span>
          <span>·</span>
          <span>{formatFileSize(doc.sizeBytes)}</span>
          <span>·</span>
          <time dateTime={doc.addedAt}>{doc.addedAt}</time>
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#E5E7EB] space-y-2">
        {statusMessage && (
          <p
            aria-live="polite"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16A34A]"
          >
            <Check className="size-3.5" aria-hidden="true" />
            <span>{statusMessage}</span>
          </p>
        )}

        <div className="flex items-center gap-2">
          {onView ? (
            <button
              type="button"
              onClick={() => onView(doc)}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 text-xs sm:text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#F1F5F9]"
            >
              <Eye className="size-3.5 text-[#64748B]" aria-hidden="true" />
              <span>View</span>
            </button>
          ) : (
            <Link
              href={`/documents?view=${encodeURIComponent(doc.id)}`}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 text-xs sm:text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#F1F5F9]"
            >
              <Eye className="size-3.5 text-[#64748B]" aria-hidden="true" />
              <span>View</span>
            </Link>
          )}

          {doc.publicUrl && (
            <a
              href={doc.publicUrl}
              download={doc.fileName}
              onClick={() => {
                trackDocumentDownload(doc);
                showStatus("Downloaded");
              }}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#2563EB] px-3 text-xs sm:text-[13px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Download className="size-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${doc.title}`}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#111827]"
          >
            <Share2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
