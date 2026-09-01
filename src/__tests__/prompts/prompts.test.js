import { describe, it, expect } from 'vitest';
import { buildBriefPrompt } from '../../prompts/brief';
import { buildTalkingPointsPrompt } from '../../prompts/talking-points';
import { buildOnePagerPrompt } from '../../prompts/one-pager';
import { buildQuestionsPrompt } from '../../prompts/questions';
import { buildScriptPrompt } from '../../prompts/script';

const prospect = { companyName: 'Lakeside Hospitality', industry: 'Hospitality' };

describe('prospect brief prompt (scannable redesign)', () => {
  const p = buildBriefPrompt(prospect);
  it('asks for the new scannable sections and PICTURE THIS snippets', () => {
    expect(p).toContain('## At a glance');
    expect(p).toContain('## How it connects');
    expect(p).toContain('PICTURE THIS');
    expect(p).toMatch(/scannable/i);
  });
  it('keeps the third-person / confirmed-vs-inferred rules', () => {
    expect(p).toMatch(/third-person/i);
    expect(p).toMatch(/inferred/i);
  });
});

describe('one-pager prompt (prospect-facing exception)', () => {
  const p = buildOnePagerPrompt(prospect, { brief: 'BRIEFTEXT' });
  it('is prospect-facing and embeds the source brief', () => {
    expect(p).toMatch(/prospect-facing/i);
    expect(p).toContain('## What we heard');
    expect(p).toContain('BRIEFTEXT');
  });
});

describe('talking points prompt', () => {
  it('embeds the prospect brief context when provided', () => {
    expect(buildTalkingPointsPrompt(prospect, { brief: 'BRIEFTEXT' })).toContain('BRIEFTEXT');
  });
});

describe('discovery questions prompt', () => {
  it('asks for a "what you already have" summary and priority grouping', () => {
    const p = buildQuestionsPrompt(prospect);
    expect(p).toContain('## What you already have');
    expect(p).toMatch(/P1/);
  });
});

describe('script prompt', () => {
  it('builds from the talking points, not raw context', () => {
    const p = buildScriptPrompt(prospect, { talkingPoints: 'THE_TALKING_POINTS' });
    expect(p).toContain('THE_TALKING_POINTS');
    expect(p).toMatch(/\[check in\]/i);
    expect(p).toMatch(/rehears/i);
  });
  it('degrades gracefully with no talking points', () => {
    const p = buildScriptPrompt(prospect, {});
    expect(p).toMatch(/generate the talking points first/i);
  });
});
