import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for Parallax (Phase 1).
// No SSR — this is a client-only SPA that persists to IndexedDB and talks to
// the Claude API directly from the browser. See docs/parallax-spec.md §9.1.
export default defineConfig({
  // Base path for assets. '/' on Vercel and locally; set to '/Parallax/' by the
  // GitHub Pages build (VITE_BASE) so a project-site sub-path resolves.
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});
