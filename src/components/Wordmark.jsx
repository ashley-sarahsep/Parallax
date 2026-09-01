/**
 * Wordmark — the Parallax identity. There's no separate logomark: the wordmark
 * carries it. The double "l" is stretched vertically and tinted the accent, so
 * the two rails rise above and drop below the rest of the word — like looking
 * between two verticals as your position shifts (the parallax idea).
 */
export default function Wordmark({ className = 'text-lg' }) {
  return (
    <span
      className={`font-body font-bold tracking-tight text-text-primary ${className}`}
      style={{ letterSpacing: '-0.02em' }}
      aria-label="Parallax"
    >
      Para
      <span
        aria-hidden
        style={{
          display: 'inline-block',
          transform: 'scaleY(1.85)',
          transformOrigin: 'center 42%',
          color: 'var(--accent)',
        }}
      >
        ll
      </span>
      ax
    </span>
  );
}
