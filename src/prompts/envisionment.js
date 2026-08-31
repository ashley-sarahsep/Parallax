/**
 * Envisionment prompt (the core output). Goes in the USER prompt — specific to
 * this one prospect.
 *
 * Format (spec: Output Format Redesign): a scannable *working document*, not an
 * essay. A rep opens it 3 minutes before a call and needs to find the specific
 * thing they need fast — so headers do real work, the first line of each section
 * is the takeaway, facts are bolded as a scanning layer, and the signature
 * "envision it" snippets are prominent. The depth, the perspective-shift, and
 * the honesty stay; the wall of text goes.
 *
 * Voice stays factual third-person (a briefing for the rep, not a letter to the
 * prospect) with confirmed context stated plainly and inferred context hedged.
 *
 * Output is Markdown so it renders into the reading view / editor. Conventions
 * the reading styles rely on: "## " section headers, "### " sub-headers,
 * "> " blockquotes for the ENVISION IT snippets, "---" between connection
 * blocks, **bold** for the facts a scanner needs, *italics* for inferred notes.
 */
import { prospectContextBlock } from './context';

export function buildEnvisionmentPrompt(prospect) {
  return `Generate an Envisionment for this prospect — a scannable working brief that helps a rep step into the prospect's world and walk into the next call sharper. This is read in 3 minutes before a call and glanced at during it, so format for scanning, not for reading like an essay.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}

FORMAT RULES (follow these exactly):
- Scannable over readable. Short paragraphs (2–3 sentences max), fragments where they read faster ("800+ invoices/month. Manual entry into Sage 300. Team of 3."). No walls of text.
- Headers do real work — name the actual content ("Card reconciliation across 8 properties"), never generic labels. The first line of each section is the takeaway.
- Bold the facts, not the sentence structure. Bold names, numbers, systems, and the critical terms a scanning rep needs — so reading only the **bold** reconstructs the gist. Never bold topic-sentence openers or transitions.
- Confirmed vs inferred, visually distinct. State rep-provided/confirmed context plainly. Write anything inferred from research, role, or industry pattern in *italics* and hedge it ("*likely…*", "*teams like this often…*") — never as fact.
- Voice: factual third-person about the prospect ("the AP team", "Robert's world") — not "you/your". Invent nothing: no fake metrics, names, or quotes.

STRUCTURE (use "## " headers exactly as named; adapt depth to how much context there is):

## At a glance
The 10-second anchor — structured lines, not prose. Company; then contact · role · size · any key structural facts. Then short labeled lines: WHY NOW, STAGE, URGENCY, EVALUATED (competitors). Keep it tight.

## Their world right now
The empathy section — 3–5 short snapshots (1–3 sentences each) of what the prospect's reality actually *feels* like: the friction, the workarounds, the political dynamics, the human reality behind the data. Capture what a CRM field can't — the tensions and unspoken pressures. Vivid enough that the rep could say it back to the prospect and hear "yes, exactly." Lead each snapshot with a bolded anchor phrase.

## What we don't know yet
The gaps — often more important than what's confirmed. Two labeled groups:
- **❓ Open questions** — 2–4 specific questions the rep can ask, each on its own, followed by an indented "→" line on *why the answer matters* (how it changes the approach).
- **⚠ Assumptions to verify** — anything being taken on faith (especially product-fit assumptions), each with a "→" line on what it affects and why it must be checked.

## How it connects
The product-to-prospect mapping. One block per major pain, separated by "---". Each block:
- **PAIN:** the specific pain, in their terms
- **CONNECTS TO:** the capability/feature that maps to it
- an **ENVISION IT** snippet as a blockquote ("> ") — 2–3 sentences picturing one concrete moment in their work life that's *different* after adoption. Not a feature description, not marketing — a vivid, credible before/after. This is the signature element; make it land.
- **FIT:** an honest assessment (strong / partial / rollout-challenge / etc.)
- **PROOF:** a relevant case study from the product context if one fits — with its real caveats; if none fits, say so plainly
- **⚠ GAP:** any unconfirmed dependency to flag

## Landmines & dynamics
Short, direct warnings — the things that make a rep step wrong. Political context, who to pitch what, honesty traps (e.g. an integration not to bluff about), a skeptical stakeholder to handle directly. Lead each with a bolded phrase.

## If this works
3–4 concrete snapshots of the transformed state (not a narrative essay) — specific moments the rep could paint for the prospect. Include one on what *doesn't* change (the credibility anchor).

Before finishing: (1) Could a rep read only the headers, the at-a-glance, and the ENVISION IT snippets and walk into the call? (2) Is every inferred claim italic/hedged, not stated as fact? (3) Did you address the prospect as "you"? Rewrite it in third person.

Write only the envisionment — no preamble, no meta-commentary.`;
}
