import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, GitFork, MinusCircle, Scale, Star } from "lucide-react";
import { GITHUB_REPOS, getRepoBySlug } from "@/data/github-repos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { ShareButton } from "@/components/ui/ShareButton";
import { RepoCard } from "@/components/cards/RepoCard";
import { AdSlot } from "@/components/ui/AdSlot";
import { createPageMetadata } from "@/lib/site";
import { isRepoIndexable } from "@/lib/indexing";

export function generateStaticParams() {
  return GITHUB_REPOS.map((repo) => ({ slug: repo.slug }));
}

export async function generateMetadata(
  props: PageProps<"/github/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const repo = getRepoBySlug(slug);
  if (!repo) {
    return {
      title: "Repository Not Found",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: `${repo.owner}/${repo.name} — Open Source Resource`,
    description: repo.shortDescription,
    path: `/github/${repo.slug}`,
    index: isRepoIndexable(repo),
    follow: true,
  });
}

export default async function GitHubDetailPage(
  props: PageProps<"/github/[slug]">,
) {
  const { slug } = await props.params;
  const repo = getRepoBySlug(slug);

  if (!repo) {
    notFound();
  }

  const relatedRepos = repo.relatedSlugs
    .map((relSlug) => getRepoBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "GitHub Resources", href: "/github" },
          { label: `${repo.owner}/${repo.name}` },
        ]}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8 space-y-8">
          <header className="border-b border-[#E5E7EB] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#111827]">
                {repo.language}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 font-medium text-[#111827]">
                <Scale className="size-3.5 text-[#64748B]" aria-hidden="true" />
                {repo.license}
              </span>
              {repo.topics.map((topic) => (
                <span key={topic} className="rounded bg-[#F8FAFC] px-2 py-1 text-[#64748B]">
                  {topic}
                </span>
              ))}
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl text-balance">
              {repo.owner}/{repo.name}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-[#64748B] text-pretty">
              {repo.shortDescription}
            </p>
          </header>

          {repo.isSampleData && (
            <SampleDataNotice context="Star counts, forks, and update markers below are labeled sample snapshots rather than live GitHub API pulls. Inspect the upstream repository directly for current release status and license text." />
          )}

          <ShareButton
            title={`${repo.owner}/${repo.name}`}
            text={repo.shortDescription}
            path={`/github/${repo.slug}`}
            variant="bar"
          />

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Project Overview</h2>
            <p className="max-w-[68ch] text-[15px] sm:text-base leading-relaxed text-[#334155] text-pretty">
              {repo.overview}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Technical Highlights</h2>
            <ul className="space-y-2.5 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5">
              {repo.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#111827]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#111827]">Common Use Cases</h2>
            <ul className="space-y-2.5">
              {repo.useCases.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#84CC16]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <h2 className="text-base font-semibold text-[#111827]">Strengths</h2>
              <ul className="mt-3 space-y-2.5">
                {repo.advantages.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#334155]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <h2 className="text-base font-semibold text-[#111827]">Considerations</h2>
              <ul className="mt-3 space-y-2.5">
                {repo.limitations.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#334155]">
                    <MinusCircle className="mt-0.5 size-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-[#111827]">Questions</h2>
            <FaqAccordion items={repo.faqs} />
          </section>

          <AdSlot slotId="github-detail-bottom" />
        </article>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5 lg:sticky lg:top-24">
            <h2 className="text-sm font-semibold text-[#111827]">
              Repository Metadata
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
              External open-source project. Always inspect repository code and LICENSE files before production use.
            </p>

            <a
              href={repo.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>Open Official GitHub</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <dl className="mt-5 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">Language</dt>
                <dd className="font-medium text-[#111827]">{repo.language}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">License</dt>
                <dd className="font-medium text-[#111827]">{repo.license}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="inline-flex items-center gap-1 text-[#64748B]">
                  <Star className="size-3.5" aria-hidden="true" /> Stars
                </dt>
                <dd className="font-medium text-[#111827] tabular-nums">{repo.sampleStars}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="inline-flex items-center gap-1 text-[#64748B]">
                  <GitFork className="size-3.5" aria-hidden="true" /> Forks
                </dt>
                <dd className="font-medium text-[#111827] tabular-nums">{repo.sampleForks}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#64748B]">Updated</dt>
                <dd className="font-medium text-[#111827]">{repo.sampleUpdatedAt}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {relatedRepos.length > 0 && (
        <section className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="text-xl font-semibold text-[#111827]">Related Repositories</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedRepos.map((rel) => (
              <RepoCard key={rel.slug} repo={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
