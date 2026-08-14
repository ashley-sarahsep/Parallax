/**
 * ProspectDetail (build order step 3, hub for steps 3–6) — everything for one
 * prospect, reached from the sidebar or after creation.
 *
 * A header (company, quick pipeline-stage change) over horizontal tabs:
 * Context (the editable profile) and Outputs (the generated deliverables). The
 * detail page is the hub — a prospect's whole engagement lives here.
 */
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProspect } from '../hooks/useProspect';
import { PIPELINE_STAGES } from '../lib/prospectOptions';
import Button from '../components/common/Button';
import ProspectContext from '../components/prospect/ProspectContext';
import ProspectOutputs from '../components/prospect/ProspectOutputs';

const TABS = [
  ['context', 'Context'],
  ['outputs', 'Outputs'],
];

export default function ProspectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { prospect, loading, saving, notFound, save, remove } = useProspect(id);
  const [tab, setTab] = useState('context');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [researchNote, setResearchNote] = useState(false);

  if (loading) {
    return <div className="px-8 py-10 text-sm text-text-muted">Loading…</div>;
  }

  if (notFound || !prospect) {
    return (
      <div className="px-8 py-10">
        <p className="text-sm text-text-secondary">This prospect no longer exists.</p>
        <Button intent="ghost" className="mt-3" onClick={() => navigate('/')}>
          ← Back to dashboard
        </Button>
      </div>
    );
  }

  async function handleDelete() {
    await remove();
    navigate('/');
  }

  const subtitle = [prospect.industry, prospect.contactRole].filter(Boolean).join(' · ');

  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      {/* Header */}
      <header className="mb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-body text-2xl font-semibold tracking-tight">
              {prospect.companyName || 'Untitled prospect'}
            </h1>
            {subtitle && <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-3">
            {/* Quick pipeline-stage change — saves immediately */}
            <select
              value={prospect.pipelineStage}
              onChange={(e) => save({ pipelineStage: e.target.value })}
              className="rounded-md border border-border bg-surface-card px-3 py-1.5 text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
              aria-label="Pipeline stage"
            >
              {PIPELINE_STAGES.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-1 border-b border-border">
          {TABS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
                tab === value
                  ? 'border-accent text-text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Active tab */}
      {tab === 'context' ? (
        <ProspectContext
          key={prospect.id}
          prospect={prospect}
          saving={saving}
          onSave={save}
          onResearch={() => setResearchNote(true)}
        />
      ) : (
        <ProspectOutputs prospectId={prospect.id} />
      )}

      {/* Research enrichment is the next build step; keep the offer honest. */}
      {researchNote && tab === 'context' && (
        <div className="mt-6 rounded-md bg-surface-bg px-4 py-3 text-sm text-text-secondary">
          Research enrichment lands next (build order step 4). It'll research the
          industry, company, and likely pain points and surface them as cards you
          accept, edit, or dismiss.
        </div>
      )}

      {/* Danger zone — quiet, with confirmation */}
      <div className="mt-10 border-t border-border pt-6">
        {confirmDelete ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-text-secondary">
              Delete {prospect.companyName || 'this prospect'} and everything in it?
            </span>
            <Button intent="secondary" size="sm" onClick={handleDelete}>
              Delete
            </Button>
            <Button intent="ghost" size="sm" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button intent="ghost" size="sm" onClick={() => setConfirmDelete(true)}>
            Delete prospect
          </Button>
        )}
      </div>
    </div>
  );
}
