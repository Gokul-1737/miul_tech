"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Code2, FileText, Search, Sparkles, Terminal, BookOpen, X } from "lucide-react";
import { AI_TOOLS } from "@/data/ai-tools";
import { PROMPTS } from "@/data/prompts";
import { GITHUB_REPOS } from "@/data/github-repos";
import { PUBLIC_DOCUMENTS } from "@/data/stored-documents";
import { GUIDES } from "@/data/guides";
import { trapDialogFocus } from "@/lib/focus-trap";

interface GlobalSearchDialogProps {
  open: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

interface SearchHit {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  group: "AI Tools" | "Prompts" | "GitHub" | "Documents" | "Guides";
}

export function GlobalSearchDialog({
  open,
  onClose,
  triggerRef,
}: GlobalSearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const triggerEl = triggerRef?.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      trapDialogFocus(dialogRef.current, e);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerEl?.focus();
    };
  }, [open, onClose, triggerRef]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    const hits: SearchHit[] = [];

    for (const tool of AI_TOOLS) {
      if (
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `tool-${tool.slug}`,
          title: tool.name,
          subtitle: `${tool.category} · ${tool.sourceStatus}`,
          href: `/ai-tools/${tool.slug}`,
          group: "AI Tools",
        });
      }
    }

    for (const prompt of PROMPTS) {
      if (
        !q ||
        prompt.title.toLowerCase().includes(q) ||
        prompt.category.toLowerCase().includes(q) ||
        prompt.platform.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `prompt-${prompt.slug}`,
          title: prompt.title,
          subtitle: `${prompt.category} · ${prompt.platform}`,
          href: `/prompts/${prompt.slug}`,
          group: "Prompts",
        });
      }
    }

    for (const repo of GITHUB_REPOS) {
      if (
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.owner.toLowerCase().includes(q) ||
        repo.shortDescription.toLowerCase().includes(q) ||
        repo.topics.some((t) => t.toLowerCase().includes(q))
      ) {
        hits.push({
          id: `repo-${repo.slug}`,
          title: `${repo.owner}/${repo.name}`,
          subtitle: `${repo.language} · ${repo.license}`,
          href: `/github/${repo.slug}`,
          group: "GitHub",
        });
      }
    }

    for (const doc of PUBLIC_DOCUMENTS) {
      if (
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.fileName.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `doc-${doc.id}`,
          title: doc.title,
          subtitle: `${doc.format} · ${doc.category}`,
          href: `/documents?view=${encodeURIComponent(doc.id)}`,
          group: "Documents",
        });
      }
    }

    for (const guide of GUIDES) {
      if (
        !q ||
        guide.title.toLowerCase().includes(q) ||
        guide.excerpt.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `guide-${guide.slug}`,
          title: guide.title,
          subtitle: `${guide.category} · ${guide.readingTime}`,
          href: `/guides/${guide.slug}`,
          group: "Guides",
        });
      }
    }

    return q ? hits.slice(0, 12) : hits.slice(0, 8);
  }, [query]);

  if (!open) return null;

  function renderIcon(group: SearchHit["group"]) {
    switch (group) {
      case "AI Tools":
        return <Sparkles className="size-4 text-[#2563EB]" aria-hidden="true" />;
      case "Prompts":
        return <Terminal className="size-4 text-[#64748B]" aria-hidden="true" />;
      case "GitHub":
        return <Code2 className="size-4 text-[#111827]" aria-hidden="true" />;
      case "Documents":
        return <FileText className="size-4 text-[#64748B]" aria-hidden="true" />;
      case "Guides":
        return <BookOpen className="size-4 text-[#64748B]" aria-hidden="true" />;
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111827]/35 px-4 pt-14 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="global-search-label"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[#E5E7EB] bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[#E5E7EB] px-3.5 py-2">
          <Search className="size-4 shrink-0 text-[#64748B]" aria-hidden="true" />
          <label id="global-search-label" htmlFor="global-search-input" className="sr-only">
            Search AI tools, prompts, GitHub repositories, documents, and guides
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI tools, prompts, repos, documents..."
            className="min-h-11 w-full bg-transparent text-sm sm:text-[15px] text-[#111827] placeholder:text-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#111827] transition-colors"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-medium text-[#111827]">
                No matches for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Try searching for writing, coding, Ollama, Merge PDF, or a prompt topic.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#F1F5F9]">
              {results.map((hit) => (
                <li key={hit.id}>
                  <Link
                    href={hit.href}
                    onClick={onClose}
                    className="flex min-h-11 items-center justify-between gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#F8FAFC]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F8FAFC]">
                        {renderIcon(hit.group)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#111827]">
                          {hit.title}
                        </p>
                        <p className="truncate text-xs text-[#64748B]">
                          {hit.group} · {hit.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#64748B]">
          <span>Press Esc to close</span>
          <Link
            href={`/ai-tools${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`}
            onClick={onClose}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Browse full directory
          </Link>
        </div>
      </div>
    </div>
  );
}
