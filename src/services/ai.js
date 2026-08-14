/**
 * ai.js — the boundary between Envision and the Claude API.
 *
 * Phase 1 is a client-only app, so the user supplies their own Claude API key
 * (entered in Settings, stored in localStorage) and we call the API directly
 * from the browser with `dangerouslyAllowBrowser: true`. This is a conscious,
 * documented trade-off for solo/portfolio use — see docs/envision-spec.md §9.6.
 * In Phase 2 the key moves server-side and this file talks to a proxy instead;
 * callers of getClient()/generation helpers won't need to change.
 *
 * Generation helpers (envisionment, talking points, etc.) live here too as the
 * flows are built out (build order steps 4–6). For now this module owns key
 * storage, the client factory, and a connection test used by Settings.
 */
import Anthropic from '@anthropic-ai/sdk';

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
