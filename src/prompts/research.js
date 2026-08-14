/**
 * Research enrichment prompts (build order step 4).
 *
 * Three focused web-search tasks that deepen the rep's understanding of the
 * world they're selling INTO — not the product they're selling (spec §4.2).
 * Each returns findings the rep reviews before anything is folded in.
 *
 * Two principles run through every prompt, straight from the builder context:
 *   - Situated, not generic. "Digital-health platforms serving hospital systems
 *     face CMS interoperability pressure," not "healthcare is changing."
 *   - Honest over complete. If the web doesn't support a finding, return fewer
 *     findings — or none — rather than inventing a plausible one. Each finding
 *     is marked "confirmed" (from a source) or "inferred" (an industry pattern),
 *     so the rep can tell what to trust.
 */

// The three research tasks, with the prospect fields each needs to run.
export const RESEARCH_TYPES = [
  { type: 'industry', label: 'Industry context', requires: ['industry'] },
  { type: 'company', label: 'Company news', requires: ['companyName'] },
  { type: 'painpoints', label: 'Likely pain points', requires: ['industry'] },
];

const SHARED_OUTPUT_RULES = `Use web search to ground what you can. Then return ONLY a JSON array — no prose, no markdown fences — of findings in this shape:

[
  {
    "title": "",        // a short, specific headline
    "summary": "",      // 2–3 sentences, concrete and situated to this prospect
    "source": "",       // the URL or publication it came from; "" if inferred
    "confidence": ""    // "confirmed" if from a source, "inferred" if an industry pattern
  }
]

Rules:
- Prefer specific over generic. Tie findings to this company's size, vertical, and role — not the broad industry.
- Return only what you can support. If search turns up little, return fewer findings (an empty array [] is a valid, honest answer). Do not fabricate news, numbers, or quotes.
- Mark each finding's confidence honestly. "inferred" is fine and useful; a fake "confirmed" is not.
- Keep it to the 3–5 findings that would most change how the rep prepares.

Return the JSON array only.`;

export function buildResearchPrompt(type, prospect) {
  const {
    companyName,
    industry,
    industryDetail,
    companySize,
    contactRole,
  } = prospect;

  const vertical = industryDetail || industry;
  const sizeClause = companySize ? ` (roughly ${companySize} employees)` : '';

  if (type === 'industry') {
    return `You are briefing a B2B sales rep before they engage ${companyName || 'a prospect'}, a ${vertical} company${sizeClause}. Research the current pressures, trends, and challenges specific to ${vertical} companies of this size heading into 2026 — regulatory shifts, market dynamics, where teams like theirs are investing.

${SHARED_OUTPUT_RULES}`;
  }

  if (type === 'company') {
    return `You are briefing a B2B sales rep before they engage ${companyName}, a ${vertical} company${sizeClause}. Research anything recent and specific about ${companyName} itself: funding, leadership changes, product launches, strategy shifts, notable news. Only report what you can actually find about THIS company — if you can't confirm it's the right company or find real news, return an empty array rather than guessing.

${SHARED_OUTPUT_RULES}`;
  }

  // painpoints
  const role = contactRole || 'an operations leader';
  return `You are briefing a B2B sales rep before they engage ${companyName || 'a prospect'}. Their contact is ${role} at a ${vertical} company${sizeClause}. Research the common day-to-day operational pain points and frustrations someone in a ${role} role at a company like this typically deals with — the recurring, patterned problems that would make them take a sales call.

${SHARED_OUTPUT_RULES}`;
}
