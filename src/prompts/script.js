/**
 * Demo Script (spec: Output Format Redesign, Output 5). A full conversational
 * script for the demo — the actual words the rep would say, in order, with
 * transitions and check-in moments.
 *
 * Generated FROM the talking points, not from the raw prospect context — it
 * builds on the already-tailored talking points so the script says what the
 * talking points say, just in spoken form. This keeps the two consistent.
 *
 * For newer reps, reps in an unfamiliar domain, or anyone rehearsing a
 * high-stakes call. Experienced reps work from the talking points directly.
 */

export function buildScriptPrompt(_prospect, { talkingPoints } = {}) {
  const source = talkingPoints
    ? `TALKING POINTS TO TURN INTO A SCRIPT:\n${talkingPoints}`
    : 'No talking points were provided — generate the talking points first.';

  return `Generate a conversational demo script from the talking points below. Write it as the actual words the rep would say out loud in the meeting — not a document about the demo, but the demo itself, spoken.

${source}

RULES:
- Build ON the talking points — the script should say what they say, in spoken form. Don't introduce new claims or pain points that aren't in the talking points.
- Write as if coaching the rep on exactly what to say. Conversational: contractions, short sentences, fragments — the way people actually talk in a meeting.
- Natural transitions between sections ("So that's the AP side. Let me show you the other piece you mentioned — the card reconciliation…").
- Include stage directions in [brackets]: [pause for response], [share screen — show invoice OCR flow], [if they nod, continue; if they look skeptical, ask…].
- Include [check in] moments — a "Does that match what you're seeing?" beat after each major section.
- Fold the "if they raise…" branches in inline as forks, not a separate section.
- Where the talking points flag an honesty caveat (e.g. an unconfirmed integration), script the rep saying it plainly — that candor builds trust.
- Length: something a rep could rehearse in about 15 minutes.

Use Markdown. Put spoken lines in quotes and stage directions in [brackets] on their own lines; separate major beats with "---". Write only the script — no preamble.`;
}
