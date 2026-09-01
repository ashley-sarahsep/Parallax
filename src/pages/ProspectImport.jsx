/**
 * ProspectImport (spec Flow 2b) — bring in a CSV/TSV/XLSX of prospects.
 *
 * Flow: upload → Claude suggests a column mapping (keyword fallback with no key)
 * → the rep reviews/adjusts the mapping and sees a live preview → bulk import.
 * Deliberately does NOT auto-run research or generate anything: imported rows
 * are usually thin, and a confident prospect brief from thin data would violate
 * the whole specificity principle. Instead we import and clearly flag which
 * prospects still need a conversation before the AI is useful.
 */
import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { storage } from '../services/storage';
import { hasApiKey, mapSpreadsheetColumns } from '../services/ai';
import { parseSpreadsheet } from '../lib/spreadsheet';
import {
  FIELD_OPTIONS,
  heuristicMapping,
  buildProspectFromRow,
  needsMoreContext,
} from '../lib/importMapping';
import Button from '../components/common/Button';

export default function ProspectImport() {
  const navigate = useNavigate();
  const { products, refreshProspects } = useApp();
  const fileRef = useRef(null);

  const [stage, setStage] = useState('upload'); // upload | review | done
  const [busy, setBusy] = useState(false);
  const [busyLabel, setBusyLabel] = useState('');
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState('');
  const [parsed, setParsed] = useState({ headers: [], rows: [] });
  const [mapping, setMapping] = useState({});
  const [mapSource, setMapSource] = useState(null); // 'ai' | 'heuristic'
  const [result, setResult] = useState(null); // { imported, needContext }

  async function handleFile(file) {
    if (!file) return;
    setError(null);
    setBusy(true);
    setBusyLabel('Reading the file…');
    try {
      const { headers, rows } = await parseSpreadsheet(file);
      if (!headers.length || !rows.length) {
        setError('That file looks empty, or has no header row. Check it and try again.');
        setBusy(false);
        return;
      }
      setFileName(file.name);
      setParsed({ headers, rows });

      // Suggest a mapping — Claude if we have a key, keyword heuristic otherwise.
      let suggested;
      if (hasApiKey()) {
        setBusyLabel('Reading your columns…');
        try {
          suggested = await mapSpreadsheetColumns(headers, rows);
          setMapSource('ai');
        } catch {
          suggested = heuristicMapping(headers);
          setMapSource('heuristic');
        }
      } else {
        suggested = heuristicMapping(headers);
        setMapSource('heuristic');
      }
      setMapping(suggested);
      setStage('review');
    } catch (err) {
      setError(err?.message || "Couldn't read that file.");
    } finally {
      setBusy(false);
    }
  }

  // Build the prospects the current mapping would produce (null rows dropped).
  const built = useMemo(
    () =>
      parsed.rows
        .map((row) => buildProspectFromRow(row, mapping, products[0]?.id ?? null))
        .filter(Boolean),
    [parsed.rows, mapping, products],
  );

  const hasCompanyMapped = Object.values(mapping).includes('companyName');

  async function handleImport() {
    setBusy(true);
    setBusyLabel('Importing…');
    try {
      let needContext = 0;
      for (const data of built) {
        await storage.prospects.create(data);
        if (needsMoreContext(data)) needContext += 1;
      }
      await refreshProspects();
      setResult({ imported: built.length, needContext });
      setStage('done');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <header className="mb-6">
        <Link to="/" className="text-sm text-text-secondary hover:text-text-primary">
          ← Dashboard
        </Link>
        <h1 className="mt-2 font-body text-2xl font-semibold tracking-tight">Import prospects</h1>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
          Upload a CSV, TSV, or Excel export — a CRM dump, a lead list, your own
          tracking sheet. Parallax maps the columns for you; you confirm before
          anything's imported.
        </p>
      </header>

      {/* Upload */}
      {stage === 'upload' && (
        <div className="rounded-lg border border-dashed border-border-strong bg-surface-card p-8 text-center">
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.tsv,.xlsx,.xls"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <p className="text-sm text-text-secondary">
            {busy ? busyLabel : 'CSV, TSV, or XLSX'}
          </p>
          <Button intent="primary" className="mt-4" onClick={() => fileRef.current?.click()} disabled={busy}>
            {busy ? 'Working…' : 'Choose a file'}
          </Button>
          {!hasApiKey() && (
            <p className="mt-4 text-xs text-text-muted">
              No API key set — columns will be matched by name. Add a key in
              Settings for smarter mapping.
            </p>
          )}
          {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
        </div>
      )}

      {/* Review mapping + preview */}
      {stage === 'review' && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              <span className="font-medium text-text-primary">{fileName}</span> ·{' '}
              {parsed.rows.length} rows ·{' '}
              {mapSource === 'ai' ? 'columns mapped by Parallax' : 'columns matched by name'}
            </p>
            <Button intent="ghost" size="sm" onClick={() => { setStage('upload'); setError(null); }}>
              Choose a different file
            </Button>
          </div>

          {/* Column mapping */}
          <section className="rounded-lg border border-border bg-surface-card p-5">
            <h2 className="font-body text-base font-semibold">Column mapping</h2>
            <p className="mt-1 text-sm text-text-secondary">
              Confirm where each column lands. Change anything that looks off, or skip it.
            </p>
            <div className="mt-4 space-y-2">
              {parsed.headers.map((header) => (
                <div key={header} className="flex items-center gap-3">
                  <span className="w-1/2 truncate text-sm text-text-primary" title={header}>
                    {header}
                  </span>
                  <span className="text-text-muted">→</span>
                  <select
                    value={mapping[header] || 'skip'}
                    onChange={(e) => setMapping((m) => ({ ...m, [header]: e.target.value }))}
                    className="w-1/2 rounded-md border border-border bg-surface-card px-2 py-1.5 text-sm text-text-primary focus:border-accent focus:outline-none"
                  >
                    {FIELD_OPTIONS.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            {!hasCompanyMapped && (
              <p className="mt-3 text-sm text-red-700">
                Map one column to <strong>Company name</strong> — it's the one field every prospect needs.
              </p>
            )}
          </section>

          {/* Preview */}
          <section className="mt-6">
            <h2 className="font-body text-base font-semibold">
              Preview{' '}
              <span className="font-normal text-text-secondary">
                — {built.length} prospect{built.length === 1 ? '' : 's'} ready
              </span>
            </h2>
            {parsed.rows.length !== built.length && (
              <p className="mt-1 text-sm text-text-muted">
                {parsed.rows.length - built.length} row(s) will be skipped (no company name).
              </p>
            )}
            <div className="mt-3 space-y-2">
              {built.slice(0, 5).map((p, i) => (
                <div key={i} className="rounded-md border border-border bg-surface-card p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-text-primary">{p.companyName}</span>
                    {needsMoreContext(p) && (
                      <span className="rounded bg-surface-bg px-1.5 py-0.5 text-[11px] text-text-muted">
                        needs context
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-text-secondary">
                    {[p.industry, p.contactName, p.contactRole].filter(Boolean).join(' · ') ||
                      'No other fields mapped'}
                  </p>
                </div>
              ))}
              {built.length > 5 && (
                <p className="text-sm text-text-muted">…and {built.length - 5} more.</p>
              )}
            </div>
          </section>

          <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
            <Button
              intent="primary"
              onClick={handleImport}
              disabled={busy || !hasCompanyMapped || built.length === 0}
            >
              {busy ? busyLabel : `Import ${built.length} prospect${built.length === 1 ? '' : 's'}`}
            </Button>
            <span className="text-sm text-text-muted">
              Research and generation stay off — import brings the data in, you add the depth.
            </span>
          </div>
        </div>
      )}

      {/* Done */}
      {stage === 'done' && result && (
        <div className="rounded-lg border border-border bg-surface-card p-6">
          <h2 className="font-body text-lg font-semibold">
            {result.imported} prospect{result.imported === 1 ? '' : 's'} imported
          </h2>
          {result.needContext > 0 && (
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {result.needContext} of them are thin on pain points and discovery context —
              they'll produce much better prospect briefs once you add notes from your
              conversations. Imported data is a starting point, not the whole picture.
            </p>
          )}
          <div className="mt-5 flex items-center gap-3">
            <Button intent="primary" onClick={() => navigate('/')}>
              View prospects
            </Button>
            <Button
              intent="ghost"
              onClick={() => {
                setStage('upload');
                setParsed({ headers: [], rows: [] });
                setMapping({});
                setResult(null);
                setFileName('');
              }}
            >
              Import another
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
