/**
 * Demo talking points (build order step 6). Generated WITH the prospect brief as
 * context so the demo and the narrative tell one story.
 */
import OutputPage from '../components/outputs/OutputPage';
import { buildTalkingPointsPrompt } from '../prompts/talking-points';

export default function TalkingPoints() {
  return (
    <OutputPage
      type="talking-points"
      title="Demo talking points"
      description="A demo guide organized around this prospect's pain points — which features to show, how to describe them in their language, and how to handle the objections they're likely to raise."
      buildUserPrompt={(p, extra) => buildTalkingPointsPrompt(p, extra)}
      dependsOn="prospect-brief"
      relatedLink={{ to: 'script', label: 'Generate demo script' }}
    />
  );
}
