/**
 * Settings — the rep's AI provider and key.
 *
 * Parallax is provider-agnostic (see lib/providers.js): Anthropic for the best
 * quality and the only built-in web research, or a cheaper OpenAI-compatible
 * provider (OpenAI, DeepSeek, Kimi/Moonshot, OpenRouter, or a custom endpoint).
 * Keys are stored per provider in localStorage — never sent anywhere but the
 * provider — so switching back and forth doesn't lose a key. Once saved a key is
 * shown masked, and the rep can test a config before trusting it, so a bad key
 * or wrong model surfaces here, not mid-generation.
 */
import { useState } from 'react';
import Button from '../components/common/Button';
import { Select } from '../components/common/inputs';
import { PROVIDERS, getProvider } from '../lib/providers';
import {
  getProviderId,
  setProviderId,
  getModel,
  setModel,
  getBaseUrl,
  setBaseUrl,
  getApiKey,
  setApiKey,
  testConnection,
} from '../services/ai';

const CUSTOM_MODEL = '__custom__';

function maskKey(key) {
  if (!key) return '';
  if (key.length <= 12) return '••••••••';
  return `${key.slice(0, 7)}…${key.slice(-4)}`;
}

export default function Settings() {
  const [providerId, setPid] = useState(getProviderId());
  const provider = getProvider(providerId);

  const [model, setModelState] = useState(getModel(providerId));
  const [baseURL, setBaseURLState] = useState(getBaseUrl(providerId));
  const [storedKey, setStoredKey] = useState(getApiKey(providerId));
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState(null);
  const [testing, setTesting] = useState(false);

  const presetIds = provider.models.map((m) => m.id);
  const modelIsPreset = presetIds.includes(model);
  const showCustomModel = provider.models.length === 0 || (!modelIsPreset && model !== '');
  const showBaseUrl = provider.needsBaseUrl || Boolean(provider.baseURL);

  // Switch provider: load that provider's stored config into the form. Nothing
  // is persisted until Save, so a rep can look around without clobbering a key.
  function switchProvider(id) {
    setPid(id);
    setModelState(getModel(id));
    setBaseURLState(getBaseUrl(id));
    setStoredKey(getApiKey(id));
    setDraft('');
    setStatus(null);
  }

  function selectModel(value) {
    if (value === CUSTOM_MODEL) {
      setModelState('');
    } else {
      setModelState(value);
    }
  }

  function handleSave() {
    setProviderId(providerId);
    setModel(providerId, model);
    if (showBaseUrl) setBaseUrl(providerId, baseURL);
    if (draft.trim()) {
      setApiKey(draft, providerId);
      setStoredKey(getApiKey(providerId));
      setDraft('');
    }
    setStatus({ ok: true, message: `Saved. Parallax will use ${provider.label}.` });
  }

  function handleClear() {
    setApiKey('', providerId);
    setStoredKey(null);
    setStatus(null);
  }

  async function handleTest() {
    setTesting(true);
    setStatus(null);
    const result = await testConnection({
      providerId,
      apiKey: draft || storedKey || '',
      model,
      baseURL,
    });
    setStatus(result);
    setTesting(false);
  }

  const canTest = (draft.trim() || storedKey) && model && (!provider.needsBaseUrl || baseURL);

  return (
    <div className="mx-auto max-w-2xl px-8 py-10">
      <header className="mb-8">
        <h1 className="font-body text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Choose your AI provider and add your key. Parallax runs on your own key,
          straight from your browser.
        </p>
      </header>

      <section className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="font-body text-base font-semibold">AI provider</h2>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
          Anthropic gives the best results and the only built-in web research.
          The others are cheaper and OpenAI-compatible — results will differ.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Select
            label="Provider"
            value={providerId}
            onChange={(e) => switchProvider(e.target.value)}
            options={PROVIDERS.map((p) => [p.id, p.label])}
          />

          {/* Model */}
          {provider.models.length > 0 && !showCustomModel ? (
            <Select
              label="Model"
              value={modelIsPreset ? model : CUSTOM_MODEL}
              onChange={(e) => selectModel(e.target.value)}
              options={[
                ...provider.models.map((m) => [m.id, m.label]),
                ...(provider.allowCustomModel
                  ? [[CUSTOM_MODEL, 'Other (type a model ID)']]
                  : []),
              ]}
            />
          ) : (
            <div>
              <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-text-muted">
                Model ID
              </label>
              <input
                type="text"
                value={model}
                spellCheck={false}
                onChange={(e) => setModelState(e.target.value)}
                placeholder={provider.defaultModel || 'model-id'}
                className="w-full rounded-md border border-border-strong bg-surface-card px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
            </div>
          )}
        </div>

        {/* Base URL (OpenAI-compatible providers with an endpoint) */}
        {showBaseUrl && (
          <div className="mt-4">
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-text-muted">
              Base URL{provider.needsBaseUrl ? '' : ' (override)'}
            </label>
            <input
              type="text"
              value={baseURL}
              spellCheck={false}
              onChange={(e) => setBaseURLState(e.target.value)}
              placeholder={provider.baseURL || 'https://api.example.com/v1'}
              className="w-full rounded-md border border-border-strong bg-surface-card px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
        )}

        {/* Provider note + research support */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              provider.supportsResearch
                ? 'bg-accent-soft text-accent-strong'
                : 'bg-warning-soft text-warning'
            }`}
          >
            {provider.supportsResearch ? 'Built-in web research' : 'No built-in research'}
          </span>
          {provider.note && <span className="text-xs text-text-muted">{provider.note}</span>}
        </div>

        {/* Key */}
        {storedKey && (
          <div className="mt-5 flex items-center justify-between rounded-md bg-surface-bg px-3 py-2">
            <span className="text-sm text-text-secondary">
              Saved key for {provider.label}:{' '}
              <span className="font-mono">{maskKey(storedKey)}</span>
            </span>
            <Button intent="ghost" size="sm" onClick={handleClear}>
              Remove
            </Button>
          </div>
        )}

        <label className="mt-5 block text-sm font-medium text-text-primary">
          {storedKey ? 'Replace key' : 'API key'}
        </label>
        <input
          type="password"
          autoComplete="off"
          spellCheck={false}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={provider.keyHint}
          className="mt-1.5 w-full rounded-md border border-border-strong bg-surface-card px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
        {provider.keyUrl && (
          <p className="mt-1.5 text-xs text-text-muted">
            Get a key from{' '}
            <a
              href={provider.keyUrl}
              target="_blank"
              rel="noreferrer"
              className="text-accent-strong underline"
            >
              {provider.label}
            </a>
            . Stored only on this device, sent only to the provider.
          </p>
        )}

        <div className="mt-4 flex items-center gap-3">
          <Button intent="primary" onClick={handleSave} disabled={!draft.trim() && !storedKey}>
            Save
          </Button>
          <Button intent="secondary" onClick={handleTest} disabled={testing || !canTest}>
            {testing ? 'Testing…' : 'Test connection'}
          </Button>
        </div>

        {status && (
          <p className={`mt-4 text-sm ${status.ok ? 'text-accent-strong' : 'text-red-700'}`}>
            {status.message}
          </p>
        )}
      </section>
    </div>
  );
}
