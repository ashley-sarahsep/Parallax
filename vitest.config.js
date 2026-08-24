import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Vitest config for the offline (📦) test suite — the tests that need no API
// key: parsing, import mapping, storage/IndexedDB, and component smoke tests.
// See docs/TESTING.md and the test-automation spec for the intent.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/__tests__/setup.js'],
    // Fixtures and setup aren't test files themselves.
    include: ['src/**/*.{test,spec}.{js,jsx}'],
    css: false,
  },
});
