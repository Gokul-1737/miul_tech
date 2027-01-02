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
 * - Original editorial content (verified AI tool profiles linking to official URLs,
 *   complete prompts, verified GitHub repositories, multi-section guides, and hosted PDF
 *   documents) stays indexable when required content fields are complete and verified.
 * - Any entry flagged with `isSampleData: true` is excluded from sitemap.xml and marked
 *   noindex until reviewed against upstream sources.
 * - Legacy `/pdf-tools/[slug]` pages are superseded by `/documents` and marked noindex.
 */
export function isToolIndexable(tool: AITool): boolean {
  return Boolean(
    !tool.isSampleData &&
      tool.slug &&
      tool.websiteUrl &&
      tool.overview.trim().length > 0 &&
      tool.features.length > 0,
  );
}

export function isPromptIndexable(prompt: PromptItem): boolean {
  return Boolean(
    !prompt.isSampleData &&
      prompt.slug &&
      prompt.promptText.trim().length > 0 &&
      prompt.instructions.length > 0,
  );
}

export function isGuideIndexable(guide: GuideArticle): boolean {
  return Boolean(
    !guide.isSampleData &&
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
