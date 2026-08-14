/**
 * Placeholder — a scaffold screen for flows that land in later build steps.
 *
 * The routes exist now so navigation is real end-to-end, but the flows
 * (product setup, prospect creation, the generated outputs) are built in
 * sequence per the build order in CLAUDE.md. Rather than a blank or broken
 * screen, each route says plainly what it will do and which step delivers it —
 * honest over polished.
 */
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';

export default function Placeholder({ title, description, step }) {
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <div className="rounded-lg border border-border bg-surface-card">
        <EmptyState
          title={title}
          description={description}
          action={
            <div className="flex flex-col items-center gap-3">
              {step && (
                <span className="rounded-full bg-surface-bg px-3 py-1 text-xs font-medium text-text-muted">
                  {step}
                </span>
              )}
              <Button intent="ghost" onClick={() => navigate('/')}>
                ← Back to dashboard
              </Button>
            </div>
          }
        />
      </div>
    </div>
  );
}
