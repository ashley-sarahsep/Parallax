/**
 * OutputProvenance — the demo's "Generated with" debrief.
 *
 * In the keyless demo the outputs are pre-generated samples, so most settings
 * (tone, structure, frameworks) can't visibly change a sample without a key.
 * Rather than leave a curious viewer poking a dead toggle, this strip shows, on
 * each output, the exact settings that shaped THIS sample — so they can see that
 * settings matter and what these were made with. It's honest: it reads the
 * actual demo product + prospect, and it points to the one lever that does move
 * live (the learning-style detail level).
 *
 * Demo-only. In the real product the output regenerates on a settings change, so
 * a static provenance strip isn't needed.
 *
 * It reads the CANONICAL seed config (not the live, editable product), so if a
 * curious viewer changes a setting the strip keeps telling the truth about what
 * these fixed samples were actually generated with — it never claims a sample
 * used a setting it didn't.
 */
import { isDemoMode } from '../../demo/seed';
import { PRODUCT as SEED_PRODUCT, PROSPECTS as SEED_PROSPECTS } from '../../demo/seedData';
import { frameworkLabel } from '../../lib/frameworks';

const TONE_LABEL = {
  consultative: 'Consultative',
  professional: 'Professional',
  casual: 'Casual',
  technical: 'Technical',
  'my-tone': 'Your own voice',
};

const DENSITY_LABEL = { concise: 'concise', balanced: 'balanced', thorough: 'full-depth' };
const STRUCTURE_LABEL = {
  bullets: 'bullets',
  paragraphs: 'short paragraphs',
  tables: 'tables',
  prose: 'narrative prose',
  mixed: 'mixed layout',
};

/** A short phrase summarizing the rep's learning-style choices, or null. */
function learningSummary(ls) {
  if (!ls) return null;
  const parts = [];
  if (DENSITY_LABEL[ls.density]) parts.push(`${DENSITY_LABEL[ls.density]} detail`);
  if (STRUCTURE_LABEL[ls.structure]) parts.push(STRUCTURE_LABEL[ls.structure]);
  if (ls.summaryFirst) parts.push('lead with summary');
  if (ls.useTables) parts.push('tables on');
  return parts.length ? parts.join(', ') : null;
}

export default function OutputProvenance({ prospect }) {
  if (!isDemoMode()) return null;

  // Canonical seed config — what the samples were actually generated with,
  // independent of any edits a viewer makes while poking around.
  const product = SEED_PRODUCT;
  const items = [];

  const tone = TONE_LABEL[product.tone] || product.tone;
  if (tone) items.push(['Tone', tone]);

  const learn = learningSummary(product.learningStyle);
  if (learn) items.push(['How you learn', learn]);

  const fw = product.frameworks || {};
  const fwLabels = [fw.qualification, fw.discovery, fw.messaging]
    .filter(Boolean)
    .map((id) => frameworkLabel(id))
    .filter(Boolean);
  if (fwLabels.length) items.push(['Framework', fwLabels.join(' / ')]);

  // Research count from the seeded prospect (match by name), so it reflects what
  // the sample used rather than any findings a viewer adds live.
  const seedProspect =
    SEED_PROSPECTS.find((p) => p.companyName === prospect?.companyName) || prospect || {};
  const research = Object.values(seedProspect.researchAccepted || {});
  if (research.length) {
    const unverified = research.filter((r) => r.confidence === 'unverified').length;
    items.push([
      'Research',
      `${research.length} finding${research.length > 1 ? 's' : ''}${
        unverified ? ` (${unverified} to verify)` : ''
      }`,
    ]);
  }

  if (!items.length) return null;

  return (
    <div className="mb-6 rounded-md border border-border bg-surface-bg px-4 py-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-text-muted">
        Generated with
      </p>
      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {items.map(([k, v]) => (
          <span key={k} className="text-text-secondary">
            <span className="text-text-muted">{k}:</span>{' '}
            <span className="font-medium text-text-primary">{v}</span>
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-text-muted">
        These settings shaped this sample. With your own API key, changing any of them
        re-generates the output — and the <em>detail</em> level reflows the view live, even
        here: try <strong>Product setup → How you learn</strong>.
      </p>
    </div>
  );
}
