import Link from "next/link";
import { ArrowUpRight, GitFork, Scale, Star } from "lucide-react";
import type { GitHubRepo } from "@/types/directory";
import { ShareButton } from "@/components/ui/ShareButton";

const LANGUAGE_DOT: Record<GitHubRepo["language"], string> = {
  Python: "bg-[#2563EB]",
  TypeScript: "bg-[#111827]",
  Rust: "bg-[#64748B]",
  Go: "bg-[#84CC16]",
  Svelte: "bg-[#2563EB]",
};

export function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-5 transition-colors hover:border-[#CBD5E1]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-mono text-[#64748B] truncate">
              {repo.owner} /
            </p>
            <h3 className="text-base font-semibold text-[#111827] truncate">
              <Link
                href={`/github/${repo.slug}`}
                className="hover:text-[#2563EB] transition-colors"
              >
                {repo.name}
              </Link>
            </h3>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2 py-0.5 text-xs font-medium text-[#111827]">
            <span
              className={`size-2 rounded-full ${LANGUAGE_DOT[repo.language]}`}
              aria-hidden="true"
            />
            {repo.language}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#64748B] text-pretty">
          {repo.shortDescription}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {repo.topics.map((topic) => (
            <span
              key={topic}
              className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#475569]"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#E5E7EB]">
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#64748B] tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Star className="size-3.5 text-[#64748B]" aria-hidden="true" />
            <span>{repo.stars}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <GitFork className="size-3.5 text-[#64748B]" aria-hidden="true" />
            <span>{repo.forks}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Scale className="size-3.5 text-[#64748B]" aria-hidden="true" />
            <span>{repo.license}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-[#64748B]">{repo.updatedAt}</span>
          <div className="flex items-center gap-1.5">
            <Link
              href={`/github/${repo.slug}`}
              className="inline-flex min-h-11 items-center rounded-md border border-[#E5E7EB] px-3 text-xs font-medium text-[#111827] transition-colors hover:bg-[#F8FAFC]"
            >
              Details
            </Link>
            <a
              href={repo.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${repo.owner}/${repo.name} on GitHub`}
              className="inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 text-xs font-medium text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <ShareButton
              title={`${repo.owner}/${repo.name}`}
              text={repo.shortDescription}
              path={`/github/${repo.slug}`}
              variant="icon"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
