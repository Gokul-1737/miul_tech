import type { MetadataRoute } from "next";
import { AI_TOOLS } from "@/data/ai-tools";
import { PROMPTS } from "@/data/prompts";
import { GITHUB_REPOS } from "@/data/github-repos";
import { PDF_TOOLS } from "@/data/pdf-tools";
import { GUIDES } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://miultech.example";

  const staticRoutes = [
    "",
    "/ai-tools",
    "/prompts",
    "/github",
    "/pdf-tools",
    "/guides",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/cookie-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const dynamicRoutes = [
    ...AI_TOOLS.map((t) => `/ai-tools/${t.slug}`),
    ...PROMPTS.map((p) => `/prompts/${p.slug}`),
    ...GITHUB_REPOS.map((r) => `/github/${r.slug}`),
    ...PDF_TOOLS.map((pdf) => `/pdf-tools/${pdf.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
