/**
 * providers.js — the registry of AI providers Parallax can talk to.
 *
 * Two SDK families cover everything:
 *   - 'anthropic' → the Anthropic SDK (Claude). The only provider with built-in
 *     web research (the server-side web_search tool) and native PDF reading.
 *   - 'openai'    → the OpenAI SDK, pointed at any OpenAI-COMPATIBLE endpoint via
 *     baseURL. That one code path serves OpenAI, DeepSeek, Moonshot (Kimi),
 *     OpenRouter, and any custom gateway — so adding a cheaper provider is just a
 *     row here, not new plumbing.
 *
 * The prompts are tuned for Claude's instruction-following (the honesty /
 * assumption-flagging discipline). Other models comply less rigorously and cost
 * much less — a deliberate trade the rep makes with eyes open, which is why each
 * non-Anthropic provider carries an honest `note`.
 */

export const PROVIDERS = [
  {
    id: 'anthropic',
    label: 'Anthropic — Claude',
    family: 'anthropic',
    keyHint: 'sk-ant-…',
    keyUrl: 'https://console.anthropic.com/settings/keys',
    supportsResearch: true,
    supportsPdf: true,
    models: [{ id: 'claude-sonnet-5', label: 'Claude Sonnet (recommended)' }],
    defaultModel: 'claude-sonnet-5',
    note: 'Highest-quality outputs, and the only provider with built-in web research and PDF reading.',
  },
  {
    id: 'openai',
    label: 'OpenAI — GPT',
    family: 'openai',
    keyHint: 'sk-…',
    keyUrl: 'https://platform.openai.com/api-keys',
    supportsResearch: false,
    supportsPdf: false,
    models: [
      { id: 'gpt-4o', label: 'GPT-4o' },
      { id: 'gpt-4o-mini', label: 'GPT-4o mini (cheaper)' },
    ],
    defaultModel: 'gpt-4o',
    note: 'Strong general quality. No built-in research — enrich prospects with Anthropic, or add findings by hand.',
  },
  {
    id: 'deepseek',
    label: 'DeepSeek',
    family: 'openai',
    baseURL: 'https://api.deepseek.com',
    keyHint: 'sk-…',
    keyUrl: 'https://platform.deepseek.com/api_keys',
    supportsResearch: false,
    supportsPdf: false,
    models: [
      { id: 'deepseek-chat', label: 'deepseek-chat (V3)' },
      { id: 'deepseek-reasoner', label: 'deepseek-reasoner (R1)' },
    ],
    defaultModel: 'deepseek-chat',
    note: 'OpenAI-compatible and much cheaper. Results differ from Claude; worth A/B-ing on a prospect you know.',
  },
  {
    id: 'moonshot',
    label: 'Moonshot — Kimi',
    family: 'openai',
    baseURL: 'https://api.moonshot.ai/v1',
    keyHint: 'sk-…',
    keyUrl: 'https://platform.moonshot.ai/console/api-keys',
    supportsResearch: false,
    supportsPdf: false,
    models: [
      { id: 'kimi-k2-0905-preview', label: 'Kimi K2' },
      { id: 'moonshot-v1-32k', label: 'moonshot-v1-32k' },
    ],
    defaultModel: 'kimi-k2-0905-preview',
    note: 'OpenAI-compatible, long context, cheap. If your key is China-region, change the base URL to api.moonshot.cn.',
  },
  {
    id: 'openrouter',
    label: 'OpenRouter — many models',
    family: 'openai',
    baseURL: 'https://openrouter.ai/api/v1',
    keyHint: 'sk-or-…',
    keyUrl: 'https://openrouter.ai/keys',
    supportsResearch: false,
    supportsPdf: false,
    models: [
      { id: 'deepseek/deepseek-chat', label: 'deepseek/deepseek-chat' },
      { id: 'moonshotai/kimi-k2', label: 'moonshotai/kimi-k2' },
      { id: 'openai/gpt-4o-mini', label: 'openai/gpt-4o-mini' },
      { id: 'meta-llama/llama-3.3-70b-instruct', label: 'llama-3.3-70b' },
    ],
    defaultModel: 'deepseek/deepseek-chat',
    note: 'One key, hundreds of models. Pick a suggestion or type any OpenRouter model ID.',
    allowCustomModel: true,
  },
  {
    id: 'custom',
    label: 'Custom — any OpenAI-compatible API',
    family: 'openai',
    baseURL: '',
    custom: true,
    needsBaseUrl: true,
    allowCustomModel: true,
    keyHint: 'your API key',
    supportsResearch: false,
    supportsPdf: false,
    models: [],
    defaultModel: '',
    note: 'Together, Groq, Fireworks, a local server… anything that speaks the OpenAI chat API. Set the base URL and model ID.',
  },
];

export const DEFAULT_PROVIDER_ID = 'anthropic';

/** Look up a provider by id, falling back to the default. */
export function getProvider(id) {
  return PROVIDERS.find((p) => p.id === id) || PROVIDERS[0];
}

/** Whether a provider has built-in web research (the web_search tool). */
export function providerAllowsResearch(id) {
  return Boolean(getProvider(id).supportsResearch);
}
