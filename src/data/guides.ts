import type { GuideArticle } from "@/types/directory";

export const GUIDES: GuideArticle[] = [
  {
    slug: "how-to-evaluate-ai-tools-without-hype",
    title: "How to Evaluate AI Tools Without Falling for Marketing Hype",
    excerpt:
      "A practical five-point checklist covering pricing predictability, data handling, export portability, and real task fit.",
    category: "Editorial Guide",
    readingTime: "5 min read",
    publishedAt: "2026-11-18",
    author: "miul_tech Editorial",
    keyTakeaways: [
      "Test every tool on one messy real task from your own workflow before subscribing.",
      "Verify data retention and training opt-out policies before uploading client files.",
      "Prefer tools with clean Markdown, CSV, or standard file exports to avoid lock-in.",
    ],
    sections: [
      {
        heading: "1. Start With One Concrete Bottleneck",
        paragraphs: [
          "Most AI tool fatigue comes from adopting platforms because they look impressive in a two-minute launch video rather than because they solve a recurring weekly task. Before creating another account, write down the exact input you have and the output format you actually need.",
          "For example, if you spend three hours weekly formatting engineering changelogs, test two writing assistants against last month's raw commit log and compare how many manual edits remain.",
        ],
      },
      {
        heading: "2. Inspect Pricing Predictability and Limits",
        paragraphs: [
          "Freemium plans and credit meters vary widely across AI products. A generous free tier for short text queries may run out quickly once you attach large PDFs or render video clips.",
        ],
        bullets: [
          "Check whether unused monthly credits expire or roll over.",
          "Look for clear per-seat pricing rather than opaque usage multipliers.",
          "Confirm whether bringing your own API key is supported for burst workloads.",
        ],
      },
      {
        heading: "3. Verify Privacy, Licensing, and Export Portability",
        paragraphs: [
          "If you work with client contracts, unreleased source code, or regulated records, check whether free tiers allow model training on submitted prompts. Paid team plans or local open-weights tools typically offer stronger boundaries.",
          "Finally, make sure you can export your work as standard Markdown, JSON, SVG, or DOCX rather than getting trapped inside a proprietary canvas.",
        ],
      },
    ],
    isSampleData: false,
  },
  {
    slug: "writing-reusable-prompts-for-teams",
    title: "Writing Reusable Prompts That Actually Hold Up Across Projects",
    excerpt:
      "Why structure, negative constraints, and one concrete example outperform long personality-style prompts.",
    category: "Prompt Craft",
    readingTime: "4 min read",
    publishedAt: "2026-11-14",
    author: "miul_tech Editorial",
    keyTakeaways: [
      "Separate fixed instructions from variable input placeholders using clear brackets.",
      "Tell the model what to omit (filler, guessed numbers, empty headings).",
      "Keep one short example input and output inside the template to anchor formatting.",
    ],
    sections: [
      {
        heading: "Keep Structure Explicit and Testable",
        paragraphs: [
          "Prompts shared on social media often rely on dramatic role-playing paragraphs that produce inconsistent formatting. In day-to-day work, plain constraints work far better: specify the exact headings, maximum sentence length, and fallback behavior when information is missing.",
        ],
      },
      {
        heading: "Add a Verification Rule for Missing Data",
        paragraphs: [
          "One of the highest-leverage lines you can add to any analysis or research prompt is an explicit instruction such as: 'If a figure is not stated in the attached text, write Not reported in source.' That single constraint dramatically reduces plausible-sounding guesses.",
        ],
        bullets: [
          "Use bracketed tokens like [PASTE_DIFF] so teammates know where to insert context.",
          "Store prompts alongside project documentation rather than buried in chat history.",
          "Review output tone periodically as underlying models update.",
        ],
      },
    ],
    isSampleData: false,
  },
  {
    slug: "open-source-vs-proprietary-ai-tools",
    title: "Open Source vs Proprietary AI Tools: Choosing the Right Trade-off",
    excerpt:
      "When hosted SaaS convenience wins, and when open-weights tools or self-hosted repositories make more sense.",
    category: "Open Source",
    readingTime: "6 min read",
    publishedAt: "2026-11-09",
    author: "miul_tech Editorial",
    keyTakeaways: [
      "Hosted SaaS tools save setup time and deliver top-tier frontier capability quickly.",
      "Open-source tools shine when data residency, auditability, or offline access matter.",
      "Check both software license (MIT/Apache-2.0) and model weight license separately.",
    ],
    sections: [
      {
        heading: "Speed to Value vs Control",
        paragraphs: [
          "Proprietary platforms like Claude, Cursor, or Perplexity remove infrastructure setup completely. You open a browser or desktop app and immediately benefit from managed model updates.",
          "Open-source ecosystems such as Ollama, Continue, and Docling shine when you want inspectable source code, zero external data egress, or predictable local execution inside private networks.",
        ],
      },
      {
        heading: "Read Both Code and Weight Licenses",
        paragraphs: [
          "An MIT-licensed runner can still execute model weights governed by custom commercial restrictions. Before shipping a product built on open-weights AI, verify both the repository LICENSE file and the model card terms.",
        ],
      },
    ],
    isSampleData: false,
  },
  {
    slug: "safe-pdf-workflows-local-vs-cloud",
    title: "Safe PDF Workflows: When to Use Local Tools Instead of Online Converters",
    excerpt:
      "A clear guide to handling resumes, contracts, and scanned documents safely across browser-local and cloud utilities.",
    category: "PDF Resources",
    readingTime: "4 min read",
    publishedAt: "2026-11-03",
    author: "miul_tech Editorial",
    keyTakeaways: [
      "Never upload identity documents, bank statements, or signed NDAs to unknown cloud converters.",
      "Use built-in OS tools or self-hosted open-source apps like Stirling-PDF for sensitive merges.",
      "Reserve cloud converters for non-confidential marketing decks or public flyers.",
    ],
    sections: [
      {
        heading: "Understand Where Your File Is Processed",
        paragraphs: [
          "Two PDF websites can look nearly identical while operating completely differently underneath. Client-side tools process bytes inside your browser memory, whereas cloud tools upload your document to a remote server for conversion.",
        ],
        bullets: [
          "For contracts, medical records, and tax forms: use offline desktop apps or self-hosted utilities.",
          "For public PDFs, brochures, or slide exports: reputable cloud utilities are convenient and fast.",
          "Always verify deletion timelines and HTTPS transport before uploading.",
        ],
      },
    ],
    isSampleData: false,
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
