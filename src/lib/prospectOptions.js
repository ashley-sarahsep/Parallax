/**
 * Option lists for prospect select fields. Kept in one place so the creation
 * screen and the detail screen stay in sync, and so the vocabulary (pipeline
 * stages, urgency levels) is easy to review or adjust later. Values match the
 * storage data model in services/storage.js (spec §9.3).
 */

export const COMPANY_SIZES = [
  ['', 'Select…'],
  ['1-10', '1–10'],
  ['10-50', '10–50'],
  ['50-200', '50–200'],
  ['200-1000', '200–1000'],
  ['1000+', '1000+'],
];

export const URGENCY = [
  ['exploring', 'Exploring'],
  ['evaluating', 'Evaluating'],
  ['deciding', 'Deciding'],
  ['urgent', 'Urgent'],
];

export const PIPELINE_STAGES = [
  ['research', 'Research'],
  ['discovery', 'Discovery'],
  ['demo', 'Demo'],
  ['proposal', 'Proposal'],
  ['negotiation', 'Negotiation'],
  ['closed-won', 'Closed — Won'],
  ['closed-lost', 'Closed — Lost'],
];

/**
 * A colour per pipeline stage (Claude Design "day-arc" spectrum): same OKLCH
 * lightness/chroma, hue rotates across the funnel — dawn gold early, canopy
 * green mid, dusk violet at negotiation, a muted neutral for closed-lost. The
 * actual values live as CSS custom properties in tokens.css; here we just point
 * each stage at its `bg` (pale pill fill) and `fg` (text + dot) variables, so
 * the whole spectrum re-tunes from the token layer alone.
 */
export const STAGE_COLORS = {
  research: { bg: 'var(--stage-research-bg)', fg: 'var(--stage-research-fg)' },
  discovery: { bg: 'var(--stage-discovery-bg)', fg: 'var(--stage-discovery-fg)' },
  demo: { bg: 'var(--stage-demo-bg)', fg: 'var(--stage-demo-fg)' },
  proposal: { bg: 'var(--stage-proposal-bg)', fg: 'var(--stage-proposal-fg)' },
  negotiation: { bg: 'var(--stage-negotiation-bg)', fg: 'var(--stage-negotiation-fg)' },
  'closed-won': { bg: 'var(--stage-closed-won-bg)', fg: 'var(--stage-closed-won-fg)' },
  'closed-lost': { bg: 'var(--stage-closed-lost-bg)', fg: 'var(--stage-closed-lost-fg)' },
};

/** Colour vars for a stage value, falling back to the first stage. */
export function stageColor(value) {
  return STAGE_COLORS[value] || STAGE_COLORS.research;
}

export const PRIORITY = [
  ['high', 'High'],
  ['medium', 'Medium'],
  ['low', 'Low'],
];

/** Human label for a pipeline stage value. */
export function stageLabel(value) {
  return PIPELINE_STAGES.find(([v]) => v === value)?.[1] || 'Research';
}
