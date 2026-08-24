/**
 * Framework prompt block (spec §4.7, Phase 1 — prompt level).
 *
 * Turns the product's selected sales frameworks into a directive for the system
 * prompt, so every output adapts to how the team actually sells. The guidance
 * text lives with the framework data (lib/frameworks.js) so the picker and the
 * prompt can't drift apart.
 *
 * Returns null when no framework is selected — the system prompt then reads
 * exactly as it did before frameworks existed.
 */
import { FRAMEWORK_META, frameworkLabel } from '../lib/frameworks';

export function frameworksBlock(product) {
  const f = product?.frameworks;
  if (!f) return null;

  const selected = [f.qualification, f.discovery, f.messaging]
    .filter(Boolean)
    .filter((key) => FRAMEWORK_META[key]);

  if (!selected.length) return null;

  const lines = selected.map(
    (key) => `- ${frameworkLabel(key)}: ${FRAMEWORK_META[key].guidance}`,
  );

  return `SALES METHODOLOGY — adapt to how this team sells:
${lines.join('\n')}

Let the methodology shape structure and emphasis, not honesty: it never justifies overstating, inventing metrics, or claiming more than the context supports.`;
}
