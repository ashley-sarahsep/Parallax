import { describe, it, expect } from 'vitest';
import {
  heuristicMapping,
  normalizeMapping,
  buildProspectFromRow,
  needsMoreContext,
  FIELD_OPTIONS,
} from '../../lib/importMapping';
import { parseSpreadsheet } from '../../lib/spreadsheet';
import { loadFixture } from '../helpers/files';

describe('heuristicMapping', () => {
  it('maps standard headers', () => {
    const m = heuristicMapping(['Company', 'Industry', 'Contact', 'Title', 'Website']);
    expect(m).toMatchObject({
      Company: 'companyName',
      Industry: 'industry',
      Contact: 'contactName',
      Title: 'contactRole',
      Website: 'website',
    });
  });

  it('maps non-standard CRM headers', () => {
    const m = heuristicMapping(['Account', 'Org', 'POC', 'Vertical', 'Website URL', 'Current Software']);
    expect(m).toMatchObject({
      Account: 'companyName',
      Org: 'companyName',
      POC: 'contactName',
      Vertical: 'industry',
      'Website URL': 'website',
      'Current Software': 'currentTools',
    });
  });

  // Regression guards for the qualifier-collision bugs found in testing.
  it('maps "Org Size" to companySize, not companyName', () => {
    expect(heuristicMapping(['Org Size'])['Org Size']).toBe('companySize');
  });

  it('maps "POC Title" to contactRole, not contactName', () => {
    expect(heuristicMapping(['POC Title'])['POC Title']).toBe('contactRole');
  });

  it('maps pipeline stage and urgency columns', () => {
    const m = heuristicMapping(['Stage', 'Pipeline Stage', 'Urgency', 'Urgency Level']);
    expect(m.Stage).toBe('pipelineStage');
    expect(m['Pipeline Stage']).toBe('pipelineStage');
    expect(m.Urgency).toBe('urgency');
    expect(m['Urgency Level']).toBe('urgency');
  });

  it('skips unmappable headers', () => {
    const m = heuristicMapping(['Internal ID', 'CRM Record #']);
    expect(m['Internal ID']).toBe('skip');
    expect(m['CRM Record #']).toBe('skip');
  });
});

describe('normalizeMapping', () => {
  it('keeps valid fields and coerces unknown ones to skip', () => {
    const m = normalizeMapping(['A', 'B'], { A: 'companyName', B: 'notARealField' });
    expect(m).toEqual({ A: 'companyName', B: 'skip' });
  });
});

describe('buildProspectFromRow', () => {
  const map = {
    Company: 'companyName',
    Tools: 'currentTools',
    Pain: 'painPoints',
    Comp: 'competitors',
    Stage: 'pipelineStage',
    Urg: 'urgency',
  };

  it('returns null when there is no company name', () => {
    expect(buildProspectFromRow({ Company: '', Tools: 'x' }, map)).toBeNull();
  });

  it('splits multi-value tool cells into an array', () => {
    const p = buildProspectFromRow({ Company: 'Acme', Tools: 'Jira; Slack, Notion' }, map);
    expect(p.currentTools).toEqual(['Jira', 'Slack', 'Notion']);
  });

  it('shapes pain points and competitors as objects', () => {
    const p = buildProspectFromRow({ Company: 'Acme', Pain: 'slow close', Comp: 'Ramp' }, map);
    expect(p.painPoints[0]).toMatchObject({ description: 'slow close', priority: 'medium' });
    expect(p.competitors[0]).toMatchObject({ name: 'Ramp' });
  });

  it('normalizes a recognized pipeline stage and urgency', () => {
    const p = buildProspectFromRow({ Company: 'Acme', Stage: 'Demo', Urg: 'urgent' }, map);
    expect(p.pipelineStage).toBe('demo');
    expect(p.urgency).toBe('urgent');
  });

  it('maps "Closed Won" to the closed-won enum value', () => {
    const p = buildProspectFromRow({ Company: 'Acme', Stage: 'Closed Won' }, map);
    expect(p.pipelineStage).toBe('closed-won');
  });

  it('leaves stage unset for an unrecognized value', () => {
    const p = buildProspectFromRow({ Company: 'Acme', Stage: 'whatever' }, map);
    expect(p.pipelineStage).toBeUndefined();
  });

  it('joins two columns mapped to the same scalar field rather than clobbering', () => {
    const p = buildProspectFromRow(
      { N1: 'first', N2: 'second' },
      { N1: 'companyName', N2: 'companyName' },
    );
    expect(p.companyName).toBe('first | second');
  });
});

describe('needsMoreContext', () => {
  it('is true for a thin prospect and false once pain + notes exist', () => {
    expect(needsMoreContext({ painPoints: [], freeformNotes: '' })).toBe(true);
    expect(
      needsMoreContext({
        painPoints: [{ description: 'x' }],
        freeformNotes: 'had a call',
      }),
    ).toBe(false);
  });
});

describe('end-to-end mapping over real fixtures (heuristic path)', () => {
  it('crm-export-clean.csv → 16 clean prospects with correct fields', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('crm-export-clean.csv'));
    const mapping = heuristicMapping(headers);
    const built = rows.map((r) => buildProspectFromRow(r, mapping, null)).filter(Boolean);
    expect(built).toHaveLength(16);
    const first = built[0];
    // Company name must not be polluted by the Org Size column.
    expect(first.companyName).toBe('TrueNorth Property Management');
    expect(first.companySize).toBe('50-200');
    expect(first.contactRole).toBe('VP of Operations');
    expect(first.pipelineStage).toBe('demo');
    expect(first.urgency).toBe('urgent');
    expect(Object.values(mapping)).toContain('companyName');
  });

  it('clearspend-prospects.csv → maps cleanly with company + stage', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('clearspend-prospects.csv'));
    const mapping = heuristicMapping(headers);
    const built = rows.map((r) => buildProspectFromRow(r, mapping, null)).filter(Boolean);
    expect(built.length).toBeGreaterThan(5);
    expect(built[0].companyName).toBe('Pinnacle Engineering Group');
    expect(built[0].pipelineStage).toBe('demo');
  });

  it('no-company-column.csv → nothing built, company field never mapped', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('no-company-column.csv'));
    const mapping = heuristicMapping(headers);
    const built = rows.map((r) => buildProspectFromRow(r, mapping, null)).filter(Boolean);
    expect(Object.values(mapping)).not.toContain('companyName');
    expect(built).toHaveLength(0);
  });
});

describe('FIELD_OPTIONS', () => {
  it('offers stage and urgency as importable targets', () => {
    const keys = FIELD_OPTIONS.map(([v]) => v);
    expect(keys).toContain('pipelineStage');
    expect(keys).toContain('urgency');
    expect(keys).toContain('website');
  });
});
