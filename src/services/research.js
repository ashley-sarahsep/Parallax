/**
 * research.js — orchestrates the web-search enrichment calls (build order
 * step 4). Each of the three research tasks runs as its own Claude call with
 * the web-search tool, and findings are handed back through callbacks the
 * moment a task resolves — so cards stream in one task at a time rather than
 * blocking on all three (spec Flow 3). Nothing here writes to storage; the rep
 * reviews and accepts findings in the UI before any of it is kept.
 */
import { getClient, extractJson } from './ai';
import { RESEARCH_TYPES, buildResearchPrompt } from '../prompts/research';

// The web-search tool variant with dynamic filtering (current Sonnet). Kept as
// a constant so it's a one-line change when a newer variant ships.
const WEB_SEARCH_TOOL = { type: 'web_search_20260209', name: 'web_search', max_uses: 5 };

/** True when the prospect has the fields a given research task needs. */
function taskApplies(task, prospect) {
  return task.requires.every((field) => String(prospect[field] || '').trim());
}

/** Which tasks can run for this prospect (used by the UI to show progress). */
export function applicableResearchTasks(prospect) {
  return RESEARCH_TYPES.filter((task) => taskApplies(task, prospect));
}

/** Run one research task and return its parsed findings (may be empty). */
async function runOneTask(client, model, task, prospect) {
  const response = await client.messages.create({
    model,
    max_tokens: 4000,
    tools: [WEB_SEARCH_TOOL],
    messages: [{ role: 'user', content: buildResearchPrompt(task.type, prospect) }],
  });

  const text = response.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n');

  const parsed = extractJson(text);
  return Array.isArray(parsed) ? parsed : [];
}

/**
 * Run all applicable research tasks in parallel. Findings and errors are
 * delivered through callbacks as each task settles, so the UI can render
 * incrementally.
 *
 * @param {object} prospect
 * @param {{
 *   onFinding: (finding: object) => void,   // one call per finding, as tasks finish
 *   onTaskDone: (type: string) => void,     // task finished (success or empty)
 *   onTaskError: (type: string, err: Error) => void,
 * }} handlers
 */
export async function runResearch(prospect, { onFinding, onTaskDone, onTaskError } = {}) {
  const { client, family, model } = getClient();
  // Research needs the server-side web_search tool, which is Anthropic-only.
  // The UI gates this, but guard here too so the failure is honest, not cryptic.
  if (family !== 'anthropic') {
    throw new Error(
      'Research enrichment needs a provider with built-in web search. Switch to Anthropic in Settings, or add findings by hand.',
    );
  }
  const tasks = applicableResearchTasks(prospect);

  await Promise.allSettled(
    tasks.map(async (task) => {
      try {
        const findings = await runOneTask(client, model, task, prospect);
        for (const finding of findings) {
          onFinding?.({
            id: crypto.randomUUID(),
            type: task.type,
            title: String(finding.title || '').trim(),
            summary: String(finding.summary || '').trim(),
            source: String(finding.source || '').trim(),
            confidence: finding.confidence === 'confirmed' ? 'confirmed' : 'inferred',
          });
        }
        onTaskDone?.(task.type);
      } catch (err) {
        onTaskError?.(task.type, err);
      }
    }),
  );
}
