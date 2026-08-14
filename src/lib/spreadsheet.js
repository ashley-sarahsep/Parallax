/**
 * parseSpreadsheet — read a CSV / TSV / XLSX file into { headers, rows }, where
 * rows are plain objects keyed by header. CSV/TSV go through papaparse; XLSX is
 * parsed with SheetJS, which is dynamically imported so it only loads when a
 * spreadsheet is actually chosen (keeps it out of the main bundle).
 */
import Papa from 'papaparse';

export async function parseSpreadsheet(file) {
  const name = (file.name || '').toLowerCase();

  // ── XLSX / XLS ────────────────────────────────────────────────────────
  if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
    const XLSX = await import('xlsx'); // lazy — only when needed
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: 'array' });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, blankrows: false, defval: '' });
    if (!aoa.length) return { headers: [], rows: [] };
    const headers = aoa[0].map((h) => String(h).trim());
    const rows = aoa
      .slice(1)
      .filter((r) => r.some((c) => String(c).trim() !== ''))
      .map((r) => {
        const o = {};
        headers.forEach((h, i) => {
          o[h] = r[i] != null ? String(r[i]).trim() : '';
        });
        return o;
      });
    return { headers, rows };
  }

  // ── CSV / TSV / TXT ───────────────────────────────────────────────────
  const text = await file.text();
  const delimiter = name.endsWith('.tsv') ? '\t' : undefined; // undefined → auto-detect
  const res = Papa.parse(text, {
    header: true,
    skipEmptyLines: 'greedy',
    delimiter,
    transformHeader: (h) => h.trim(),
  });
  const headers = (res.meta.fields || []).map((h) => h.trim()).filter(Boolean);
  const rows = (res.data || []).map((row) => {
    const o = {};
    headers.forEach((h) => {
      o[h] = row[h] != null ? String(row[h]).trim() : '';
    });
    return o;
  });
  return { headers, rows };
}
