import type { PromptItem } from "@/types/directory";

export const PROMPTS: PromptItem[] = [
  {
    slug: "technical-changelog-editor",
    title: "Technical Release Notes & Changelog Editor",
    shortDescription:
      "Convert raw git commit lists and engineering tickets into clear, user-facing release notes without hype.",
    coverImage: "/prompts/technical-changelog-editor.svg",
    coverAlt: "Structured software release notes grouped by Added, Improved, and Fixed entries",
    category: "Writing",
    platform: "Claude",
    popular: true,
    tags: ["documentation", "product", "editing"],
    promptText: `You are a technical editor preparing release notes for software practitioners.

Input:
- Product name: [PRODUCT_NAME]
- Target audience: [AUDIENCE, e.g. developers, workspace admins]
- Raw commits / notes:
[PASTE_NOTES]

Rules:
1. Group items strictly under: Added, Improved, Fixed, and Breaking Changes (omit empty sections).
2. Write in active voice, one concise sentence per item, under 24 words each.
3. State what changed for the user and what action is required, if any.
4. Do not use marketing adjectives ("seamless", "revolutionary", "powerful", "exciting").
5. Preserve exact CLI flags, API paths, and version numbers verbatim.`,
    exampleInput: `Product: LedgerSync CLI v2.4
Audience: Backend engineers
Raw notes:
- fixed crash when --dry-run ran without config.toml
- added json output flag --format json to export command
- sped up sqlite cache indexing by ~40% on repos >10k files`,
    exampleOutput: `### Added
- Added \`--format json\` to the \`export\` command for machine-readable output.

### Improved
- Reduced SQLite cache indexing time by roughly 40% on repositories exceeding 10,000 files.

### Fixed
- Fixed a crash when running \`--dry-run\` without a local \`config.toml\` file.`,
    instructions: [
      "Replace the bracketed placeholders with your product name, reader persona, and raw commit log.",
      "Review any preserved CLI flags or version numbers against your actual release tag before publishing.",
      "Delete empty headings if the model leaves any placeholder lines behind.",
    ],
    relatedSlugs: ["code-review-risk-audit", "executive-decision-memo", "documentation-gap-finder"],
    isSampleData: false,
  },
  {
    slug: "code-review-risk-audit",
    title: "Pull Request Risk & Edge-Case Auditor",
    shortDescription:
      "Inspect a code diff for race conditions, missing validation, and hidden regressions before merging.",
    coverImage: "/prompts/code-review-risk-audit.svg",
    coverAlt: "Code diff view paired with prioritized risk and patch cards",
    category: "Coding",
    platform: "Universal",
    popular: true,
    tags: ["code-review", "security", "typescript"],
    promptText: `Review the following code diff as a senior staff engineer. Ignore formatting preferences unless they hide a bug.

Focus strictly on:
1. Correctness bugs, null/undefined handling, and boundary conditions.
2. Security risks (unsanitized input, auth/permission checks, secret exposure).
3. Performance regressions (N+1 queries, unnecessary re-renders, blocking I/O).
4. Missing error handling or silent failure paths.

For each finding, output:
- Severity: [High | Medium | Low]
- Location: [File / symbol name]
- Issue: [1-2 plain sentences]
- Fix: [Minimal concrete patch]

If no meaningful issues exist, state "No material risks identified" and list what edge cases you verified.

Diff:
[PASTE_DIFF]`,
    exampleInput: `async function updateProfile(req) {
  const { userId, email } = await req.json();
  await db.users.update({ where: { id: userId }, data: { email } });
  return Response.json({ ok: true });
}`,
    exampleOutput: `- Severity: High
- Location: updateProfile
- Issue: The handler trusts \`userId\` directly from the request body without verifying the authenticated session owns that account, allowing unauthorized profile overwrites. It also passes \`email\` without format validation.
- Fix: Derive \`userId\` from the verified session token and validate \`email\` with a schema before updating.`,
    instructions: [
      "Paste a focused git diff (under ~400 lines works best for precision).",
      "Treat every finding as a hypothesis to verify against your surrounding middleware and tests.",
    ],
    relatedSlugs: ["technical-changelog-editor", "sql-query-explainer", "documentation-gap-finder"],
    isSampleData: false,
  },
  {
    slug: "academic-paper-synthesis",
    title: "Structured Research Paper Breakdown",
    shortDescription:
      "Extract methodology, sample scope, key findings, and limitations from a dense article without inventing numbers.",
    coverImage: "/prompts/academic-paper-synthesis.svg",
    coverAlt: "Research paper diagram transforming into a five-part structured summary",
    category: "Research",
    platform: "Gemini",
    popular: true,
    tags: ["research", "pdf", "analysis"],
    promptText: `Analyze the attached text or research paper using only facts explicitly stated in the source. If a detail is missing, write "Not reported in source."

Structure your summary as:
1. Research Question (1-2 sentences)
2. Study Design & Sample (population, sample size, timeframe, baseline/control)
3. Primary Quantitative Findings (exact numbers and units from the text)
4. Author-Stated Limitations
5. Practical Takeaway (who can actually apply this and under what conditions)

Source text:
[PASTE_TEXT_OR_ATTACH_PDF]`,
    exampleInput: `Abstract excerpt: A 12-week randomized trial (n = 140 remote engineers) compared async written standups against daily 15-minute video calls. Async groups reported 22% fewer context switches (p < 0.05) with no measurable difference in sprint completion rate.`,
    exampleOutput: `1. **Research Question**: Does replacing daily video standups with async written check-ins affect context switching and sprint delivery for remote engineers?
2. **Study Design & Sample**: 12-week randomized trial with 140 remote engineers comparing async written standups to daily 15-minute video calls.
3. **Primary Quantitative Findings**: 22% fewer reported context switches in the async group (p < 0.05); no measurable difference in sprint completion rate.
4. **Author-Stated Limitations**: Not reported in source.
5. **Practical Takeaway**: Distributed engineering teams seeking fewer interruptions may test async written standups without expecting sprint velocity drops.`,
    instructions: [
      "Attach the full PDF or paste the Methods and Results sections rather than just the abstract.",
      "Double-check every quoted number against the paper before citing it externally.",
    ],
    relatedSlugs: ["executive-decision-memo", "technical-changelog-editor", "seo-content-brief-builder"],
    isSampleData: false,
  },
  {
    slug: "executive-decision-memo",
    title: "One-Page Decision Memo Structurer",
    shortDescription:
      "Turn scattered notes into a crisp decision brief with options, trade-offs, and a clear recommendation.",
    coverImage: "/prompts/executive-decision-memo.svg",
    coverAlt: "One-page executive decision memo comparing two options and recommendation",
    category: "Productivity",
    platform: "ChatGPT",
    popular: true,
    tags: ["strategy", "writing", "meetings"],
    promptText: `Turn the raw notes below into a concise 1-page decision memo for leadership review.

Use these exact sections:
- Decision Needed (1 sentence)
- Context & Why Now (max 3 bullet points)
- Options Considered (table comparing Option, Pros, Cons, Estimated Cost/Effort)
- Recommendation & Next Step (explicit owner and review date)

Tone rules:
- Plain, direct business language.
- Surface risks honestly; do not hide trade-offs.
- Keep total length under 350 words.

Raw notes:
[PASTE_NOTES]`,
    exampleInput: `Need to pick search infra for docs site: Algolia vs self-hosted Pagefind. Traffic is 40k/mo static site. Team has 2 frontend devs, no dedicated infra engineer. Want zero server maintenance and fast mobile load.`,
    exampleOutput: `**Decision Needed**: Select a client-side or managed search index for our 40k/month static documentation site.

**Context & Why Now**
- Current manual navigation makes finding API references slow on mobile.
- Two-person frontend team cannot maintain dedicated search servers.

**Options Considered**
- **Pagefind (Static)**: Zero hosting cost, no server maintenance, runs at build time; limited advanced analytics.
- **Algolia (Managed)**: Instant typo tolerance and analytics; adds recurring billing and external API dependency.

**Recommendation & Next Step**: Adopt Pagefind for Q1 launch; Frontend Lead to benchmark bundle size by Friday.`,
    instructions: [
      "Include team constraints (headcount, budget, timeline) in your raw notes for realistic option trade-offs.",
      "Edit cost figures to match your actual vendor quotes before sharing.",
    ],
    relatedSlugs: ["technical-changelog-editor", "academic-paper-synthesis", "seo-content-brief-builder"],
    isSampleData: false,
  },
  {
    slug: "sql-query-explainer",
    title: "SQL Query Optimizer & Plain-English Explainer",
    shortDescription:
      "Explain complex SQL joins step by step and suggest safe index candidates without altering query semantics.",
    coverImage: "/prompts/sql-query-explainer.svg",
    coverAlt: "SQL query panel paired with three index and optimization cards",
    category: "Coding",
    platform: "Universal",
    popular: false,
    tags: ["sql", "database", "backend"],
    promptText: `Analyze the SQL query below for [ENGINE, e.g. PostgreSQL 16].

Provide:
1. Plain-English Walkthrough: what rows are filtered, joined, grouped, and returned.
2. Potential Bottlenecks: full table scans, non-sargable predicates, or redundant subqueries.
3. Suggested Indexes: exact CREATE INDEX statements with a brief justification.
4. Rewritten Query (only if semantics remain 100% identical).

Query:
[PASTE_SQL]`,
    exampleInput: `SELECT u.id, COUNT(o.id)
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE DATE(o.created_at) = '2026-10-01'
GROUP BY u.id;`,
    exampleOutput: `1. **Walkthrough**: Counts orders per user on 2026-10-01. Note: placing \`o.created_at\` in \`WHERE\` turns the \`LEFT JOIN\` into an effective \`INNER JOIN\`.
2. **Bottleneck**: Wrapping \`o.created_at\` in \`DATE(...)\` prevents standard B-tree index usage.
3. **Suggested Index**: \`CREATE INDEX idx_orders_created_user ON orders (created_at, user_id);\`
4. **Rewrite**: Replace \`DATE(o.created_at) = '2026-10-01'\` with a half-open range \`o.created_at >= '2026-10-01' AND o.created_at < '2026-10-02'\` (and move into \`ON\` if zero-order users are still required).`,
    instructions: [
      "Always specify your database dialect (PostgreSQL, MySQL, SQLite) since index syntax differs.",
      "Run EXPLAIN ANALYZE on staging data before deploying index changes.",
    ],
    relatedSlugs: ["code-review-risk-audit", "documentation-gap-finder", "technical-changelog-editor"],
    isSampleData: false,
  },
  {
    slug: "documentation-gap-finder",
    title: "API Docs & Onboarding Friction Audit",
    shortDescription:
      "Test your own README or API guide from a first-time user perspective to spot missing prerequisites.",
    coverImage: "/prompts/documentation-gap-finder.svg",
    coverAlt: "Documentation checklist highlighting missing setup step and verified steps",
    category: "Writing",
    platform: "Claude",
    popular: false,
    tags: ["docs", "dx", "onboarding"],
    promptText: `Read the documentation below as a developer encountering this project for the very first time. Do not assume hidden knowledge.

List:
1. Undefined terms, missing environment variables, or skipped setup commands.
2. Steps where the expected output or verification command is unclear.
3. Ambiguous error states where a reader would get stuck.
4. Proposed minimal edits (keep existing structure intact).

Documentation:
[PASTE_DOC]`,
    exampleInput: `Quickstart: Run \`npm run sync\` after setting your token in .env. Visit localhost:3000 to confirm.`,
    exampleOutput: `1. **Missing Details**: The exact environment variable name is not specified (e.g. \`API_TOKEN=...\`), and \`npm install\` is omitted before \`npm run sync\`.
2. **Unclear Verification**: Does \`npm run sync\` start the server on port 3000, or must \`npm run dev\` be run separately?
3. **Suggested Edit**: Add a concrete \`.env.example\` snippet and separate the install, sync, and dev server commands.`,
    instructions: [
      "Paste a single guide or README section at a time for detailed feedback.",
      "Verify every suggested command locally before updating your docs.",
    ],
    relatedSlugs: ["technical-changelog-editor", "code-review-risk-audit", "executive-decision-memo"],
    isSampleData: false,
  },
  {
    slug: "seo-content-brief-builder",
    title: "Search-Intent Content Outline Generator",
    shortDescription:
      "Create an original, reader-first article outline grounded in user questions instead of keyword stuffing.",
    coverImage: "/prompts/seo-content-brief-builder.svg",
    coverAlt: "Search-intent outline showing structured headings and FAQ blocks",
    category: "Marketing",
    platform: "ChatGPT",
    popular: false,
    tags: ["seo", "editorial", "content"],
    promptText: `Create a practical editorial outline for an informational article targeting readers searching for: "[TOPIC]".

Constraints:
1. Identify the reader's primary question in 1 sentence.
2. Outline 5-7 H2 sections that answer real follow-up questions in logical order.
3. For each section, specify the concrete examples, comparison table, or checklist the writer must include so the page is genuinely useful.
4. Suggest 3 honest FAQ questions without fabricated statistics.
5. Avoid clickbait phrasing or repetitive keyword stuffing.`,
    exampleInput: `Topic: Choosing between local and cloud PDF compression tools for sensitive contracts`,
    exampleOutput: `**Primary Intent**: Help readers decide when browser-local PDF compression is safer and sufficient versus cloud services.
- **H2: How Browser-Local vs Cloud Compression Differs** (Architecture diagram + privacy checklist)
- **H2: Compression Trade-offs on Scanned vs Digital PDFs** (Comparison table of file reduction vs legibility)
- **H2: When Local Tools Are Required** (Contracts, IDs, regulated healthcare/finance docs)...`,
    instructions: [
      "Use the outline to write original prose supported by real testing and examples.",
      "Never publish raw generated outlines without adding verifiable first-hand insights.",
    ],
    relatedSlugs: ["academic-paper-synthesis", "executive-decision-memo", "technical-changelog-editor"],
    isSampleData: false,
  },
  {
    slug: "meeting-action-extractor",
    title: "Transcript to Owner & Action Register",
    shortDescription:
      "Separate confirmed decisions, open questions, and dated action items from messy call transcripts.",
    coverImage: "/prompts/meeting-action-extractor.svg",
    coverAlt: "Meeting transcript distilled into confirmed decisions and action checklist",
    category: "Productivity",
    platform: "Gemini",
    popular: false,
    tags: ["meetings", "operations", "notes"],
    promptText: `Parse the meeting transcript below into three strict lists:
1. Confirmed Decisions (only agreements explicitly finalized)
2. Action Items (Task | Owner | Due Date — write "Unassigned" or "TBD" if missing; never guess)
3. Unresolved Questions (items deferred or still debated)

Exclude small talk and repetition.

Transcript:
[PASTE_TRANSCRIPT]`,
    exampleInput: `Maya: Let's ship the mobile filter drawer on Thursday. Dev: I'll test Safari iOS tomorrow morning. Maya: Should we also redesign the footer now? Dev: Let's decide next week after analytics review.`,
    exampleOutput: `### Confirmed Decisions
- Ship the mobile filter drawer on Thursday.

### Action Items
- Test mobile filter drawer on Safari iOS | Dev | Tomorrow morning

### Unresolved Questions
- Whether to redesign the footer (deferred until next week's analytics review).`,
    instructions: [
      "Remove confidential customer PII before pasting transcripts into external tools.",
      "Confirm unassigned action items directly with attendees.",
    ],
    relatedSlugs: ["executive-decision-memo", "academic-paper-synthesis", "documentation-gap-finder"],
    isSampleData: false,
  },
];

export function getPromptBySlug(slug: string): PromptItem | undefined {
  return PROMPTS.find((item) => item.slug === slug);
}
