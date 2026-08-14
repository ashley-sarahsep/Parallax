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

export const PRIORITY = [
  ['high', 'High'],
  ['medium', 'Medium'],
  ['low', 'Low'],
];

/** Human label for a pipeline stage value. */
export function stageLabel(value) {
  return PIPELINE_STAGES.find(([v]) => v === value)?.[1] || 'Research';
}
