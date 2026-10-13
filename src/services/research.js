/**
 * research.js — orchestrates the web-search enrichment calls (build order
 * step 4). Each of the three research tasks runs as its own Claude call with
 * the web-search tool, and findings are handed back through callbacks the
 * moment a task resolves — so cards stream in one task at a time rather than
 * blocking on all three (spec Flow 3). Nothing here writes to storage; the rep
 * reviews and accepts findings in the UI before any of it is kept.
 */
import { getResearchClient, generateText, extractJson } from './ai';
import { RESEARCH_TYPES, buildResearchPrompt, buildSourceResearchPrompt } from '../prompts/research';

// The web-search tool variant with dynamic filtering (current Sonnet). Kept as
// a constant so it's a one-line change when a newer variant ships.
const WEB_SEARCH_TOOL = { type: 'web_search_20260209', name: 'web_search', max_uses: 5 };

// Confidence levels a finding can carry, in order of how much the rep can lean
// on it. "unverified" is the accuracy flag: a company-specific claim the model
// isn't sure of, which the rep should check before relying on it.
const CONFIDENCE = new Set(['confirmed', 'inferred', 'unverified']);

/** Normalize one raw model finding into the shape the UI and storage expect. */
function normalizeFinding(raw, type) {
  const confidence = CONFIDENCE.has(raw?.confidence) ? raw.confidence : 'inferred';
  return {
    id: crypto.randomUUID(),
    type,
    title: String(raw?.title || '').trim(),
    summary: String(raw?.summary || '').trim(),
    source: String(raw?.source || '').trim(),
    confidence,
    caveat: String(raw?.caveat || '').trim(),
  };
}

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
 * Extract findings from source text the rep pasted in, using the ACTIVE
 * provider (no web search needed) — the provider-agnostic research path. Parses
 * out of a JSON array, tolerating an empty or malformed response.
 *
 * @returns {Promise<object[]>} normalized findings (may be empty)
 */
export async function runSourceResearch(prospect, sourceText) {
  const text = await generateText({
    user: buildSourceResearchPrompt(prospect, sourceText),
    maxTokens: 3000,
  });
  let parsed = [];
  try {
    const out = extractJson(text);
    parsed = Array.isArray(out) ? out : [];
  } catch {
    parsed = [];
  }
  return parsed.map((raw) => normalizeFinding(raw, 'source'));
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
  // Research always runs on Anthropic (the only provider with web search),
  // independent of which provider does generation — the hybrid model. Throws a
  // clear error when no Anthropic key is saved; the UI gates on hasResearchKey().
  const { client, model } = getResearchClient();
  const tasks = applicableResearchTasks(prospect);

  await Promise.allSettled(
    tasks.map(async (task) => {
      try {
        const findings = await runOneTask(client, model, task, prospect);
        for (const raw of findings) {
          onFinding?.(normalizeFinding(raw, task.type));
        }
        onTaskDone?.(task.type);
      } catch (err) {
        onTaskError?.(task.type, err);
      }
    }),
  );
}
