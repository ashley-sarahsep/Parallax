/**
 * Envisionment (build order step 5) — the core output. Thin config over the
 * shared OutputPage; the user prompt is the only thing specific to it.
 */
import OutputPage from '../components/outputs/OutputPage';
import { buildEnvisionmentPrompt } from '../prompts/envisionment';

export default function Envisionment() {
  return (
    <OutputPage
      type="envisionment"
      title="Envisionment"
      description="A narrative of this prospect's transformed world — in their language, honest about the transition, specific enough that it could only be about them. It streams in; you can edit every word after."
      buildUserPrompt={(p) => buildEnvisionmentPrompt(p)}
      researchAware
    />
  );
}
