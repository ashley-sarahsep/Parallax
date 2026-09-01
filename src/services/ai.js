/**
 * ai.js — the boundary between Parallax and the Claude API.
 *
 * Phase 1 is a client-only app, so the user supplies their own Claude API key
 * (entered in Settings, stored in localStorage) and we call the API directly
 * from the browser with `dangerouslyAllowBrowser: true`. This is a conscious,
 * documented trade-off for solo/portfolio use — see docs/parallax-spec.md §9.6.
 * In Phase 2 the key moves server-side and this file talks to a proxy instead;
 * callers of getClient()/generation helpers won't need to change.
 *
 * Generation helpers (prospect brief, talking points, etc.) live here too as the
 * flows are built out (build order steps 4–6). For now this module owns key
 * storage, the client factory, and a connection test used by Settings.
 */
import Anthropic from '@anthropic-ai/sdk';
import { buildProductExtractionPrompt } from '../prompts/product-extraction';
import { buildColumnMappingPrompt } from '../prompts/import-mapping';
import { normalizeMapping } from '../lib/importMapping';

const API_KEY_STORAGE = 'envision_api_key';

// Current Sonnet model. Kept as a single constant so every generation call
// stays in sync and the model is trivial to bump when a newer Sonnet ships.
export const MODEL = 'claude-sonnet-5';

/** Read the stored API key (or null if the user hasn't set one yet). */
export function getApiKey() {
  return localStorage.getItem(API_KEY_STORAGE) || null;
}

/** Persist the API key. Passing an empty value clears it. */
export function setApiKey(key) {
  const trimmed = (key || '').trim();
  if (trimmed) {
    localStorage.setItem(API_KEY_STORAGE, trimmed);
  } else {
    localStorage.removeItem(API_KEY_STORAGE);
  }
}

/** True when a key is present — used to gate generation UI. */
export function hasApiKey() {
  return Boolean(getApiKey());
}

/**
 * Build an Anthropic client from the stored key. Throws a clear, actionable
 * error if no key is configured so callers can route the user to Settings
 * rather than surfacing a cryptic SDK failure.
 */
export function getClient() {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('No Claude API key configured. Add one in Settings.');
  }
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

/**
 * Verify a key works by making the smallest possible request. Used by the
 * Settings screen so the rep gets immediate, honest feedback ("connected" vs a
 * specific reason) instead of discovering a bad key mid-generation later.
 *
 * @param {string} [key] optional key to test; defaults to the stored one.
 * @returns {Promise<{ ok: boolean, message: string }>}
 */
export async function testConnection(key) {
  const apiKey = (key || getApiKey() || '').trim();
  if (!apiKey) {
    return { ok: false, message: 'Enter an API key first.' };
  }

  try {
    const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    await client.messages.create({
      model: MODEL,
      max_tokens: 4,
      messages: [{ role: 'user', content: 'ping' }],
    });
    return { ok: true, message: 'Connected. Your key works.' };
  } catch (err) {
    // Turn SDK errors into something the rep can act on.
    if (err?.status === 401) {
      return { ok: false, message: 'That key was rejected — check for a typo or a revoked key.' };
    }
    if (err?.status === 429) {
      return { ok: false, message: 'Rate limited. The key is valid; try again in a moment.' };
    }
    if (err?.status >= 500) {
      return { ok: false, message: "Claude's API had a server error. Try again shortly." };
    }
    return { ok: false, message: err?.message || 'Could not reach the Claude API.' };
  }
}

// ── Document parsing (Product setup, build order step 2) ───────────────────

/** File types we can hand to Claude as plain text (read client-side). */
const TEXT_LIKE = /\.(txt|md|markdown|csv|json|html?|rtf)$/i;

/** Read a File as a UTF-8 string. */
function fileToText(file) {
  return file.text();
}

