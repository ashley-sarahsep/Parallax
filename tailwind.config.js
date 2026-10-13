/**
 * Tailwind is configured to read from the design token layer in
 * src/styles/tokens.css rather than hardcoding values here. Components use
 * semantic class names (bg-surface-card, text-secondary, etc.) and the actual
 * colors/spacing resolve through CSS custom properties — so the whole visual
 * identity can be re-skinned by editing tokens.css alone, without touching
 * component code. See docs/parallax-spec.md §9.7.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          bg: 'var(--surface-bg)',
          card: 'var(--surface-card)',
          elevated: 'var(--surface-elevated)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        border: {
          DEFAULT: 'var(--border-default)',
          strong: 'var(--border-strong)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
          strong: 'var(--accent-strong)',
        },
        // Dusk — warnings & gentle cautions only (never decorative).
        warning: {
          DEFAULT: 'var(--warning)',
          soft: 'var(--warning-soft)',
          border: 'var(--warning-border)',
        },
      },
      fontFamily: {
        // Body font for all UI chrome; reading font for generated narrative.
        body: 'var(--font-body)',
        reading: 'var(--font-reading)',
      },
      spacing: {
        xs: 'var(--space-xs)',
        sm: 'var(--space-sm)',
        md: 'var(--space-md)',
        lg: 'var(--space-lg)',
        xl: 'var(--space-xl)',
        '2xl': 'var(--space-2xl)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      maxWidth: {
        // Comfortable reading measure for generated outputs (~680px).
        reading: 'var(--reading-width)',
      },
    },
  },
  plugins: [],
};
