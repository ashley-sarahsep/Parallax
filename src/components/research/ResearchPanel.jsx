/**
 * ResearchPanel — the research enrichment surface on the Context tab.
 *
 * The rep triggers research deliberately (never automatic), then findings
 * stream in as each of the three searches completes. Nothing is folded into the
 * prospect until the rep accepts it — accepted findings persist to the
 * prospect's researchAccepted and feed every future generation prompt. This is
 * the "smart colleague who did the homework" briefing, not a data dump (spec §7).
 */
import { useMemo, useState } from 'react';
import Button from '../common/Button';
import FindingCard from './FindingCard';
import { hasApiKey, providerSupportsResearch, getProviderId } from '../../services/ai';
import { getProvider } from '../../lib/providers';
import { runResearch, applicableResearchTasks } from '../../services/research';
import { RESEARCH_TYPES } from '../../prompts/research';

const TASK_LABEL = Object.fromEntries(RESEARCH_TYPES.map((t) => [t.type, t.label]));

export default function ResearchPanel({ prospect, onSave }) {
  const [running, setRunning] = useState(false);
  const [pending, setPending] = useState([]); // findings awaiting a decision
  const [status, setStatus] = useState({}); // { [type]: 'running'|'done'|'error' }
  const [errors, setErrors] = useState({}); // { [type]: message }
  const [hasRun, setHasRun] = useState(false);

  const keyed = hasApiKey();
  const canResearch = keyed && providerSupportsResearch();
  const providerLabel = getProvider(getProviderId()).label;
  const tasks = useMemo(() => applicableResearchTasks(prospect), [prospect]);
  const acceptedList = useMemo(
    () => Object.values(prospect.researchAccepted || {}),
    [prospect.researchAccepted],
  );

  async function start() {
    setRunning(true);
    setHasRun(true);
    setPending([]);
    setErrors({});
    setStatus(Object.fromEntries(tasks.map((t) => [t.type, 'running'])));

    await runResearch(prospect, {
      onFinding: (finding) => setPending((prev) => [...prev, finding]),
      onTaskDone: (type) => setStatus((s) => ({ ...s, [type]: 'done' })),
      onTaskError: (type, err) => {
        setStatus((s) => ({ ...s, [type]: 'error' }));
        setErrors((e) => ({ ...e, [type]: err?.message || 'Search failed.' }));
      },
    });

    setRunning(false);
  }

  async function accept(finding) {
    const next = { ...(prospect.researchAccepted || {}), [finding.id]: finding };
    await onSave({ researchAccepted: next });
    setPending((prev) => prev.filter((f) => f.id !== finding.id));
  }

  function dismiss(finding) {
    setPending((prev) => prev.filter((f) => f.id !== finding.id));
  }

  async function removeAccepted(finding) {
    const next = { ...(prospect.researchAccepted || {}) };
    delete next[finding.id];
    await onSave({ researchAccepted: next });
  }

  const anyErrors = Object.keys(errors).length > 0;

  return (
    <section className="mb-8 rounded-lg border border-border bg-surface-bg/50 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-body text-base font-semibold text-text-primary">
            Research enrichment
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
            Parallax researches their industry, company, and likely pain points.
            Review each finding and accept what's useful — accepted findings feed
            every output you generate.
          </p>
        </div>
        <Button
          intent="secondary"
          onClick={start}
          disabled={!canResearch || running || tasks.length === 0}
        >
          {running ? 'Researching…' : hasRun ? 'Research again' : 'Research'}
        </Button>
      </div>

      {!keyed && (
        <p className="mt-3 rounded-md bg-accent-soft px-3 py-2 text-sm text-accent-strong">
          Add your API key in Settings to run research.
        </p>
      )}

      {keyed && !providerSupportsResearch() && (
        <p className="mt-3 rounded-md bg-warning-soft px-3 py-2 text-sm text-warning">
          {providerLabel} has no built-in web search, so automatic research is
          off. Switch to Anthropic in Settings to enrich prospects — or add
          findings by hand below. Everything else (briefs, talking points,
          scripts) still works on {providerLabel}.
        </p>
      )}

      {canResearch && tasks.length === 0 && (
        <p className="mt-3 text-sm text-text-muted">
          Add an industry (and a company name) to research this prospect.
        </p>
      )}

      {/* Per-task progress */}
      {hasRun && (
        <ul className="mt-4 space-y-1">
          {tasks.map((t) => (
            <li key={t.type} className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">{TASK_LABEL[t.type]}</span>
              <span
                className={
                  status[t.type] === 'error'
                    ? 'text-red-700'
                    : status[t.type] === 'done'
                      ? 'text-text-muted'
                      : 'text-accent-strong'
                }
              >
                {status[t.type] === 'running'
                  ? 'Searching…'
                  : status[t.type] === 'error'
                    ? 'Failed'
                    : 'Done'}
              </span>
            </li>
          ))}
        </ul>
      )}

      {anyErrors && (
        <p className="mt-3 text-sm text-red-700">
          {Object.values(errors)[0]}
          {Object.keys(errors).length > 1 ? ' (and other searches)' : ''}
        </p>
      )}

      {/* Pending findings — stream in as tasks complete */}
      {pending.length > 0 && (
        <div className="mt-5 space-y-3">
          {pending.map((finding) => (
            <FindingCard
              key={finding.id}
              finding={finding}
              onAccept={accept}
              onDismiss={dismiss}
            />
          ))}
        </div>
      )}

      {/* Honest empty state after a run that surfaced nothing new */}
      {hasRun && !running && pending.length === 0 && !anyErrors && (
        <p className="mt-4 text-sm text-text-secondary">
          Nothing new to review right now. That's an honest result — the web may
          not have specifics on this company yet. Try again after adding more
          context, or move on.
        </p>
      )}

      {/* Accepted findings */}
      {acceptedList.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
            Accepted — feeding your outputs
          </p>
          <div className="space-y-3">
            {acceptedList.map((finding) => (
              <FindingCard
                key={finding.id}
                finding={finding}
                accepted
                onRemove={removeAccepted}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
