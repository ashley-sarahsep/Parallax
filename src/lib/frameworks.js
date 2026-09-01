/**
 * Sales framework vocabulary (spec §4.7). Phase 1 is prompt-level: the team
 * picks the methodology they sell with, and it's injected into the system
 * prompt so every output adapts — the discovery questions map to it most
 * directly. UI field-relabeling, qualification scoring, and playbook upload
 * are Phase 2.
 *
 * Frameworks are grouped by what they control (spec §4.7):
 *   - qualification → how we know a deal is real
 *   - discovery     → how we uncover what matters (shapes the discovery questions most)
 *   - messaging     → how we position and communicate (shapes the narrative)
 *
 * Each entry carries a `blurb` (shown under the picker so a rep who doesn't
 * know the acronym still understands it) and `guidance` (the instruction folded
 * into the system prompt). Kept in one place so the picker and the prompt never
 * drift apart.
 */

// value === '' is the "no framework" choice; every category can be left unset.
const NONE = ['', 'None'];

export const QUALIFICATION_FRAMEWORKS = [
  NONE,
  ['meddpicc', 'MEDDPICC'],
  ['bant', 'BANT'],
  ['neat', 'NEAT'],
  ['sandler', 'Sandler'],
  ['spiced', 'SPICED'],
];

export const DISCOVERY_FRAMEWORKS = [
  NONE,
  ['spin', 'SPIN'],
  ['gap-selling', 'Gap Selling'],
];

export const MESSAGING_FRAMEWORKS = [
  NONE,
  ['challenger', 'Challenger'],
  ['command-of-message', 'Command of the Message'],
  ['value-selling', 'Value Selling'],
];

/**
 * Per-framework metadata. `blurb` is for the rep; `guidance` is for the model.
 * The guidance is written as a directive the system prompt can drop in verbatim.
 */
export const FRAMEWORK_META = {
  // Qualification
  meddpicc: {
    blurb: 'Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition.',
    guidance:
      'The team qualifies with MEDDPICC. Connect the narrative to quantifiable Metrics and the prospect’s Decision Criteria, and when surfacing gaps or questions, probe for the missing MEDDPICC elements — especially the Economic Buyer, the Decision Process, the Champion, and the Competition.',
  },
  bant: {
    blurb: 'Budget, Authority, Need, Timeline.',
    guidance:
      'The team qualifies with BANT. Keep an eye on Budget, Authority, Need, and Timeline — surface gaps and questions that clarify who holds budget and authority and what is driving the timeline.',
  },
  neat: {
    blurb: 'Need, Economic Impact, Access to Authority, Timeline.',
    guidance:
      'The team qualifies with NEAT. Emphasize the Need and its Economic Impact, and surface gaps around Access to Authority and the Timeline.',
  },
  sandler: {
    blurb: 'Pain, Budget, Decision. Qualifies out early; mutual respect.',
    guidance:
      'The team sells with Sandler. Center genuine Pain, be willing to qualify out honestly, and surface gaps around Budget and the Decision process. This aligns with Parallax’s honesty-over-persuasion stance.',
  },
  spiced: {
    blurb: 'Situation, Pain, Impact, Critical Event, Decision.',
    guidance:
      'The team qualifies with SPICED. Trace Situation → Pain → Impact, and surface gaps around the Critical Event forcing action and the Decision process.',
  },
  // Discovery
  spin: {
    blurb: 'Situation, Problem, Implication, Need-Payoff. Lets the prospect build the case for change.',
    guidance:
      'The team runs SPIN discovery. Structure discovery questions as a progression — Situation, then Problem, then Implication, then Need-Payoff — so the prospect builds the case for change themselves. Discovery questions should especially push past stated Problems into their Implications.',
  },
  'gap-selling': {
    blurb: 'Current State, Future State, Gap. Parallax’s philosophical twin.',
    guidance:
      'The team runs Gap Selling. Make the Current State → Future State gap explicit; the prospect brief IS the gap made visible. Discovery questions should sharpen a vague Future State and quantify the cost of the current one.',
  },
  // Messaging
  challenger: {
    blurb: 'Teach, Tailor, Take Control. Lead with an insight the prospect hasn’t considered.',
    guidance:
      'The team uses the Challenger approach. Include a genuine teaching moment — a specific, credible insight about the prospect’s industry or situation they likely haven’t considered — and tailor it to this prospect. Teach, don’t flatter.',
  },
  'command-of-message': {
    blurb: 'Required Capabilities, Positive Business Outcomes, Metrics (Force Management).',
    guidance:
      'The team uses Command of the Message. Frame the narrative around the Positive Business Outcomes the buyer cares about, the Required Capabilities to reach them, and the Metrics that prove it.',
  },
  'value-selling': {
    blurb: 'Quantify business impact and ROI.',
    guidance:
      'The team uses Value Selling. Connect specific capabilities to specific business and financial outcomes — but only quantify where the context supports it; never invent ROI figures.',
  },
};

const ALL = [
  ...QUALIFICATION_FRAMEWORKS,
  ...DISCOVERY_FRAMEWORKS,
  ...MESSAGING_FRAMEWORKS,
];

/** Human label for any framework value. */
export function frameworkLabel(value) {
  return ALL.find(([v]) => v === value)?.[1] || '';
}

/** True if the product has at least one framework selected. */
export function hasAnyFramework(frameworks) {
  if (!frameworks) return false;
  return Boolean(frameworks.qualification || frameworks.discovery || frameworks.messaging);
}
