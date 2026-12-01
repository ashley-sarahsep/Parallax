/**
 * Dashboard — the landing view (Claude Design layout). Not a metrics dashboard;
 * it's the rep's pipeline at a glance. One time-sensitive prospect gets a
 * featured "Up next" treatment; the rest render as compact rows under a
 * text-tab stage filter. Empty workspace leads with the quick-start guide.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { hasApiKey } from '../services/ai';
import { isDemoMode } from '../demo/seed';
import { PIPELINE_STAGES, stageLabel, URGENCY } from '../lib/prospectOptions';
import Button from '../components/common/Button';
import StageBadge from '../components/prospect/StageBadge';
import QuickStart from '../components/QuickStart';
import DemoIntro from '../components/DemoIntro';

const URGENCY_LABEL = Object.fromEntries(URGENCY);
const URGENCY_RANK = { urgent: 0, deciding: 1, evaluating: 2, exploring: 3 };
const CLOSED = new Set(['closed-won', 'closed-lost']);

/** A short, human one-liner for the featured card — the most telling thing we have. */
function summaryLine(p) {
  if (p.triggerEvent) return p.triggerEvent;
  if (p.painPoints?.[0]?.description) return p.painPoints[0].description;
  if (p.freeformNotes) return p.freeformNotes.split(/(?<=[.!?])\s/)[0];
  return [p.industry, p.contactRole].filter(Boolean).join(' · ');
}

/** Pick the most time-sensitive open prospect to feature. */
function pickFeatured(prospects) {
  const open = prospects.filter((p) => !CLOSED.has(p.pipelineStage || 'research'));
  const pool = open.length ? open : prospects;
  return [...pool].sort(
    (a, b) => (URGENCY_RANK[a.urgency] ?? 9) - (URGENCY_RANK[b.urgency] ?? 9),
  )[0];
}

export default function Dashboard() {
  const { prospects, products, hydrated } = useApp();
  const navigate = useNavigate();
  const [stageFilter, setStageFilter] = useState('');

  if (!hydrated) {
    return <div className="px-8 py-10 text-sm text-text-muted">Loading…</div>;
  }

  if (prospects.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-8 py-10">
        <QuickStart />
      </div>
    );
  }

  // In the keyless demo, don't nag for an API key — outputs are pre-populated.
  const needsApiKey = !hasApiKey() && !isDemoMode();
  const needsProduct = products.length === 0;

  const stageCounts = prospects.reduce((acc, p) => {
    const s = p.pipelineStage || 'research';
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {});
  const activeStages = PIPELINE_STAGES.filter(([value]) => stageCounts[value]);

  // Feature the most urgent prospect only in the unfiltered "All" view.
  const featured = stageFilter === '' ? pickFeatured(prospects) : null;
  const visible = stageFilter
    ? prospects.filter((p) => (p.pipelineStage || 'research') === stageFilter)
    : prospects;
  const rows = featured ? visible.filter((p) => p.id !== featured.id) : visible;

  return (
    <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
      {/* One-time welcome in the demo. */}
      <DemoIntro />

      <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-body text-2xl font-bold tracking-tight">Prospects</h1>
        <div className="flex items-center gap-2">
          <Button intent="secondary" onClick={() => navigate('/prospect/import')}>
            Import
          </Button>
          <Button intent="primary" onClick={() => navigate('/prospect/new')}>
            + New prospect
          </Button>
        </div>
      </header>

      {/* Gentle setup nudges — only while something foundational is missing. */}
      {(needsApiKey || needsProduct) && (
        <div className="mb-8 space-y-2">
          {needsApiKey && (
            <div className="flex items-center justify-between rounded-md border border-border bg-accent-soft px-4 py-3 text-sm">
              <span className="text-text-primary">
                Add your API key to start generating.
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

      {/* "Up next" — the one featured, asymmetric card. */}
      {featured && (
        <div className="mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-text-muted">
            Up next
          </p>
          <Link
            to={`/prospect/${featured.id}`}
            className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-surface-card px-5 py-5 transition-colors hover:border-border-strong sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6 sm:px-8 sm:py-7"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 className="font-body text-lg font-bold text-text-primary sm:text-xl">
                  {featured.companyName || 'Untitled prospect'}
                </h2>
                <StageBadge stage={featured.pipelineStage} />
              </div>
              <p className="mt-2 font-reading text-[15px] leading-relaxed text-text-secondary">
                {summaryLine(featured)}
              </p>
            </div>
            <div className="shrink-0 sm:text-right">
              <p className="text-xs text-text-muted">Urgency</p>
              <p className="mt-0.5 text-lg font-semibold text-accent-strong">
                {URGENCY_LABEL[featured.urgency] || 'Exploring'}
              </p>
            </div>
          </Link>
        </div>
      )}

      {/* Stage filter — text tabs with counts, not chips. */}
      {activeStages.length > 1 && (
        <div className="mb-2 flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-border text-sm">
          <TabFilter label="All" count={prospects.length} active={stageFilter === ''} onClick={() => setStageFilter('')} />
          {activeStages.map(([value]) => (
            <TabFilter
              key={value}
              label={stageLabel(value)}
              count={stageCounts[value]}
              active={stageFilter === value}
              onClick={() => setStageFilter(value)}
            />
          ))}
        </div>
      )}

      {/* Compact rows, not cards. */}
      {rows.length === 0 ? (
        <p className="py-10 text-center text-sm text-text-muted">
          {featured ? 'Nothing else here yet.' : `No prospects in ${stageLabel(stageFilter)}.`}
        </p>
      ) : (
        <ul>
          {rows.map((p) => (
            <li key={p.id}>
              <Link
                to={`/prospect/${p.id}`}
                className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border py-3.5 transition-colors hover:bg-surface-card sm:grid-cols-[1fr_180px_140px_90px] sm:gap-4"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <StageBadge stage={p.pipelineStage} variant="dot" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-text-primary">
                      {p.companyName || 'Untitled prospect'}
                    </span>
                    {/* Industry shows as a subline on mobile (its own column on desktop). */}
                    <span className="block truncate text-xs text-text-muted sm:hidden">
                      {[p.industry, p.companySize].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                </span>
                <span className="hidden truncate text-sm text-text-secondary sm:block">
                  {[p.industry, p.companySize].filter(Boolean).join(' · ')}
                </span>
                <span className="hidden sm:block">
                  <StageBadge stage={p.pipelineStage} />
                </span>
                <span className="text-right text-sm font-medium text-accent-strong">
                  Open →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** A single underlined text tab in the stage filter rail. */
function TabFilter({ label, count, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`-mb-px border-b-2 pb-2 pt-1 transition-colors ${
        active
          ? 'border-text-primary font-semibold text-text-primary'
          : 'border-transparent text-text-secondary hover:text-text-primary'
      }`}
    >
      {label} <span className="ml-0.5 text-text-muted">{count}</span>
    </button>
  );
}
