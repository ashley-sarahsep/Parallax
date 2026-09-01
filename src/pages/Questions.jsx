/**
 * Discovery Questions (build order step 6). Generated WITHOUT the prospect brief
 * as context — deliberately (CLAUDE.md): their job is to surface what's missing.
 */
import OutputPage from '../components/outputs/OutputPage';
import { buildQuestionsPrompt } from '../prompts/questions';

export default function Questions() {
  return (
    <OutputPage
      type="discovery-questions"
      title="Discovery questions"
      description="Questions to ask next, drawn from the gaps in what you know — grouped by priority, each with why it matters and what to listen for."
      buildUserPrompt={(p) => buildQuestionsPrompt(p)}
    />
  );
}
