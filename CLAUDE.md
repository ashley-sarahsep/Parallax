# CLAUDE.md — Parallax

## What This Project Is

Parallax is a sales enablement tool that helps B2B sales reps bridge the empathy gap between their product expertise and their prospect's reality. It generates prospect-specific narratives ("prospect briefs") that show prospects what their world looks like after adopting the product — in their language, about their workflows, with their pain points resolved in concrete terms.

The tool serves both sides of the sales conversation simultaneously: it pulls the rep out of their product-centric frame and into the prospect's shoes, and it helps the prospect imagine a future state they couldn't construct on their own.

## Key Documents

- **`docs/parallax-spec.md`** — Full product specification: philosophy, features, data model, prompts, technical architecture, phasing, business model. This is the primary reference for what to build and why.
- **`docs/parallax-builder-context.md`** — Background on the builder (Ashley Sepers) and the philosophy behind the product. Read this to understand the quality standards, design sensibility, and values that should inform implementation decisions the spec doesn't explicitly cover.

**Read both documents before starting any major feature work.** The spec tells you what to build. The builder context tells you how to make judgment calls when the spec is silent.

## Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS + CSS custom properties for design tokens (see `src/styles/tokens.css`)
- **Data Persistence:** IndexedDB via Dexie.js (Phase 1 — no backend)
- **AI Layer:** Claude API (Anthropic SDK, browser-compatible). Use current Sonnet model for all generation.
- **Rich Text Editing:** TipTap (ProseMirror-based)
- **State Management:** React Context + useReducer
- **Routing:** React Router v6+

## Build Order (Phase 1)

Build these flows in order. Each one builds on the previous.

1. **Project scaffolding** — Vite + React + Tailwind + Dexie + React Router. Set up the design token layer (`tokens.css`), the app shell (sidebar + main content area), and the route structure. Settings page with API key entry.
2. **Product context setup** — The form where a rep describes their product (value props, features, differentiators, objections, case studies, limitations). Include document upload with Claude API parsing to extract and structure product info from uploaded docs.
3. **Prospect profile creation** — Structured fields + freeform notes. Minimum viable: company name + industry + contact role. Everything else optional at creation.
4. **Research enrichment** — When triggered, makes Claude API calls with web search to research the prospect's industry, company, and common pain points. Results appear as cards the rep can accept, edit, or dismiss.
5. **Prospect Brief generation** — The core output. Streaming generation into a TipTap editor. Read view first, edit mode on click. Version history preserved.
6. **Other outputs** — Demo talking points, follow-up one-pager, discovery questions, and the **demo script** (a spoken-form output generated *from* the talking points, reached via a "Generate demo script" link on the talking-points page; route `/prospect/:id/script`, output type `script`). Same generation/editing pattern as the prospect brief. `OutputPage` supports a `dependsOn` source output ("prospect brief" for talking-points/one-pager, "talking-points" for the script).
7. **Sales framework integration** (spec §4.7) — Phase 1 is prompt-level only: preset pickers (qualification / discovery / messaging) in settings, injected into the system prompt so outputs adapt, with the discovery questions mapped to the active methodology. "Coming soon" placeholder for playbook upload. Field relabeling, qualification scoring, and playbook parsing are Phase 2.
8. **Learning style (the seller-as-learner side)** — Parallax's differentiator is that it models *two* audiences: the prospect (whose world the outputs describe) and the rep, who actually has to absorb these documents before a call. "How you learn" in product setup (`components/product/LearningStyle.jsx`) lets the rep set how information should be laid out for them — structure (bullets / short paragraphs / tables / prose / mixed), density (concise / balanced / thorough), a lead-with-the-bottom-line TL;DR toggle, a tables-&-callouts toggle, and freeform notes. It's the format twin of tone (tone = voice, learning style = form). Stored as `product.learningStyle`, serialized by `learningStyleBlock()` in `prompts/context.js`, and injected into the system prompt after the critical principles. **It is a FORMAT layer only** — opt-in (omitted entirely when unset, like tone/frameworks), and it never overrides an output's required sections or drops a caveat/gap/honesty flag to fit a format. Outputs are written documents, so "visual" means structured layout (tables, callouts), not charts — the UI says so honestly.

## Architecture Decisions

