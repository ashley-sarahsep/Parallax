/**
 * Demo talking points (spec §4.4 + Output Format Redesign). A scannable demo
 * guide organized around the prospect's pain points — not a feature tour.
 *
 * Generated WITH the envisionment as context (the deliberate asymmetry in
 * CLAUDE.md): the demo should reinforce the same narrative the rep has already
 * shown the prospect. A rep glances at this during the call, so it's formatted
 * for scanning: short lines, bolded facts, findable branches.
 *
 * Voice stays factual third-person about the prospect; lines the rep would
 * actually say out loud in the room may be quoted as natural dialogue.
 */
import { prospectContextBlock } from './context';

export function buildTalkingPointsPrompt(prospect, { envisionment } = {}) {
  const envBlock = envisionment
    ? `\nTHE ENVISIONMENT ALREADY SHARED WITH THIS PROSPECT (keep the demo consistent with this narrative):\n${envisionment}\n`
    : '';

  return `Generate demo talking points for this prospect — a scannable guide for walking through the product in the prospect's terms, organized around their pain points rather than a feature tour. A rep glances at this during the call, so format for scanning.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}
${envBlock}
FORMAT RULES:
- Scannable: short lines and fragments, not paragraphs. Bold the facts, names, and systems a rep needs to catch at a glance.
- Voice: factual third-person about the prospect in the guide's own commentary. Lines the rep would say out loud may be quoted as natural dialogue.
- Hedge what's inferred (*italics*); state confirmed context plainly. Invent nothing.

Use "## " headers. Structure:

## Opening frame
1–2 tight lines naming the prospect's specific pain and promising to show exactly how it changes. Draw on the envisionment's framing if provided.

## Pain by pain
One "### " subsection per major pain (name the pain in the header). In each, short labeled lines:
- **Show:** which feature(s) to demo
- **Say:** how to describe it in their language (a natural line the rep can say)
- **Skip:** what not to dwell on for this buyer
- **Ask:** the question to land after showing it

## If they raise…
Findable branches for this prospect's likely objections — "**If** they ask about X → show Y / say Z". Ground them in the product's honest objection responses and this prospect's stakeholders and competitors. One line each.

## Closing frame
1–2 lines tying the demo back to the envisionment — the picture of their world with the product in it.

Flag any assumption about their setup (*italics*) so the rep confirms rather than asserts it in the room. Write only the talking points — no preamble.`;
}
