/**
 * DemoBanner — a thin bar shown only in demo mode, so viewers know this is a
 * sample workspace and can reset it back to the seeded state after poking around.
 */
import { useState } from 'react';
import { isDemoMode, resetDemo } from '../../demo/seed';

export default function DemoBanner() {
  const [resetting, setResetting] = useState(false);
  if (!isDemoMode()) return null;

  async function handleReset() {
    setResetting(true);
    await resetDemo();
    // Reload into the freshly seeded workspace. Use the app's base path
    // (import.meta.env.BASE_URL) — '/' locally and on Vercel, '/Parallax/' on
    // GitHub Pages — so this doesn't 404 at the server root under a sub-path.
    window.location.href = import.meta.env.BASE_URL;
  }

  return (
    <div className="flex items-center justify-center gap-3 border-b border-border bg-accent-soft px-4 py-2 text-xs text-text-secondary">
      <span>
        <strong className="text-accent-strong">Demo</strong> — a sample Tracklight
        workspace. Explore freely; changes stay in your browser only.
      </span>
      <button
        type="button"
        onClick={handleReset}
        disabled={resetting}
        className="font-medium text-accent-strong underline underline-offset-2 disabled:opacity-60"
      >
        {resetting ? 'Resetting…' : 'Reset demo'}
      </button>
    </div>
  );
}
