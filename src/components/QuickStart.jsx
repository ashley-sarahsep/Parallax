/**
 * QuickStart — the "here's what to do" guide for new reps. It's a live checklist,
 * not static copy: each step checks itself off as the workspace fills in (API
 * key set, product described, prospects added), so it orients a first-time user
 * and tracks their progress. Shown on the empty dashboard and from the sidebar.
 *
 * Honest about what exists: it describes the flows the app actually has, and
 * only lights up the "generate" step once there's a prospect to generate for.
 */
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { hasApiKey } from '../services/ai';
import Button from './common/Button';

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.3 3.3 6.8-6.8a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function QuickStart() {
  const navigate = useNavigate();
  const { products, prospects } = useApp();

  const keyed = hasApiKey();
  const hasProduct = products.length > 0;
  const hasProspects = prospects.length > 0;

  const steps = [
    {
      done: keyed,
      title: 'Add your Claude API key',
      body: "It's stored only in your browser and powers all the AI. Takes about 30 seconds.",
      actions: [['Open Settings', '/settings', 'primary']],
    },
    {
      done: hasProduct,
      title: 'Set up your product',
      body: 'Upload your value sheet, deck, or sales docs and let Envision pull out your value props, differentiators, and proof points. Then review what it found for accuracy and add anything it missed — the richer this is, the more specific every output.',
      actions: [['Product setup', '/product', hasProduct ? 'secondary' : 'primary']],
    },
    {
      done: hasProspects,
      title: 'Add your prospects',
      body: 'Import a CSV or spreadsheet of prospects, or add one by hand and paste your call notes. The more you know about a prospect, the better the outputs.',
      actions: [
        ['Import a spreadsheet', '/prospect/import', 'secondary'],
        ['Add one by hand', '/prospect/new', 'secondary'],
      ],
    },
    {
      done: false,
      title: 'Generate and sell better',
      body: 'Open a prospect and generate the envisionment, demo talking points, a follow-up one-pager, and discovery deepeners — outputs that help you understand their world, not just pitch at it. Run research first to enrich what you know.',
      actions: hasProspects
        ? [['Go to your prospects', '/', 'secondary']]
        : [],
    },
  ];

  return (
    <div>
      <header className="mb-8">
        <h1 className="font-body text-2xl font-semibold tracking-tight">
          Welcome to Envision
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">
          Envision helps you step into a prospect's shoes and show them what their
          world looks like with your product in it. Four steps to your first output —
          you can always come back to this from the sidebar.
        </p>
      </header>

      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`flex gap-4 rounded-lg border p-5 ${
              step.done
                ? 'border-border bg-surface-bg/40'
                : 'border-border bg-surface-card'
            }`}
          >
            {/* Status marker */}
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                step.done
                  ? 'bg-accent text-white'
                  : 'bg-surface-bg text-text-secondary'
              }`}
            >
              {step.done ? <Check /> : i + 1}
            </div>

            <div className="min-w-0 flex-1">
              <h2
                className={`font-body font-semibold ${
                  step.done ? 'text-text-secondary' : 'text-text-primary'
                }`}
              >
                {step.title}
                {step.done && (
                  <span className="ml-2 text-xs font-normal text-text-muted">Done</span>
                )}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">{step.body}</p>
              {step.actions.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {step.actions.map(([label, to, intent]) => (
                    <Button key={label} intent={intent} size="sm" onClick={() => navigate(to)}>
                      {label}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
