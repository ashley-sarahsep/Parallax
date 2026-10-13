/**
 * FindingCard — one research finding, presented like a briefing note the rep
 * can act on, not a data dump (spec §7). Three actions, per the spec: Accept
 * (fold into context), Edit (refine, then accept), Dismiss (remove from view).
 * The confidence badge and visible source let the rep develop the skeptic's
 * instinct the builder values — see what's confirmed vs inferred, and where it
 * came from.
 */
import { useState } from 'react';
import Button from '../common/Button';
import { TextInput, TextArea } from '../common/inputs';

const TYPE_LABELS = {
  industry: 'Industry',
  company: 'Company',
  painpoints: 'Pain point',
  competitive: 'Competitive',
  source: 'From source',
  manual: 'Added by you',
};

function looksLikeUrl(s) {
  return /^https?:\/\//i.test(s);
}

// Confidence badge styling — "unverified" is the accuracy flag: a dusk "Verify"
// pill that stays on the card even once accepted, so an uncertain claim never
// quietly reads as fact.
const CONFIDENCE_BADGE = {
  confirmed: { label: 'Confirmed', className: 'bg-accent-soft text-accent-strong' },
  inferred: { label: 'Inferred', className: 'bg-surface-bg text-text-muted' },
  unverified: { label: '⚠ Verify', className: 'bg-warning-soft text-warning' },
};

function ConfidenceBadge({ confidence }) {
  const b = CONFIDENCE_BADGE[confidence] || CONFIDENCE_BADGE.inferred;
  return (
    <span className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${b.className}`}>
      {b.label}
    </span>
  );
}

/** The "check this before you rely on it" note on an unverified finding. */
function Caveat({ finding }) {
  if (finding.confidence !== 'unverified' && !finding.caveat) return null;
  return (
    <p className="mt-2 rounded-md border border-warning-border bg-warning-soft px-2.5 py-1.5 text-xs leading-relaxed text-warning">
      <span className="font-semibold">Check before relying on this.</span>{' '}
      {finding.caveat || "The research wasn't certain this is about this specific company."}
    </p>
  );
}

export default function FindingCard({ finding, accepted = false, onAccept, onDismiss, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ title: finding.title, summary: finding.summary });

  // Accepted findings render compact, with a way to pull them back out.
  if (accepted) {
    return (
      <div className="rounded-lg border border-border bg-surface-card p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-1.5">
              <span className="inline-block rounded bg-surface-bg px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-text-muted">
                {TYPE_LABELS[finding.type] || 'Note'}
              </span>
              {finding.confidence === 'unverified' && (
                <ConfidenceBadge confidence={finding.confidence} />
              )}
            </div>
            <h4 className="font-body text-sm font-semibold text-text-primary">
              {finding.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">{finding.summary}</p>
            <Caveat finding={finding} />
          </div>
          <button
            type="button"
            onClick={() => onRemove(finding)}
            className="shrink-0 text-xs text-text-muted hover:text-text-primary"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-surface-card p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded bg-surface-bg px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-text-muted">
          {TYPE_LABELS[finding.type] || 'Note'}
        </span>
        <ConfidenceBadge confidence={finding.confidence} />
      </div>

      {editing ? (
        <div className="space-y-3">
          <TextInput
            label="Title"
            value={draft.title}
            onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
          />
          <TextArea
            label="Summary"
            value={draft.summary}
            onChange={(e) => setDraft((d) => ({ ...d, summary: e.target.value }))}
          />
          <div className="flex items-center gap-2">
            <Button
              intent="primary"
              size="sm"
              onClick={() => onAccept({ ...finding, ...draft })}
            >
              Save & accept
            </Button>
            <Button intent="ghost" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <>
          <h4 className="font-body text-sm font-semibold text-text-primary">{finding.title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">{finding.summary}</p>
          <Caveat finding={finding} />
          {finding.source && (
            <p className="mt-2 text-xs text-text-muted">
              Source:{' '}
              {looksLikeUrl(finding.source) ? (
                <a
                  href={finding.source}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-text-secondary"
                >
                  {finding.source.replace(/^https?:\/\//, '').slice(0, 60)}
                </a>
              ) : (
                finding.source
              )}
            </p>
          )}
          <div className="mt-3 flex items-center gap-2">
            <Button intent="primary" size="sm" onClick={() => onAccept(finding)}>
              Accept
            </Button>
            <Button intent="ghost" size="sm" onClick={() => setEditing(true)}>
              Edit
            </Button>
            <Button intent="ghost" size="sm" onClick={() => onDismiss(finding)}>
              Dismiss
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
