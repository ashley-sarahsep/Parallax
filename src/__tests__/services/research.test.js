import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock the AI boundary so research logic is tested without real network calls.
vi.mock('../../services/ai', () => ({
  getResearchClient: vi.fn(),
  generateText: vi.fn(),
  extractJson: (text) => JSON.parse(text),
}));

import { runSourceResearch, runResearch } from '../../services/research';
import { getResearchClient, generateText } from '../../services/ai';

beforeEach(() => {
  vi.clearAllMocks();
});
afterEach(() => {
  vi.restoreAllMocks();
});

const prospect = { companyName: 'Acme', industry: 'Logistics' };

describe('runSourceResearch (paste sources, any provider)', () => {
  it('normalizes findings and keeps the three confidence levels', async () => {
    generateText.mockResolvedValue(
      JSON.stringify([
        { title: 'A', summary: 'sourced', source: 'https://x.com', confidence: 'confirmed' },
        { title: 'B', summary: 'pattern', confidence: 'inferred' },
        { title: 'C', summary: 'maybe', confidence: 'unverified', caveat: 'check the year' },
      ]),
    );
    const out = await runSourceResearch(prospect, 'some pasted text');
    expect(out).toHaveLength(3);
    expect(out.map((f) => f.confidence)).toEqual(['confirmed', 'inferred', 'unverified']);
    expect(out[2].caveat).toBe('check the year');
    expect(out.every((f) => f.id && f.type === 'source')).toBe(true);
  });

  it('coerces an unknown confidence to inferred and tolerates junk output', async () => {
    generateText.mockResolvedValue(JSON.stringify([{ title: 'X', confidence: 'totally-sure' }]));
    const out = await runSourceResearch(prospect, 'text');
    expect(out[0].confidence).toBe('inferred');

    generateText.mockResolvedValue('not json at all');
    expect(await runSourceResearch(prospect, 'text')).toEqual([]);
  });
});

describe('runResearch (live, Anthropic-only)', () => {
  it('normalizes unverified findings with their caveat from a web-search run', async () => {
    const create = vi.fn().mockResolvedValue({
      content: [
        {
          type: 'text',
          text: JSON.stringify([
            { title: 'News', summary: 'maybe real', confidence: 'unverified', caveat: 'verify date' },
          ]),
        },
      ],
    });
    getResearchClient.mockReturnValue({ client: { messages: { create } }, model: 'claude-sonnet-5' });

    const found = [];
    await runResearch(prospect, { onFinding: (f) => found.push(f) });
    const unverified = found.find((f) => f.confidence === 'unverified');
    expect(unverified).toBeTruthy();
    expect(unverified.caveat).toBe('verify date');
  });
});
