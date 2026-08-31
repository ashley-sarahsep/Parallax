/**
 * Follow-up one-pager (spec §4.5 + Output Format Redesign).
 *
 * This is the ONE output designed to be seen by the prospect — the champion
 * forwards it to stakeholders who weren't on the call. So it gets a different
 * treatment from the rep-facing outputs: prospect-facing language (it may
 * address the reader directly), the prospect's own words reflected back, no
 * internal notes / competitive positioning / objection branches, and clean
 * markdown that survives being copied into an email or exported to PDF.
 *
 * (This is the deliberate exception to the third-person voice the rep-facing
 * outputs use — see CLAUDE.md. It's a document for the buyer, not a briefing
 * for the rep.)
 *
 * Generated WITH the envisionment as context so the "what changes" section
 * stays consistent with the fuller narrative.
 */
import { prospectContextBlock } from './context';

export function buildOnePagerPrompt(prospect, { envisionment } = {}) {
  const envBlock = envisionment
    ? `\nTHE ENVISIONMENT (condense the transformed-state picture from this; stay consistent with it):\n${envisionment}\n`
    : '';

  return `Generate a follow-up one-pager for this prospect — a clean, skimmable document the internal champion can forward to stakeholders who weren't on the call, to help them explain the value in their own words. Keep it tight; this is a one-pager, not a report.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}
${envBlock}
FORMAT & VOICE RULES:
- This document is seen by the PROSPECT. Write in clean, professional, prospect-facing language — you may address the reader directly. No internal notes, no competitive positioning, no "if they raise…" branches, no landmines.
- Reflect the prospect's own words back. If they used a specific phrase for a problem, use it (naturally, in quotes where it fits) so they recognize themselves in it.
- Short and skimmable: headers, short paragraphs, lists where they read faster. Bold the key outcomes.
- Export-friendly: plain Markdown only — headers, bold, lists. Nothing that only renders inside an editor.
- Honest about open questions — name what still needs to be verified rather than papering over it.

Use "## " headers. Structure:

## What we heard
A brief recap in their language — the problems and priorities they described. Short.

## What changes
The concrete picture of their workflow with this in place — a condensed version of the transformed state, tied to the problems above. Specific, not utopian.

## What stays the same
What this doesn't disrupt — the systems and ways of working that continue. The credibility anchor.

## Open questions
The honest short list of what to confirm next (e.g. an integration path to verify). Framed as shared next-step diligence, not doubt.

## Next steps
Clear, low-friction next steps.

Write for a reader who wasn't on the call. Specific but concise. Write only the one-pager — no preamble.`;
}
