/**
 * Envisionment (build order step 5) — the core output for a prospect.
 *
 * A thin page over OutputWorkspace: it loads the product (for the system prompt)
 * and the prospect (for the user prompt), then hands generation, streaming,
 * versioning, and editing to the shared engine.
 */
import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useProspect } from '../hooks/useProspect';
import OutputWorkspace from '../components/outputs/OutputWorkspace';
import { buildEnvisionmentPrompt } from '../prompts/envisionment';

export default function Envisionment() {
  const { id } = useParams();
  const { product, loading: productLoading } = useProduct();
  const { prospect, loading, notFound } = useProspect(id);

  if (loading || productLoading) {
    return <div className="px-8 py-10 text-sm text-text-muted">Loading…</div>;
  }
  if (notFound || !prospect) {
    return (
      <div className="px-8 py-10 text-sm text-text-secondary">
        This prospect no longer exists. <Link to="/" className="text-accent-strong">Back to dashboard</Link>
      </div>
    );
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
        type="envisionment"
        title="Envisionment"
        description="A narrative of this prospect's transformed world — in their language, honest about the transition, specific enough that it could only be about them. It streams in; you can edit every word after."
        buildUserPrompt={(p) => buildEnvisionmentPrompt(p)}
      />
    </div>
  );
}
