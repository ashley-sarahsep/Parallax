/**
 * Demo seeding — loads a fully populated Tracklight workspace into IndexedDB so
 * a shared link shows Parallax alive with no setup and no API key.
 *
 * Because Parallax is client-only (IndexedDB, no backend), we can't pre-fill a
 * server — we ship the seed and load it into each visitor's own browser. It runs
 * only in "demo mode" and only when the workspace is empty, so it never touches
 * a real user's data.
 *
 * Demo mode triggers (any of): a `?demo=1` URL param, a hostname containing
 * `git-demo` (the Vercel preview URL for the `demo` branch), or the VITE_DEMO
 * build flag. No server or dashboard config required.
 */
import { storage } from '../services/storage';
import { mdToHtml } from '../lib/markdown';
import { PRODUCT, PROSPECTS, OUTPUTS } from './seedData';

export function isDemoMode() {
  if (typeof window === 'undefined') return false;
  try {
    if (new URLSearchParams(window.location.search).has('demo')) return true;
    const host = window.location.hostname || '';
    if (host.includes('git-demo') || host.startsWith('demo.') || host.startsWith('demo-')) {
      return true;
    }
  } catch {
    /* location not available */
  }
  return import.meta.env?.VITE_DEMO === '1';
}

/** Write the full sample workspace. Assumes an empty DB. */
async function writeSeed() {
  const product = await storage.products.create(PRODUCT);

  for (const entry of PROSPECTS) {
    // Strip helper keys that aren't part of the prospect data model.
    const { outputs = [], companySizeLabel, ...prospectData } = entry;
    const prospect = await storage.prospects.create({
      ...prospectData,
      productId: product.id,
    });

    const byType = OUTPUTS[entry.companyName] || {};
    for (const type of outputs) {
      const md = byType[type];
      if (!md) continue;
      await storage.outputs.create({
        prospectId: prospect.id,
        type,
        version: 1,
        content: mdToHtml(md),
        editedContent: '',
        isEdited: false,
        // Keep the raw Markdown so the reading view can replay a simulated
        // "generating…" reveal the first time each output is opened in demo
        // mode — so it feels like the real product, not a static page.
        inputSnapshot: { seeded: true, demoMarkdown: md },
      });
    }
  }
}

// Dedupe concurrent callers (e.g. React StrictMode invoking the mount effect
// twice) so the empty-check can't race and seed the workspace twice.
let seedPromise = null;

/**
 * Seed the demo workspace if we're in demo mode and nothing exists yet.
 * Returns true if it seeded. Safe to call on every app load.
 */
export async function maybeSeedDemo() {
  if (!isDemoMode()) return false;
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    const existing = await storage.products.list();
    if (existing.length > 0) return false; // already populated — don't double-seed
    await writeSeed();
    return true;
  })();
  return seedPromise;
}

/** Wipe everything and re-seed — for the "Reset demo" control. */
export async function resetDemo() {
  await Promise.all(
    ['products', 'prospects', 'research', 'outputs', 'notes'].map((t) =>
      storage._db[t].clear(),
    ),
  );
  await writeSeed();
}
