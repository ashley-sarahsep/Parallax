/**
 * ManualFinding — add a research finding by hand.
 *
 * The provider-agnostic fallback that's always available: the rep types what
 * they already know (or dug up themselves) and it folds straight into the
 * prospect's accepted context, exactly like an accepted research card. Carries
 * the same honesty discipline — the rep marks how sure they are, and an
 * "unverified" note travels with it so an uncertain lead never reads as fact.
 */
import { useState } from 'react';
import Button from '../common/Button';
import { TextInput, TextArea, Select } from '../common/inputs';

const BLANK = { title: '', summary: '', confidence: 'confirmed', caveat: '', source: '' };

const CONFIDENCE_OPTIONS = [
  ['confirmed', 'Confirmed — I know this is true'],
  ['inferred', 'Inferred — a reasonable assumption'],
  ['unverified', "Unverified — flag it, I'm not sure"],
];

export default function ManualFinding({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(BLANK);
  const [saving, setSaving] = useState(false);

  function set(patch) {
    setDraft((d) => ({ ...d, ...patch }));
  }

  async function submit() {
    if (!draft.title.trim() || saving) return;
    setSaving(true);
    try {
      await onAdd({
        title: draft.title.trim(),
        summary: draft.summary.trim(),
        confidence: draft.confidence,
        caveat: draft.confidence === 'unverified' ? draft.caveat.trim() : '',
        source: draft.source.trim(),
      });
      setDraft(BLANK);
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  if (!open) {
    return (
      <div className="mt-4">
        <Button intent="ghost" size="sm" onClick={() => setOpen(true)}>
          + Add a finding by hand
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3 rounded-lg border border-border bg-surface-card p-4">
      <TextInput
        label="What you know"
        value={draft.title}
        onChange={(e) => set({ title: e.target.value })}
        placeholder="They just acquired a competitor"
      />
      <TextArea
        label="Detail"
        value={draft.summary}
        onChange={(e) => set({ summary: e.target.value })}
        placeholder="Context, numbers, where it came from — whatever would change how the rep prepares."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Select
          label="How sure are you?"
          value={draft.confidence}
          onChange={(e) => set({ confidence: e.target.value })}
          options={CONFIDENCE_OPTIONS}
        />
        <TextInput
          label="Source (optional)"
          value={draft.source}
          onChange={(e) => set({ source: e.target.value })}
          placeholder="A URL, or where you heard it"
        />
      </div>
      {draft.confidence === 'unverified' && (
        <TextInput
          label="What to verify"
          value={draft.caveat}
          onChange={(e) => set({ caveat: e.target.value })}
          placeholder="e.g. Confirm the acquisition closed, not just announced"
        />
      )}
      <div className="flex items-center gap-2">
        <Button intent="primary" size="sm" onClick={submit} disabled={!draft.title.trim() || saving}>
          {saving ? 'Adding…' : 'Add to context'}
        </Button>
        <Button intent="ghost" size="sm" onClick={() => { setDraft(BLANK); setOpen(false); }}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
