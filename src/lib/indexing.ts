import type {
  AITool,
  GitHubRepo,
  GuideArticle,
  PromptItem,
  StoredDocumentItem,
} from "@/types/directory";

/**
 * Editorial verification and search-indexing policy.
 *
 * - Original editorial content (AI tool summaries linking to official URLs,
 *   complete prompts, multi-section guides, and hosted PDF documents) stays
 *   indexable as long as required content fields are complete.
 * - GitHub repository detail pages currently display unverified sample metrics
 *   (`sampleStars`, `sampleForks`, `sampleUpdatedAt`) flagged with `isSampleData: true`,
 *   so those detail pages are excluded from sitemap.xml and marked noindex until
 *   backed by verified repository telemetry.
 * - Legacy `/pdf-tools/[slug]` pages are superseded by `/documents` and marked noindex.
 */
export function isToolIndexable(tool: AITool): boolean {
  return Boolean(
    tool.slug &&
      tool.websiteUrl &&
      tool.overview.trim().length > 0 &&
      tool.features.length > 0,
  );
}

export function isPromptIndexable(prompt: PromptItem): boolean {
  return Boolean(
    prompt.slug &&
      prompt.promptText.trim().length > 0 &&
      prompt.instructions.length > 0,
  );
}

export function isGuideIndexable(guide: GuideArticle): boolean {
  return Boolean(
    guide.slug &&
      guide.sections.length > 0 &&
      guide.keyTakeaways.length > 0,
  );
}

export function isRepoIndexable(repo: GitHubRepo): boolean {
  return Boolean(
    !repo.isSampleData &&
      repo.slug &&
      repo.repoUrl &&
      repo.overview.trim().length > 0,
  );
}

export function isDocumentIndexable(doc: StoredDocumentItem): boolean {
  return Boolean(doc.id && doc.source === "public" && doc.publicUrl);
}
