/**
 * Dashboard — the landing view. Not a metrics dashboard (metrics are Phase 2);
 * this is the rep's list of prospects and the way into a new one. When there's
 * nothing yet, it orients rather than sitting blank.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { hasApiKey } from '../services/ai';
import { PIPELINE_STAGES, stageLabel } from '../lib/prospectOptions';
import Button from '../components/common/Button';
import StageBadge from '../components/prospect/StageBadge';
import QuickStart from '../components/QuickStart';

export default function Dashboard() {
  const { prospects, products, hydrated } = useApp();
  const navigate = useNavigate();
  // Which pipeline stage the list is filtered to; '' means "all".
  const [stageFilter, setStageFilter] = useState('');

  if (!hydrated) {
    return <div className="px-8 py-10 text-sm text-text-muted">Loading…</div>;
  }

  // First-run / empty workspace: lead with the quick-start guide so the rep
  // never has to guess what to do next.
  if (prospects.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-8 py-10">
        <QuickStart />
      </div>
    );
  }

  const needsApiKey = !hasApiKey();
  const needsProduct = products.length === 0;

  // Count prospects per stage so the filter only offers stages that exist and
  // can show a running tally next to each.
  const stageCounts = prospects.reduce((acc, p) => {
    const s = p.pipelineStage || 'research';
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {});
  const activeStages = PIPELINE_STAGES.filter(([value]) => stageCounts[value]);

  const visible = stageFilter
    ? prospects.filter((p) => (p.pipelineStage || 'research') === stageFilter)
    : prospects;

  return (
    <div className="mx-auto max-w-4xl px-8 py-10">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-body text-2xl font-semibold tracking-tight">
            Your prospects
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Each prospect is a living picture of one buyer's world.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button intent="secondary" onClick={() => navigate('/prospect/import')}>
            Import
          </Button>
          <Button intent="primary" onClick={() => navigate('/prospect/new')}>
            New prospect
          </Button>
        </div>
      </header>

      {/* Gentle setup nudges — shown only while something foundational is missing. */}
      {(needsApiKey || needsProduct) && (
        <div className="mb-8 space-y-2">
          {needsApiKey && (
            <div className="flex items-center justify-between rounded-md border border-border bg-accent-soft px-4 py-3 text-sm">
              <span className="text-text-primary">
                Add your Claude API key to start generating.
              </span>
              <Link to="/settings" className="font-medium text-accent-strong">
                Go to Settings →
              </Link>
            </div>
          )}
          {needsProduct && (
            <div className="flex items-center justify-between rounded-md border border-border bg-surface-card px-4 py-3 text-sm">
              <span className="text-text-secondary">
                Set up your product once — it grounds every output.
              </span>
              <Link to="/product" className="font-medium text-accent-strong">
                Product setup →
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Stage filter — only shown once there's more than one stage in play,
          so it never clutters a small pipeline. "All" plus the stages that
          actually have prospects, each with a live count. */}
      {activeStages.length > 1 && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <FilterChip
            label="All"
            count={prospects.length}
            active={stageFilter === ''}
            onClick={() => setStageFilter('')}
          />
          {activeStages.map(([value]) => (
            <FilterChip
              key={value}
              stage={value}
              label={stageLabel(value)}
              count={stageCounts[value]}
              active={stageFilter === value}
              onClick={() => setStageFilter(value)}
            />
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-text-muted">
          No prospects in {stageLabel(stageFilter)}.{' '}
          <button
            type="button"
            className="font-medium text-accent-strong"
            onClick={() => setStageFilter('')}
          >
            Show all
          </button>
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {visible.map((p) => (
            <li key={p.id}>
              <Link
                to={`/prospect/${p.id}`}
                className="block rounded-lg border border-border bg-surface-card p-5 transition-colors hover:border-border-strong"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-body font-semibold text-text-primary">
                    {p.companyName || 'Untitled prospect'}
                  </h3>
                  <StageBadge stage={p.pipelineStage} className="mt-0.5" />
                </div>
                <p className="mt-0.5 text-sm text-text-secondary">
                  {[p.industry, p.contactRole].filter(Boolean).join(' · ') ||
                    'No details yet'}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * FilterChip — a single toggle in the stage filter row. When given a `stage`
 * it shows that stage's colour dot; the plain "All" chip omits it.
 */
function FilterChip({ stage, label, count, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
        active
          ? 'border-accent bg-accent-soft text-accent-strong'
          : 'border-border bg-surface-card text-text-secondary hover:border-border-strong'
      }`}
    >
      {stage && <StageBadge stage={stage} variant="dot" />}
      {label}
      <span className="text-text-muted">{count}</span>
    </button>
  );
}
