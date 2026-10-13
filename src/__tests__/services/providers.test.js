import { describe, it, expect, beforeEach } from 'vitest';
import { PROVIDERS, getProvider, providerAllowsResearch } from '../../lib/providers';
import {
  getProviderId,
  setProviderId,
  getModel,
  setModel,
  getBaseUrl,
  setBaseUrl,
  getApiKey,
  setApiKey,
  hasApiKey,
  providerSupportsResearch,
  getActiveConfig,
} from '../../services/ai';

beforeEach(() => {
  localStorage.clear();
});

describe('provider registry', () => {
  it('has Anthropic as the only research-capable provider', () => {
    const research = PROVIDERS.filter((p) => p.supportsResearch).map((p) => p.id);
    expect(research).toEqual(['anthropic']);
    expect(providerAllowsResearch('anthropic')).toBe(true);
    expect(providerAllowsResearch('deepseek')).toBe(false);
    expect(providerAllowsResearch('moonshot')).toBe(false);
  });

  it('routes every non-Anthropic provider through the OpenAI-compatible family', () => {
    for (const p of PROVIDERS) {
      expect(p.family === 'anthropic' || p.family === 'openai').toBe(true);
    }
    expect(getProvider('deepseek').baseURL).toContain('deepseek');
    expect(getProvider('moonshot').baseURL).toContain('moonshot');
  });
});

describe('provider storage', () => {
  it('defaults to Anthropic with its default model', () => {
    expect(getProviderId()).toBe('anthropic');
    expect(getModel()).toBe('claude-sonnet-5');
  });

  it('migrates a legacy single key to the Anthropic key once', () => {
    localStorage.setItem('envision_api_key', 'sk-ant-legacy');
    expect(getApiKey('anthropic')).toBe('sk-ant-legacy');
    // legacy slot is cleared after migration
    expect(localStorage.getItem('envision_api_key')).toBeNull();
  });

  it('keeps separate keys per provider', () => {
    setApiKey('sk-ant-xxx', 'anthropic');
    setApiKey('sk-ds-yyy', 'deepseek');
    expect(getApiKey('anthropic')).toBe('sk-ant-xxx');
    expect(getApiKey('deepseek')).toBe('sk-ds-yyy');
  });

  it('tracks the active provider and its config', () => {
    setProviderId('deepseek');
    setApiKey('sk-ds', 'deepseek');
    const cfg = getActiveConfig();
    expect(cfg.providerId).toBe('deepseek');
    expect(cfg.family).toBe('openai');
    expect(cfg.baseURL).toContain('deepseek');
    expect(cfg.model).toBe('deepseek-chat');
    expect(providerSupportsResearch()).toBe(false);
  });

  it('hasApiKey requires a key, and a base URL for custom providers', () => {
    setProviderId('custom');
    expect(hasApiKey()).toBe(false); // no key, no base URL, no model
    setApiKey('key', 'custom');
    setModel('custom', 'some-model');
    expect(hasApiKey()).toBe(false); // still no base URL
    setBaseUrl('custom', 'https://api.example.com/v1');
    expect(hasApiKey()).toBe(true);
  });

  it('allows a base-URL override for providers that ship one', () => {
    setBaseUrl('moonshot', 'https://api.moonshot.cn/v1');
    expect(getBaseUrl('moonshot')).toBe('https://api.moonshot.cn/v1');
  });
});
