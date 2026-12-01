/**
 * OutputPage — the shared page shell for every generated output (prospect brief,
 * talking points, one-pager, discovery questions, demo script). Loads the
 * product (system prompt) and prospect (user prompt), handles the back link,
 * and — for outputs that build on another output — loads the latest of that
 * source and passes it as context, gating generation until one exists.
 *
 * The deliberate asymmetry (CLAUDE.md) lives in `dependsOn`:
 *   - talking points / one-pager depend on the "prospect-brief" (stay
 *     consistent with the narrative);
 *   - the demo script depends on the "talking-points" (it's the spoken form of
 *     them);
 *   - the prospect brief and discovery questions depend on nothing.
 */
import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../../hooks/useProduct';
import { useProspect } from '../../hooks/useProspect';
import { useOutputs } from '../../hooks/useOutputs';
import { htmlToText } from '../../lib/html';
import OutputWorkspace from './OutputWorkspace';

// How each dependency feeds the prompt and where the rep goes to create it.
const DEPENDENCIES = {
  'prospect-brief': {
    extraKey: 'brief',
    label: 'prospect brief',
    route: 'brief',
    snapshotKey: 'fromBriefVersion',
  },
  'talking-points': {
    extraKey: 'talkingPoints',
    label: 'talking points',
    route: 'talking-points',
    snapshotKey: 'fromTalkingPointsVersion',
  },
};

export default function OutputPage({
  type,
  title,
  description,
  buildUserPrompt,
  dependsOn = null, // null | 'prospect-brief' | 'talking-points'
  relatedLink = null, // { to, label } — an optional pointer to a related output
  researchAware = false, // show whether research enrichment is feeding this output
  maxTokens = 4000,
}) {
  const { id } = useParams();
  const { product, loading: productLoading } = useProduct();
  const { prospect, loading, notFound } = useProspect(id);
  // Load the source output when this one depends on it. Called unconditionally
  // (a harmless self-query when there's no dependency) to respect hook rules.
  const cfg = dependsOn ? DEPENDENCIES[dependsOn] : null;
  const { outputs: sources, loading: sourcesLoading } = useOutputs(id, dependsOn || type);

  if (loading || productLoading || (cfg && sourcesLoading)) {
    return <div className="px-8 py-10 text-sm text-text-muted">Loading…</div>;
  }
  if (notFound || !prospect) {
    return (
      <div className="px-8 py-10 text-sm text-text-secondary">
        This prospect no longer exists.{' '}
        <Link to="/" className="text-accent-strong">
          Back to dashboard
        </Link>
      </div>
    );
  }

  // For dependent outputs, pull the latest source as plain-text context.
  let extra = {};
  let disabledReason = null;
  if (cfg) {
    const latest = sources[0];
    if (latest) {
      const html = latest.isEdited ? latest.editedContent : latest.content;
      extra = {
        [cfg.extraKey]: htmlToText(html),
        snapshot: { [cfg.snapshotKey]: latest.version },
      };
    } else {
      disabledReason = (
        <>
          Generate the{' '}
          <Link
            to={`/prospect/${prospect.id}/${cfg.route}`}
            className="font-medium text-accent-strong"
          >
            {cfg.label}
          </Link>{' '}
          first — this builds on {cfg.label === 'talking points' ? 'them' : 'it'}.
        </>
      );
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          to={`/prospect/${prospect.id}`}
          className="text-sm text-text-secondary hover:text-text-primary"
        >
          ← {prospect.companyName || 'Prospect'}
        </Link>
        {relatedLink && (
          <Link
            to={`/prospect/${prospect.id}/${relatedLink.to}`}
            className="text-sm font-medium text-accent-strong"
          >
            {relatedLink.label} →
          </Link>
        )}
      </div>

      {/* Enrichment guidance — makes it clear that research is a separate step
          the rep runs first, and that its accepted findings feed this output. */}
      {researchAware &&
        (Object.keys(prospect.researchAccepted || {}).length === 0 ? (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-accent-soft px-4 py-3 text-sm">
            <span className="text-text-primary">
              For a richer result, run <strong>Research</strong> first — accepted
              findings feed into this. You can generate now and regenerate later.
            </span>
            <Link
              to={`/prospect/${prospect.id}`}
              className="shrink-0 font-medium text-accent-strong"
            >
              Run research →
            </Link>
          </div>
        ) : (
          <p className="mb-5 text-sm text-text-secondary">
            Drawing on{' '}
            <strong className="text-text-primary">
              {Object.keys(prospect.researchAccepted).length}
            </strong>{' '}
            accepted research finding
            {Object.keys(prospect.researchAccepted).length === 1 ? '' : 's'}.{' '}
            <Link to={`/prospect/${prospect.id}`} className="font-medium text-accent-strong">
              Manage
            </Link>
          </p>
        ))}

      <OutputWorkspace
        prospect={prospect}
        product={product}
        type={type}
        title={title}
        description={description}
        buildUserPrompt={buildUserPrompt}
        extra={extra}
        disabledReason={disabledReason}
        maxTokens={maxTokens}
      />
    </div>
  );
}
