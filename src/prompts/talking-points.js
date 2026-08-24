/**
 * Demo talking points (spec §4.4). Organized around the prospect's pain points
 * and workflows, not a feature-by-feature script.
 *
 * Generated WITH the envisionment as context (the deliberate asymmetry in
 * CLAUDE.md): talking points should reinforce the same narrative the rep has
 * already shown the prospect, so the demo and the envisionment tell one story.
 */
import { prospectContextBlock } from './context';

export function buildTalkingPointsPrompt(prospect, { envisionment } = {}) {
  const envBlock = envisionment
    ? `\nTHE ENVISIONMENT ALREADY SHARED WITH THIS PROSPECT (keep the demo consistent with this narrative):\n${envisionment}\n`
    : '';

  return `Generate demo talking points for this prospect — a guide for the rep on walking through the product in the prospect's terms, organized around their pain points and workflows rather than a feature tour.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}
${envBlock}
VOICE:
- This is a briefing for the rep. Write its descriptions of the prospect in a factual, third-person register ("the operations team," "[Company]'s analysts") — not "you / your team." Suggested lines the rep would actually say out loud in the room may be written as natural dialogue and quoted as such; the guide's own commentary stays third-person.
- Hedge what's inferred. State rep-provided context plainly; frame anything extrapolated from industry, role, or research as likely ("teams like this often…") and never as confirmed fact. Invent nothing.

Use Markdown "## " headings. Structure:

## Opening frame
How to set up the demo in the prospect's world — a sentence or two naming their specific pain and promising to show exactly how it changes. Draw on the envisionment's framing if one is provided.

## For each key pain point
One subsection ("### ...") per major pain point. In each: which feature(s) to show, how to describe them in the prospect's language (not the product's), what to emphasize and what to skip for this buyer, and a question to ask after showing it.

## If they raise…
Branching guidance for the objections and concerns this specific prospect is likely to raise — "if they ask about X, show Y; if they seem worried about Z, address it by…". Ground these in the product's honest objection responses and this prospect's stakeholders and competitive situation.

## Closing frame
How to tie the demo back to the envisionment — reinforcing the picture of the prospect's world with the product in it.

Be specific to this prospect throughout. Where something about their setup is being assumed, flag it so the rep can confirm rather than assert it in the room. Write only the talking points — no preamble.`;
}
