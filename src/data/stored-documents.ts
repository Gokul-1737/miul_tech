import type { StoredDocumentItem } from "@/types/directory";

export const PUBLIC_DOCUMENTS: StoredDocumentItem[] = [
  {
    id: "pub-ai-tool-evaluation-checklist",
    title: "AI Tool Evaluation Checklist",
    description:
      "Five-point review sheet covering workflow bottlenecks, data retention, export portability, and licensing.",
    fileName: "ai-tool-evaluation-checklist.pdf",
    format: "PDF",
    mimeType: "application/pdf",
    sizeBytes: 1240,
    category: "Guides",
    addedAt: "2026-12-08",
    source: "public",
    publicUrl: "/documents/ai-tool-evaluation-checklist.pdf",
    previewPoints: [
      "1. Define one real weekly bottleneck and test against actual files.",
      "2. Check data retention, privacy terms, and training opt-out controls.",
      "3. Verify export portability (Markdown, JSON, CSV, SVG, or DOCX).",
      "4. Confirm offline or open-weights alternatives for sensitive workflows.",
      "5. Review licensing rules carefully for commercial or team deployment.",
    ],
  },
  {
    id: "pub-prompt-engineering-reference",
    title: "Structured Prompt Quick Reference",
    description:
      "Compact reference PDF for structuring role scope, input markers, output schemas, and negative constraints.",
    fileName: "prompt-engineering-reference.pdf",
    format: "PDF",
    mimeType: "application/pdf",
    sizeBytes: 1225,
    category: "Prompts",
    addedAt: "2026-12-08",
    source: "public",
    publicUrl: "/documents/prompt-engineering-reference.pdf",
    previewPoints: [
      "1. Role and task scope: state who is reviewing and the exact artifact.",
      "2. Explicit input markers: separate instructions from [PASTE_INPUT].",
      "3. Output schema: specify headings, bullet limits, and units.",
      "4. Missing data rule: require 'Not reported in source' over guessing.",
      "5. Negative constraints: ban hype adjectives and filler summaries.",
    ],
  },
  {
    id: "pub-safe-pdf-workflow-checklist",
    title: "Safe PDF Workflow Checklist",
    description:
      "Practical guide on when to keep confidential PDFs and Word documents local versus using cloud tools.",
    fileName: "safe-pdf-workflow-checklist.pdf",
    format: "PDF",
    mimeType: "application/pdf",
    sizeBytes: 1226,
    category: "Privacy",
    addedAt: "2026-12-08",
    source: "public",
    publicUrl: "/documents/safe-pdf-workflow-checklist.pdf",
    previewPoints: [
      "1. Keep IDs, contracts, tax forms, and medical PDFs local-only.",
      "2. Prefer browser-local storage or self-hosted utilities for private work.",
      "3. Verify HTTPS and automatic deletion policies before cloud uploads.",
      "4. Inspect output formatting before sharing converted Word or PDF files.",
      "5. Keep an untouched backup copy of original source documents.",
    ],
  },
];
