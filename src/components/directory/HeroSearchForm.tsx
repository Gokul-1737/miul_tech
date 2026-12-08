"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function HeroSearchForm() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/ai-tools");
      return;
    }
    router.push(`/ai-tools?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search miul_tech directory"
      className="mt-7 flex w-full max-w-2xl flex-col gap-2.5 sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <label htmlFor="hero-search-input" className="sr-only">
          Search AI tools, prompts and resources
        </label>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#64748B]"
          aria-hidden="true"
        />
        <input
          id="hero-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search AI tools, prompts and resources..."
          className="min-h-12 w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm sm:text-[15px] text-[#111827] placeholder:text-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#111827] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1F2937]"
      >
        Search
      </button>
    </form>
  );
}
