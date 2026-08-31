/**
 * Demo Script (Output Format Redesign, Output 5). The spoken form of the demo —
 * generated FROM the talking points (not raw prospect context) so the two stay
 * consistent. Reached from the "Generate demo script" link on the talking
 * points page; gated until talking points exist.
 */
import OutputPage from '../components/outputs/OutputPage';
import { buildScriptPrompt } from '../prompts/script';

export default function Script() {
  return (
    <OutputPage
      type="script"
      title="Demo script"
      description="A full conversational script for the demo — the actual words to say, with transitions and check-in moments. Built from your talking points, for rehearsing a high-stakes call or selling into an unfamiliar room."
      buildUserPrompt={(p, extra) => buildScriptPrompt(p, extra)}
      dependsOn="talking-points"
      relatedLink={{ to: 'talking-points', label: 'Back to talking points' }}
    />
  );
}
