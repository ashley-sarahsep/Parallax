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
import ManualFinding from './ManualFinding';
import { hasApiKey, hasResearchKey, getProviderId } from '../../services/ai';
import { getProvider } from '../../lib/providers';
import { runResearch, runSourceResearch, applicableResearchTasks } from '../../services/research';
import { RESEARCH_TYPES } from '../../prompts/research';

const TASK_LABEL = Object.fromEntries(RESEARCH_TYPES.map((t) => [t.type, t.label]));

export default function ResearchPanel({ prospect, onSave }) {
  const [running, setRunning] = useState(false);
  const [pending, setPending] = useState([]); // findings awaiting a decision
  const [status, setStatus] = useState({}); // { [type]: 'running'|'done'|'error' }
  const [errors, setErrors] = useState({}); // { [type]: message }
  const [hasRun, setHasRun] = useState(false);

  // Paste-sources research (works on any provider — no web search).
  const [sourceText, setSourceText] = useState('');
  const [sourceRunning, setSourceRunning] = useState(false);
  const [sourceError, setSourceError] = useState(null);

  const keyed = hasApiKey();
  // Research runs on Anthropic regardless of the generation provider (hybrid).
  const canResearch = hasResearchKey();
  const activeProvider = getProvider(getProviderId());
  const providerLabel = activeProvider.label;
  const researchOnAnotherProvider = canResearch && activeProvider.id !== 'anthropic';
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

  // Paste-sources research — provider-agnostic (no web search). Findings land in
  // the same pending list for the usual accept / edit / dismiss review.
  async function runFromSources() {
    if (!sourceText.trim() || sourceRunning) return;
    setSourceRunning(true);
    setSourceError(null);
    setHasRun(true);
    try {
      const findings = await runSourceResearch(prospect, sourceText);
      if (findings.length) {
        setPending((prev) => [...prev, ...findings]);
        setSourceText('');
      } else {
        setSourceError("No findings in that text — try a richer source, or add one by hand below.");
      }
    } catch (err) {
      setSourceError(err?.message || 'Could not read that text.');
    } finally {
      setSourceRunning(false);
    }
  }

  // Manual findings are the rep's own input — accept straight into context.
  async function addManual(finding) {
    const entry = { id: crypto.randomUUID(), type: 'manual', ...finding };
    const next = { ...(prospect.researchAccepted || {}), [entry.id]: entry };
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

      {!canResearch && (
        <p className="mt-3 rounded-md bg-accent-soft px-3 py-2 text-sm text-accent-strong">
          Live web research runs on an Anthropic key — it's the only provider with
          built-in search. Add one in Settings to enrich prospects automatically;
          {keyed ? ` generation keeps running on ${providerLabel}.` : ' you can set your generation provider separately.'}{' '}
          Or paste sources / add findings by hand below — those work on any provider.
        </p>
      )}

      {researchOnAnotherProvider && (
        <p className="mt-3 text-xs text-text-muted">
          Research runs on your Anthropic key; {providerLabel} handles generation.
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

      {/* Honest empty state after an automatic run that surfaced nothing new */}
      {hasRun && !running && !sourceRunning && !sourceError && pending.length === 0 && !anyErrors && (
        <p className="mt-4 text-sm text-text-secondary">
          Nothing new to review right now. That's an honest result — the web may
          not have specifics on this company yet. Try again after adding more
          context, or move on.
        </p>
      )}

      {/* Add context another way — both provider-agnostic */}
      <div className="mt-6 border-t border-border pt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
          Add context another way
        </p>

        {/* Paste a source and let the active provider extract findings */}
        <div className="mt-3">
          <label className="block text-sm font-medium text-text-primary">
            Research from pasted text
          </label>
          <p className="mb-2 mt-0.5 text-xs leading-relaxed text-text-muted">
            Paste a company About page, a news article, a LinkedIn blurb, or call
            notes — Parallax reads it and pulls out findings. No web search, so it
            works on any provider ({providerLabel}).
          </p>
          <textarea
            rows={4}
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Paste source text here…"
            className="w-full rounded-md border border-border bg-surface-card px-3 py-2 text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
          />
          <div className="mt-2 flex items-center gap-3">
            <Button
              intent="secondary"
              size="sm"
              onClick={runFromSources}
              disabled={!keyed || sourceRunning || !sourceText.trim()}
            >
              {sourceRunning ? 'Reading…' : 'Find in text'}
            </Button>
            {!keyed && (
              <span className="text-xs text-text-muted">Add an API key in Settings first.</span>
            )}
            {sourceError && <span className="text-sm text-red-700">{sourceError}</span>}
          </div>
        </div>

        {/* Add a finding by hand — always available, any provider */}
        <ManualFinding onAdd={addManual} />
      </div>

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
