/**
 * Dashboard — the landing view. Not a metrics dashboard (metrics are Phase 2);
 * this is the rep's list of prospects and the way into a new one. When there's
 * nothing yet, it orients rather than sitting blank.
 */
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { hasApiKey } from '../services/ai';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';

export default function Dashboard() {
  const { prospects, products, hydrated } = useApp();
  const navigate = useNavigate();

  if (!hydrated) {
    return <div className="px-8 py-10 text-sm text-text-muted">Loading…</div>;
  }

  const needsApiKey = !hasApiKey();
  const needsProduct = products.length === 0;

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

      {prospects.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface-card">
          <EmptyState
            title="No prospects yet"
            description="Start with a company name and industry. The picture gets richer as you learn more — before the first call, and after every one."
            action={
              <Button intent="primary" onClick={() => navigate('/prospect/new')}>
                Add your first prospect
              </Button>
            }
          />
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {prospects.map((p) => (
            <li key={p.id}>
              <Link
                to={`/prospect/${p.id}`}
                className="block rounded-lg border border-border bg-surface-card p-5 transition-colors hover:border-border-strong"
              >
                <h3 className="font-body font-semibold text-text-primary">
                  {p.companyName || 'Untitled prospect'}
                </h3>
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
