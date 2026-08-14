/**
 * Button — the one button primitive. Three intents:
 *   primary   — the single most important action on a screen (accent fill)
 *   secondary — supporting actions (quiet outline)
 *   ghost     — low-emphasis / inline actions (no chrome until hover)
 *
 * Keeping this centralized means the whole app's interactive surface changes
 * from one place when the design evolves.
 */
const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium ' +
  'transition-colors duration-150 focus:outline-none focus-visible:ring-2 ' +
  'focus-visible:ring-accent/40 disabled:opacity-50 disabled:cursor-not-allowed';

const sizes = {
  sm: 'text-sm px-3 py-1.5',
  md: 'text-sm px-4 py-2',
  lg: 'text-base px-5 py-2.5',
};

const intents = {
  primary: 'bg-accent text-white hover:bg-accent-strong',
  secondary:
    'border border-border-strong bg-surface-card text-text-primary hover:bg-surface-bg',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-surface-bg',
};

export default function Button({
  intent = 'secondary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`${base} ${sizes[size]} ${intents[intent]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
