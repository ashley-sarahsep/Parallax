/**
 * ai.js — the boundary between Parallax and whichever AI provider the rep chose.
 *
 * Phase 1 is a client-only app: the rep supplies their own API key (entered in
 * Settings, stored in localStorage) and we call the provider directly from the
 * browser. A conscious, documented trade-off for solo/portfolio use — see
 * docs/parallax-spec.md §9.6. In Phase 2 the key moves server-side and this file
 * talks to a proxy instead; callers won't need to change.
 *
 * Provider-agnostic (see lib/providers.js): one Anthropic path and one
 * OpenAI-compatible path (OpenAI, DeepSeek, Moonshot/Kimi, OpenRouter, custom).
 * Generation, doc parsing, and column-mapping work on any provider; web research
 * is Anthropic-only (it needs the server-side web_search tool) and is gated
 * honestly elsewhere.
 *
 * This module owns key/provider storage, the client factory, the connection
 * test, and the generation + parsing helpers every flow calls.
 */
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { buildProductExtractionPrompt } from '../prompts/product-extraction';
import { buildColumnMappingPrompt } from '../prompts/import-mapping';
import { normalizeMapping } from '../lib/importMapping';
import { PROVIDERS, DEFAULT_PROVIDER_ID, getProvider } from '../lib/providers';

// Legacy single-key storage (pre-multi-provider). Migrated to the Anthropic
// per-provider key on first read so existing users keep their key.
const LEGACY_KEY_STORAGE = 'envision_api_key';

const PROVIDER_STORAGE = 'parallax_provider';
const keyStorage = (id) => `parallax_key_${id}`;
const modelStorage = (id) => `parallax_model_${id}`;
const baseUrlStorage = (id) => `parallax_baseurl_${id}`;

// The default Anthropic model. Kept exported for research.js and as the
// backward-compatible constant older callers referenced.
export const MODEL = 'claude-sonnet-5';

