/**
 * Discovery deepeners (spec §4.6, §9.5 + Output Format Redesign). Questions to
 * ask in the NEXT conversation, drawn from the gaps in what's currently known.
 *
 * Generated WITHOUT the envisionment as context — deliberately (CLAUDE.md).
 * Their job is to find what's missing, not to riff on what's already been
 * generated; seeing the envisionment would bias them toward confirming it.
 *
 * Format (redesign): already the most scannable output. Two changes — a
 * "context you already have" summary up top so the rep sees what's confirmed at
 * a glance, and questions grouped by PRIORITY (impact on the deal), not just by
 * framework category. Each question keeps a one-line "why" and "listen for".
 */
import { prospectContextBlock } from './context';

export function buildDeepenersPrompt(prospect) {
  return `Analyse the prospect context below and identify what's MISSING — the gaps that, if filled, would most improve the deal brief and the sales approach. Format for fast scanning.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}

Use Markdown. Structure:

## What you already have
A 3–6 line snapshot of what's confirmed about this prospect (company, contact, the pain/context already captured) — so the rep sees at a glance what's known before focusing on what's missing. Bold the key facts. Keep it tight.

## Questions to ask next
The questions, grouped by PRIORITY, not framework category — lead with the ones that would most change the deal brief if answered. Use "### P1 — most important", "### P2", "### P3" subheaders.

Under each priority, list the questions. For EACH question, a "#### " heading that is the question itself, worded conversationally (the way a rep naturally asks it, not interrogatively), then two lines:
- **Why it matters:** one line — what the rep can do with the answer.
- **Listen for:** one line — the signals in the response that point to deeper concerns or opportunities.

Also tag each question's gap type inline in the Why line where useful — MISSING (never gathered), ASSUMED (working from it unconfirmed), or SURFACE (known only shallowly).

Aim for the 4–6 questions that matter most. Write only the deepeners — no preamble.`;
}
