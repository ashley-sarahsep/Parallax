import { describe, it, expect } from 'vitest';
import { isSupportedDocument, extractJson } from '../../services/ai';

describe('isSupportedDocument', () => {
  const supported = ['deck.pdf', 'notes.md', 'copy.txt', 'readme.markdown', 'data.csv', 'page.html'];
  const rejected = ['slides.key', 'doc.pages', 'archive.zip', 'app.docx', 'image.png'];

  it.each(supported)('accepts %s', (name) => {
    expect(isSupportedDocument(new File([], name))).toBe(true);
  });

  it.each(rejected)('rejects %s', (name) => {
    expect(isSupportedDocument(new File([], name))).toBe(false);
  });

  it('accepts by MIME type when the name has no pdf extension', () => {
    expect(isSupportedDocument(new File([], 'blob', { type: 'application/pdf' }))).toBe(true);
  });

  it('returns false for a missing file', () => {
    expect(isSupportedDocument(null)).toBe(false);
  });
});

describe('extractJson', () => {
  it('parses plain JSON', () => {
    expect(extractJson('{"a":1}')).toEqual({ a: 1 });
  });

  it('parses JSON wrapped in a code fence', () => {
    expect(extractJson('```json\n{"a":1}\n```')).toEqual({ a: 1 });
  });

  it('pulls the JSON object out of surrounding prose', () => {
    expect(extractJson('Here you go: {"a":1} — hope that helps')).toEqual({ a: 1 });
  });

  it('throws a clear error when there is nothing parseable', () => {
    expect(() => extractJson('no json here')).toThrow();
  });
});
