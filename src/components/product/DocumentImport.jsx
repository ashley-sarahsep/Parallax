/**
 * DocumentImport — the "I already have a doc" shortcut for product setup.
 *
 * The rep drops a PDF/markdown/text file (or pastes copy), Claude extracts what's
 * actually in it into Parallax's product shape, and — critically — the rep
 * reviews what was found before anything lands in the form. Nothing is auto-
 * accepted (spec §4.2 / the "rep stays in the loop" principle): we show a count
 * per section and an honest note when a section came back empty, then the rep
 * chooses to add it. They edit freely in the form afterward.
 */
import { useRef, useState } from 'react';
import Button from '../common/Button';
import { TextArea } from '../common/inputs';
import { hasApiKey, isSupportedDocument, parseProductDocument } from '../../services/ai';

// Sections we surface in the review, in reading order, with human labels.
const REVIEW_SECTIONS = [
  ['valueProps', 'value propositions'],
  ['features', 'features'],
  ['differentiators', 'differentiators'],
  ['objections', 'objections'],
  ['caseStudies', 'case studies'],
  ['limitations', 'limitations'],
];

function countFound(extracted) {
  return REVIEW_SECTIONS.reduce(
    (sum, [key]) => sum + (Array.isArray(extracted[key]) ? extracted[key].length : 0),
    0,
  );
}

export default function DocumentImport({ onMerge }) {
  const [mode, setMode] = useState(null); // null | 'paste'
  const [pasted, setPasted] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [extracted, setExtracted] = useState(null);
  const fileRef = useRef(null);

  const keyed = hasApiKey();

  async function run(input) {
    setBusy(true);
    setError(null);
    setExtracted(null);
    try {
      const result = await parseProductDocument(input);
      setExtracted(result);
    } catch (err) {
      setError(err?.message || 'Could not read that document.');
    } finally {
      setBusy(false);
    }
  }

  function handleFile(file) {
    if (!file) return;
    if (!isSupportedDocument(file)) {
      setError('Supported files: PDF, Markdown, or plain text. Or paste the text below.');
      return;
    }
    run({ file });
  }

  function acceptExtraction() {
    onMerge(extracted);
    setExtracted(null);
    setPasted('');
    setMode(null);
  }

  return (
    <div className="rounded-lg border border-dashed border-border-strong bg-surface-card p-5">
      <h2 className="font-body text-base font-semibold text-text-primary">
        Start from a document
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
        Have a one-pager, deck, or sales sheet? Drop it in and Parallax will pull
        out the pieces for you to review. You can always fill the form in by hand.
      </p>

      {!keyed && (
        <p className="mt-3 rounded-md bg-accent-soft px-3 py-2 text-sm text-accent-strong">
          Add your Claude API key in Settings to use document import.
        </p>
      )}

      {/* Actions */}
      {!extracted && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.txt,.md,.markdown,.csv,.json,.html,.htm,.rtf"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <Button
            intent="secondary"
            onClick={() => fileRef.current?.click()}
            disabled={!keyed || busy}
          >
            {busy ? 'Reading…' : 'Choose a file'}
          </Button>
          <Button
            intent="ghost"
            onClick={() => setMode(mode === 'paste' ? null : 'paste')}
            disabled={!keyed || busy}
          >
            {mode === 'paste' ? 'Hide paste' : 'Or paste text'}
          </Button>
        </div>
      )}

      {mode === 'paste' && !extracted && (
        <div className="mt-4 space-y-3">
          <TextArea
            rows={6}
            value={pasted}
            placeholder="Paste product copy, a one-pager, or notes about what the product does…"
            onChange={(e) => setPasted(e.target.value)}
          />
          <Button
            intent="primary"
            size="sm"
            onClick={() => run({ text: pasted })}
            disabled={!keyed || busy || !pasted.trim()}
          >
            {busy ? 'Reading…' : 'Extract from text'}
          </Button>
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

      {/* Review — what was found, before anything is added */}
      {extracted && (
        <div className="mt-5 rounded-md border border-border bg-surface-bg/60 p-4">
          <p className="text-sm font-medium text-text-primary">
            {countFound(extracted) > 0
              ? 'Here’s what Parallax found. Review, then add it to the form to edit.'
              : 'Parallax couldn’t find structured product info in that document.'}
          </p>
          <ul className="mt-3 space-y-1">
            {REVIEW_SECTIONS.map(([key, label]) => {
              const n = Array.isArray(extracted[key]) ? extracted[key].length : 0;
              return (
                <li key={key} className="flex items-center justify-between text-sm">
                  <span className="capitalize text-text-secondary">{label}</span>
                  <span className={n ? 'text-text-primary' : 'text-text-muted'}>
                    {n ? `${n} found` : 'none'}
                  </span>
                </li>
              );
            })}
          </ul>
          {extracted.name && (
            <p className="mt-3 text-sm text-text-secondary">
              Product name: <span className="text-text-primary">{extracted.name}</span>
            </p>
          )}
          <div className="mt-4 flex items-center gap-3">
            <Button
              intent="primary"
              size="sm"
              onClick={acceptExtraction}
              disabled={countFound(extracted) === 0 && !extracted.name}
            >
              Add to form
            </Button>
            <Button intent="ghost" size="sm" onClick={() => setExtracted(null)}>
              Discard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
