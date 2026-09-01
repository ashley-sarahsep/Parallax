# Product Setup

Same sidebar, "Product setup" nav item active. Main content: single column, max-width 680px, centered, generous vertical gaps (32px) between fields — this should feel like note-taking, not a dense CRM form.

## Content, top to bottom
1. Heading "Product setup" (24px bold) + serif subhead: "Write like you're briefing a new teammate, not filling out a form. The more specific, the sharper your briefs."
2. **Document import affordance** — dashed `--border-strong` border, 10px radius, white background, padding 20px, flex row: a small square swatch placeholder (accent-soft background, stands in for an icon), "Drop in a doc" (14px bold) + helper text, and a "Choose file" secondary button on the right.
3. **"What does your product do?"** — label (14px bold) + textarea (4 rows), serif font (`--font-reading`) at 15px, placeholder text is itself guidance: "Explain it like you would to a smart friend outside the industry. What problem does it solve, and for whom?"
4. **"Who's it for?"** — label with a "+ Add another" link (accent color, right-aligned, for repeatable sections) + textarea, same serif treatment, placeholder: "e.g. Ops leaders at mid-market logistics companies drowning in manual reconciliation."
5. **"What makes you different?"** — textarea, placeholder: "The thing competitors can't easily copy."
6. **Tone picker** and **Sales framework picker**, side by side (two columns). Each is a vertical list of radio-card options: selected option has a 1.5px `--accent` border + `--accent-soft` background + bold text; unselected options are plain `--border-default` outlined rows with `--text-secondary` text.
   - Tone options: Direct & confident (selected), Warm & consultative, Technical & precise.
   - Framework options: MEDDIC (selected), Challenger, SPIN.
7. Footer actions: "Save" (filled `--accent` primary button) + "Cancel" (ghost/text button).

All free-text fields use the reading serif font, not the UI sans — this form is meant to read like notes, reinforcing the serif-for-content signature split.
