/**
 * ProspectContext — the Context tab of a prospect: the full, editable picture.
 *
 * This is where the profile gets richer over time. It's a superset of the
 * creation form; the rep returns after each interaction to add pain points,
 * stakeholders, competitors, and notes. Saving is explicit so nothing is
 * surprising. Shapes match the storage data model (spec §9.3).
 */
import { useMemo, useState } from 'react';
import Button from '../common/Button';
import { TextInput, TextArea, Select } from '../common/inputs';
import RepeatableSection from '../product/RepeatableSection';
import { URGENCY, COMPANY_SIZES, PRIORITY } from '../../lib/prospectOptions';

// Drop fully-blank entries so we don't persist noise.
function stripEmpty(entries) {
  return entries.filter((e) => Object.values(e).some((v) => String(v || '').trim()));
}

export default function ProspectContext({ prospect, saving, onSave, onResearch }) {
  const [form, setForm] = useState(() => ({
    companyName: prospect.companyName || '',
    industry: prospect.industry || '',
    industryDetail: prospect.industryDetail || '',
    companySize: prospect.companySize || '',
    contactName: prospect.contactName || '',
    contactRole: prospect.contactRole || '',
    contactFunctionalArea: prospect.contactFunctionalArea || '',
    triggerEvent: prospect.triggerEvent || '',
    successCriteria: prospect.successCriteria || '',
    timeline: prospect.timeline || '',
    urgency: prospect.urgency || 'exploring',
    currentTools: prospect.currentTools?.length ? prospect.currentTools : [],
    painPoints: prospect.painPoints || [],
    stakeholders: prospect.stakeholders || [],
    competitors: prospect.competitors || [],
    freeformNotes: prospect.freeformNotes || '',
  }));
  const [dirty, setDirty] = useState(false);
  const [savedAt, setSavedAt] = useState(false);

  function update(patch) {
    setForm((f) => ({ ...f, ...patch }));
    setDirty(true);
    setSavedAt(false);
  }

  async function handleSave() {
    const payload = {
      ...form,
      currentTools: form.currentTools.filter((s) => String(s || '').trim()),
      painPoints: stripEmpty(form.painPoints),
      stakeholders: stripEmpty(form.stakeholders),
      competitors: stripEmpty(form.competitors),
    };
    await onSave(payload);
    setForm((f) => ({ ...f, ...payload }));
    setDirty(false);
    setSavedAt(true);
  }

  const saveLabel = useMemo(() => {
    if (saving) return 'Saving…';
    return dirty || !savedAt ? 'Save changes' : 'Saved';
  }, [saving, dirty, savedAt]);

  return (
    <div>
      {/* Research enrichment offer (wired up in build order step 4) */}
      <div className="mb-8 flex items-center justify-between rounded-lg border border-border bg-accent-soft/60 px-5 py-4">
        <div>
          <p className="text-sm font-medium text-text-primary">
            Research this prospect
          </p>
          <p className="mt-0.5 text-sm text-text-secondary">
            Let Envision research their industry, company, and likely pain points —
            you review and accept what's useful.
          </p>
        </div>
        <Button intent="secondary" onClick={onResearch}>
          Research
        </Button>
      </div>

      {/* Company & contact */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextInput
            label="Company name"
            value={form.companyName}
            onChange={(e) => update({ companyName: e.target.value })}
          />
        </div>
        <TextInput
          label="Industry"
          value={form.industry}
          onChange={(e) => update({ industry: e.target.value })}
        />
        <TextInput
          label="Vertical (more specific)"
          placeholder="Patient engagement platforms for hospital systems"
          value={form.industryDetail}
          onChange={(e) => update({ industryDetail: e.target.value })}
        />
        <TextInput
          label="Contact name"
          value={form.contactName}
          onChange={(e) => update({ contactName: e.target.value })}
        />
        <TextInput
          label="Contact role"
          value={form.contactRole}
          onChange={(e) => update({ contactRole: e.target.value })}
        />
        <TextInput
          label="Functional area"
          placeholder="Operations"
          value={form.contactFunctionalArea}
          onChange={(e) => update({ contactFunctionalArea: e.target.value })}
        />
        <Select
          label="Company size"
          options={COMPANY_SIZES}
          value={form.companySize}
          onChange={(e) => update({ companySize: e.target.value })}
        />
      </section>

      {/* Situation */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextInput
            label="Trigger event"
            placeholder="What caused them to take the call?"
            value={form.triggerEvent}
            onChange={(e) => update({ triggerEvent: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <TextArea
            label="What success looks like"
            placeholder="How the prospect described the outcome they want, in their words if you have them."
            value={form.successCriteria}
            onChange={(e) => update({ successCriteria: e.target.value })}
          />
        </div>
        <TextInput
          label="Timeline"
          placeholder="Evaluating this quarter; wants to decide before renewal"
          value={form.timeline}
          onChange={(e) => update({ timeline: e.target.value })}
        />
        <Select
          label="Urgency"
          options={URGENCY}
          value={form.urgency}
          onChange={(e) => update({ urgency: e.target.value })}
        />
      </section>

      {/* Current tools — simple string list */}
      <section className="border-t border-border py-6 mt-6">
        <h2 className="font-body text-base font-semibold text-text-primary">
          Current tools & processes
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          What they're using today in the space you address.
        </p>
        <div className="mt-4 space-y-2">
          {form.currentTools.map((value, index) => (
            <div key={index} className="group flex items-center gap-2">
              <input
                className="w-full rounded-md border border-border bg-surface-card px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                placeholder="Three spreadsheets and a nightly export"
                value={value}
                onChange={(e) => {
                  const next = [...form.currentTools];
                  next[index] = e.target.value;
                  update({ currentTools: next });
                }}
              />
              <button
                type="button"
                onClick={() =>
                  update({ currentTools: form.currentTools.filter((_, i) => i !== index) })
                }
                className="text-xs text-text-muted opacity-0 transition-opacity hover:text-text-primary group-hover:opacity-100"
                aria-label="Remove tool"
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
            onClick={() => update({ currentTools: [...form.currentTools, ''] })}
          >
            + Add tool
          </Button>
        </div>
      </section>

      {/* Pain points */}
      <RepeatableSection
        title="Pain points"
        guidance="What came up in discovery — in their language where you can. These are what the transformed state resolves."
        entries={form.painPoints}
        addLabel="Add pain point"
        newEntry={() => ({ description: '', priority: 'medium', source: 'discovery' })}
        onChange={(entries) => update({ painPoints: entries })}
        fields={[
          {
            key: 'description',
            type: 'textarea',
            label: 'Pain point',
            placeholder: "Month-end close eats the first week; nobody trusts the numbers until Thursday.",
          },
          { key: 'priority', type: 'select', label: 'Priority', options: PRIORITY },
        ]}
      />

      {/* Stakeholders */}
      <RepeatableSection
        title="Stakeholders"
        guidance="Who else is part of the decision, and what each of them cares about."
        entries={form.stakeholders}
        addLabel="Add stakeholder"
        newEntry={() => ({ name: '', role: '', concerns: '' })}
        onChange={(entries) => update({ stakeholders: entries })}
        fields={[
          { key: 'name', label: 'Name', placeholder: 'Priya Raman' },
          { key: 'role', label: 'Role', placeholder: 'CFO' },
          {
            key: 'concerns',
            type: 'textarea',
            label: 'What they care about / concerns',
            placeholder: 'Cares about audit-readiness; burned by a bad rollout before.',
          },
        ]}
      />

      {/* Competitors */}
      <RepeatableSection
        title="Competitive alternatives"
        guidance="Who else they're evaluating, including doing nothing."
        entries={form.competitors}
        addLabel="Add alternative"
        newEntry={() => ({ name: '', notes: '' })}
        onChange={(entries) => update({ competitors: entries })}
        fields={[
          { key: 'name', label: 'Alternative', placeholder: 'Incumbent spreadsheet process' },
          {
            key: 'notes',
            type: 'textarea',
            label: 'Notes',
            placeholder: 'Leaning toward status quo; the champion has to justify the switch internally.',
          },
        ]}
      />

      {/* Freeform notes — prominent */}
      <section className="border-t border-border py-6">
        <h2 className="font-body text-base font-semibold text-text-primary">Notes</h2>
        <p className="mt-1 text-sm text-text-secondary">
          The messy, human-observed detail that doesn't fit a field.
        </p>
        <div className="mt-4">
          <TextArea
            rows={8}
            value={form.freeformNotes}
            onChange={(e) => update({ freeformNotes: e.target.value })}
            placeholder="Impressions, hesitations, what was said between the lines…"
          />
        </div>
      </section>

      {/* Save */}
      <div className="flex items-center gap-3 border-t border-border pt-6">
        <Button intent="primary" onClick={handleSave} disabled={saving || (!dirty && savedAt)}>
          {saveLabel}
        </Button>
        {dirty ? (
          <span className="text-sm text-text-muted">Unsaved changes</span>
        ) : (
          savedAt && <span className="text-sm text-text-secondary">Saved.</span>
        )}
      </div>
    </div>
  );
}
