/**
 * Discovery deepeners (spec §4.6, §9.5). Questions to ask in the NEXT
 * conversation, drawn from the gaps in what's currently known.
 *
 * Generated WITHOUT the envisionment as context — deliberately (CLAUDE.md).
 * Their job is to find what's missing, not to riff on what's already been
 * generated; seeing the envisionment would bias them toward confirming it.
 */
import { prospectContextBlock } from './context';

export function buildDeepenersPrompt(prospect) {
  return `Analyse the prospect context below and identify what's MISSING — the gaps in understanding that, if filled, would make the envisionment and the whole sales approach significantly more specific and useful.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}

Categorise each gap as one of:
- MISSING — important context that hasn't been gathered at all
- ASSUMED — context the tool is working from that hasn't been confirmed by the prospect
- SURFACE — something known only shallowly, where going deeper would sharpen everything

Prioritise by impact on output quality — lead with the gaps that would most improve the work if filled.

Use Markdown. For each gap, a "## " heading that is the suggested question itself — worded conversationally, the way a rep would naturally ask it in a call, not interrogatively. Then, underneath:

- **Category:** MISSING / ASSUMED / SURFACE
- **Why it matters:** what the rep will be able to do with the answer — how it improves the envisionment or the approach.
- **What to listen for:** the signals in the prospect's response that point to deeper concerns or opportunities.

Aim for the 4–6 questions that matter most. Write only the deepeners — no preamble.`;
}