/** Read a File as base64 (no data: prefix) — used for PDF document blocks. */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the file.'));
    reader.onload = () => {
      const result = String(reader.result || '');
      // strip the "data:<mime>;base64," prefix
      resolve(result.slice(result.indexOf(',') + 1));
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Pull a JSON object out of a model response, tolerating stray prose or code
 * fences. Returns the parsed object, or throws if nothing parseable is found.
 */
export function extractJson(text) {
  const cleaned = text.replace(/```json\s*|\s*```/g, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    // Fall back to the outermost {...} span.
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Couldn't read structured product info from that document.");
  }
}

/**
 * Extract structured product context from an uploaded document or pasted text.
 *
 * The rep gets to review and edit everything before it's saved (see the Product
 * setup screen), so this returns a plain partial-product object — never writes
 * to storage itself.
 *
 * @param {{ file?: File, text?: string }} input
 * @returns {Promise<object>} partial product ({ valueProps, features, ... })
 */
export async function parseProductDocument({ file, text } = {}) {
  const client = getClient();
  const instruction = buildProductExtractionPrompt();

  // Build the user content: pasted text and text-like files go in as text;
  // PDFs go in as a document block so Claude reads them natively.
  let content;
  if (file && /pdf$/i.test(file.type || file.name)) {
    const data = await fileToBase64(file);
    content = [
      {
        type: 'document',
        source: { type: 'base64', media_type: 'application/pdf', data },
      },
      { type: 'text', text: instruction },
    ];
  } else {
    const raw = text ?? (file ? await fileToText(file) : '');
    if (!raw.trim()) {
      throw new Error('That file looks empty — try another, or paste the text.');
    }
    content = [
      { type: 'text', text: `PRODUCT DOCUMENT:\n\n${raw}` },
      { type: 'text', text: instruction },
    ];
  }

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4000,
    messages: [{ role: 'user', content }],
  });

  const textOut = response.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('');

  return extractJson(textOut);
}

/** True when a filename/type is something we can parse today. */
export function isSupportedDocument(file) {
  if (!file) return false;
  const name = file.name || '';
  const type = file.type || '';
  return /pdf$/i.test(type) || /\.pdf$/i.test(name) || TEXT_LIKE.test(name);
}

// ── Streaming generation (Prospect Brief + other outputs, steps 5–6) ─────────

/**
 * Stream a generation into the UI. All AI generation streams (architecture
 * decision) — watching the text appear is part of the experience, and it keeps
 * long responses under HTTP timeouts. onChunk receives the full accumulated
 * text each tick so callers can render progressively without stitching deltas.
 *
 * @param {{ system: string, user: string, maxTokens?: number, onChunk?: (fullText: string) => void }} opts
 * @returns {Promise<string>} the complete generated text
 */
export async function streamGeneration({ system, user, maxTokens = 4000, onChunk }) {
  const client = getClient();
  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: maxTokens,
    system,
    messages: [{ role: 'user', content: user }],
  });

  let full = '';
  for await (const event of stream) {
    if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
      full += event.delta.text;
      onChunk?.(full);
    }
  }

  // Guard: fall back to the assembled final message if the delta loop yielded
  // nothing (e.g. a non-text stop) so callers always get the real output.
  if (!full) {
    const final = await stream.finalMessage();
    full = final.content
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('');
  }
  return full;
}

// ── CSV / spreadsheet column mapping (Flow 2b) ─────────────────────────────

/**
 * Ask Claude to map spreadsheet columns to Parallax prospect fields. Returns a
 * mapping keyed by header; the rep reviews and can override every entry before
 * import. Throws if no key is configured — callers fall back to the keyword
 * heuristic in that case.
 *
 * @param {string[]} headers
 * @param {object[]} sampleRows first few rows (objects keyed by header)
 * @returns {Promise<Record<string,string>>}
 */
export async function mapSpreadsheetColumns(headers, sampleRows) {
  const client = getClient();
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 1500,
    messages: [
      { role: 'user', content: buildColumnMappingPrompt(headers, sampleRows.slice(0, 5)) },
    ],
  });
  const text = response.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('');
  return normalizeMapping(headers, extractJson(text));
}
