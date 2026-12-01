/**
 * OutputWorkspace — the shared engine behind every generated output.
 *
 * Handles the whole lifecycle the spec lays out for the prospect brief (Flow 4),
 * and reused for talking points / one-pager / discovery questions in step 6:
 *   - deliberate, manual generation (never automatic)
 *   - streaming into a progressive reading view; editor read-only until done
 *   - reading view first, "Edit" switches to a TipTap editor
 *   - the original generated text is preserved; edits are tracked separately
 *   - regenerating creates a new version, never an overwrite; full version history
 *
 * The system prompt (product context) is constant; each output supplies its own
 * user prompt via buildUserPrompt. `extra` carries cross-output context (e.g. the
 * prospect brief, for outputs that should stay consistent with it).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import Button from '../common/Button';
import Editor from '../editor/Editor';
import OutputReader from './OutputReader';
import OutputProvenance from './OutputProvenance';
import EmptyState from '../common/EmptyState';
import { buildSystemPrompt } from '../../prompts/system';
import { mdToHtml } from '../../lib/markdown';
import { htmlToText } from '../../lib/html';
import { hasApiKey } from '../../services/ai';
import { isDemoMode } from '../../demo/seed';
import { useGenerate } from '../../hooks/useGenerate';
import { useOutputs } from '../../hooks/useOutputs';

function formatWhen(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) +
    ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

export default function OutputWorkspace({
  prospect,
  product,
  type,
  title,
  description,
  buildUserPrompt,
  extra = {},
  maxTokens = 4000,
  disabledReason = null, // e.g. "Generate an prospect brief first" for dependent outputs
}) {
  const { outputs, loading, createVersion, saveEdit } = useOutputs(prospect.id, type);
  const { streaming, text, error, generate, reset } = useGenerate();
  const [selectedId, setSelectedId] = useState(null);
  const [editing, setEditing] = useState(false);
  const [draftHtml, setDraftHtml] = useState('');

  // Keep a valid selection as versions load / change.
  useEffect(() => {
    if (outputs.length && !outputs.some((o) => o.id === selectedId)) {
      setSelectedId(outputs[0].id);
    }
  }, [outputs, selectedId]);

  const current = useMemo(
    () => outputs.find((o) => o.id === selectedId) || outputs[0] || null,
    [outputs, selectedId],
  );
  const displayHtml = current ? (current.isEdited ? current.editedContent : current.content) : '';

  // Demo-mode "generating…" reveal: the first time a seeded output is opened,
  // replay its Markdown as a simulated stream so the demo behaves like the real
  // product. Plays once per output per browser session (sessionStorage), never
  // for a real user (gated on demo mode + a seeded demoMarkdown).
  const [replayText, setReplayText] = useState(null); // string while replaying, else null
  const replayTimer = useRef(null);

  useEffect(() => {
    if (replayTimer.current) {
      clearInterval(replayTimer.current);
      replayTimer.current = null;
    }
    setReplayText(null);

    if (!isDemoMode() || !current || editing) return;
    const md = current.inputSnapshot?.demoMarkdown;
    if (!md) return;
    const key = `parallax-demo-revealed:${current.id}`;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      /* private mode — just replay */
    }

    const DURATION = 1500;
    const TICK = 32;
    const chunk = Math.max(1, Math.ceil(md.length / (DURATION / TICK)));
    let i = 0;
    setReplayText('');
    replayTimer.current = setInterval(() => {
      i += chunk;
      if (i >= md.length) {
        clearInterval(replayTimer.current);
        replayTimer.current = null;
        setReplayText(null);
        try {
          sessionStorage.setItem(key, '1');
        } catch {
          /* ignore */
        }
      } else {
        setReplayText(md.slice(0, i));
      }
    }, TICK);

    return () => {
      if (replayTimer.current) {
        clearInterval(replayTimer.current);
        replayTimer.current = null;
      }
    };
  }, [current, editing]);

  const replaying = replayText !== null;

  const keyed = hasApiKey();
  const demo = isDemoMode();
  const canGenerate = keyed && !streaming && !disabledReason;

  async function handleGenerate() {
    const system = buildSystemPrompt(product);
    const user = buildUserPrompt(prospect, extra);
    try {
      const full = await generate({ system, user, maxTokens });
      const created = await createVersion({
        contentHtml: mdToHtml(full),
        inputSnapshot: {
          generatedAt: new Date().toISOString(),
          company: prospect.companyName,
          tone: product?.tone || null,
          ...(extra.snapshot || {}),
        },
      });
      setSelectedId(created.id);
      setEditing(false);
      reset();
    } catch {
      // error is surfaced via the hook's `error`
    }
  }

  function startEdit() {
    setDraftHtml(displayHtml);
    setEditing(true);
  }

  async function commitEdit() {
    await saveEdit(current.id, draftHtml);
    setEditing(false);
  }

  if (loading) {
    return <div className="py-10 text-sm text-text-muted">Loading…</div>;
  }

  return (
    <div>
      {/* Header: title + controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-body text-xl font-semibold tracking-tight">{title}</h2>
          {outputs.length > 1 && !editing && (
            <select
              value={current?.id ?? ''}
              onChange={(e) => setSelectedId(Number(e.target.value))}
              className="rounded-md border border-border bg-surface-card px-2 py-1 text-sm text-text-secondary focus:border-accent focus:outline-none"
              aria-label="Version"
            >
              {outputs.map((o) => (
                <option key={o.id} value={o.id}>
                  Version {o.version}
                  {o.isEdited ? ' (edited)' : ''}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="flex items-center gap-2">
          {current && !streaming && !replaying && !editing && (
            <>
              <Button
                intent="ghost"
                size="sm"
                onClick={() => navigator.clipboard?.writeText(htmlToText(displayHtml))}
              >
                Copy
              </Button>
              <Button intent="ghost" size="sm" onClick={startEdit}>
                Edit
              </Button>
              {/* Regenerate needs a key — hidden in the keyless demo. */}
              {!demo && (
                <Button intent="secondary" size="sm" onClick={handleGenerate} disabled={!canGenerate}>
                  Regenerate
                </Button>
              )}
            </>
          )}
          {editing && (
            <>
              <Button intent="primary" size="sm" onClick={commitEdit}>
                Save
              </Button>
              <Button intent="ghost" size="sm" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Gates — hidden in the demo, where outputs are pre-populated. */}
      {!keyed && !demo && (
        <p className="mb-4 rounded-md bg-accent-soft px-3 py-2 text-sm text-accent-strong">
          Add your API key in Settings to generate.
        </p>
      )}
      {disabledReason && (
        <p className="mb-4 rounded-md bg-surface-bg px-3 py-2 text-sm text-text-secondary">
          {disabledReason}
        </p>
      )}

      {/* Streaming — progressive reading view (real generation) */}
      {streaming && (
        <article className="rounded-lg border border-border bg-surface-card p-8">
          <div className="prose-reading" dangerouslySetInnerHTML={{ __html: mdToHtml(text) }} />
          <span className="mt-2 inline-block h-4 w-2 animate-pulse bg-accent align-middle" aria-hidden />
          <p className="mt-4 text-xs text-text-muted">Generating — the editor unlocks when it's done.</p>
        </article>
      )}

      {/* Demo reveal — simulated "generating…" of a pre-written output */}
      {!streaming && replaying && (
        <article className="rounded-lg border border-border bg-surface-card p-8">
          <div className="prose-reading" dangerouslySetInnerHTML={{ __html: mdToHtml(replayText) }} />
          <span className="mt-2 inline-block h-4 w-2 animate-pulse bg-accent align-middle" aria-hidden />
          <p className="mt-4 text-xs text-text-muted">Generating…</p>
        </article>
      )}

      {/* Error with no content to fall back on */}
      {!streaming && error && !current && (
        <div className="rounded-lg border border-border bg-surface-card p-6">
          <p className="text-sm text-red-700">{error}</p>
          <Button intent="secondary" size="sm" className="mt-3" onClick={handleGenerate} disabled={!canGenerate}>
            Try again
          </Button>
        </div>
      )}

      {/* Empty state — nothing generated yet */}
      {!streaming && !current && !error && (
        <div className="rounded-lg border border-border bg-surface-card">
          <EmptyState
            title={`Generate the ${title.toLowerCase()}`}
            description={description}
            action={
              <Button intent="primary" onClick={handleGenerate} disabled={!canGenerate}>
                Generate
              </Button>
            }
          />
        </div>
      )}

      {/* Settled version — reading view or editor */}
      {!streaming && !replaying && current && (
        <article className="rounded-lg border border-border bg-surface-card px-5 py-6 sm:px-10 sm:py-9">
          {/* Editorial masthead — eyebrow, serif title, a short offset accent
              rule (echoing the "shift" concept), then a meta line. */}
          {!editing && (
            <header className="mb-8">
              <p className="font-body text-xs font-bold uppercase tracking-[0.08em] text-accent-strong">
                {title}
              </p>
              <h1 className="mt-1 font-reading text-3xl font-semibold text-text-primary">
                {prospect.companyName || 'Prospect'}
              </h1>
              <div className="mt-3 h-0.5 w-16 bg-accent" />
              <p className="mt-3 text-xs text-text-muted">
                {['Generated ' + formatWhen(current.createdAt), prospect.industry, prospect.companySize]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </header>
          )}
          {/* Demo-only: the "Generated with" debrief — what shaped this sample. */}
          {!editing && <OutputProvenance prospect={prospect} />}
          {editing ? (
            <Editor key={`${current.id}:edit`} content={displayHtml} editable onChange={setDraftHtml} />
          ) : (
            <OutputReader
              html={displayHtml}
              density={product?.learningStyle?.density}
              summaryFirst={product?.learningStyle?.summaryFirst}
            />
          )}
          {!editing && (
            <p className="mt-6 border-t border-border pt-3 text-xs text-text-muted">
              Version {current.version} · generated {formatWhen(current.createdAt)}
              {current.isEdited ? ' · edited by you' : ''}
            </p>
          )}
          {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        </article>
      )}
    </div>
  );
}
