"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { AI_TOOLS, TOOL_CATEGORIES } from "@/data/ai-tools";
import type { SourceStatus, ToolCategory } from "@/types/directory";
import { SearchInput } from "@/components/ui/SearchInput";
import { Pagination } from "@/components/ui/Pagination";
import { ToolCard } from "@/components/cards/ToolCard";

const ITEMS_PER_PAGE = 6;

const SOURCE_OPTIONS: Array<"All" | SourceStatus> = [
  "All",
  "Open Source",
  "Open Weights",
  "Proprietary",
];

type SortOption = "featured" | "name" | "updated";

function ToolsUrlSync({
  onSync,
}: {
  onSync: (query: string, categoryParam: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const prevSearchKeyRef = useRef("");

  useEffect(() => {
    if (searchKey === prevSearchKeyRef.current) return;
    prevSearchKeyRef.current = searchKey;
    onSync(searchParams.get("q") ?? "", searchParams.get("category"));
  }, [searchKey, searchParams, onSync]);

  return null;
}

export function ToolsDirectoryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ToolCategory>("All");
  const [sourceStatus, setSourceStatus] = useState<"All" | SourceStatus>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [currentPage, setCurrentPage] = useState(1);

  const handleUrlSync = useCallback(
    (nextQ: string, nextCat: string | null) => {
      setQuery(nextQ);
      setCategory(
        nextCat && TOOL_CATEGORIES.some((c) => c.name === nextCat)
          ? (nextCat as ToolCategory)
          : "All",
      );
      setCurrentPage(1);
    },
    [],
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matched = AI_TOOLS.filter((tool) => {
      if (category !== "All" && tool.category !== category) return false;
      if (sourceStatus !== "All" && tool.sourceStatus !== sourceStatus) return false;
      if (q) {
        const hay = `${tool.name} ${tool.category} ${tool.shortDescription} ${tool.tagline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "updated") return b.updatedAt.localeCompare(a.updatedAt);
      return a.editorialOrder - b.editorialOrder;
    });
  }, [query, category, sourceStatus, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredTools.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedTools = filteredTools.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  function resetFilters() {
    setQuery("");
    setCategory("All");
    setSourceStatus("All");
    setSortBy("featured");
    setCurrentPage(1);
  }

  const hasActiveFilters =
    query !== "" || category !== "All" || sourceStatus !== "All";

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <ToolsUrlSync onSync={handleUrlSync} />
      </Suspense>
      {/* Search & Controls */}
      <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex-1">
            <SearchInput
              id="tools-search"
              value={query}
              onChange={(val) => {
                setQuery(val);
                setCurrentPage(1);
              }}
              placeholder="Search tools by name, category, or workflow..."
              label="Search AI tools"
            />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:w-auto">
            <div>
              <label htmlFor="source-filter" className="sr-only">
                Filter by open-source status
              </label>
              <select
                id="source-filter"
                value={sourceStatus}
                onChange={(e) => {
                  setSourceStatus(e.target.value as "All" | SourceStatus);
                  setCurrentPage(1);
                }}
                className="min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
              >
                {SOURCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === "All" ? "Source: All" : opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sort-tools" className="sr-only">
                Sort AI tools
              </label>
              <select
                id="sort-tools"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setCurrentPage(1);
                }}
                className="min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="name">Sort: Name (A–Z)</option>
                <option value="updated">Sort: Recently Reviewed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setCurrentPage(1);
            }}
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
            <span>All Categories</span>
          </button>
          {TOOL_CATEGORIES.map((cat) => {
            const active = category === cat.name;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategory(cat.name);
                  setCurrentPage(1);
                }}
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
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#64748B]">
        <p className="tabular-nums">
          Showing <span className="font-medium text-[#111827]">{paginatedTools.length}</span> of{" "}
          <span className="font-medium text-[#111827]">{filteredTools.length}</span> tools
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2.5 text-xs sm:text-sm font-medium text-[#2563EB] hover:bg-[#EFF6FF] transition-colors"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Directory Grid */}
      {paginatedTools.length === 0 ? (
        <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-12 text-center">
          <p className="text-base font-medium text-[#111827]">
            No AI tools matched your filters
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Clear your search query or broaden category and source filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors"
          >
            Show all tools
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {paginatedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} linkMode="details-first" />
          ))}
        </div>
      )}

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </div>
  );
}
