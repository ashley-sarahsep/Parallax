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

  return `Generate demo talking points for this prospect — a guide for walking through the product in THEIR terms, organized around their pain points and workflows rather than a feature tour.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}
${envBlock}
Use Markdown "## " headings. Structure:

## Opening frame
How to set up the demo in the prospect's world — a sentence or two that names their specific pain and promises to show exactly how it changes. Draw on the envisionment's framing if one is provided.

## For each key pain point
One subsection ("### ...") per major pain point. In each: which feature(s) to show, how to describe them in the prospect's language (not the product's), what to emphasize and what to skip for this buyer, and a question to ask after showing it.

## If they raise…
Branching guidance for the objections and concerns this specific prospect is likely to raise — "if they ask about X, show Y; if they seem worried about Z, address it by…". Ground these in the product's honest objection responses and this prospect's stakeholders and competitive situation.

## Closing frame
How to tie the demo back to the envisionment — reinforcing "here's what your world looks like with this in it."

Be specific to this prospect throughout. Where you're assuming something about their setup, flag it so the rep can confirm rather than assert it in the room. Write only the talking points — no preamble.`;
}
