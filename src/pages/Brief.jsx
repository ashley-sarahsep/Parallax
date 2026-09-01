/**
 * Prospect Brief (build order step 5) — the core output. Thin config over the
 * shared OutputPage; the user prompt is the only thing specific to it.
 */
import OutputPage from '../components/outputs/OutputPage';
import { buildBriefPrompt } from '../prompts/brief';

export default function Brief() {
  return (
    <OutputPage
      type="prospect-brief"
      title="Prospect brief"
      description="A scannable brief on this prospect's world — in their language, honest about the transition, specific enough that it could only be about them. It streams in; you can edit every word after."
      buildUserPrompt={(p) => buildBriefPrompt(p)}
      researchAware
    />
  );
}