function ls() {
  // Guard for non-browser (tests importing pure helpers).
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

// ── Provider / model / key storage ─────────────────────────────────────────

/** The currently-selected provider id (defaults to Anthropic). */
export function getProviderId() {
  return ls()?.getItem(PROVIDER_STORAGE) || DEFAULT_PROVIDER_ID;
}

export function setProviderId(id) {
  const valid = PROVIDERS.some((p) => p.id === id) ? id : DEFAULT_PROVIDER_ID;
  ls()?.setItem(PROVIDER_STORAGE, valid);
}

/** The model for a provider (its stored override, else the provider default). */
export function getModel(providerId = getProviderId()) {
  const stored = ls()?.getItem(modelStorage(providerId));
  if (stored) return stored;
  return getProvider(providerId).defaultModel || '';
}

export function setModel(providerId, model) {
  const key = modelStorage(providerId);
  const trimmed = (model || '').trim();
  if (trimmed) ls()?.setItem(key, trimmed);
  else ls()?.removeItem(key);
}

/** The base URL for a provider (stored override, else the registry default). */
export function getBaseUrl(providerId = getProviderId()) {
  const stored = ls()?.getItem(baseUrlStorage(providerId));
  if (stored) return stored;
  return getProvider(providerId).baseURL || '';
}

export function setBaseUrl(providerId, url) {
  const key = baseUrlStorage(providerId);
  const trimmed = (url || '').trim();
  if (trimmed) ls()?.setItem(key, trimmed);
  else ls()?.removeItem(key);
}

/** Read the stored API key for a provider (migrating the legacy key once). */
export function getApiKey(providerId = getProviderId()) {
  const store = ls();
  if (!store) return null;
  // One-time migration: an old single Anthropic key becomes the Anthropic key.
  if (providerId === 'anthropic' && !store.getItem(keyStorage('anthropic'))) {
    const legacy = store.getItem(LEGACY_KEY_STORAGE);
    if (legacy) {
      store.setItem(keyStorage('anthropic'), legacy);
      store.removeItem(LEGACY_KEY_STORAGE);
    }
  }
  return store.getItem(keyStorage(providerId)) || null;
}

/** Persist (or, with an empty value, clear) a provider's API key. */
export function setApiKey(key, providerId = getProviderId()) {
  const store = ls();
  if (!store) return;
  const trimmed = (key || '').trim();
  if (trimmed) store.setItem(keyStorage(providerId), trimmed);
  else store.removeItem(keyStorage(providerId));
}

/**
 * True when the active provider is ready to generate: it has a key, and (for
 * custom / base-URL providers and custom models) the bits it needs are present.
 */
export function hasApiKey(providerId = getProviderId()) {
  if (!getApiKey(providerId)) return false;
  const provider = getProvider(providerId);
  if (provider.needsBaseUrl && !getBaseUrl(providerId)) return false;
  if (!getModel(providerId)) return false;
  return true;
}

/** Whether the active provider supports built-in web research. */
export function providerSupportsResearch(providerId = getProviderId()) {
  return Boolean(getProvider(providerId).supportsResearch);
}

/**
 * Whether live web research is available at all — it runs on the Anthropic key
 * regardless of which provider does generation (the hybrid model: generate on
 * anything cheap, research on Anthropic since it's the only one with web
 * search). True when an Anthropic key is saved.
 */
export function hasResearchKey() {
  return Boolean(getApiKey('anthropic'));
}

/** The full active configuration, resolved for the client factory. */
export function getActiveConfig() {
  const providerId = getProviderId();
  const provider = getProvider(providerId);
  return {
    providerId,
    provider,
    family: provider.family,
    model: getModel(providerId),
    baseURL: getBaseUrl(providerId),
    apiKey: getApiKey(providerId),
  };
}

// ── Client factory ─────────────────────────────────────────────────────────

/** Build an SDK client for a resolved config. */
function buildClient({ family, apiKey, baseURL }) {
  if (family === 'anthropic') {
    return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  }
  // OpenAI-compatible: baseURL undefined falls back to OpenAI's own endpoint.
  return new OpenAI({
    apiKey,
    baseURL: baseURL || undefined,
    dangerouslyAllowBrowser: true,
  });
}

/**
 * The active client + its family/model. Throws a clear, routable error when the
 * provider isn't configured, so callers can send the rep to Settings instead of
 * surfacing a cryptic SDK failure.
 */
export function getClient() {
  const cfg = getActiveConfig();
  if (!cfg.apiKey) {
    throw new Error(`No API key for ${cfg.provider.label}. Add one in Settings.`);
  }
  if (cfg.provider.needsBaseUrl && !cfg.baseURL) {
    throw new Error(`${cfg.provider.label} needs a base URL. Set it in Settings.`);
  }
  if (!cfg.model) {
    throw new Error(`No model selected for ${cfg.provider.label}. Choose one in Settings.`);
  }
  return { ...cfg, client: buildClient(cfg) };
}

/**
 * The client for web research — always Anthropic, independent of the active
 * generation provider (web_search is Anthropic-only). Throws a clear error when
 * no Anthropic key is saved so the UI can route the rep to Settings.
 */
export function getResearchClient() {
  const apiKey = getApiKey('anthropic');
  if (!apiKey) {
    throw new Error(
      'Research needs an Anthropic key (the only provider with web search). Add one in Settings — you can still generate on your chosen provider.',
    );
  }
  return {
    client: buildClient({ family: 'anthropic', apiKey }),
    model: getModel('anthropic') || MODEL,
  };
}

// ── Low-level family-specific calls ─────────────────────────────────────────

/** Pull concatenated text out of an Anthropic message response. */
function anthropicText(message) {
  return message.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('');
}

/**
 * Non-streaming completion returning plain text, for both families. Accepts an
 * optional system string and the user content (string or provider-native
 * content blocks for Anthropic).
 */
async function completeText({ client, family, model, system, userContent, maxTokens = 4000 }) {
  if (family === 'anthropic') {
    const res = await client.messages.create({
      model,
      max_tokens: maxTokens,
      ...(system ? { system } : {}),
      messages: [{ role: 'user', content: userContent }],
    });
    return anthropicText(res);
  }
  const messages = [];
  if (system) messages.push({ role: 'system', content: system });
  messages.push({ role: 'user', content: userContent });
  const res = await client.chat.completions.create({
    model,
    max_tokens: maxTokens,
    messages,
  });
  return res.choices?.[0]?.message?.content || '';
}

// ── Connection test ──────────────────────────────────────────────────────────

/** Turn an SDK/network error into something the rep can act on. */
function describeError(err, providerLabel) {
  const status = err?.status;
  if (status === 401 || status === 403) {
    return 'That key was rejected — check for a typo, a revoked key, or the wrong provider.';
  }
  if (status === 404) {
    return 'That model or endpoint wasn\'t found — check the model ID (and base URL for custom providers).';
  }
  if (status === 429) {
    return 'Rate limited (or out of credit). The key is valid; check your plan or try again shortly.';
  }
  if (status >= 500) {
    return `${providerLabel} had a server error. Try again shortly.`;
  }
  // No status usually means the browser couldn't reach the host — often CORS.
  if (!status) {
    return `Couldn't reach ${providerLabel} from the browser. Some providers block browser (CORS) requests — you may need their CORS-enabled endpoint or a backend.`;
  }
  return err?.message || `Couldn't reach ${providerLabel}.`;
}

/**
 * Verify a configuration works with the smallest possible request. Takes an
 * explicit config (what the Settings form is editing) and falls back to the
 * active one, so a rep can test a key before trusting it.
 */
export async function testConnection(override = {}) {
  const active = getActiveConfig();
  const providerId = override.providerId || active.providerId;
  const provider = getProvider(providerId);
  const family = provider.family;
  const apiKey = (override.apiKey ?? getApiKey(providerId) ?? '').trim();
  const model = (override.model || getModel(providerId) || '').trim();
  const baseURL = (override.baseURL ?? getBaseUrl(providerId) ?? '').trim();

  if (!apiKey) return { ok: false, message: 'Enter an API key first.' };
  if (!model) return { ok: false, message: 'Choose or enter a model first.' };
  if (provider.needsBaseUrl && !baseURL) {
    return { ok: false, message: 'Enter the base URL for this provider first.' };
  }

  try {
    const client = buildClient({ family, apiKey, baseURL });
    if (family === 'anthropic') {
      await client.messages.create({
        model,
        max_tokens: 4,
        messages: [{ role: 'user', content: 'ping' }],
      });
    } else {
      await client.chat.completions.create({
        model,
        max_tokens: 1,
        messages: [{ role: 'user', content: 'ping' }],
      });
    }
    return { ok: true, message: `Connected to ${provider.label}. Your key works.` };
  } catch (err) {
    return { ok: false, message: describeError(err, provider.label) };
  }
}

// ── Document parsing (Product setup, build order step 2) ───────────────────

/** File types we can hand to the model as plain text (read client-side). */
const TEXT_LIKE = /\.(txt|md|markdown|csv|json|html?|rtf)$/i;

/** Read a File as a UTF-8 string. */
function fileToText(file) {
  return file.text();
}

/** Read a File as base64 (no data: prefix) — used for Anthropic PDF blocks. */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the file.'));
    reader.onload = () => {
      const result = String(reader.result || '');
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
 * The rep reviews and edits everything before it's saved, so this returns a
 * plain partial-product object and never writes to storage.
 *
 * PDFs are read natively only on Anthropic (document blocks); other providers
 * handle text/pasted input and reject PDFs with a clear message.
 *
 * @param {{ file?: File, text?: string }} input
 * @returns {Promise<object>} partial product ({ valueProps, features, ... })
 */
export async function parseProductDocument({ file, text } = {}) {
  const { client, family, model } = getClient();
  const instruction = buildProductExtractionPrompt();
  const isPdf = file && /pdf$/i.test(file.type || file.name);

  if (isPdf) {
    if (family !== 'anthropic') {
      throw new Error(
        'PDF reading is available on Anthropic only. Paste the text instead, or switch to Anthropic in Settings.',
      );
    }
    const data = await fileToBase64(file);
    const content = [
      { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data } },
      { type: 'text', text: instruction },
    ];
    return extractJson(await completeText({ client, family, model, userContent: content }));
  }

  const raw = text ?? (file ? await fileToText(file) : '');
  if (!raw.trim()) {
    throw new Error('That file looks empty — try another, or paste the text.');
  }
  const content =
    family === 'anthropic'
      ? [
          { type: 'text', text: `PRODUCT DOCUMENT:\n\n${raw}` },
          { type: 'text', text: instruction },
        ]
      : `PRODUCT DOCUMENT:\n\n${raw}\n\n${instruction}`;
  return extractJson(await completeText({ client, family, model, userContent: content }));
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
 * long responses under HTTP timeouts. onChunk receives the full accumulated text
 * each tick so callers render progressively without stitching deltas.
 *
 * @param {{ system: string, user: string, maxTokens?: number, onChunk?: (fullText: string) => void }} opts
 * @returns {Promise<string>} the complete generated text
 */
export async function streamGeneration({ system, user, maxTokens = 4000, onChunk }) {
  const { client, family, model } = getClient();
  let full = '';

  if (family === 'anthropic') {
    const stream = client.messages.stream({
      model,
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: user }],
    });
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
        full += event.delta.text;
        onChunk?.(full);
      }
    }
    if (!full) {
      const finalMsg = await stream.finalMessage();
      full = anthropicText(finalMsg);
    }
    return full;
  }

  // OpenAI-compatible streaming.
  const stream = await client.chat.completions.create({
    model,
    max_tokens: maxTokens,
    stream: true,
    messages: [
      ...(system ? [{ role: 'system', content: system }] : []),
      { role: 'user', content: user },
    ],
  });
  for await (const chunk of stream) {
    const delta = chunk.choices?.[0]?.delta?.content;
    if (delta) {
      full += delta;
      onChunk?.(full);
    }
  }
  return full;
}

/**
 * Non-streaming text generation on the ACTIVE provider. Used where we need a
 * one-shot completion rather than a streamed one — e.g. extracting findings
 * from pasted source text, which works on any provider (no web search).
 */
export async function generateText({ system, user, maxTokens = 3000 }) {
  const { client, family, model } = getClient();
  return completeText({ client, family, model, system, userContent: user, maxTokens });
}

// ── CSV / spreadsheet column mapping (Flow 2b) ─────────────────────────────

/**
 * Ask the model to map spreadsheet columns to Parallax prospect fields. Returns
 * a mapping keyed by header; the rep reviews and can override every entry before
 * import. Throws if no key is configured — callers fall back to the keyword
 * heuristic in that case. Works on any provider (text-only).
 */
export async function mapSpreadsheetColumns(headers, sampleRows) {
  const { client, family, model } = getClient();
  const out = await completeText({
    client,
    family,
    model,
    userContent: buildColumnMappingPrompt(headers, sampleRows.slice(0, 5)),
    maxTokens: 1500,
  });
  return normalizeMapping(headers, extractJson(out));
}
