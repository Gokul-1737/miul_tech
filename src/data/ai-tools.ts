import type { AITool, ToolCategory } from "@/types/directory";

export const TOOL_CATEGORIES: {
  name: ToolCategory;
  slug: string;
  description: string;
}[] = [
  {
    name: "AI Writing",
    slug: "ai-writing",
    description: "Drafting, editing, tone refinement, and long-form editorial workflows.",
  },
  {
    name: "AI Image",
    slug: "ai-image",
    description: "Text-to-image synthesis, vector illustration, and asset cleanup tools.",
  },
  {
    name: "AI Video",
    slug: "ai-video",
    description: "Short-form video editing, captioning, and scene generation utilities.",
  },
  {
    name: "AI Coding",
    slug: "ai-coding",
    description: "IDE assistants, automated code review, and terminal coding workflows.",
  },
  {
    name: "AI Research",
    slug: "ai-research",
    description: "Citation-backed literature search, synthesis, and PDF reading companions.",
  },
  {
    name: "AI Productivity",
    slug: "ai-productivity",
    description: "Meeting notes, calendar triage, document search, and knowledge organization.",
  },
];

export const AI_TOOLS: AITool[] = [
  {
    slug: "claude-desktop-assistant",
    name: "Claude",
    tagline: "Long-context writing, structured reasoning, and code collaboration.",
    shortDescription:
      "Conversational assistant built for nuanced drafting, document review, and multi-file technical reasoning.",
    overview:
      "Claude is a general-purpose AI assistant designed for high-context tasks such as summarizing long reports, refining technical documentation, and collaborating on software architecture. It emphasizes clear prose and careful adherence to formatting instructions.",
    category: "AI Writing",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://claude.ai",
    featured: true,
    editorialOrder: 1,
    updatedAt: "2027-01-01",
    accentTint: "#F1F5F9",
    monogram: "CL",
    features: [
      "Large context window suited for reviewing full specifications and lengthy PDFs",
      "Side-by-side Artifacts workspace for drafting documents and interactive prototypes",
      "Project folders to group reference files and style guidelines together",
      "Strong instruction following for structured Markdown, JSON, and editorial tone",
    ],
    bestUseCases: [
      "Editing technical documentation and product changelogs without losing voice",
      "Summarizing dense contracts, research papers, or meeting transcripts",
      "Pair programming on refactoring plans and debugging edge cases",
    ],
    advantages: [
      "Produces natural, low-fluff prose when given clear formatting constraints",
      "Handles long multi-document prompts cleanly",
      "Clean, distraction-free web and desktop reading layout",
    ],
    limitations: [
      "Usage caps apply on the free tier during peak traffic",
      "Requires external verification for real-time facts or fast-changing APIs",
    ],
    faqs: [
      {
        question: "Does Claude offer a free plan for everyday writing?",
        answer:
          "Yes. A free tier is available with daily usage limits, while Pro and Team tiers increase throughput and project features.",
      },
      {
        question: "Can it analyze uploaded PDF files?",
        answer:
          "Yes. You can upload PDFs and text files directly in a conversation to extract summaries or ask targeted questions.",
      },
    ],
    relatedSlugs: ["perplexity-research", "notion-ai-workspace", "cursor-editor"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "cursor-editor",
    name: "Cursor",
    tagline: "Code editor with codebase-aware inline edits and multi-file refactoring.",
    shortDescription:
      "AI-native code editor built for repository-wide context, fast tab completions, and controlled diffs.",
    overview:
      "Cursor extends a familiar desktop code editor workflow with repository indexing, multi-line tab prediction, and chat-driven diffs. Developers can review proposed edits line by line before applying them to local files.",
    category: "AI Coding",
    sourceStatus: "Proprietary",
    license: "Commercial Software",
    websiteUrl: "https://cursor.com",
    featured: true,
    editorialOrder: 2,
    updatedAt: "2027-01-01",
    accentTint: "#EFF6FF",
    monogram: "CR",
    features: [
      "Local repository indexing to answer questions across multiple modules",
      "Inline diff preview so developers approve changes explicitly",
      "Multi-line predictive autocomplete trained for common TypeScript and Python edits",
      "Supports custom project rules files for team conventions",
    ],
    bestUseCases: [
      "Scaffolding repetitive UI components and API handlers consistently",
      "Tracing unfamiliar codebases during onboarding or bug triage",
      "Writing unit tests alongside existing utility modules",
    ],
    advantages: [
      "Familiar keybindings and extension compatibility reduce switching cost",
      "Clear diff-first workflow keeps the developer in control",
    ],
    limitations: [
      "Best performance relies on cloud model calls and paid usage quotas",
      "Large refactors still require careful human review and test verification",
    ],
    faqs: [
      {
        question: "Is Cursor open source?",
        answer:
          "No. Cursor is a commercial application, though it supports open-source language servers and community extensions.",
      },
      {
        question: "Can I choose which files are shared in context?",
        answer:
          "Yes. You can reference specific files explicitly and use ignore rules to exclude sensitive files from indexing.",
      },
    ],
    relatedSlugs: ["zed-ai-editor", "continue-dev-assistant", "claude-desktop-assistant"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "perplexity-research",
    name: "Perplexity",
    tagline: "Answer engine that pairs synthesized summaries with inline web citations.",
    shortDescription:
      "Search and research tool combining live web retrieval with clickable source footnotes for fast verification.",
    overview:
      "Perplexity focuses on cited information retrieval rather than open-ended chat. Each answer links directly to the underlying articles, documentation pages, or papers so readers can verify claims before relying on them.",
    category: "AI Research",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://www.perplexity.ai",
    featured: true,
    editorialOrder: 3,
    updatedAt: "2027-01-01",
    accentTint: "#F1F5F9",
    monogram: "PX",
    features: [
      "Inline numbered citations linking straight to primary web sources",
      "Academic and documentation focus modes to narrow search scope",
      "Follow-up query threading that keeps topic context intact",
      "Shareable research collections for team reading lists",
    ],
    bestUseCases: [
      "Fact-checking market statistics and vendor documentation quickly",
      "Comparing technical standards before choosing a software library",
      "Building an initial reading bibliography for a new topic",
    ],
    advantages: [
      "Source links make verification straightforward compared to ungrounded chat",
      "Clean, scannable layout suited for desktop and mobile reading",
    ],
    limitations: [
      "Summary quality depends on the reliability of indexed web sources",
      "Primary documents should still be opened directly for critical decisions",
    ],
    faqs: [
      {
        question: "Can Perplexity replace checking primary documentation?",
        answer:
          "No. Treat it as a fast discovery layer and click through the provided citations to confirm details on official pages.",
      },
    ],
    relatedSlugs: ["elicit-literature", "claude-desktop-assistant", "notebooklm-research"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "raycast-ai",
    name: "Raycast",
    tagline: "Keyboard-first macOS and Windows launcher with modular AI commands.",
    shortDescription:
      "Fast command bar that turns repetitive text transforms, notes, and quick queries into keyboard shortcuts.",
    overview:
      "Raycast pairs a system-wide application launcher with quick AI commands and community extensions. Instead of switching browser tabs, users can trigger proofreading, translation, or snippet generation directly from a shortcut.",
    category: "AI Productivity",
    sourceStatus: "Proprietary",
    license: "Commercial Software",
    websiteUrl: "https://www.raycast.com",
    featured: true,
    editorialOrder: 4,
    updatedAt: "2027-01-01",
    accentTint: "#F8FAFC",
    monogram: "RC",
    features: [
      "Instant keyboard-triggered quick prompts anywhere on the desktop",
      "Custom command templates with selectable tone and length placeholders",
      "Clipboard history, window management, and script commands in one bar",
      "Bring-your-own API key options on supported extensions",
    ],
    bestUseCases: [
      "Fixing grammar or formatting selected text inside email or docs",
      "Running quick terminal or regex lookups without leaving the editor",
      "Standardizing team canned responses and release note snippets",
    ],
    advantages: [
      "Extremely fast keyboard ergonomics with minimal visual clutter",
      "Works smoothly alongside existing productivity apps",
    ],
    limitations: [
      "Cloud AI features require an ongoing subscription",
      "Extension ecosystem depth varies by operating system",
    ],
    faqs: [
      {
        question: "Do I need AI features to use Raycast?",
        answer:
          "No. The core launcher, clipboard manager, and community extensions are usable without enabling paid AI commands.",
      },
    ],
    relatedSlugs: ["notion-ai-workspace", "cursor-editor", "linear-intake-helper"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "midjourney-studio",
    name: "Midjourney",
    tagline: "High-detail visual generation for art direction, moodboards, and concepts.",
    shortDescription:
      "Image generation platform known for strong lighting control, stylistic consistency, and web editing tools.",
    overview:
      "Midjourney helps designers and illustrators explore visual concepts, editorial hero artwork, and texture studies using descriptive prompts and style reference parameters.",
    category: "AI Image",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://www.midjourney.com",
    featured: true,
    editorialOrder: 5,
    updatedAt: "2027-01-01",
    accentTint: "#EFF6FF",
    monogram: "MJ",
    features: [
      "Style and character reference flags for cohesive multi-image sets",
      "Web editor for selective inpainting, aspect ratio framing, and variations",
      "Consistent photographic lighting and material rendering",
      "Organized gallery folders for project moodboards",
    ],
    bestUseCases: [
      "Early art direction and editorial illustration exploration",
      "Creating cohesive visual themes for campaign concepts",
      "Testing framing and color moods before a studio shoot",
    ],
    advantages: [
      "Strong out-of-the-box composition and aesthetic control",
      "Browser interface removes the old chat-only workflow friction",
    ],
    limitations: [
      "No permanent free tier for new users",
      "Generated assets require careful licensing and brand-fit checks",
    ],
    faqs: [
      {
        question: "Is Midjourney suitable for exact UI screenshots or readable text?",
        answer:
          "Not reliably. Dedicated design tools or HTML mockups are much better for accurate interface layouts and typography.",
      },
    ],
    relatedSlugs: ["flux-open-image", "recraft-vector-studio", "runway-video-suite"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "runway-video-suite",
    name: "Runway",
    tagline: "Browser-based AI video generation, background removal, and timeline editing.",
    shortDescription:
      "Creative video workspace combining generative clips with practical post-production cleanup tools.",
    overview:
      "Runway brings generative video synthesis together with practical editing utilities such as rotoscoping, object removal, and audio cleanup inside a standard web browser.",
    category: "AI Video",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://runway.com",
    featured: true,
    editorialOrder: 6,
    updatedAt: "2027-01-01",
    accentTint: "#F1F5F9",
    monogram: "RW",
    features: [
      "Text-to-video and image-to-video scene generation with camera controls",
      "Browser timeline with green-screen masking and inpainting",
      "Keyframe guidance for smoother motion pacing",
      "Cloud project export in common web video formats",
    ],
    bestUseCases: [
      "Producing short B-roll clips and conceptual storyboards",
      "Removing background distractions from product demos",
      "Testing motion pacing before full production shoots",
    ],
    advantages: [
      "Combines generative tools with practical editing utilities in one browser app",
      "Granular camera movement presets reduce unpredictable framing",
    ],
    limitations: [
      "Credit consumption adds up quickly during high-resolution iterations",
      "Long continuous scenes still require traditional editing assembly",
    ],
    faqs: [
      {
        question: "Can Runway run completely offline?",
        answer:
          "No. Rendering and generative models execute on cloud servers and require an internet connection.",
      },
    ],
    relatedSlugs: ["descript-video-editor", "midjourney-studio", "flux-open-image"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "continue-dev-assistant",
    name: "Continue",
    tagline: "Open-source IDE extension for connecting local or cloud models to your editor.",
    shortDescription:
      "Customizable Apache-2.0 coding assistant supporting VS Code and JetBrains with full model choice.",
    overview:
      "Continue is an open-source extension that lets engineering teams plug their preferred local or hosted models into VS Code and JetBrains IDEs without vendor lock-in.",
    category: "AI Coding",
    sourceStatus: "Open Source",
    license: "Apache-2.0",
    websiteUrl: "https://www.continue.dev",
    featured: false,
    editorialOrder: 7,
    updatedAt: "2027-01-01",
    accentTint: "#ECFCCB",
    monogram: "CN",
    features: [
      "Works with Ollama, Anthropic, OpenAI, Gemini, and custom endpoints",
      "Configurable context providers for docs, git diffs, and terminal output",
      "Shareable team config files checked directly into repositories",
      "Open-source Apache-2.0 codebase inspectable by security teams",
    ],
    bestUseCases: [
      "Teams requiring local-only inference for sensitive repositories",
      "Standardizing model routing across VS Code and JetBrains users",
    ],
    advantages: [
      "Zero vendor lock-in and transparent privacy posture",
      "Supports offline local models through Ollama or LM Studio",
    ],
    limitations: [
      "Initial configuration requires choosing and tuning model providers",
      "Local model quality depends heavily on workstation RAM and GPU",
    ],
    faqs: [
      {
        question: "Can Continue work completely offline?",
        answer:
          "Yes, when paired with a local inference server such as Ollama running on your own machine.",
      },
    ],
    relatedSlugs: ["cursor-editor", "zed-ai-editor", "claude-desktop-assistant"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "zed-ai-editor",
    name: "Zed",
    tagline: "High-speed native code editor with inline assistant panels.",
    shortDescription:
      "Rust-based collaborative editor focused on low-latency typing and optional BYOK AI panels.",
    overview:
      "Zed is a performance-focused code editor written in Rust. Its built-in assistant panel stays out of the way until summoned and supports multiple model providers via API keys or subscriptions.",
    category: "AI Coding",
    sourceStatus: "Open Source",
    license: "GPL-3.0 / Apache-2.0",
    websiteUrl: "https://zed.dev",
    featured: false,
    editorialOrder: 8,
    updatedAt: "2027-01-01",
    accentTint: "#ECFCCB",
    monogram: "ZD",
    features: [
      "Native GPU-accelerated text rendering with minimal memory overhead",
      "Inline edit workflow and dedicated assistant buffer",
      "Supports local models alongside major cloud APIs",
      "Real-time multiplayer code collaboration built in",
    ],
    bestUseCases: [
      "Developers who prioritize responsive typing over heavy IDE plugins",
      "Reviewing and refactoring code with explicit prompt context",
    ],
    advantages: [
      "Noticeably fast startup and file navigation on large repositories",
      "Transparent open-source architecture",
    ],
    limitations: [
      "Extension ecosystem is still smaller than VS Code",
    ],
    faqs: [
      {
        question: "Do I have to use Zed's hosted AI plan?",
        answer:
          "No. You can configure your own provider API keys or disable AI features completely.",
      },
    ],
    relatedSlugs: ["cursor-editor", "continue-dev-assistant", "raycast-ai"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "notion-ai-workspace",
    name: "Notion AI",
    tagline: "Embedded drafting, Q&A, and database autofill inside team wikis.",
    shortDescription:
      "Workspace assistant that summarizes meeting notes, extracts action items, and searches internal pages.",
    overview:
      "Notion AI integrates writing assistance and workspace Q&A directly inside existing Notion docs and tables, making it practical for teams whose knowledge base already lives there.",
    category: "AI Productivity",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://www.notion.com/product/ai",
    featured: false,
    editorialOrder: 9,
    updatedAt: "2027-01-01",
    accentTint: "#F1F5F9",
    monogram: "NT",
    features: [
      "Workspace Q&A across internal docs and project trackers",
      "Database property autofill for summaries, tags, and status updates",
      "Inline rewriting and meeting-note action item extraction",
    ],
    bestUseCases: [
      "Turning messy sprint notes into structured team recaps",
      "Finding policy answers inside large company handbooks",
    ],
    advantages: [
      "Zero copy-paste friction for teams already living in Notion",
      "Respects existing workspace page permissions",
    ],
    limitations: [
      "Less useful if your team stores primary docs elsewhere",
    ],
    faqs: [
      {
        question: "Can Notion AI access pages a user isn't permitted to view?",
        answer:
          "No. Workspace search and Q&A respect the signed-in member's existing page permissions.",
      },
    ],
    relatedSlugs: ["raycast-ai", "claude-desktop-assistant", "notebooklm-research"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "flux-open-image",
    name: "FLUX.1",
    tagline: "Open-weights image generation family with crisp typography and anatomy.",
    shortDescription:
      "High-fidelity open-weights image model family suited for local ComfyUI workflows and API hosting.",
    overview:
      "Developed by Black Forest Labs, FLUX.1 offers open-weights variants (such as Schnell under Apache-2.0) that run locally or via hosted inference providers with strong prompt adherence.",
    category: "AI Image",
    sourceStatus: "Open Weights",
    license: "Apache-2.0 / Custom",
    websiteUrl: "https://bfl.ai",
    featured: false,
    editorialOrder: 10,
    updatedAt: "2027-01-01",
    accentTint: "#ECFCCB",
    monogram: "FX",
    features: [
      "Strong prompt adherence and cleaner embedded text rendering",
      "Apache-2.0 Schnell variant suitable for fast local generation",
      "Broad community support in ComfyUI and Diffusers",
    ],
    bestUseCases: [
      "Self-hosted visual generation pipelines without per-seat SaaS fees",
      "Rapid concept mockups with legible label text",
    ],
    advantages: [
      "Transparent weights and active open-source tooling ecosystem",
      "Runs on consumer GPUs with quantized variants",
    ],
    limitations: [
      "Local setup requires capable VRAM and pipeline configuration",
      "Check license terms carefully between Schnell and Dev weights",
    ],
    faqs: [
      {
        question: "Which FLUX.1 weight variant allows commercial usage directly?",
        answer:
          "FLUX.1 [schnell] is released under the permissive Apache-2.0 license, whereas FLUX.1 [dev] carries a non-commercial license unless separately licensed.",
      },
    ],
    relatedSlugs: ["midjourney-studio", "recraft-vector-studio", "runway-video-suite"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "elicit-literature",
    name: "Elicit",
    tagline: "Systematic literature review assistant for academic papers and trials.",
    shortDescription:
      "Research workflow tool that extracts structured study tables from peer-reviewed papers.",
    overview:
      "Elicit helps researchers and students search academic paper databases, filter by study design, and compile side-by-side extraction matrices with verifiable quotes.",
    category: "AI Research",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://elicit.com",
    featured: false,
    editorialOrder: 11,
    updatedAt: "2027-01-01",
    accentTint: "#EFF6FF",
    monogram: "EL",
    features: [
      "Structured extraction columns for sample size, methodology, and outcomes",
      "Direct paper quote grounding for each extracted cell",
      "CSV and RIS export for reference managers",
    ],
    bestUseCases: [
      "Scoping literature reviews before drafting research proposals",
      "Comparing experimental findings across dozens of PDFs",
    ],
    advantages: [
      "Built specifically around academic citation provenance",
      "Saves hours of manual table formatting",
    ],
    limitations: [
      "Coverage is strongest in biomedical and social science corpora",
    ],
    faqs: [
      {
        question: "Should extracted rows be verified against the original PDF?",
        answer:
          "Yes. Always inspect the linked paper passage before citing quantitative findings in published work.",
      },
    ],
    relatedSlugs: ["perplexity-research", "notebooklm-research", "claude-desktop-assistant"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "notebooklm-research",
    name: "NotebookLM",
    tagline: "Source-grounded research notebook built around your own uploaded documents.",
    shortDescription:
      "Personal study and synthesis workspace that answers strictly from the sources you attach.",
    overview:
      "NotebookLM organizes PDFs, Google Docs, web links, and lecture notes into dedicated notebooks. Every answer cites specific passages inside your uploaded source set rather than drifting across the open web.",
    category: "AI Research",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://notebook.google.com",
    featured: false,
    editorialOrder: 12,
    updatedAt: "2027-01-01",
    accentTint: "#F1F5F9",
    monogram: "NL",
    features: [
      "Inline passage citations pointing directly to uploaded PDFs",
      "Study guide, briefing doc, and FAQ generation from source bundles",
      "Audio Overview summaries for auditory review on the go",
    ],
    bestUseCases: [
      "Exam preparation and dense textbook summarization",
      "Synthesizing multi-interview user research transcripts",
    ],
    advantages: [
      "Minimizes hallucination risk by staying anchored to attached files",
      "Generous free access for students and independent researchers",
    ],
    limitations: [
      "Only knows what is inside your notebook sources",
    ],
    faqs: [
      {
        question: "Does NotebookLM search the web automatically for answers?",
        answer:
          "Its core Q&A focuses on the sources you add to the notebook, keeping citations grounded to your material.",
      },
    ],
    relatedSlugs: ["perplexity-research", "elicit-literature", "claude-desktop-assistant"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "descript-video-editor",
    name: "Descript",
    tagline: "Text-based audio and video editor with automatic transcripts and cleanup.",
    shortDescription:
      "Edit podcasts, tutorials, and product walkthroughs by editing the transcript text directly.",
    overview:
      "Descript transcribes recorded video and audio so creators can cut filler words, trim mistakes, and generate captions as easily as editing a written document.",
    category: "AI Video",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://www.descript.com",
    featured: false,
    editorialOrder: 13,
    updatedAt: "2027-01-01",
    accentTint: "#F8FAFC",
    monogram: "DS",
    features: [
      "Document-style transcript editing that cuts corresponding video frames",
      "One-click Studio Sound noise reduction and filler-word removal",
      "Burned-in subtitle styling for mobile-friendly tutorial clips",
    ],
    bestUseCases: [
      "Cleaning up software demo screencasts and YouTube explainers",
      "Repurposing long webinars into short captioned clips",
    ],
    advantages: [
      "Much faster learning curve than traditional timeline NLEs for spoken video",
      "Strong speech cleanup for home-office recordings",
    ],
    limitations: [
      "Complex color grading or VFX work still belongs in dedicated editors",
    ],
    faqs: [
      {
        question: "Does Descript support multi-track podcast editing?",
        answer:
          "Yes. Separate speaker tracks can be transcribed, leveled, and edited in a unified script.",
      },
    ],
    relatedSlugs: ["runway-video-suite", "claude-desktop-assistant", "raycast-ai"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
  {
    slug: "recraft-vector-studio",
    name: "Recraft",
    tagline: "Design-focused AI generator for editable SVG vectors, icons, and brand sets.",
    shortDescription:
      "Visual tool tailored for crisp vector illustrations, palette-locked assets, and icon consistency.",
    overview:
      "Unlike general photo generators, Recraft emphasizes vector SVG output and explicit hex color palette controls, making it practical for product designers building cohesive visual sets.",
    category: "AI Image",
    sourceStatus: "Proprietary",
    license: "Commercial SaaS",
    websiteUrl: "https://www.recraft.ai",
    featured: false,
    editorialOrder: 14,
    updatedAt: "2027-01-01",
    accentTint: "#EFF6FF",
    monogram: "RF",
    features: [
      "True scalable SVG vector export alongside raster assets",
      "Custom hex color palette enforcement across generated sets",
      "Consistent style locks for editorial spot illustrations",
    ],
    bestUseCases: [
      "Creating matching empty-state spot illustrations for web apps",
      "Exploring crisp monochrome or brand-colored editorial graphics",
    ],
    advantages: [
      "SVG exports stay sharp on retina mobile and desktop displays",
      "Palette locking prevents mismatched visual colors",
    ],
    limitations: [
      "Complex vector paths still benefit from quick cleanup in Figma or Illustrator",
    ],
    faqs: [
      {
        question: "Can I export clean SVG files?",
        answer:
          "Yes. Vector generation styles export directly to scalable SVG format.",
      },
    ],
    relatedSlugs: ["flux-open-image", "midjourney-studio", "raycast-ai"],
    sourceNote: "Verified against official provider website on Jan 1, 2027.",
    isSampleData: false,
  },
];

export function getToolBySlug(slug: string): AITool | undefined {
  return AI_TOOLS.find((tool) => tool.slug === slug);
}
