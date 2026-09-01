/**
 * ToneGuide — the "My tone" editor, shown when the rep picks their own voice as
 * the output tone. They describe how they write and add writing samples (paste,
 * or upload text files) the model emulates for style. This is what makes the
 * outputs feel like the rep wrote them, not a generic assistant.
 *
 * Samples are stored as extracted text. For PDFs/Word docs, the rep pastes the
 * text — we keep intake simple and reliable rather than parsing every format.
 */
import { useRef, useState } from 'react';
import Button from '../common/Button';
import { TextArea } from '../common/inputs';

// Text-like files we can read directly in the browser.
const ACCEPT = '.txt,.md,.markdown,.text,.csv,.rtf';

function charCount(samples) {
  return samples.reduce((sum, s) => sum + (s.content?.length || 0), 0);
}

export default function ToneGuide({ value, onChange }) {
  const { instructions = '', samples = [] } = value || {};
  const [paste, setPaste] = useState('');
  const [error, setError] = useState(null);
  const fileRef = useRef(null);

  function update(patch) {
    onChange({ instructions, samples, ...patch });
  }

  function addSample(name, content) {
    const text = String(content || '').trim();
    if (!text) return;
    update({ samples: [...samples, { name, content: text }] });
  }

  async function handleFiles(fileList) {
    setError(null);
    const files = Array.from(fileList || []);
    for (const file of files) {
      if (!/\.(txt|md|markdown|text|csv|rtf)$/i.test(file.name)) {
        setError('Upload plain-text files (.txt, .md). For PDFs or Word docs, paste the text below.');
        continue;
      }
      // eslint-disable-next-line no-await-in-loop
      addSample(file.name, await file.text());
    }
    if (fileRef.current) fileRef.current.value = '';
  }

  function addPaste() {
    if (!paste.trim()) return;
    const n = samples.filter((s) => s.name?.startsWith('Pasted sample')).length + 1;
    addSample(`Pasted sample ${n}`, paste);
    setPaste('');
  }

  function removeSample(index) {
    update({ samples: samples.filter((_, i) => i !== index) });
  }

  const total = charCount(samples);

  return (
    <div className="mt-4 rounded-lg border border-border bg-surface-bg/50 p-5">
      <h3 className="font-body text-sm font-semibold text-text-primary">Your voice</h3>
      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
        Tell Parallax how you write, and give it a few samples to learn from. It'll
        emulate your style — cadence, word choice, formality — without copying your
        words or bending the honesty of an output to fit. Uses more tokens per
        generation, but the outputs sound like you.
      </p>

      <div className="mt-4">
        <TextArea
          label="How would you describe your writing?"
          rows={3}
          value={instructions}
          onChange={(e) => update({ instructions: e.target.value })}
          placeholder="Direct and warm. Short sentences. Plain words over jargon. I open with the point, not a windup. A little dry humor, never salesy."
        />
      </div>

      {/* Samples */}
      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
            Writing samples
          </span>
          {samples.length > 0 && (
            <span className="text-xs text-text-muted">
              {samples.length} sample{samples.length === 1 ? '' : 's'} · ~{total.toLocaleString()} chars
              {total > 6000 && ' (only the first ~6,000 are sent per generation)'}
            </span>
          )}
        </div>

        {samples.length > 0 && (
          <ul className="mb-3 space-y-2">
            {samples.map((s, i) => (
              <li
                key={i}
                className="flex items-start justify-between gap-3 rounded-md border border-border bg-surface-card p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-text-primary">{s.name}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-text-secondary">{s.content}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeSample(i)}
                  className="shrink-0 text-xs text-text-muted hover:text-text-primary"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}

        <input
          ref={fileRef}
          type="file"
          accept={ACCEPT}
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button intent="secondary" size="sm" onClick={() => fileRef.current?.click()}>
            Upload text files
          </Button>
          <span className="text-xs text-text-muted">or paste below</span>
        </div>

        <div className="mt-3">
          <TextArea
            rows={4}
            value={paste}
            onChange={(e) => setPaste(e.target.value)}
            placeholder="Paste an email, a past one-pager, a LinkedIn post — anything you wrote that sounds like you."
          />
          <Button intent="ghost" size="sm" className="mt-2" onClick={addPaste} disabled={!paste.trim()}>
            + Add pasted sample
          </Button>
        </div>

        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      </div>
    </div>
  );
}
