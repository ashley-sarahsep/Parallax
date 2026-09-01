/**
 * StageBadge — a small pipeline-status marker for a prospect.
 *
 * Two shapes, one vocabulary of colour (the day-arc stage spectrum in
 * tokens.css, referenced via stageColor()):
 *  - variant="dot"  → just the coloured dot, for tight spots (sidebar rows).
 *  - variant="pill" → dot + label in a pale matching fill, for cards.
 *
 * Colours come through CSS custom properties, so the whole spectrum re-tunes
 * from the token layer. Kept quiet: status registers at a glance without
 * competing with the prospect's name.
 */
import { stageColor, stageLabel } from '../../lib/prospectOptions';

export default function StageBadge({ stage, variant = 'pill', className = '' }) {
  const color = stageColor(stage);
  const label = stageLabel(stage);

  if (variant === 'dot') {
    return (
      <span
        className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${className}`}
        style={{ backgroundColor: color.fg }}
        role="img"
        aria-label={`Stage: ${label}`}
        title={label}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}
      style={{ backgroundColor: color.bg, color: color.fg }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: color.fg }}
        aria-hidden
      />
      {label}
    </span>
  );
}
