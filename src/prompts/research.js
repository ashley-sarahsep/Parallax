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
    "source": "",       // the URL or publication it came from; "" if not from a source
    "confidence": "",   // "confirmed" | "inferred" | "unverified" (see below)
    "caveat": ""        // what the rep should double-check; "" if nothing
  }
]

Confidence — be honest and strict about this, because the rep will quote these:
- "confirmed" — directly backed by a source you found. Put the source URL.
- "inferred" — a general industry/role/size PATTERN, not a specific claim about THIS company (e.g. "teams this size usually batch invoices weekly"). Fine and useful.
- "unverified" — something that may be true of THIS specific company but you are NOT sure of — a detail you half-remember, couldn't fully confirm, or found weak/conflicting evidence for. Use this whenever you're tempted to state a company-specific fact you can't stand behind. NEVER mark such a thing "confirmed." Put in "caveat" exactly what to verify and, if you can, where (e.g. "Check their newsroom — the funding round may be a different year").

Rules:
- Prefer specific over generic. Tie findings to this company's size, vertical, and role — not the broad industry.
- Prefer concrete, sourced numbers. Where a credible figure exists — a benchmark, market size, adoption rate, typical cost or time — include it with its source. Never invent, round, or approximate a number to seem precise; if you're unsure of a number, mark it "unverified" and say so in the caveat.
- Return only what you can support. If search turns up little, return fewer findings (an empty array [] is a valid, honest answer). Do not fabricate news, numbers, or quotes.
- When in doubt about a company-specific claim, mark it "unverified" rather than dropping it — a flagged lead the rep can check is useful; a confident fabrication is dangerous.
- Keep it to the 3–5 findings that would most change how the rep prepares.

Return the JSON array only.`;

export function buildResearchPrompt(type, prospect) {
  const {
    companyName,
    website,
    industry,
    industryDetail,
    companySize,
    contactRole,
  } = prospect;

  const vertical = industryDetail || industry;
  const sizeClause = companySize ? ` (roughly ${companySize} employees)` : '';
  // Identity anchors the model must use before trusting any company-specific
  // fact — the guard against confusing a same-named business for this one.
  const anchors = [
    website ? `website ${website}` : null,
    vertical ? `${vertical} sector` : null,
    companySize ? `~${companySize} employees` : null,
  ].filter(Boolean);
  const anchorClause = anchors.length ? anchors.join(', ') : 'the details above';

  if (type === 'industry') {
    return `You are briefing a B2B sales rep before they engage ${companyName || 'a prospect'}, a ${vertical} company${sizeClause}. Research the current pressures, trends, and challenges specific to ${vertical} companies of this size heading into 2026 — regulatory shifts, market dynamics, where teams like theirs are investing.

${SHARED_OUTPUT_RULES}`;
  }

  if (type === 'company') {
    return `You are briefing a B2B sales rep before they engage ${companyName}, a ${vertical} company${sizeClause}. Research anything recent and specific about ${companyName} itself: funding, leadership changes, product launches, strategy shifts, notable news.

CONFIRM IDENTITY FIRST. "${companyName}" may share its name with other, unrelated businesses. Use the anchors you have — ${anchorClause} — to make sure every fact you report is about THIS specific company. Do not blend details from same-named companies together.

If more than one plausible company matches the name and you cannot tell which one is the prospect, do NOT guess and do NOT merge them. Instead return a single finding: title "Confirm which company — the name is ambiguous", confidence "inferred", and a summary that lists each candidate with what distinguishes it (website, headquarters, size, focus) so the rep can pick the right one. Report nothing else in that case.

If you can confirm identity but simply can't find real news, return an empty array rather than inventing any.

${SHARED_OUTPUT_RULES}`;
  }

  // painpoints
  const role = contactRole || 'an operations leader';
  return `You are briefing a B2B sales rep before they engage ${companyName || 'a prospect'}. Their contact is ${role} at a ${vertical} company${sizeClause}. Research the common day-to-day operational pain points and frustrations someone in a ${role} role at a company like this typically deals with — the recurring, patterned problems that would make them take a sales call.

${SHARED_OUTPUT_RULES}`;
}

/**
 * Paste-sources research — provider-agnostic enrichment that needs no web
 * search. The rep pastes real source text (a company About page, a news
 * article, a LinkedIn blurb, call notes) and ANY model extracts structured
 * findings from it. Because it reads only what the rep supplied, it runs on the
 * cheap OpenAI-compatible providers too — the workaround for providers without
 * built-in search.
 *
 * Same finding shape and the same honest confidence discipline as live
 * research: a claim stated in the pasted text is "confirmed" (source = where it
 * came from), a general pattern is "inferred", and anything the text only hints
 * at — or that may be about a different same-named company — is "unverified"
 * with a caveat. Invent nothing beyond the supplied text.
 */
export function buildSourceResearchPrompt(prospect, sourceText) {
  const { companyName, industry, industryDetail, companySize, contactRole } = prospect;
  const vertical = industryDetail || industry || 'their';
  const sizeClause = companySize ? ` (~${companySize} employees)` : '';
  const role = contactRole ? `, whose contact is ${contactRole}` : '';

  return `You are briefing a B2B sales rep before they engage ${companyName || 'a prospect'}, a ${vertical} company${sizeClause}${role}. Below is source material the rep pasted in. Read ONLY this material and pull out what would most change how the rep prepares for the call.

Do not use outside knowledge or search — work strictly from the text provided. If the text is thin, return fewer findings (or an empty array). Never invent a fact that isn't supported by the text.

SOURCE MATERIAL:
"""
${String(sourceText || '').slice(0, 20000)}
"""

${SHARED_OUTPUT_RULES}`;
}
