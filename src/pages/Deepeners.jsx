/**
 * Discovery deepeners (build order step 6). Generated WITHOUT the envisionment
 * as context — deliberately: their job is to find what's missing, not to riff
 * on what's already been generated.
 */
import OutputPage from '../components/outputs/OutputPage';
import { buildDeepenersPrompt } from '../prompts/deepeners';

export default function Deepeners() {
  return (
    <OutputPage
      type="deepeners"
      title="Discovery deepeners"
      description="Questions to ask in your next conversation, drawn from the gaps in what you know — each with why it matters and what to listen for in the answer."
      buildUserPrompt={(p) => buildDeepenersPrompt(p)}
      maxTokens={3000}
    />
  );
}
