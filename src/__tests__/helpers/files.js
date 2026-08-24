// Load a fixture file from disk as a browser File, so tests can drive the same
// code paths the upload UI does (parseSpreadsheet, parseProductDocument).
//
// We use Node's File (node:buffer), not jsdom's — jsdom's File doesn't
// implement async .text() / .arrayBuffer(), which the parsers call.
import { readFileSync } from 'node:fs';
import { File } from 'node:buffer';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), '..', 'fixtures');

export function loadFixture(name) {
  const buf = readFileSync(join(FIXTURES, name));
  return new File([buf], name);
}

/** Build a File from an in-memory string (for generated fixtures like the
 *  large performance CSV we don't commit). */
export function fileFromString(name, contents) {
  return new File([contents], name);
}
