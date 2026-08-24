// Global test setup for the offline suite.
//
// - fake-indexeddb/auto installs an in-memory IndexedDB so storage.js (Dexie)
//   works in jsdom without a browser.
// - jest-dom adds DOM matchers (toBeInTheDocument, etc.).
// - Between tests we wipe the Dexie database so each test starts clean.
import 'fake-indexeddb/auto';
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { storage } from '../services/storage';

afterEach(async () => {
  // Component tests run in jsdom; parsing tests run in the node environment
  // (SheetJS misreads an arrayBuffer under jsdom). Only unmount React trees
  // when there's a DOM to unmount.
  if (typeof document !== 'undefined') {
    const { cleanup } = await import('@testing-library/react');
    cleanup();
  }
  // Clear every table so IndexedDB state never leaks between tests.
  await Promise.all(
    ['products', 'prospects', 'research', 'outputs', 'notes'].map((t) =>
      storage._db[t].clear(),
    ),
  );
});
