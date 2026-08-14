/**
 * Envisionment prompt (the core output). Goes in the USER prompt — it's specific
 * to this one prospect. The structure is a scaffold, not a straitjacket: the
 * model adapts it to how much context it has, and writes more flagged
 * assumptions when context is thin (spec §9.5).
 *
 * Output is Markdown (## section headings) so it renders cleanly into the
 * reading view and the editor.
 */
import { prospectContextBlock } from './context';

export function buildEnvisionmentPrompt(prospect) {
  return `Generate an Envisionment for this prospect — a narrative of what their world looks like after adopting our product. Write it in the second person ("your team," "your Monday morning"), addressed to the prospect.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}

STRUCTURE (adapt to the depth of context — more context means a more specific narrative; less context means more clearly flagged assumptions). Use Markdown "## " headings for each section:

## The current state
1–2 paragraphs reflecting their world as it is today, specific enough that they'd read it and think "yes, that's exactly right." Include the friction, the workarounds, the time sinks — in their language.

## The transition
1 paragraph, honest about the adoption path: how long, what the team learns, what changes during migration. This section earns trust — acknowledging the real cost of change is what makes the benefits believable.

## The transformed state
2–3 paragraphs, the core. What a day, week, or month looks like after adoption — concrete scenarios, real moments, specific workflows that are different. Not "you'll save time" but the exact Thursday afternoon that frees up and what they do with it instead.

## What stays the same
1 paragraph. What the product doesn't change; what they already do well that continues. The credibility anchor.

## What this means for [stakeholder]
Optional — only if stakeholders are known. A short paragraph per stakeholder mapping the transformed state to what they specifically care about.

BEFORE YOU WRITE, ask yourself: "Is this specific enough that it could only be about this one prospect?" If not, make it more specific. Where you don't have enough context to be specific, flag exactly what you'd need to learn rather than filling the gap with a plausible guess.

Write only the envisionment itself — no preamble, no meta-commentary about the task.`;
}
