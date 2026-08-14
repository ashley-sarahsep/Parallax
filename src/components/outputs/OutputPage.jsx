/**
 * OutputPage — the shared page shell for every generated output (envisionment,
 * talking points, one-pager, deepeners). Loads the product (system prompt) and
 * prospect (user prompt), handles the back link, and — for outputs that depend
 * on the envisionment — loads the latest envisionment and passes it as context,
 * gating generation until one exists.
 *
 * The deliberate asymmetry (CLAUDE.md) lives in one prop: `needsEnvisionment`.
 * Talking points and the one-pager set it true (stay consistent with the
 * narrative); deepeners leave it false (they find what's missing).
 */
import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../../hooks/useProduct';
import { useProspect } from '../../hooks/useProspect';
import { useOutputs } from '../../hooks/useOutputs';
import { htmlToText } from '../../lib/html';
import OutputWorkspace from './OutputWorkspace';

export default function OutputPage({
  type,
  title,
  description,
  buildUserPrompt,
  needsEnvisionment = false,
  maxTokens = 4000,
}) {
  const { id } = useParams();
  const { product, loading: productLoading } = useProduct();
  const { prospect, loading, notFound } = useProspect(id);
  // Only meaningful when this output depends on the envisionment.
  const { outputs: envs, loading: envsLoading } = useOutputs(id, 'envisionment');

  if (loading || productLoading || (needsEnvisionment && envsLoading)) {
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

  // For dependent outputs, pull the latest envisionment as plain-text context.
  let extra = {};
  let disabledReason = null;
  if (needsEnvisionment) {
    const latest = envs[0];
    if (latest) {
      const html = latest.isEdited ? latest.editedContent : latest.content;
      extra = {
        envisionment: htmlToText(html),
        snapshot: { fromEnvisionmentVersion: latest.version },
      };
    } else {
      disabledReason = (
        <>
          Generate an{' '}
          <Link to={`/prospect/${prospect.id}/envision`} className="font-medium text-accent-strong">
            envisionment
          </Link>{' '}
          first — this builds on it to stay consistent with the narrative.
        </>
      );
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <div className="mb-6">
        <Link
          to={`/prospect/${prospect.id}`}
          className="text-sm text-text-secondary hover:text-text-primary"
        >
          ← {prospect.companyName || 'Prospect'}
        </Link>
      </div>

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
