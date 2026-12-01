/**
 * Shell — the app frame.
 *
 * On desktop: a static left sidebar + scrollable main content area.
 * On mobile (< md): the sidebar becomes an off-canvas drawer behind a slim top
 * bar with a hamburger, so the main content gets the full width instead of
 * being crushed next to a 236px rail. Routed screens render into <Outlet />.
 */
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import DemoBanner from './DemoBanner';
import Wordmark from '../Wordmark';

export default function Shell() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <DemoBanner />

      {/* Mobile top bar — hidden on desktop, where the sidebar is always shown. */}
      <div className="flex items-center gap-3 border-b border-border bg-surface-bg px-4 py-2.5 md:hidden">
        <button
          type="button"
          onClick={() => setNavOpen(true)}
          aria-label="Open navigation"
          className="-ml-1 rounded-md p-1.5 text-text-secondary hover:bg-surface-card hover:text-text-primary"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <Wordmark className="text-base" />
      </div>

      <div className="flex min-h-0 flex-1">
        <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
        {/* min-w-0 lets flex children truncate instead of forcing overflow. */}
        <main className="min-w-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
