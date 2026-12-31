import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  FileText,
  Image as ImageIcon,
  Layers,
  PenLine,
  Search,
  Video,
} from "lucide-react";
import { AI_TOOLS, TOOL_CATEGORIES } from "@/data/ai-tools";
import { PROMPTS } from "@/data/prompts";
import { GITHUB_REPOS } from "@/data/github-repos";
import { PUBLIC_DOCUMENTS } from "@/data/stored-documents";
import { GUIDES } from "@/data/guides";
import { HeroSearchForm } from "@/components/directory/HeroSearchForm";
import { ToolCard } from "@/components/cards/ToolCard";
import { PromptCard } from "@/components/cards/PromptCard";
import { RepoCard } from "@/components/cards/RepoCard";
import { DocumentCard } from "@/components/cards/DocumentCard";
import { GuideCard } from "@/components/cards/GuideCard";
import { AdSlot } from "@/components/ui/AdSlot";
import { SampleDataNotice } from "@/components/ui/SampleDataNotice";
import { buildAbsoluteUrl, createPageMetadata } from "@/lib/site";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = createPageMetadata({
  title: {
    absolute: "miul_tech — Minimalist AI Tools, Prompts & Open-Source Directory",
  },
  description:
    "Explore useful AI platforms, discover practical prompts, browse open-source GitHub repositories, and read curated reference documents.",
  path: "/",
});

const CATEGORY_ICON_MAP = {
  "AI Writing": PenLine,
  "AI Image": ImageIcon,
  "AI Video": Video,
  "AI Coding": Code2,
  "AI Research": Search,
  "AI Productivity": Layers,
} as const;

export default function HomePage() {
  const featuredTools = AI_TOOLS.filter((tool) => tool.featured).slice(0, 6);
  const popularPrompts = PROMPTS.filter((prompt) => prompt.popular).slice(0, 4);
  const featuredRepos = GITHUB_REPOS.filter((repo) => repo.featured).slice(0, 4);
  const featuredDocuments = PUBLIC_DOCUMENTS.slice(0, 3);
  const latestGuides = GUIDES.slice(0, 4);
  const siteRootUrl = buildAbsoluteUrl("/");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "miul_tech",
        url: siteRootUrl,
        logo: buildAbsoluteUrl("/miul%20Logo%20Maroon.svg"),
        email: CONTACT_EMAIL,
      },
      {
        "@type": "WebSite",
        name: "miul_tech",
        url: siteRootUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${buildAbsoluteUrl("/ai-tools")}?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero Section */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span className="size-2 rounded-full bg-[#84CC16]" aria-hidden="true" />
              <span>THE AI DISCOVERY PLATFORM</span>
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] leading-[1.12] text-[#111827] sm:text-5xl text-balance">
              Find the right AI tools. Do more with less.
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#64748B] text-pretty">
              Explore useful AI platforms, discover practical prompts, browse open-source projects, and find tools that make your workflow easier.
            </p>

            <HeroSearchForm />

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/ai-tools"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Explore AI Tools</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/prompts"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F8FAFC]"
              >
                Browse Prompts
              </Link>
            </div>

            <div className="mt-8 max-w-2xl">
              <SampleDataNotice context="Initial directory entries and metrics are labeled sample data for UI preview until live editorial verification is completed." />
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Featured AI Tools */}
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111827]">
                Featured AI Tools
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Curated platforms across writing, coding, research, image, video, and productivity.
              </p>
            </div>
            <Link
              href="/ai-tools"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline"
            >
              <span>View all AI tools</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} linkMode="visit-first" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Explore Categories */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111827]">
              Explore Categories
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Browse platforms grouped by primary workflow and task area.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICON_MAP[category.name];
              const count = AI_TOOLS.filter((t) => t.category === category.name).length;

              return (
                <Link
                  key={category.slug}
                  href={`/ai-tools?category=${encodeURIComponent(category.name)}`}
                  className="group flex items-start gap-3.5 rounded-lg border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827] transition-colors group-hover:border-[#CBD5E1] group-hover:bg-white">
                    <Icon className="size-4 text-[#2563EB]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-[15px] font-semibold text-[#111827]">
                        {category.name}
                      </h3>
                      <span className="text-xs font-medium text-[#64748B] tabular-nums">
                        {count} {count === 1 ? "tool" : "tools"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#64748B] text-pretty">
                      {category.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <AdSlot slotId="home-mid-directory" />
      </div>

      {/* Section 3: Popular Prompts */}
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111827]">
                Popular Prompts
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Reusable, copy-ready prompt templates with clear constraints and examples.
              </p>
            </div>
            <Link
              href="/prompts"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline"
            >
              <span>Browse prompt library</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            {popularPrompts.map((prompt) => (
              <PromptCard key={prompt.slug} prompt={prompt} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: GitHub Resources */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111827]">
                GitHub Resources
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Selected open-source developer repositories, local model runners, and document parsers.
              </p>
            </div>
            <Link
              href="/github"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline"
            >
              <span>Explore open-source projects</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            {featuredRepos.map((repo) => (
              <RepoCard key={repo.slug} repo={repo} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Documents */}
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111827]">
                Documents
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                View PDF reference documents directly, download copies, or share them with others.
              </p>
            </div>
            <Link
              href="/documents"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline"
            >
              <span>View all documents</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredDocuments.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-[#64748B]">
            <FileText className="size-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
            <span>
              Curated PDF guides and reference checklists ready to preview, download, and share.
            </span>
          </div>
        </div>
      </section>

      {/* Section 6: Latest Guides */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111827]">
                Latest Guides
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Original practical articles on evaluating tools, structuring prompts, and choosing safer workflows.
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline"
            >
              <span>Read all guides</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {latestGuides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
