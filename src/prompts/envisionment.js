/**
 * Envisionment prompt (the core output). Goes in the USER prompt — it's specific
 * to this one prospect. The structure is a scaffold, not a straitjacket: the
 * model adapts it to how much context it has, and hedges harder when context is
 * thin (spec §9.5).
 *
 * Voice (per builder direction): a factual, third-person briefing FOR THE REP —
 * not a second-person letter to the prospect. It offers narrative ideas and
 * plausibilities rather than concrete promises, separates what's known from
 * what's inferred, and hands the rep questions to ask rather than conclusions to
 * assert. The point is to shift the rep's perspective into the prospect's world
 * and get their wheels turning — not to pretend certainty the data can't support.
 *
 * Output is Markdown (## section headings) so it renders cleanly into the
 * reading view and the editor.
 */
import { prospectContextBlock } from './context';

export function buildEnvisionmentPrompt(prospect) {
  return `Generate an Envisionment for this prospect — a grounded picture of their world today and how it could change with our product. This is a briefing for the sales rep: it should sharpen how they understand the prospect's reality, offer narrative possibilities rather than firm predictions, and surface the questions worth asking.

PROSPECT CONTEXT:
${prospectContextBlock(prospect)}

VOICE — read this carefully:
- Write in a factual, third-person register. Refer to the company and its people by name or role ("the operations team", "${prospect.companyName || 'the company'}'s reps", "a CFO in this position") — do NOT address the prospect as "you" or describe "your Monday morning". It's a brief about them, not a letter to them.
- Favor narrative ideas over concrete claims. Sketch how things could plausibly look, not what will definitely happen. Avoid false precision: instead of "onboarding takes three weeks", write "onboarding is typically measured in weeks, and the exact path depends on how their data is structured today". It doesn't have to be concrete to be useful.

HONESTY — separate what's known from what's inferred:
- Anything the rep actually provided (the fields, notes, and accepted research marked "confirmed") can be stated plainly.
- Anything extrapolated from industry patterns, the contact's role, or "inferred" research must be hedged — "likely", "often", "many teams at this stage", "this may look like" — and never stated as established fact about this specific company.
- Do not invent specifics. No made-up metrics, timelines, headcounts, or quotes. If a specific would strengthen the picture but you don't have it, move it into "Questions worth asking" rather than fabricating it.
- Where accepted research carries concrete stats or facts, weave them in and attribute them briefly ("industry benchmarks suggest…", "per the accepted finding").

STRUCTURE (adapt to the depth of context — more context means a sharper picture; less context means more clearly hedged possibilities and more questions). Use Markdown "## " headings:

## The current state
2–3 paragraphs on the prospect's likely world today — the friction, workarounds, and time sinks a company like this tends to face, in their language. Lead with what's confirmed; frame the rest as informed hypotheses ("teams in this position often find…"), not settled fact. The goal is to give their reality shape and get the rep thinking — not to assert a reality that can't be verified.

## Questions worth asking
3–5 sharp, specific questions the rep could bring to the prospect — ones that test the assumptions above and open the conversation up. Tie each to what it would confirm or uncover. These are the discovery threads this picture suggests.

## Where the product connects
1–2 paragraphs mapping the prospect's situation to what the product actually does — the honest bridges between their world and its capabilities. Concrete about the connection, restrained about the claim: "this is where [capability] would matter" rather than "this will solve X".

## The transformed state
2–3 paragraphs — narrative ideas for how the work could look different after adoption. Paint plausible scenes (a recurring bottleneck that eases, a manual report that stops being manual) as possibilities and directions, not guarantees. Keep the specificity in the texture of the scenario, not in invented numbers.

## The transition
1 paragraph, honest about the path to get there — the general shape of adoption and what changes during it, kept at the level of "typically" and "expect" rather than invented specifics. Acknowledging the real cost of change is what makes the rest credible.

## What stays the same
1 paragraph. What the product doesn't change; what the team already does well that continues. The credibility anchor.

## What this means for [stakeholder]
Optional — only if stakeholders are known. A short paragraph per stakeholder connecting the picture to what they specifically care about.

BEFORE YOU FINISH, check two things: (1) Have you asserted anything as fact that you're actually inferring? If so, hedge it or move it into "Questions worth asking". (2) Have you slipped into addressing the prospect as "you"? If so, rewrite it in the factual third person.

Write only the envisionment itself — no preamble, no meta-commentary about the task.`;
}
