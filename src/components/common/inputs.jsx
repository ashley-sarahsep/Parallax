/**
 * Shared text inputs. Parallax's context entry should feel like taking notes,
 * not filling out a CRM (spec §7 / builder context — Design Sensibility), so the
 * guidance lives in the placeholder and the label is a quiet caption above the
 * field rather than a bold form label. One place to restyle every input.
 */
const fieldBase =
  'w-full rounded-md border border-border bg-surface-card px-3 py-2 text-sm ' +
  'text-text-primary placeholder:text-text-muted transition-colors ' +
  'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';

export function Label({ children }) {
  if (!children) return null;
  return (
    <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-text-muted">
      {children}
    </span>
  );
}

export function TextInput({ label, className = '', ...rest }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input className={`${fieldBase} ${className}`} {...rest} />
    </label>
  );
}

export function TextArea({ label, rows = 3, className = '', ...rest }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <textarea rows={rows} className={`${fieldBase} resize-y ${className}`} {...rest} />
    </label>
  );
}

export function Select({ label, options = [], className = '', ...rest }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <select className={`${fieldBase} ${className}`} {...rest}>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}
