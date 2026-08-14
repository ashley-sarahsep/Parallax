/**
 * Follow-up one-pager (spec §4.5). A shareable document that helps the internal
 * champion re-sell the value to stakeholders who weren't on the call — giving
 * them structure so they don't fall back on generic language.
 *
 * Generated WITH the envisionment as context, so the condensed version in the
 * one-pager stays consistent with the fuller narrative (CLAUDE.md asymmetry).
 */
import { prospectContextBlock } from './context';

export function buildOnePagerPrompt(prospect, { envisionment } = {}) {
  const envBlock = envisionment
    ? `\nTHE ENVISIONMENT (condense this into the "what your workflow looks like" section; stay consistent with it):\n${envisionment}\n`
    : '';

  return `Generate a follow-up one-pager for this prospect — a clean, skimmable document the internal champion can forward to stakeholders who weren't on the call. Its job is to help them explain the value in their own words. Keep it tight; this is a one-pager, not a report.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}
${envBlock}
Use Markdown "## " headings. Structure:

## What we discussed
A brief recap in the prospect's language, not the vendor's — what they told you matters.

## The problems this addresses
The key pain points identified, each with a sentence on how the product addresses it. Honest — if something is only partially addressed, say so.

## What your workflow looks like with this in place
A condensed version of the envisionment — a short, concrete picture of the transformed day/week. If an envisionment is provided above, distill it faithfully.

## Proof
Proof points relevant to THIS prospect's industry and size, drawn only from the product's real case studies. If there are none that fit, say what kind of proof you'd want rather than inventing any.

## Next steps
Clear, low-friction next steps.

Write for a reader who wasn't on the call. Be specific but concise. Flag any assumptions. Write only the one-pager — no preamble.`;
}
