import { describe, it, expect } from 'vitest';
import { enhanceOutputHtml, classifyFit } from '../../lib/outputEnhance';

describe('classifyFit', () => {
  it('buckets free-text fit assessments by severity', () => {
    expect(classifyFit('strong')).toBe('strong');
    expect(classifyFit('a solid fit for their team')).toBe('strong');
    expect(classifyFit('partial')).toBe('partial');
    expect(classifyFit('rollout challenge')).toBe('challenge');
    expect(classifyFit('depends on the migration')).toBe('challenge');
    expect(classifyFit('weak — not really a fit')).toBe('weak');
    expect(classifyFit('mismatch')).toBe('weak');
    expect(classifyFit('')).toBe('neutral');
  });
});

describe('enhanceOutputHtml', () => {
  it('turns a FIT line into a colored chip and keeps the rest of the text', () => {
    const html = '<p><strong>FIT:</strong> strong — their close process maps directly.</p>';
    const out = enhanceOutputHtml(html);
    expect(out).toMatch(/class="fit-chip fit-strong"/);
    expect(out).toContain('their close process maps directly');
  });

  it('classifies a rollout-challenge fit', () => {
    const out = enhanceOutputHtml('<li><strong>FIT:</strong> rollout challenge given their stack</li>');
    expect(out).toMatch(/fit-challenge/);
  });

  it('tags the PICTURE THIS blockquote and leaves ordinary quotes alone', () => {
    const pt = '<blockquote><p><strong>PICTURE THIS</strong> a Thursday that ends on time.</p></blockquote>';
    expect(enhanceOutputHtml(pt)).toContain('<blockquote class="picture-this">');
    const plain = '<blockquote><p>Just a normal quote.</p></blockquote>';
    expect(enhanceOutputHtml(plain)).toBe(plain);
  });

  it('flags wholly-italic blocks as inferred but leaves inline emphasis', () => {
    const inferred = '<p><em>Teams this size often batch invoices weekly.</em></p>';
    expect(enhanceOutputHtml(inferred)).toContain('<p class="inferred">');

    const inline = '<p>They use <em>Sage 300</em> for the ledger.</p>';
    expect(enhanceOutputHtml(inline)).not.toContain('class="inferred"');
  });

  it('is a no-op on empty input', () => {
    expect(enhanceOutputHtml('')).toBe('');
    expect(enhanceOutputHtml(null)).toBe('');
  });
});
