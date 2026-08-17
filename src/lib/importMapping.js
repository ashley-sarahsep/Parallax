/**
 * importMapping — the field vocabulary and record-building logic for CSV import.
 *
 * Reps export prospect lists from dozens of sources with wildly different column
 * names ("Account", "Company", "Org"). Claude maps columns for them (see
 * services/ai.js → mapSpreadsheetColumns), but this module owns the target
 * fields, a keyword heuristic used as a no-key fallback, and the translation of
 * a mapped row into an Envision prospect record.
 *
 * Deliberately, import does NOT fabricate the deep context (pain points, trigger
 * events) that make an envisionment specific — it brings in what the sheet has
 * and flags what's thin, so the rep knows which prospects still need a
 * conversation before the AI can help (spec Flow 2b).
 */

// Target fields the rep can map a column to. Order = display order.
export const FIELD_OPTIONS = [
  ['companyName', 'Company name'],
  ['website', 'Website / domain'],
  ['industry', 'Industry'],
  ['industryDetail', 'Vertical / specific'],
  ['companySize', 'Company size'],
  ['contactName', 'Contact name'],
  ['contactRole', 'Contact role'],
  ['contactFunctionalArea', 'Functional area'],
  ['currentTools', 'Current tools'],
  ['painPoints', 'Pain point'],
  ['triggerEvent', 'Trigger event'],
  ['successCriteria', 'Success criteria'],
  ['timeline', 'Timeline'],
  ['competitors', 'Competitor'],
  ['freeformNotes', 'Notes'],
  ['skip', '— Skip —'],
];

const VALID_FIELDS = new Set(FIELD_OPTIONS.map(([v]) => v));
export const FIELD_LABELS = Object.fromEntries(FIELD_OPTIONS);

// Fields that accumulate multiple values into an array.
const ARRAY_FIELDS = new Set(['currentTools', 'painPoints', 'competitors']);

// Keyword → field guesses, checked in order (first match wins). Company is
// checked before generic "name" so "Company Name" doesn't become contactName.
const HEURISTICS = [
  [/(website|domain|\burl\b|web ?site|homepage)/, 'website'],
  [/(company|account|organi[sz]ation|\borg\b|business)/, 'companyName'],
  [/(industry|vertical|sector|market)/, 'industry'],
  [/(size|employees|headcount|staff|team size)/, 'companySize'],
  [/(contact|poc|full ?name|first ?name|last ?name|\bname\b)/, 'contactName'],
  [/(role|title|position|job)/, 'contactRole'],
  [/(function|department|\bdept\b|area)/, 'contactFunctionalArea'],
  [/(tools?|software|stack|current|systems?)/, 'currentTools'],
  [/(pain|problem|challenge|need|frustration)/, 'painPoints'],
  [/(trigger|reason|why|event)/, 'triggerEvent'],
  [/(success|goal|outcome|objective)/, 'successCriteria'],
  [/(timeline|timing|deadline|when)/, 'timeline'],
  [/(competitor|alternative|evaluating|vs\b|incumbent)/, 'competitors'],
  [/(notes?|comments?|description|detail|context)/, 'freeformNotes'],
];

/** Keyword-based mapping used when no API key is available or AI mapping fails. */
export function heuristicMapping(headers) {
  const mapping = {};
  for (const header of headers) {
    const h = header.toLowerCase();
    const hit = HEURISTICS.find(([re]) => re.test(h));
    mapping[header] = hit ? hit[1] : 'skip';
  }
  return mapping;
}

/** Coerce a raw (possibly AI-produced) mapping to valid fields for our headers. */
export function normalizeMapping(headers, raw) {
  const mapping = {};
  for (const header of headers) {
    const value = raw?.[header];
    mapping[header] = VALID_FIELDS.has(value) ? value : 'skip';
  }
  return mapping;
}

/**
 * Build one prospect record from a row + mapping. Returns null when the row
 * has no company name (nothing meaningful to create). productId links it to the
 * single product profile.
 */
export function buildProspectFromRow(row, mapping, productId = null) {
  const data = {};
  for (const [header, field] of Object.entries(mapping)) {
    if (!field || field === 'skip') continue;
    const val = String(row[header] ?? '').trim();
    if (!val) continue;

    if (field === 'currentTools') {
      const items = val.split(/[;,\n]/).map((s) => s.trim()).filter(Boolean);
      data.currentTools = [...(data.currentTools || []), ...items];
    } else if (field === 'painPoints') {
      data.painPoints = [
        ...(data.painPoints || []),
        { description: val, source: 'discovery', priority: 'medium' },
      ];
    } else if (field === 'competitors') {
      data.competitors = [...(data.competitors || []), { name: val, notes: '' }];
    } else {
      // Scalar. If two columns map to the same field, join rather than clobber.
      data[field] = data[field] ? `${data[field]} | ${val}` : val;
    }
  }

  if (!String(data.companyName || '').trim()) return null;
  return { ...data, productId };
}

/** True when a prospect is too thin to produce a good envisionment yet. */
export function needsMoreContext(prospect) {
  const hasPain = (prospect.painPoints || []).length > 0;
  const hasTrigger = String(prospect.triggerEvent || '').trim() !== '';
  const hasNotes = String(prospect.freeformNotes || '').trim() !== '';
  return !(hasPain && (hasTrigger || hasNotes));
}
