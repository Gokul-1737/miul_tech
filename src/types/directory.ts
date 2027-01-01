export type SourceStatus = "Open Source" | "Proprietary" | "Open Weights";

export type ToolCategory =
  | "AI Writing"
  | "AI Image"
  | "AI Video"
  | "AI Coding"
  | "AI Research"
  | "AI Productivity";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AITool {
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  category: ToolCategory;
  sourceStatus: SourceStatus;
  license: string;
  websiteUrl: string;
  featured: boolean;
  editorialOrder: number;
  updatedAt: string;
  sourceNote?: string;
  accentTint: string;
  monogram: string;
  features: string[];
  bestUseCases: string[];
  advantages: string[];
  limitations: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  isSampleData: boolean;
}

export type PromptCategory =
  | "Writing"
  | "Coding"
  | "Research"
  | "Productivity"
  | "Marketing";

export type PromptPlatform = "ChatGPT" | "Claude" | "Gemini" | "Universal";

export interface PromptItem {
  slug: string;
  title: string;
  shortDescription: string;
  coverImage: string;
  coverAlt: string;
  category: PromptCategory;
  platform: PromptPlatform;
  promptText: string;
  exampleInput: string;
  exampleOutput: string;
  instructions: string[];
  tags: string[];
  popular: boolean;
  relatedSlugs: string[];
  isSampleData: boolean;
}

export interface GitHubRepo {
  slug: string;
  name: string;
  owner: string;
  shortDescription: string;
  overview: string;
  language: "Python" | "TypeScript" | "Rust" | "Go" | "Svelte";
  topics: string[];
  license: string;
  stars: string;
  forks: string;
  updatedAt: string;
  reviewedAt: string;
  sourceNote: string;
  repoUrl: string;
  featured: boolean;
  highlights: string[];
  useCases: string[];
  advantages: string[];
  limitations: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  isSampleData: boolean;
}

export type PdfTaskCategory =
  | "Merge PDF"
  | "Split PDF"
  | "Compress PDF"
  | "PDF to Word"
  | "PDF to Image"
  | "Images to PDF"
  | "Rotate PDF"
  | "Extract Pages";

export interface PdfToolItem {
  slug: string;
  name: string;
  taskCategory: PdfTaskCategory;
  shortDescription: string;
  overview: string;
  processingMode: "Browser-local" | "Cloud upload" | "Desktop & Web";
  websiteUrl: string;
  features: string[];
  pros: string[];
  cons: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  isSampleData: boolean;
}

export type DocumentFormat = "PDF" | "Word";

export interface StoredDocumentItem {
  id: string;
  title: string;
  description: string;
  fileName: string;
  format: DocumentFormat;
  mimeType: string;
  sizeBytes: number;
  category: string;
  addedAt: string;
  source: "public" | "local";
  publicUrl?: string;
  previewPoints?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  author: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  keyTakeaways: string[];
  isSampleData: boolean;
}
