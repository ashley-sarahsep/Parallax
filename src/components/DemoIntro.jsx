/**
 * DemoIntro — a one-time welcome card shown on the dashboard in demo mode.
 *
 * Frames what Parallax is and how to explore the keyless sample before a curious
 * viewer starts clicking, so the pre-generated outputs and the live levers make
 * sense. Dismissible, and remembered per browser (localStorage) so it doesn't
 * nag on return visits. Demo-only; never shown to a real user.
 */
import { useState } from 'react';
import { isDemoMode } from '../demo/seed';
import Button from './common/Button';

const SEEN_KEY = 'parallax_demo_intro_seen';

export default function DemoIntro() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(SEEN_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (!isDemoMode() || dismissed) return null;

  function close() {
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode — just hide for this view */
    }
    setDismissed(true);
  }

  return (
    <div className="mb-8 rounded-lg border border-border bg-surface-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-body text-lg font-semibold text-text-primary">
          Welcome — this is the Parallax demo
        </h2>
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss"
          className="-mr-1 -mt-1 shrink-0 rounded-md p-1 text-text-muted hover:bg-surface-bg hover:text-text-primary"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>

      <div className="mt-2 space-y-3 text-sm leading-relaxed text-text-secondary">
        <p>
          Parallax helps a B2B seller step into their prospect's world — it turns a
          product into a specific, credible picture of the buyer's reality:{' '}
          <strong className="font-medium text-text-primary">prospect briefs</strong>, talking
          points, demo scripts, and discovery questions, in the prospect's language.
        </p>
        <p>
          You're looking at a fully populated sample —{' '}
          <strong className="font-medium text-text-primary">Tracklight</strong>, a made-up
          marketing-analytics company, with 10 prospects. Everything's filled in and every
          output is pre-generated, so you can explore with no API key and no sign-up.
        </p>
        <p>
          <span className="font-medium text-text-primary">Try this:</span> open a prospect and
          read its <strong className="font-medium text-text-primary">Prospect brief</strong>{' '}
          (watch it "generate"). Each output shows a <em>Generated with</em> line — the tone,
          frameworks, and research that shaped it. Then change{' '}
          <strong className="font-medium text-text-primary">Product setup → How you learn</strong>{' '}
          and reopen a brief to watch it reflow to how <em>you</em> read.
        </p>
      </div>

      <div className="mt-4">
        <Button intent="primary" onClick={close}>
          Explore the demo →
        </Button>
      </div>
    </div>
  );
}
