/**
 * ProductSetup (build order step 2) — where the rep describes their product
 * once. This is the foundation every prospect brief draws on: the richer and more
 * concrete it is, the more specific every downstream output can be (spec §4.1).
 *
 * The screen is a single scrollable form of repeatable sections, plus a
 * document-import shortcut. It's deliberately shaped like note-taking, not a
 * CRM: quiet captions, guidance in placeholders, generous space. Saving is
 * explicit so the rep is never surprised by an autosave.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import Button from '../components/common/Button';
import { TextInput } from '../components/common/inputs';
import RepeatableSection from '../components/product/RepeatableSection';
import DocumentImport from '../components/product/DocumentImport';
import { isDemoMode } from '../demo/seed';
import ToneGuide from '../components/product/ToneGuide';
import LearningStyle from '../components/product/LearningStyle';
import SalesFrameworks from '../components/product/SalesFrameworks';

const TONES = [
  ['consultative', 'Consultative'],
  ['professional', 'Professional'],
  ['casual', 'Casual'],
  ['technical', 'Technical'],
  ['my-tone', 'My tone'],
];

// Field definitions for each structured section. Kept declarative so the
// sections stay consistent and the shapes match the storage data model (§9.3).
const SECTIONS = [
  {
    key: 'valueProps',
    title: 'Value propositions',
    guidance:
      'The real, concrete things your product does for customers — not the tagline. "Helps ops teams cut manual reconciliation," not "accelerates transformation."',
    addLabel: 'Add value prop',
    newEntry: () => ({ title: '', description: '' }),
    fields: [
      { key: 'title', label: 'Value prop', placeholder: 'Cut manual reconciliation for ops teams' },
      {
        key: 'description',
        type: 'textarea',
        label: 'What that means concretely',
        placeholder: 'Pulls three spreadsheets into one reconciled view so the team stops hand-matching rows.',
      },
    ],
  },
  {
    key: 'features',
    title: 'Features & benefits',
    guidance:
      'What the product actually does, and what that means for the person using it. The raw material the prospect brief draws on.',
    addLabel: 'Add feature',
    newEntry: () => ({ name: '', benefit: '', category: '' }),
    fields: [
      { key: 'name', label: 'Feature', placeholder: 'Automated reconciliation engine' },
      { key: 'category', label: 'Use case or persona', placeholder: 'Ops / month-end close' },
      {
        key: 'benefit',
        type: 'textarea',
        label: 'What it does for the user',
        placeholder: 'The Thursday report that took three hours generates itself overnight.',
      },
    ],
  },
  {
    key: 'differentiators',
    title: 'Differentiators',
    guidance:
      'Where you beat the alternatives — honestly. If a competitor is stronger somewhere, that\'s worth knowing too; credibility is the whole game.',
    addLabel: 'Add differentiator',
    newEntry: () => ({ vs: '', advantage: '', detail: '' }),
    fields: [
      { key: 'vs', label: 'Compared to', placeholder: 'Salesforce' },
      { key: 'advantage', label: 'The advantage', placeholder: 'Zero admin configuration' },
      {
        key: 'detail',
        type: 'textarea',
        label: 'Detail',
        placeholder: 'Works the day it\'s turned on — no admin to hire, no six-week setup.',
      },
    ],
  },
  {
    key: 'objections',
    title: 'Objections & honest responses',
    guidance:
      'The concerns a buyer raises, with genuine answers — not spin. "Yes, migration takes 2–3 weeks; here\'s what it involves and why it\'s worth it."',
    addLabel: 'Add objection',
    newEntry: () => ({ objection: '', response: '' }),
    fields: [
      {
        key: 'objection',
        type: 'textarea',
        label: 'Objection',
        placeholder: 'Migration sounds painful.',
      },
      {
        key: 'response',
        type: 'textarea',
        label: 'Honest response',
        placeholder: 'It\'s 2–3 weeks with our team doing the heavy lifting; most customers say the reconciled data was worth it by month two.',
      },
    ],
  },
  {
    key: 'caseStudies',
    title: 'Case studies & proof points',
    guidance:
      'Real customers, real outcomes, tied to a company type. These ground the prospect brief in something that actually happened.',
    addLabel: 'Add proof point',
    newEntry: () => ({ industry: '', companySize: '', outcome: '', detail: '' }),
    fields: [
      { key: 'industry', label: 'Industry', placeholder: 'Digital health' },
      { key: 'companySize', label: 'Company size', placeholder: '200–1000' },
      { key: 'outcome', label: 'Outcome', placeholder: 'Cut month-end close from 6 days to 2', width: 'full' },
      {
        key: 'detail',
        type: 'textarea',
        label: 'Detail',
        placeholder: 'What changed, in their words if you have them.',
      },
    ],
  },
];

const EMPTY_FORM = {
  name: '',
  tone: 'professional',
  toneGuide: { instructions: '', samples: [] },
  // How the rep learns best (the seller-as-learner side). Unset = no
  // preference, so the prompt is unchanged until the rep opts in.
  learningStyle: {
    structure: '',
    density: '',
    summaryFirst: false,
    useTables: false,
    notes: '',
  },
  frameworks: { qualification: '', discovery: '', messaging: '' },
  valueProps: [],
  features: [],
  differentiators: [],
  objections: [],
  caseStudies: [],
  limitations: [],
};

// Drop entries where every field is blank, so we don't persist noise.
function stripEmpty(entries) {
  return entries.filter((entry) =>
    Object.values(entry).some((v) => String(v || '').trim()),
  );
}

export default function ProductSetup() {
  const { product, loading, saving, save } = useProduct();
  const [form, setForm] = useState(EMPTY_FORM);
  const [dirty, setDirty] = useState(false);
  const [savedAt, setSavedAt] = useState(false);
  const initialized = useRef(false);

  // Initialize the form once, when the stored product first loads.
  useEffect(() => {
    if (!loading && !initialized.current) {
      initialized.current = true;
      if (product) setForm({ ...EMPTY_FORM, ...product });
    }
  }, [loading, product]);

  function update(patch) {
    setForm((f) => ({ ...f, ...patch }));
    setDirty(true);
    setSavedAt(false);
  }

  function updateSection(key, entries) {
    update({ [key]: entries });
  }

  // Merge an extracted document into the current form: append found entries,
  // fill the name only if it's still blank. The rep edits from there.
  function mergeExtracted(extracted) {
    setForm((f) => {
      const next = { ...f };
      for (const { key } of SECTIONS) {
        if (Array.isArray(extracted[key]) && extracted[key].length) {
          next[key] = [...f[key], ...extracted[key]];
        }
      }
      if (Array.isArray(extracted.limitations) && extracted.limitations.length) {
        next.limitations = [
          ...f.limitations,
          ...extracted.limitations.filter((s) => String(s || '').trim()),
        ];
      }
      if (!f.name && extracted.name) next.name = extracted.name;
      return next;
    });
    setDirty(true);
    setSavedAt(false);
  }

  async function handleSave() {
    const payload = {
      ...form,
      valueProps: stripEmpty(form.valueProps),
      features: stripEmpty(form.features),
      differentiators: stripEmpty(form.differentiators),
      objections: stripEmpty(form.objections),
      caseStudies: stripEmpty(form.caseStudies),
      limitations: form.limitations.filter((s) => String(s || '').trim()),
    };
    await save(payload);
    setForm((f) => ({ ...f, ...payload }));
    setDirty(false);
    setSavedAt(true);
  }

  const saveLabel = useMemo(() => {
    if (saving) return 'Saving…';
    if (dirty) return 'Save changes';
    return savedAt ? 'Saved' : 'Save changes';
  }, [saving, dirty, savedAt]);

  if (loading) {
    return <div className="px-8 py-10 text-sm text-text-muted">Loading…</div>;
  }

  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <header className="mb-6 flex items-start justify-between gap-6">
        <div>
          <h1 className="font-body text-2xl font-semibold tracking-tight">Product setup</h1>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
            Describe your product once. The more concrete this is, the more
            specific every prospect's prospect brief can be. Set it and forget it —
            it carries across all your prospects.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <Button intent="primary" onClick={handleSave} disabled={saving || (!dirty && savedAt)}>
            {saveLabel}
          </Button>
          {dirty && <span className="text-xs text-text-muted">Unsaved changes</span>}
        </div>
      </header>

      {/* Demo-only: set expectations about what these settings do without a key. */}
      {isDemoMode() && (
        <div className="mb-6 rounded-md border border-border bg-accent-soft px-4 py-3 text-sm leading-relaxed text-text-primary">
          <span className="font-semibold text-accent-strong">You're in the demo.</span>{' '}
          The prospect outputs here are pre-generated samples. Your <strong>tone</strong>,{' '}
          <strong>how you learn</strong>, and <strong>framework</strong> choices shape every
          output when you run Parallax with your own API key. You can feel one of them right
          now: set <strong>How you learn → how much detail</strong> to <em>Just the essentials</em>,
          then open a prospect's brief — the sample reading view reflows to match.
        </div>
      )}

      {/* Document import shortcut */}
      <DocumentImport onMerge={mergeExtracted} />

      {/* Name + tone */}
      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <TextInput
          label="Product name"
          placeholder="Acme Reconcile"
          value={form.name}
          onChange={(e) => update({ name: e.target.value })}
        />
        <div>
          <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-text-muted">
            Output tone
          </span>
          <div className="space-y-1.5">
            {TONES.map(([value, label]) => {
              const selected = form.tone === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => update({ tone: value })}
                  className={`block w-full rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                    selected
                      ? 'border-[1.5px] border-accent bg-accent-soft font-semibold text-text-primary'
                      : 'border-border text-text-secondary hover:border-border-strong'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* "My tone" voice editor — only when the rep chooses their own voice */}
      {form.tone === 'my-tone' && (
        <ToneGuide value={form.toneGuide} onChange={(toneGuide) => update({ toneGuide })} />
      )}

      {/* How you learn — the seller-as-learner side of the audience */}
      <div className="mt-4">
        <LearningStyle
          value={form.learningStyle}
          onChange={(learningStyle) => update({ learningStyle })}
        />
      </div>

      {/* Sales frameworks — how the team sells (spec §4.7) */}
      <div className="mt-4">
        <SalesFrameworks
          value={form.frameworks}
          onChange={(frameworks) => update({ frameworks })}
        />
      </div>

      {/* Structured sections */}
      <div className="mt-4">
        {SECTIONS.map((section) => (
          <RepeatableSection
            key={section.key}
            title={section.title}
            guidance={section.guidance}
            entries={form[section.key]}
            fields={section.fields}
            newEntry={section.newEntry}
            addLabel={section.addLabel}
            onChange={(entries) => updateSection(section.key, entries)}
          />
        ))}

        {/* Limitations — a simple list of honest boundaries */}
        <section className="border-t border-border py-6">
          <div className="mb-4">
            <h2 className="font-body text-base font-semibold text-text-primary">
              Limitations & boundaries
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">
              What the product doesn't do, or does less well. This is what keeps
              the prospect brief from overpromising — and prospects can tell.
            </p>
          </div>
          <div className="space-y-2">
            {form.limitations.map((value, index) => (
              <div key={index} className="group flex items-center gap-2">
                <input
                  className="w-full rounded-md border border-border bg-surface-card px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                  placeholder="No native mobile app yet — web only."
                  value={value}
                  onChange={(e) => {
                    const next = [...form.limitations];
                    next[index] = e.target.value;
                    update({ limitations: next });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    update({ limitations: form.limitations.filter((_, i) => i !== index) })
                  }
                  className="text-xs text-text-muted opacity-0 transition-opacity hover:text-text-primary group-hover:opacity-100"
                  aria-label="Remove limitation"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <Button
              intent="ghost"
              size="sm"
              onClick={() => update({ limitations: [...form.limitations, ''] })}
            >
              + Add limitation
            </Button>
          </div>
        </section>
      </div>

      {/* Footer save — reachable without scrolling back up */}
      <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
        <Button intent="primary" onClick={handleSave} disabled={saving || (!dirty && savedAt)}>
          {saveLabel}
        </Button>
        {savedAt && !dirty && (
          <span className="text-sm text-text-secondary">Your product context is saved.</span>
        )}
      </div>
    </div>
  );
}
