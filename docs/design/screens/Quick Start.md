# Quick Start (onboarding)

Same sidebar as Dashboard (wordmark only, no nav items shown in this mock — add nav in production). Main area centers a single column, max-width 520px.

## Content
- Heading "Get set up" (24px bold) + one-line serif subhead in `--text-secondary`: "Four steps and you'll be generating briefs before your next call."
- A vertical checklist, 4 items, each row: circular indicator + label + helper text, separated by `--border-default` hairlines (no border after the last item).
  - **Done state**: indicator is a filled `--accent` circle with a small white checkmark (two short rotated lines). Label is `--text-muted` with a line-through (`text-decoration-color: --border-strong`, softer than the text itself). Helper text: "Done — Aug 30" style, `--text-muted`.
  - **Current/actionable state**: indicator is an empty circle with a 1.5px `--accent` border (no fill). Label is full-weight `--text-primary`. Helper text describes the action in `--text-secondary`.
  - **Not-yet-actionable state**: indicator is an empty circle with `--border-strong` border. Label and helper text both `--text-muted`.
- Steps used: "Tell us about your product" (done), "Pick a tone and sales framework" (done), "Add your first prospect" (current), "Generate your first brief" (not yet actionable).
- Primary button below the list: "Add a prospect" (filled `--accent`).

## Behavior note
This is meant to auto-check off as the user actually completes each step elsewhere in the app (product setup form, adding a prospect) — it's a progress reflection, not a form to fill in here.
