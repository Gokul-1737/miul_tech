"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { PROMPTS } from "@/data/prompts";
import type { PromptCategory, PromptPlatform } from "@/types/directory";
import { SearchInput } from "@/components/ui/SearchInput";
import { PromptCard } from "@/components/cards/PromptCard";

const CATEGORIES: Array<"All" | PromptCategory> = [
  "All",
  "Writing",
  "Coding",
  "Research",
  "Productivity",
  "Marketing",
];

const PLATFORMS: Array<"All" | PromptPlatform> = [
  "All",
  "ChatGPT",
  "Claude",
  "Gemini",
  "Universal",
];

export function PromptsDirectoryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | PromptCategory>("All");
  const [platform, setPlatform] = useState<"All" | PromptPlatform>("All");

  const filteredPrompts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROMPTS.filter((prompt) => {
      if (category !== "All" && prompt.category !== category) return false;
      if (platform !== "All" && prompt.platform !== platform) return false;
      if (q) {
        const hay = `${prompt.title} ${prompt.shortDescription} ${prompt.tags.join(" ")} ${prompt.promptText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, category, platform]);

  function resetFilters() {
    setQuery("");
    setCategory("All");
    setPlatform("All");
  }

  const hasFilters = query !== "" || category !== "All" || platform !== "All";

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex-1">
            <SearchInput
              id="prompts-search"
              value={query}
              onChange={setQuery}
              placeholder="Search prompts by task, tag, or wording..."
              label="Search prompts"
            />
          </div>
          <div className="sm:w-52">
            <label htmlFor="platform-filter" className="sr-only">
              Filter by platform
            </label>
            <select
              id="platform-filter"
              value={platform}
              onChange={(e) => setPlatform(e.target.value as "All" | PromptPlatform)}
              className="min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
            >
              {PLATFORMS.map((plat) => (
                <option key={plat} value={plat}>
                  {plat === "All" ? "Platform: All" : plat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter prompts by category">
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
                <span>{cat === "All" ? "All Categories" : cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#64748B]">
        <p className="tabular-nums">
          Showing <span className="font-medium text-[#111827]">{filteredPrompts.length}</span>{" "}
          {filteredPrompts.length === 1 ? "prompt" : "prompts"}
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

      {filteredPrompts.length === 0 ? (
        <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-12 text-center">
          <p className="text-base font-medium text-[#111827]">
            No prompts matched your search
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Try clearing the platform or category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8]"
          >
            Show all prompts
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrompts.map((prompt) => (
            <PromptCard key={prompt.slug} prompt={prompt} />
          ))}
        </div>
      )}
    </div>
  );
}