- **Client-side API key for Phase 1.** The user enters their Claude API key in settings, stored in localStorage. This avoids needing a backend. Use `dangerouslyAllowBrowser: true`. This is a conscious choice for solo/portfolio use — the spec documents it explicitly.
- **Streaming responses.** All AI generation should stream into the UI. Use the Anthropic SDK's streaming API. The editor should be read-only during streaming, switching to editable when generation completes.
- **Data layer as a swappable service.** Structure all data access through `services/storage.js` with a consistent interface (get, list, create, update, delete). This makes the Phase 2 migration from IndexedDB to Supabase straightforward.
- **Prompts in their own directory.** All prompt templates live in `src/prompts/`. Each file exports a function that takes context (product, prospect, research) and returns the formatted prompt string. The system prompt builder lives in `prompts/system.js`.
- **Deliberate asymmetry in output generation:** Discovery questions are generated WITHOUT the prospect brief as context (they identify what's missing). Talking points and one-pager ARE generated with the prospect brief as context (they should be consistent with the narrative). Preserve this carefully.

## Prompt Quality

The prompts are the heart of the product. The difference between "generic AI sales tool" and "genuinely useful perspective-shifting tool" lives in the prompt architecture. Key principles:

- Product context goes in the system prompt (stable across prospects)
- Prospect context goes in the user prompt (specific to each generation)
- The model should be explicitly instructed to flag assumptions — "I'm assuming X based on [reason]; confirm this with the prospect"
- The model should write in the prospect's experiential frame, not the product's feature frame
- **Rep-facing outputs are factual third-person** — a briefing *for the rep*, not a second-person letter to the prospect ("the operations team," not "your team"). They offer narrative possibilities over firm promises, hedge inferred context, and separate what's confirmed from what's inferred. This applies to the **prospect brief**, the **demo talking points**, and the **demo script**. Talking points/script may quote lines the rep would *say aloud* as dialogue; the commentary stays third-person. The **one-pager is the deliberate exception** — it's the one output seen by the prospect, so it's prospect-facing (may address the reader, reflects their own words back). (The rep-facing third-person reverses an earlier second-person draft; the one-pager was briefly third-person too, then set back to prospect-facing by the Output Format Redesign. The spec amendments note records the history.)
- **Outputs are scannable working documents, not essays** (Output Format Redesign). A rep opens one 3 minutes before a call and must find what they need fast: headers do real work (name the content), the first line of each section is the takeaway, facts/names/numbers are **bolded** as a scanning layer, inferred context is visually softer (*italic*), action items (questions, things to verify) are prominent, and the prospect brief's "PICTURE THIS" snippets render as prominent callouts (Markdown blockquotes). Reading styles for this live in `src/index.css` (`.prose-reading`).
- Specificity is the quality bar: if you could swap the company name and the output still works, it's too generic

See `docs/parallax-spec.md` Section 9.5 for full prompt templates.

## Design Principles

- **Reading font for generated outputs** — use a serif font (Source Serif 4 or similar) for prospect briefs and other generated narrative content. UI chrome uses the body font (Inter or system).
- **Generous whitespace** — content max-width ~680px for generated outputs, comfortable line-height (1.7).
- **Input ≠ form** — context entry should feel like taking notes, not filling out a CRM. Open text areas with placeholder guidance, not rigid field labels.
- **No LLM-generated-UI aesthetic** — deliberate design choices, not Tailwind defaults. Reference `tokens.css` for the design token layer. When in doubt, go warmer and more restrained rather than default blue/purple.
- **Trust the user** — no unnecessary tooltips, wizards, or hand-holding. Clear empty states and error messages instead.

## Branching Workflow

- **acceptance** — development branch (build here)
- **staging** — testing (merge from acceptance when features are complete)
- **production** — deployed (merge from staging when tested)

## Testing

- **Offline test suite (Vitest + React Testing Library).** `npm test` runs the full
  suite (`npm run test:watch` for watch mode). It covers everything testable
  *without* an API key: spreadsheet/CSV/TSV/XLSX parsing, import column mapping
  (heuristic fallback), storage/IndexedDB CRUD + cascade delete, document-format
  validation, and component smoke tests. It runs in a few seconds.
- Tests live in `src/__tests__/` mirroring the source; fixtures in
  `src/__tests__/fixtures/`. Parsing tests use `// @vitest-environment node`
  (SheetJS misreads an arrayBuffer under jsdom); everything else runs in jsdom.
- **Run `npm test` after changes** and add coverage when you fix a bug, so it
  can't regress. The rule from the test-automation spec: a rep should never hit
  a parsing/import/storage bug during a live API-key session — if they do, that's
  a gap in this suite. AI output quality (prompt behavior, tone, research) is
  judged live with a real key and is out of scope for the offline suite.

## Coding Standards

- Well-commented code explaining *why*, not just *what*
- Consistent file naming matching the project structure in the spec
- Self-documenting variable and function names
- Error handling that gives the user useful information, not "something went wrong"
- Loading states and empty states designed with care, not afterthoughts
- No `console.log` in production code; use proper error boundaries

## What Not To Do

- Don't generate outputs automatically — the rep triggers generation manually
- Don't treat AI outputs as final — they're always drafts, always editable
- Don't flatten the prospect's perspective into the product's categories
- Don't build a dashboard — this is a thinking workspace, not a metrics tool (metrics come in Phase 2)
- Don't over-build Phase 1 — no auth, no backend, no multi-user, no CRM integration yet
