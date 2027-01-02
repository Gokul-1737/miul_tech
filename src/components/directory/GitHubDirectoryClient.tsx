"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { GITHUB_REPOS } from "@/data/github-repos";
import type { GitHubRepo } from "@/types/directory";
import { SearchInput } from "@/components/ui/SearchInput";
import { RepoCard } from "@/components/cards/RepoCard";

const LANGUAGES: Array<"All" | GitHubRepo["language"]> = [
  "All",
  "Python",
  "TypeScript",
  "Svelte",
  "Go",
  "Rust",
];

const ALL_TOPICS = Array.from(
  new Set(GITHUB_REPOS.flatMap((repo) => repo.topics)),
).sort();

export function GitHubDirectoryClient() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<"All" | GitHubRepo["language"]>("All");
  const [topic, setTopic] = useState<string>("All");

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GITHUB_REPOS.filter((repo) => {
      if (language !== "All" && repo.language !== language) return false;
      if (topic !== "All" && !repo.topics.includes(topic)) return false;
      if (q) {
        const hay = `${repo.owner}/${repo.name} ${repo.shortDescription} ${repo.topics.join(" ")} ${repo.license}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, language, topic]);

  function resetFilters() {
    setQuery("");
    setLanguage("All");
    setTopic("All");
  }

  const hasFilters = query !== "" || language !== "All" || topic !== "All";

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex-1">
            <SearchInput
              id="github-search"
              value={query}
              onChange={setQuery}
              placeholder="Search repositories, owners, licenses, or topics..."
              label="Search GitHub repositories"
            />
          </div>
          <div className="sm:w-52">
            <label htmlFor="topic-filter" className="sr-only">
              Filter by topic
            </label>
            <select
              id="topic-filter"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">Topic: All</option>
              {ALL_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by programming language">
          {LANGUAGES.map((lang) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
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
                <span>{lang === "All" ? "All Languages" : lang}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#64748B]">
        <p className="tabular-nums">
          Showing <span className="font-medium text-[#111827]">{filteredRepos.length}</span>{" "}
          {filteredRepos.length === 1 ? "repository" : "repositories"}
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

      {filteredRepos.length === 0 ? (
        <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-12 text-center">
          <p className="text-base font-medium text-[#111827]">
            No repositories matched your filters
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Try selecting a different programming language or clearing your query.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8]"
          >
            Show all repositories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) => (
            <RepoCard key={repo.slug} repo={repo} />
          ))}
        </div>
      )}
    </div>
  );
}
