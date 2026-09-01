/**
 * QuickStart — onboarding checklist (Claude Design). A live progress reflection,
 * not a form: each step checks itself off as the workspace fills in (API key,
 * product, prospects). Three indicator states — done, current (actionable), and
 * not-yet-actionable — with a single primary CTA for the current step. Shown on
 * the empty dashboard and from the sidebar.
 */
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { hasApiKey } from '../services/ai';
import Button from './common/Button';

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="#fff" strokeWidth="2.5" aria-hidden>
      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function QuickStart() {
  const navigate = useNavigate();
  const { products, prospects } = useApp();

  const keyed = hasApiKey();
  const steps = [
    { done: keyed, title: 'Add your Claude API key', helper: "Stored only in your browser — it powers all the AI. About 30 seconds.", action: ['Open Settings', '/settings'] },
    { done: products.length > 0, title: 'Set up your product', helper: 'Upload your value sheet or deck and review what Parallax pulls out.', action: ['Product setup', '/product'] },
    { done: prospects.length > 0, title: 'Add your first prospect', helper: 'Import a CSV, or add one by hand and paste your call notes.', action: ['Add a prospect', '/prospect/new'] },
    { done: false, title: 'Generate your first brief', helper: 'Open a prospect and generate the brief, talking points, and the rest.', action: prospects.length > 0 ? ['Go to your prospects', '/'] : null },
  ];

  const currentIdx = steps.findIndex((s) => !s.done);
  const current = currentIdx === -1 ? null : steps[currentIdx];

  return (
    <div className="mx-auto max-w-[520px]">
      <header className="mb-8">
        <h1 className="font-body text-2xl font-bold tracking-tight text-text-primary">
          Get set up
        </h1>
        <p className="mt-2 font-reading text-[15px] leading-relaxed text-text-secondary">
          Four steps and you'll be generating briefs before your next call. You can
          always come back to this from the sidebar.
        </p>
      </header>

      <ol>
        {steps.map((step, i) => {
          const state = step.done ? 'done' : i === currentIdx ? 'current' : 'todo';
          return (
            <li
              key={step.title}
              className={`flex gap-4 py-4 ${i > 0 ? 'border-t border-border' : ''}`}
            >
              {/* Indicator */}
              <div className="pt-0.5">
                {state === 'done' ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                    <Check />
                  </span>
                ) : (
                  <span
                    className={`block h-5 w-5 rounded-full border-[1.5px] ${
                      state === 'current' ? 'border-accent' : 'border-border-strong'
                    }`}
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={`font-body font-semibold ${
                    state === 'done'
                      ? 'text-text-muted line-through decoration-border-strong'
                      : state === 'current'
                        ? 'text-text-primary'
                        : 'text-text-muted'
                  }`}
                >
                  {step.title}
                </p>
                <p
                  className={`mt-0.5 text-sm leading-relaxed ${
                    state === 'current' ? 'text-text-secondary' : 'text-text-muted'
                  }`}
                >
                  {state === 'done' ? 'Done' : step.helper}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {current?.action && (
        <div className="mt-6">
          <Button intent="primary" onClick={() => navigate(current.action[1])}>
            {current.action[0]}
          </Button>
        </div>
      )}
    </div>
  );
}
