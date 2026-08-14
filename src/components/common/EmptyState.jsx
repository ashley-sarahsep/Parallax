/**
 * EmptyState — a first-class screen, not a shrug.
 *
 * The builder's "unseen quality" principle: a blank screen when there's nothing
 * yet is a missed chance to orient the user. Every empty state names what this
 * space is for and offers the one action that fills it. Copy should be direct
 * and unfussy (see docs/envision-builder-context.md — Voice).
 */
export default function EmptyState({ title, description, action, icon = null }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      {icon && <div className="mb-4 text-text-muted">{icon}</div>}
      <h2 className="font-body text-lg font-semibold text-text-primary">{title}</h2>
      {description && (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
