import type { GitHubRepo } from "@/types/directory";

export const GITHUB_REPOS: GitHubRepo[] = [
  {
    slug: "ollama-local-llm-runner",
    name: "ollama",
    owner: "ollama",
    shortDescription:
      "Run open-weights language models locally on macOS, Linux, and Windows with a single CLI and REST API.",
    overview:
      "Ollama packages model weights, runtime configuration, and an OpenAI-compatible local HTTP server into a straightforward desktop and CLI tool. Developers use it to test prompts offline, protect sensitive files, and power local editor extensions.",
    language: "Go",
    topics: ["local-llm", "inference", "cli"],
    license: "MIT",
    stars: "192,122",
    forks: "20,062",
    updatedAt: "Pushed 2027-01-01",
    reviewedAt: "2027-01-01",
    sourceNote: "Verified via GitHub REST API and upstream LICENSE file on Jan 1, 2027.",
    repoUrl: "https://github.com/ollama/ollama",
    featured: true,
    highlights: [
      "Single-command model pulls and local chat loop (`ollama run`)",
      "Local REST endpoint compatible with common SDKs and IDE tools",
      "Modelfile syntax for reproducible system prompts and quantization settings",
    ],
    useCases: [
      "Offline coding completion via Continue or local editor plugins",
      "Prototyping structured extraction on private documents without cloud egress",
    ],
    advantages: [
      "Fast installation with zero Python virtual environment troubleshooting",
      "MIT-licensed tooling with broad cross-platform support",
    ],
    limitations: [
      "Model inference speed depends heavily on available VRAM and unified memory",
      "Individual model weights carry their own upstream licenses",
    ],
    faqs: [
      {
        question: "Does Ollama's MIT license also govern downloaded model weights?",
        answer:
          "No. The Ollama runtime and CLI are MIT-licensed, while each pulled model weight family remains subject to its upstream model license.",
      },
    ],
    relatedSlugs: ["continue-open-ide", "open-webui-interface", "vercel-ai-sdk"],
    isSampleData: false,
  },
  {
    slug: "vercel-ai-sdk",
    name: "ai",
    owner: "vercel",
    shortDescription:
      "TypeScript toolkit for building streaming chat UIs, structured outputs, and multi-provider AI apps.",
    overview:
      "The Vercel AI SDK provides unified TypeScript abstractions across major model providers, streaming React hooks, and schema-validated structured object generation for Next.js and server runtimes.",
    language: "TypeScript",
    topics: ["sdk", "streaming", "nextjs"],
    license: "Apache-2.0",
    stars: "28,840",
    forks: "6,147",
    updatedAt: "Pushed 2027-01-01",
    reviewedAt: "2027-01-01",
    sourceNote: "Verified via GitHub REST API and upstream LICENSE file on Jan 1, 2027.",
    repoUrl: "https://github.com/vercel/ai",
    featured: true,
    highlights: [
      "Unified provider interface so switching models needs minimal code changes",
      "Typed structured output helpers and streaming text primitives with schema validation",
      "First-class React and Next.js App Router integration helpers",
    ],
    useCases: [
      "Adding streaming summaries or semantic Q&A to TypeScript web apps",
      "Building tool-calling server workflows with strict schema validation",
    ],
    advantages: [
      "Reduces boilerplate when supporting multiple LLM vendors",
      "Apache-2.0 license and comprehensive TypeScript documentation",
    ],
    limitations: [
      "Primarily tailored to JavaScript and TypeScript ecosystems",
    ],
    faqs: [
      {
        question: "Does it require deploying on Vercel?",
        answer:
          "No. The core SDK packages run in standard Node.js, serverless, or self-hosted TypeScript environments.",
      },
    ],
    relatedSlugs: ["ollama-local-llm-runner", "langgraph-workflows", "continue-open-ide"],
    isSampleData: false,
  },
  {
    slug: "open-webui-interface",
    name: "open-webui",
    owner: "open-webui",
    shortDescription:
      "Self-hosted web chat interface for local Ollama models and OpenAI-compatible APIs.",
    overview:
      "Open WebUI delivers a browser-based workspace (built with Svelte frontend and Python backend) for teams self-hosting open-weights models. It includes document RAG, prompt presets, user permissions, and Markdown rendering.",
    language: "Svelte",
    topics: ["web-ui", "rag", "self-hosted"],
    license: "Open WebUI License",
    stars: "162,658",
    forks: "23,561",
    updatedAt: "Pushed 2027-01-01",
    reviewedAt: "2027-01-01",
    sourceNote: "Verified via GitHub REST API and upstream LICENSE file on Jan 1, 2027.",
    repoUrl: "https://github.com/open-webui/open-webui",
    featured: true,
    highlights: [
      "Docker-first deployment connecting directly to local Ollama instances",
      "Built-in document upload and hybrid retrieval pipelines",
      "Role-based access controls for small internal team deployments",
    ],
    useCases: [
      "Providing a private web chat interface inside an internal network",
      "Testing local RAG pipelines across team PDF manuals",
    ],
    advantages: [
      "Polished multi-user UI without building a custom frontend from scratch",
    ],
    limitations: [
      "Uses custom Open WebUI License terms—review the LICENSE file before white-labeling or commercial redistribution",
    ],
    faqs: [
      {
        question: "Can it run offline with Ollama?",
        answer:
          "Yes. When paired with local models and local embeddings, all chat data stays on your host.",
      },
    ],
    relatedSlugs: ["ollama-local-llm-runner", "docling-document-parser", "continue-open-ide"],
    isSampleData: false,
  },
  {
    slug: "docling-document-parser",
    name: "docling",
    owner: "docling-project",
    shortDescription:
      "Parse complex PDFs, tables, and Office documents into clean Markdown and JSON for AI pipelines.",
    overview:
      "Docling converts multi-column PDFs, scanned pages, and DOCX files into structured Markdown and JSON while preserving reading order and table boundaries for downstream search or RAG.",
    language: "Python",
    topics: ["rag", "pdf-parsing", "documents"],
    license: "MIT",
    stars: "72,694",
    forks: "5,899",
    updatedAt: "Pushed 2027-01-01",
    reviewedAt: "2027-01-01",
    sourceNote: "Verified via GitHub REST API and upstream LICENSE file on Jan 1, 2027.",
    repoUrl: "https://github.com/docling-project/docling",
    featured: true,
    highlights: [
      "Layout-aware PDF extraction preserving headings and table rows",
      "Clean Markdown and structured JSON exports ready for chunking",
      "MIT-licensed Python library and CLI",
    ],
    useCases: [
      "Preparing technical filings or manuals for semantic search",
      "Replacing brittle regex PDF scrapers in data pipelines",
    ],
    advantages: [
      "Strong table structure fidelity compared with plain text extractors",
      "Runs locally without sending confidential PDFs to third-party APIs",
    ],
    limitations: [
      "OCR and layout models require meaningful CPU or GPU compute on large batches",
    ],
    faqs: [
      {
        question: "Does Docling modify original PDFs?",
        answer:
          "No. It is a read-and-convert extraction toolkit outputting Markdown, HTML, or JSON.",
      },
    ],
    relatedSlugs: ["open-webui-interface", "langgraph-workflows", "ollama-local-llm-runner"],
    isSampleData: false,
  },
  {
    slug: "continue-open-ide",
    name: "continue",
    owner: "continuedev",
    shortDescription:
      "Open-source AI code assistant for VS Code and JetBrains supporting local and cloud LLMs.",
    overview:
      "Continue provides open-source autocomplete, chat, and codebase context indexing inside existing IDEs, giving teams complete control over which model endpoints receive code snippets.",
    language: "TypeScript",
    topics: ["coding", "ide", "local-llm"],
    license: "Apache-2.0",
    stars: "36,768",
    forks: "5,672",
    updatedAt: "Pushed 2027-01-01",
    reviewedAt: "2027-01-01",
    sourceNote: "Verified via GitHub REST API and upstream LICENSE file on Jan 1, 2027.",
    repoUrl: "https://github.com/continuedev/continue",
    featured: false,
    highlights: [
      "Native VS Code and JetBrains IDE support",
      "Custom slash commands and repository config sharing",
      "Works seamlessly with Ollama, Anthropic, OpenAI, and Gemini",
    ],
    useCases: [
      "Regulated engineering teams deploying self-hosted code completion",
    ],
    advantages: [
      "Permissive Apache-2.0 license and modular provider setup",
    ],
    limitations: [
      "Requires configuring model keys or local inference endpoints",
    ],
    faqs: [
      {
        question: "Is Continue free to use?",
        answer:
          "Yes, the open-source extension is free; you pay only for external model API usage if used.",
      },
    ],
    relatedSlugs: ["ollama-local-llm-runner", "vercel-ai-sdk", "candle-ml-rust"],
    isSampleData: false,
  },
  {
    slug: "langgraph-workflows",
    name: "langgraph",
    owner: "langchain-ai",
    shortDescription:
      "Stateful, cyclical workflow orchestration for reliable multi-step LLM applications.",
    overview:
      "LangGraph models multi-step agent and tool workflows as explicit state graphs with persistence, human-in-the-loop checkpoints, and streaming state updates.",
    language: "Python",
    topics: ["agents", "workflows", "orchestration"],
    license: "MIT",
    stars: "47,095",
    forks: "8,227",
    updatedAt: "Pushed 2027-01-01",
    reviewedAt: "2027-01-01",
    sourceNote: "Verified via GitHub REST API and upstream LICENSE file on Jan 1, 2027.",
    repoUrl: "https://github.com/langchain-ai/langgraph",
    featured: false,
    highlights: [
      "Explicit state schema and deterministic edge transitions",
      "Built-in checkpointing for human approval steps and retries",
      "Supports both Python and TypeScript packages",
    ],
    useCases: [
      "Multi-stage document verification pipelines with human sign-off",
      "Long-running support triage workflows needing retry state",
    ],
    advantages: [
      "Gives engineers far more control than opaque autonomous loops",
    ],
    limitations: [
      "Simple single-prompt tasks do not need a graph orchestration layer",
    ],
    faqs: [
      {
        question: "Do I have to use LangSmith to run LangGraph?",
        answer:
          "No. The open-source graph runtime executes independently without requiring hosted observability.",
      },
    ],
    relatedSlugs: ["vercel-ai-sdk", "docling-document-parser", "open-webui-interface"],
    isSampleData: false,
  },
  {
    slug: "candle-ml-rust",
    name: "candle",
    owner: "huggingface",
    shortDescription:
      "Minimalist ML framework in Rust focused on fast, lightweight model inference without Python overhead.",
    overview:
      "Candle enables Rust developers to run transformers, Whisper, and vision models in compact binaries or WebAssembly environments with predictable memory footprints.",
    language: "Rust",
    topics: ["inference", "rust", "wasm"],
    license: "MIT / Apache-2.0",
    stars: "21,628",
    forks: "1,980",
    updatedAt: "Pushed 2026-12-17",
    reviewedAt: "2027-01-01",
    sourceNote: "Verified via GitHub REST API and upstream LICENSE files on Jan 1, 2027.",
    repoUrl: "https://github.com/huggingface/candle",
    featured: false,
    highlights: [
      "Zero Python runtime dependency for production inference services",
      "Supports CPU, CUDA, Metal, and browser WebAssembly targets",
      "Dual-licensed under MIT and Apache-2.0",
    ],
    useCases: [
      "Embedding lightweight speech or embedding models in Rust microservices",
    ],
    advantages: [
      "Small deployment artifacts and strong type safety",
    ],
    limitations: [
      "Smaller ecosystem than PyTorch for custom model training",
    ],
    faqs: [
      {
        question: "Is Candle intended for training large frontier models?",
        answer:
          "Its primary sweet spot is lightweight, portable inference in Rust and browser WebAssembly deployments.",
      },
    ],
    relatedSlugs: ["ollama-local-llm-runner", "continue-open-ide", "vercel-ai-sdk"],
    isSampleData: false,
  },
];

export function getRepoBySlug(slug: string): GitHubRepo | undefined {
  return GITHUB_REPOS.find((repo) => repo.slug === slug);
}
