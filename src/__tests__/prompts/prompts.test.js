import { describe, it, expect } from 'vitest';
import { buildBriefPrompt } from '../../prompts/brief';
import { buildTalkingPointsPrompt } from '../../prompts/talking-points';
import { buildOnePagerPrompt } from '../../prompts/one-pager';
import { buildQuestionsPrompt } from '../../prompts/questions';
import { buildScriptPrompt } from '../../prompts/script';
import { buildSystemPrompt } from '../../prompts/system';
import { learningStyleBlock } from '../../prompts/context';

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

describe('learning-style block (seller-as-learner)', () => {
  it('is omitted entirely when the rep has set no preference', () => {
    expect(learningStyleBlock({ name: 'Acme' })).toBeNull();
    expect(
      learningStyleBlock({
        learningStyle: { structure: '', density: '', summaryFirst: false, useTables: false, notes: '' },
      }),
    ).toBeNull();
    // ...and the system prompt is unchanged (no learning section leaks in).
    expect(buildSystemPrompt({ name: 'Acme' })).not.toMatch(/HOW THIS REP LEARNS/);
  });

  it('emits directives for the chosen structure, density, and toggles', () => {
    const b = learningStyleBlock({
      learningStyle: {
        structure: 'bullets',
        density: 'concise',
        summaryFirst: true,
        useTables: true,
        notes: 'I skim headers first',
      },
    });
    expect(b).toMatch(/HOW THIS REP LEARNS/);
    expect(b).toMatch(/bullet points/i);
    expect(b).toMatch(/tight/i);
    expect(b).toMatch(/TL;DR/);
    expect(b).toMatch(/tables/i);
    expect(b).toContain('I skim headers first');
  });

  it('keeps the format-over-substance guardrail', () => {
    const b = learningStyleBlock({ learningStyle: { structure: 'tables' } });
    expect(b).toMatch(/never override/i);
    expect(b).toMatch(/caveat|honesty|assumption/i);
  });

  it('folds into the system prompt when set', () => {
    const sys = buildSystemPrompt({ name: 'Acme', learningStyle: { density: 'thorough' } });
    expect(sys).toMatch(/HOW THIS REP LEARNS/);
    expect(sys).toMatch(/full depth/i);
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
