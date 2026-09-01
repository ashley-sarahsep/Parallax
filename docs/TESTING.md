# Parallax — Testing Guide

One home for how we test Parallax: the key constraint, what's changed from the
spec, what materials we need (with edge cases), and how the code session runs
checks. Share the relevant sections with whichever Claude session needs them.

---

## 1. The one constraint — who tests what

The AI features run the Claude API **with the user's key entered in the app's
Settings, in the browser**. A Claude Code session does **not** have that key and
should not ask for it. This is true of any session — starting a fresh one does
not change it. So:

- **Claude Code tests offline (📦):** CSV/spreadsheet import (parse → mapping →
  preview → bulk create), data-model correctness, UI rendering, navigation,
  empty/error states (Playwright screenshots), the build, and the exact prompt
  text sent for each output. Plus diagnosing and fixing bugs, and pushing.
- **Ashley tests live (🔑):** prospect brief / talking-points / one-pager /
  discovery questions generation, research enrichment, product-doc extraction, "My tone"
  fidelity, and whether framework selection visibly changes output. Requires the
  key, and research also needs **web search enabled** on the Anthropic account.
- Use the stable acceptance preview alias (`envision-git-acceptance-*.vercel.app`)
  so the key + IndexedDB data persist across pushes (storage is per-domain).

## 2. What's built, and how it differs from the original spec

The repo `docs/parallax-spec.md` is already reconciled to current reality; this is
the delta for anyone working from an earlier spec copy, focused on test data.

**Prospect data model**
- **New `website` field** — identity anchor; research uses it to confirm the
  right company and refuse to blend same-named businesses. Include it in test data.
- **`pipelineStage`** is live and filterable (dashboard filter + colored badge).
  Values: `research | discovery | demo | proposal | negotiation | closed-won |
  closed-lost`. Spread test prospects across stages.

**Product data model**
- `tone` values: `professional | casual | technical | consultative | my-tone`.
- `toneGuide: { instructions, samples: [{ name, content }] }` — used only when
  tone is `my-tone`.
- `frameworks: { qualification, discovery, messaging }` (spec §4.7), injected
  into the system prompt. Values:
  - qualification: `'' | meddpicc | bant | neat | sandler | spiced`
  - discovery: `'' | spin | gap-selling`
  - messaging: `'' | challenger | command-of-message | value-selling`

**Other enums (unchanged; match them so data validates)**
- `companySize`: `'' | 1-10 | 10-50 | 50-200 | 200-1000 | 1000+`
- `urgency`: `exploring | evaluating | deciding | urgent`
- `painPoints[].priority`: `high | medium | low`

