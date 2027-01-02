import type { MetadataRoute } from "next";
import { AI_TOOLS } from "@/data/ai-tools";
import { PROMPTS } from "@/data/prompts";
import { GITHUB_REPOS } from "@/data/github-repos";
import { GUIDES } from "@/data/guides";
import { buildAbsoluteUrl } from "@/lib/site";
import {
  isGuideIndexable,
  isPromptIndexable,
  isRepoIndexable,
  isToolIndexable,
} from "@/lib/indexing";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/ai-tools",
    "/prompts",
    "/github",
    "/documents",
    "/guides",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/cookie-policy",
  ].map((route) => ({
    url: buildAbsoluteUrl(route),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const dynamicPaths = [
    ...AI_TOOLS.filter(isToolIndexable).map((t) => `/ai-tools/${t.slug}`),
    ...PROMPTS.filter(isPromptIndexable).map((p) => `/prompts/${p.slug}`),
    ...GITHUB_REPOS.filter(isRepoIndexable).map((r) => `/github/${r.slug}`),
    ...GUIDES.filter(isGuideIndexable).map((g) => `/guides/${g.slug}`),
  ];

  const uniqueDynamicPaths = Array.from(new Set(dynamicPaths));

  const dynamicRoutes = uniqueDynamicPaths.map((route) => ({
    url: buildAbsoluteUrl(route),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
