"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { PDF_TASK_CATEGORIES, PDF_TOOLS } from "@/data/pdf-tools";
import type { PdfTaskCategory } from "@/types/directory";
import { SearchInput } from "@/components/ui/SearchInput";
import { PdfToolCard } from "@/components/cards/PdfToolCard";

export function PdfDirectoryClient() {
  const [query, setQuery] = useState("");
  const [task, setTask] = useState<"All" | PdfTaskCategory>("All");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PDF_TOOLS.filter((tool) => {
      if (task !== "All" && tool.taskCategory !== task) return false;
      if (q) {
        const hay = `${tool.name} ${tool.taskCategory} ${tool.shortDescription} ${tool.features.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, task]);

  function resetFilters() {
    setQuery("");
    setTask("All");
  }

  const hasFilters = query !== "" || task !== "All";

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <SearchInput
          id="pdf-search"
          value={query}
          onChange={setQuery}
          placeholder="Search PDF workflows (Merge, Split, Compress, Word, Image)..."
          label="Search PDF tools"
        />

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by PDF task">
          <button
            type="button"
            onClick={() => setTask("All")}
            aria-pressed={task === "All"}
            className={`inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-md border px-3 text-xs sm:text-[13px] font-medium transition-colors ${
              task === "All"
                ? "border-[#84CC16] bg-[#ECFCCB] text-[#365314]"
                : "border-[#E5E7EB] bg-white text-[#64748B] hover:text-[#111827]"
            }`}
          >
            {task === "All" && (
              <span className="size-1.5 rounded-full bg-[#84CC16]" aria-hidden="true" />
            )}
            <span>All Workflows</span>
          </button>
          {PDF_TASK_CATEGORIES.map((category) => {
            const active = task === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setTask(category)}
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
                <span>{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#64748B]">
        <p className="tabular-nums">
          Showing <span className="font-medium text-[#111827]">{filteredTools.length}</span>{" "}
          informational {filteredTools.length === 1 ? "listing" : "listings"}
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

      {filteredTools.length === 0 ? (
        <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-12 text-center">
          <p className="text-base font-medium text-[#111827]">
            No PDF utilities matched your search
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8]"
          >
            Show all PDF listings
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <PdfToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