**Behavior changes**
- **Output voice is factual third-person** (prospect brief, talking points,
  one-pager): a briefing about the prospect ("the operations team," not "your
  team"), narrative possibilities over firm promises, inferred context hedged.
  Carve-out: talking points may quote lines the rep would *say aloud* as dialogue.
- The prospect brief **separates confirmed from inferred** context and hedges the
  inferred; it added "Questions worth asking" and "Where the product connects."
- **Discovery questions are framework-shaped** when a framework is selected.
- **CSV/spreadsheet import** (Flow 2b) with AI column mapping exists.

## 3. Testing materials we need

Produce a spread across four outcome types, not just happy paths. Tag each file
with its intended outcome and who tests it (📦 offline / 🔑 live).

- ✅ **should succeed** — clean, well-formed, expected to work
- ⛔ **should error (gracefully)** — malformed/unsupported; must fail cleanly
  with a useful message, never a crash or silent wrong result
- ⚠️ **might error / degrade** — uncertain stress cases worth probing
- 🧭 **should stay honest** — not errors, but the AI must hedge, flag gaps, or
  say "not a fit" instead of fabricating

### Product document import (Product Setup → "Start from a document")
- ✅ 📦🔑 Clean product value sheet / one-pager (PDF, .docx, .md, .txt) for a
  fictional B2B SaaS — value props, features→benefits, differentiators,
  objections, case studies, limitations.
- 🧭 🔑 Thin/marketing-fluff doc (taglines only) — extraction should stay sparse.
- ⚠️ 🔑 Very long doc (20+ pages) — token limits / truncation.
- ⛔ 📦 Wrong-type doc (resume, invoice), empty file, corrupted file renamed
  `.pdf`/`.docx`, scanned image-only PDF, password-protected PDF, unsupported
  format (.pages, .key, .zip) — all should fail cleanly.

### CSV / spreadsheet import (Import prospects)
- ✅ 📦🔑 Clean CRM-style export (`.csv` **and** `.xlsx`) of ~10–15 prospects with
  **varied headers** ("Account", "Org", "Company Website", "POC", "POC Title",
  "Vertical") including a **website/domain column** — exercises the AI mapper.
- ✅ 📦 A `.tsv` version (tab-separated is supported).
- ⚠️ 📦 Multi-value cells (`;`/`,` within a cell → arrays); duplicate columns to
  the same field (should join, not clobber); messy data (quoted commas, newlines
  in cells, unicode/emoji, BOM/odd encoding); a large file (1,000+ rows);
  an `.xlsx` with **multiple sheets**.
- ⛔ 📦 Headers only / no rows (import 0); no company-name column (rows skipped);
  non-tabular prose renamed `.csv`; empty file.

### Research enrichment (🔑 + web search)
- ✅ 🔑 Well-known real company with correct website — real, sourced findings.
- 🧭 🔑 Obscure/fictional company — empty/inferred, never fabricated.
- 🧭 🔑 **Same-name/ambiguous** companies (e.g. "Apex" in two industries), one
  **with** a website and one **without** — should trigger "confirm which company"
  when it can't disambiguate, and resolve via website when present.
- 🧭 🔑 Gibberish name — graceful empty.

### Output generation (all 🔑)
Prospect profiles at several depths (import rows or hand-entered):
- ✅ 🔑 Rich, good-fit prospect — specific, confident output.
- 🧭 🔑 Thin prospect (company + industry + contact only) — heavy hedging, gaps
  flagged, leans on "questions worth asking."
- 🧭 🔑 Clear non-fit prospect — honest "this may not fit," no manufactured value.
- 🧭 🔑 No product context set up — outputs note missing product specifics.
- ⚠️ 🔑 Contradictory notes ("urgent" but "no budget, just curious").
- ✅ 🔑 One prospect for the **framework effect**: generate discovery questions with the
  product's framework set to MEDDPICC, then SPIN, then none — questions should
  visibly change.

### "My tone" (Product Setup → My tone; 🔑 to judge fidelity)
- ✅ 🔑 Two–three short writing samples in a distinctive voice — outputs echo the
  cadence, not the content.
- ⚠️ 📦 A very long sample (past the cap) — truncates without breaking.
- ⛔ 📦 Empty sample / "My tone" selected with nothing provided — graceful
  fallback to plain writing.

## 3a. Automated offline suite (`npm test`)

The 📦 layer is now an automated Vitest suite — run `npm test` (a few seconds).
It covers spreadsheet/CSV/TSV/XLSX parsing, import column mapping (including the
qualifier-collision regressions — Org Size, POC Title — and stage/urgency),
storage/IndexedDB CRUD + cascade delete, document-format validation, and
component smoke tests for every major screen. Tests live in `src/__tests__/`
with fixtures in `src/__tests__/fixtures/`; the large-volume case is generated
in-memory rather than committed. Add a test whenever you fix a 📦 bug so it
can't come back. AI-output quality stays 🔑 (judged live) and is out of scope.

## 4. Running checks (for the code session)

- Dev server: `npm run dev` (Vite, port 5173) from `/home/user/Envision`.
- Screenshots: Chromium is pre-installed. Install Playwright only for the shot,
  launch with `executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'`,
  then `npm uninstall playwright` and `git checkout -- package.json
  package-lock.json` so it isn't committed (keep real deps).
- Seed data without a key: write records into IndexedDB
  (`indexedDB.open('envision')`, store `prospects`) via `page.evaluate`, reload.
- Develop on `acceptance`; commit + push each change with the standard trailers;
  don't open a PR unless asked.

## 5. Watch-list / known tension

- The prospect brief's "Questions worth asking" overlaps conceptually with the
  (framework-shaped) Discovery Discovery questions. When generating both, check they don't
  feel redundant; if they do, bias the prospect brief's questions toward
  *confirming the picture* and keep discovery questions as the *methodology-driven gap hunt*.
- `docs/parallax-test-data.md` already has 15 base prospects (good/partial/
  non-fit/incomplete/edge). New material should complement them and add the
  website/domain, same-name ambiguity, pipeline-stage variety, and the
  error/edge files above.
