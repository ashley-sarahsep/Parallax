// @vitest-environment node
// SheetJS (xlsx) misreads an arrayBuffer under jsdom, so run the pure parsing
// tests in the node environment — they need no DOM.
import { describe, it, expect } from 'vitest';
import { parseSpreadsheet } from '../../lib/spreadsheet';
import { loadFixture, fileFromString } from '../helpers/files';

describe('parseSpreadsheet', () => {
  it('parses a clean CSV — 16 rows, all headers, no data loss', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('crm-export-clean.csv'));
    expect(rows).toHaveLength(16);
    expect(headers).toContain('Account');
    expect(headers).toContain('Website URL');
    // Semicolon-separated cells are preserved as-is at the parse layer.
    expect(rows[0]['Current Software']).toContain(';');
  });

  it('parses a TSV — 3 rows, tab-separated', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('crm-export-sample.tsv'));
    expect(rows).toHaveLength(3);
    expect(headers).toContain('Account');
  });

  it('parses an XLSX — 16 rows from the first sheet only', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('crm-export-clean.xlsx'));
    expect(rows).toHaveLength(16);
    expect(headers).toContain('Account');
  });

  it('handles a messy CSV: BOM, in-cell newlines, emoji, whitespace, duplicate headers', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('messy-real-world.csv'));
    // BOM must not cling to the first header.
    expect(headers[0]).toBe('Company Name');
    // In-cell line breaks don't inflate the row count.
    expect(rows).toHaveLength(3);
    // Both notes columns survive (neither silently dropped).
    expect(headers).toContain('Notes');
    expect(headers).toContain('Additional Notes');
    // Leading/trailing whitespace on values is trimmed.
    expect(rows[0]['Company Name']).toBe(rows[0]['Company Name'].trim());
    expect(rows[0]['Company Name']).not.toMatch(/^\s|\s$/);
  });

  it('does not crash or truncate on a large file (1,200 rows) and is fast', async () => {
    // Generated in-memory so we don't commit a huge fixture.
    let csv = 'Company,Website,Industry,Size,Contact,Title,Stage,Urgency,Notes\n';
    for (let i = 0; i < 1200; i += 1) {
      csv += `Company ${i},co${i}.com,Plumbing,50-200,Person ${i},COO,research,exploring,note ${i}\n`;
    }
    const t0 = performance.now();
    const { rows } = await parseSpreadsheet(fileFromString('large.csv', csv));
    const elapsed = performance.now() - t0;
    expect(rows).toHaveLength(1200);
    expect(elapsed).toBeLessThan(5000);
  });

  it('returns zero rows (not an error) for a headers-only file', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('headers-only.csv'));
    expect(headers.length).toBeGreaterThan(0);
    expect(rows).toHaveLength(0);
  });

  it('returns empty headers and rows for an empty file', async () => {
    const { headers, rows } = await parseSpreadsheet(loadFixture('empty-file.csv'));
    expect(headers).toHaveLength(0);
    expect(rows).toHaveLength(0);
  });
});
