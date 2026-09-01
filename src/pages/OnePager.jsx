/**
 * Follow-up one-pager (build order step 6). Generated WITH the prospect brief as
 * context; its condensed narrative should stay consistent with the fuller one.
 */
import OutputPage from '../components/outputs/OutputPage';
import { buildOnePagerPrompt } from '../prompts/one-pager';

export default function OnePager() {
  return (
    <OutputPage
      type="one-pager"
      title="Follow-up one-pager"
      description="A clean, shareable summary the internal champion can forward — so the value survives being re-explained to stakeholders who weren't on the call."
      buildUserPrompt={(p, extra) => buildOnePagerPrompt(p, extra)}
      dependsOn="prospect-brief"
    />
  );
}
