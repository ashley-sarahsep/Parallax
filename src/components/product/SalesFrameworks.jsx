/**
 * SalesFrameworks — the "how your team sells" picker (spec §4.7).
 *
 * Phase 1 is prompt-level: the team picks up to one framework per category
 * (qualification / discovery / messaging) and it's folded into the system
 * prompt so every output adapts — the discovery questions most directly. A
 * short blurb under each pick explains the acronym so a rep who doesn't run
 * that methodology still understands what they're choosing.
 *
 * Playbook upload (Path 3 in the spec) is Phase 2 — shown here as a quiet
 * "coming soon" so the capability is visible before it's built.
 */
import {
  QUALIFICATION_FRAMEWORKS,
  DISCOVERY_FRAMEWORKS,
  MESSAGING_FRAMEWORKS,
  FRAMEWORK_META,
} from '../../lib/frameworks';
import { Select } from '../common/inputs';

const CATEGORIES = [
  {
    key: 'qualification',
    label: 'Qualification',
    hint: 'How you know a deal is real',
    options: QUALIFICATION_FRAMEWORKS,
  },
  {
    key: 'discovery',
    label: 'Discovery',
    hint: 'How you uncover what matters — shapes your discovery questions most',
    options: DISCOVERY_FRAMEWORKS,
  },
  {
    key: 'messaging',
    label: 'Messaging',
    hint: 'How you position and communicate — shapes the narrative',
    options: MESSAGING_FRAMEWORKS,
  },
];

export default function SalesFrameworks({ value, onChange }) {
  const frameworks = value || { qualification: '', discovery: '', messaging: '' };

  function set(key, next) {
    onChange({ ...frameworks, [key]: next });
  }

  return (
    <section className="border-t border-border py-6">
      <div className="mb-4">
        <h2 className="font-body text-base font-semibold text-text-primary">
          How your team sells
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
          Pick the methodology you sell with and Parallax adapts every output to
          it — most of all the discovery questions. Leave any as "None" if it
          doesn't apply. Optional, and easy to change later.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const selected = frameworks[cat.key];
          const meta = selected ? FRAMEWORK_META[selected] : null;
          return (
            <div key={cat.key}>
              <Select
                label={cat.label}
                options={cat.options}
                value={selected || ''}
                onChange={(e) => set(cat.key, e.target.value)}
              />
              <p className="mt-1 text-xs leading-relaxed text-text-muted">
                {meta ? meta.blurb : cat.hint}
              </p>
            </div>
          );
        })}
      </div>

      {/* Path 3 (playbook upload) — Phase 2. Visible, quietly disabled. */}
      <div className="mt-5 flex items-center justify-between rounded-md border border-dashed border-border px-4 py-3">
        <div className="text-sm">
          <span className="font-medium text-text-secondary">
            Upload your own playbook
          </span>
          <span className="ml-2 text-text-muted">
            Have a custom methodology? Parallax will read it and conform to it.
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-surface-bg px-2.5 py-0.5 text-xs font-medium text-text-muted">
          Coming soon
        </span>
      </div>
    </section>
  );
}
