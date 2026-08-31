import { describe, it, expect } from 'vitest';
import { buildEnvisionmentPrompt } from '../../prompts/envisionment';
import { buildTalkingPointsPrompt } from '../../prompts/talking-points';
import { buildOnePagerPrompt } from '../../prompts/one-pager';
import { buildDeepenersPrompt } from '../../prompts/deepeners';
import { buildScriptPrompt } from '../../prompts/script';

const prospect = { companyName: 'Lakeside Hospitality', industry: 'Hospitality' };

describe('envisionment prompt (scannable redesign)', () => {
  const p = buildEnvisionmentPrompt(prospect);
  it('asks for the new scannable sections and ENVISION IT snippets', () => {
    expect(p).toContain('## At a glance');
    expect(p).toContain('## How it connects');
    expect(p).toContain('ENVISION IT');
    expect(p).toMatch(/scannable/i);
  });
  it('keeps the third-person / confirmed-vs-inferred rules', () => {
    expect(p).toMatch(/third-person/i);
    expect(p).toMatch(/inferred/i);
  });
});

describe('one-pager prompt (prospect-facing exception)', () => {
  const p = buildOnePagerPrompt(prospect, { envisionment: 'ENV' });
  it('is prospect-facing and embeds the source envisionment', () => {
    expect(p).toMatch(/prospect-facing/i);
    expect(p).toContain('## What we heard');
    expect(p).toContain('ENV');
  });
});

describe('talking points prompt', () => {
  it('embeds the envisionment context when provided', () => {
    expect(buildTalkingPointsPrompt(prospect, { envisionment: 'ENVTEXT' })).toContain('ENVTEXT');
  });
});

describe('deepeners prompt', () => {
  it('asks for a "what you already have" summary and priority grouping', () => {
    const p = buildDeepenersPrompt(prospect);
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
