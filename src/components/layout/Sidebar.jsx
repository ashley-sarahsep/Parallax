/**
 * Sidebar — persistent navigation plus the prospect list.
 *
 * The layout is intentionally simple (spec §9.7): a quiet left rail with the
 * primary destinations and the rep's prospects, so the main area stays reserved
 * for context and generated outputs. No dashboard widgets, no metrics — this is
 * a thinking workspace.
 */
import { NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import StageBadge from '../prospect/StageBadge';
import Wordmark from '../Wordmark';

const navItemBase =
  'block rounded-md px-3 py-2 text-sm font-medium transition-colors';

function navClass({ isActive }) {
  return `${navItemBase} ${
    isActive
      ? 'bg-accent-soft text-accent-strong'
      : 'text-text-secondary hover:bg-surface-bg hover:text-text-primary'
  }`;
}

export default function Sidebar() {
  const { prospects, hydrated } = useApp();

  return (
    <aside className="flex h-full w-[236px] shrink-0 flex-col border-r border-border bg-surface-bg">
      {/* Wordmark */}
      <div className="px-5 py-5">
        <NavLink to="/" aria-label="Parallax — home">
          <Wordmark className="text-lg" />
        </NavLink>
      </div>

      {/* Primary nav */}
      <nav className="px-3 space-y-1">
        <NavLink to="/" end className={navClass}>
          Dashboard
        </NavLink>
        <NavLink to="/welcome" className={navClass}>
          Quick start
        </NavLink>
        <NavLink to="/product" className={navClass}>
          Product setup
        </NavLink>
        <NavLink to="/prospect/new" className={navClass}>
          New prospect
        </NavLink>
        <NavLink to="/prospect/import" className={navClass}>
          Import prospects
        </NavLink>
      </nav>

      {/* Prospect list */}
      <div className="mt-6 flex-1 overflow-y-auto px-3">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
          Prospects
        </p>
        {hydrated && prospects.length === 0 && (
          <p className="px-3 py-2 text-sm text-text-muted">None yet.</p>
        )}
        <div className="space-y-1">
          {prospects.map((p) => (
            <NavLink key={p.id} to={`/prospect/${p.id}`} className={navClass}>
              <span className="flex items-center gap-2">
                <StageBadge stage={p.pipelineStage} variant="dot" />
                <span className="truncate">
                  {p.companyName || 'Untitled prospect'}
                </span>
              </span>
              {p.industry && (
                <span className="block truncate pl-[18px] text-xs text-text-muted">
                  {p.industry}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Settings pinned to the bottom */}
      <div className="border-t border-border px-3 py-3">
        <NavLink to="/settings" className={navClass}>
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
