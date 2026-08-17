/**
 * ProspectNew (build order step 3) — create a prospect.
 *
 * The minimum viable input is company name + industry + contact role; everything
 * else fills in over time on the detail screen. So this stays intentionally
 * light: the essentials, a few optional quick fields, and a prominent freeform
 * notes area — the star of the screen, because that's where the messy,
 * human-observed nuance lives (spec §4.2, §9.7).
 *
 * Capturing this is itself part of the value: it pulls the rep out of the
 * product's frame and into thinking about the prospect's world.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { createProspect } from '../hooks/useProspect';
import { COMPANY_SIZES } from '../lib/prospectOptions';
import Button from '../components/common/Button';
import { TextInput, TextArea, Select } from '../components/common/inputs';

export default function ProspectNew() {
  const navigate = useNavigate();
  const { products, refreshProspects } = useApp();
  const [form, setForm] = useState({
    companyName: '',
    website: '',
    industry: '',
    industryDetail: '',
    companySize: '',
    contactName: '',
    contactRole: '',
    triggerEvent: '',
    freeformNotes: '',
  });
  const [saving, setSaving] = useState(false);

  function update(patch) {
    setForm((f) => ({ ...f, ...patch }));
  }

  // Company + industry are the floor for a useful profile (and for research
  // enrichment). Contact role is encouraged but never blocks creation.
  const canSave = form.companyName.trim() && form.industry.trim();

  async function handleCreate() {
    if (!canSave) return;
    setSaving(true);
    try {
      // Attach to the single product profile if one exists (Phase 1).
      const productId = products[0]?.id ?? null;
      const created = await createProspect({ ...form, productId });
      await refreshProspects();
      navigate(`/prospect/${created.id}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-8 py-10">
      <header className="mb-8">
        <h1 className="font-body text-2xl font-semibold tracking-tight">New prospect</h1>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
          Start with what you know. A company and industry is enough — the picture
          gets richer after every call.
        </p>
      </header>

      {/* Essentials */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextInput
            label="Company name"
            placeholder="Northwind Health"
            value={form.companyName}
            onChange={(e) => update({ companyName: e.target.value })}
            autoFocus
          />
        </div>
        <TextInput
          label="Website"
          placeholder="northwindhealth.com"
          value={form.website}
          onChange={(e) => update({ website: e.target.value })}
        />
        <TextInput
          label="Industry"
          placeholder="Digital health"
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
          placeholder="Dana Okafor"
          value={form.contactName}
          onChange={(e) => update({ contactName: e.target.value })}
        />
        <TextInput
          label="Contact role"
          placeholder="VP of Operations"
          value={form.contactRole}
          onChange={(e) => update({ contactRole: e.target.value })}
        />
        <Select
          label="Company size"
          options={COMPANY_SIZES}
          value={form.companySize}
          onChange={(e) => update({ companySize: e.target.value })}
        />
        <TextInput
          label="What triggered the conversation?"
          placeholder="New funding · leadership change · scaling pain"
          value={form.triggerEvent}
          onChange={(e) => update({ triggerEvent: e.target.value })}
        />
      </div>

      {/* Freeform notes — the prominent field */}
      <div className="mt-6">
        <TextArea
          label="Notes"
          rows={7}
          placeholder="Paste call notes, impressions, anything that doesn't fit a field. This is where the nuance lives — 'the CEO is driving this but the VP of Ops is the real decision-maker, and she seemed skeptical about integrations.'"
          value={form.freeformNotes}
          onChange={(e) => update({ freeformNotes: e.target.value })}
        />
      </div>

      <div className="mt-8 flex items-center gap-3">
        <Button intent="primary" onClick={handleCreate} disabled={!canSave || saving}>
          {saving ? 'Creating…' : 'Create prospect'}
        </Button>
        {!canSave && (
          <span className="text-sm text-text-muted">
            Add a company name and industry to continue.
          </span>
        )}
      </div>
    </div>
  );
}
