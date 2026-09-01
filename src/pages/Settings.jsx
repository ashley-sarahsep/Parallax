/**
 * Settings — Phase 1 owns one real setting: the Claude API key.
 *
 * The key is stored in localStorage (never sent anywhere but Anthropic) and,
 * once saved, is never shown back in full — we display a masked confirmation
 * instead. The rep can test the key before trusting it, so a bad key surfaces
 * here rather than mid-generation. Honest, specific feedback over a generic
 * "saved" toast (see docs/parallax-builder-context.md — Quality Standards).
 */
import { useState } from 'react';
import Button from '../components/common/Button';
import { getApiKey, setApiKey, testConnection } from '../services/ai';

// Show enough of a stored key to recognize it, without revealing it.
function maskKey(key) {
  if (!key) return '';
  if (key.length <= 12) return '••••••••';
  return `${key.slice(0, 7)}…${key.slice(-4)}`;
}

export default function Settings() {
  const [storedKey, setStoredKey] = useState(getApiKey());
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState(null); // { ok, message }
  const [testing, setTesting] = useState(false);

  function handleSave() {
    setApiKey(draft);
    setStoredKey(getApiKey());
    setDraft('');
    setStatus({ ok: true, message: 'Key saved.' });
  }

  function handleClear() {
    setApiKey('');
    setStoredKey(null);
    setStatus(null);
  }

  async function handleTest() {
    setTesting(true);
    setStatus(null);
    // Test the draft if the rep is entering a new key; otherwise the stored one.
    const result = await testConnection(draft || undefined);
    setStatus(result);
    setTesting(false);
  }

  return (
    <div className="mx-auto max-w-2xl px-8 py-10">
      <header className="mb-8">
        <h1 className="font-body text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Everything Parallax needs to run. For now, that's your Claude API key.
        </p>
      </header>

      <section className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="font-body text-base font-semibold">Claude API key</h2>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
          Parallax talks to Claude directly from your browser using your own key.
          It's stored only on this device and sent only to Anthropic. You can get
          a key from the Anthropic Console.
        </p>

        {storedKey && (
          <div className="mt-4 flex items-center justify-between rounded-md bg-surface-bg px-3 py-2">
            <span className="text-sm text-text-secondary">
              Current key: <span className="font-mono">{maskKey(storedKey)}</span>
            </span>
            <Button intent="ghost" size="sm" onClick={handleClear}>
              Remove
            </Button>
          </div>
        )}

        <label className="mt-5 block text-sm font-medium text-text-primary">
          {storedKey ? 'Replace key' : 'Add key'}
        </label>
        <input
          type="password"
          autoComplete="off"
          spellCheck={false}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="sk-ant-…"
          className="mt-1.5 w-full rounded-md border border-border-strong bg-surface-card px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />

        <div className="mt-4 flex items-center gap-3">
          <Button intent="primary" onClick={handleSave} disabled={!draft.trim()}>
            Save key
          </Button>
          <Button
            intent="secondary"
            onClick={handleTest}
            disabled={testing || (!draft.trim() && !storedKey)}
          >
            {testing ? 'Testing…' : 'Test connection'}
          </Button>
        </div>

        {status && (
          <p
            className={`mt-4 text-sm ${
              status.ok ? 'text-accent-strong' : 'text-red-700'
            }`}
          >
            {status.message}
          </p>
        )}
      </section>
    </div>
  );
}
