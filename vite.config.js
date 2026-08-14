import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for Envision (Phase 1).
// No SSR — this is a client-only SPA that persists to IndexedDB and talks to
// the Claude API directly from the browser. See docs/envision-spec.md §9.1.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});
