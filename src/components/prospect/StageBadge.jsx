/**
 * StageBadge — a small pipeline-status marker for a prospect.
 *
 * Two shapes, one vocabulary of colour (see STAGE_COLORS):
 *  - variant="dot"  → just the coloured dot, for tight spots (sidebar rows).
 *  - variant="pill" → dot + label in a pale matching fill, for cards.
 *
 * Kept deliberately quiet: status should register at a glance, not compete
 * with the prospect's name.
 */
import { stageColor, stageLabel } from '../../lib/prospectOptions';

export default function StageBadge({ stage, variant = 'pill', className = '' }) {
  const color = stageColor(stage);
  const label = stageLabel(stage);

  if (variant === 'dot') {
    return (
      <span
        className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${color.dot} ${className}`}
        role="img"
        aria-label={`Stage: ${label}`}
        title={label}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${color.soft} ${color.text} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${color.dot}`} aria-hidden />
      {label}
    </span>
  );
}
