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
 * A colour per pipeline stage, so a prospect's status reads at a glance on the
 * dashboard and in the sidebar. `dot` is the solid marker; `soft`/`text` are a
 * matched pale-fill + readable-text pair for pill labels. Warm, low-saturation
 * tones that sit alongside the app's palette rather than shouting over it —
 * cooler early in the funnel, warming through the deal, green/grey at the end.
 *
 * Class strings are written out in full (no interpolation) so Tailwind's
 * content scanner keeps them in the build.
 */
export const STAGE_COLORS = {
  research: { dot: 'bg-slate-400', soft: 'bg-slate-100', text: 'text-slate-700' },
  discovery: { dot: 'bg-sky-500', soft: 'bg-sky-100', text: 'text-sky-800' },
  demo: { dot: 'bg-indigo-500', soft: 'bg-indigo-100', text: 'text-indigo-800' },
  proposal: { dot: 'bg-amber-500', soft: 'bg-amber-100', text: 'text-amber-800' },
  negotiation: { dot: 'bg-orange-500', soft: 'bg-orange-100', text: 'text-orange-800' },
  'closed-won': { dot: 'bg-emerald-500', soft: 'bg-emerald-100', text: 'text-emerald-800' },
  'closed-lost': { dot: 'bg-rose-400', soft: 'bg-rose-100', text: 'text-rose-700' },
};

/** Colour classes for a stage value, falling back to the first stage. */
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
