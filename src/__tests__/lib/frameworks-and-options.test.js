import { describe, it, expect } from 'vitest';
import { stageLabel, stageColor, PIPELINE_STAGES } from '../../lib/prospectOptions';
import { frameworkLabel, hasAnyFramework } from '../../lib/frameworks';
import { frameworksBlock } from '../../prompts/frameworks';

describe('prospectOptions — stages', () => {
  it('labels a known stage and falls back for an unknown one', () => {
    expect(stageLabel('discovery')).toBe('Discovery');
    expect(stageLabel('nonsense')).toBe('Research');
  });

  it('gives every stage a bg/fg colour pair and falls back safely', () => {
    for (const [value] of PIPELINE_STAGES) {
      const c = stageColor(value);
      expect(c).toHaveProperty('bg');
      expect(c).toHaveProperty('fg');
      expect(c.bg).toMatch(/^var\(--stage-/);
    }
    expect(stageColor('bogus')).toEqual(stageColor('research'));
  });
});

describe('frameworks', () => {
  it('labels known frameworks', () => {
    expect(frameworkLabel('meddpicc')).toBe('MEDDPICC');
    expect(frameworkLabel('spin')).toBe('SPIN');
    expect(frameworkLabel('')).toBe('None'); // the empty/None option
    expect(frameworkLabel('bogus')).toBe('');
  });

  it('detects whether any framework is set', () => {
    expect(hasAnyFramework({ qualification: '', discovery: '', messaging: '' })).toBe(false);
    expect(hasAnyFramework({ qualification: 'meddpicc', discovery: '', messaging: '' })).toBe(true);
    expect(hasAnyFramework(null)).toBe(false);
  });
});

describe('frameworksBlock (system-prompt injection)', () => {
  it('returns null when no framework is selected', () => {
    expect(frameworksBlock({ frameworks: { qualification: '', discovery: '', messaging: '' } })).toBeNull();
    expect(frameworksBlock({})).toBeNull();
    expect(frameworksBlock(null)).toBeNull();
  });

  it('includes guidance for each selected framework', () => {
    const block = frameworksBlock({
      frameworks: { qualification: 'meddpicc', discovery: 'spin', messaging: '' },
    });
    expect(block).toContain('MEDDPICC');
    expect(block).toContain('SPIN');
    expect(block).toMatch(/honest/i); // the "methodology never overrides honesty" guard
  });
});
