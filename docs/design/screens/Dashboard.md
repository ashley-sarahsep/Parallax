# Dashboard

App shell + prospect list. Full height, no page scroll on the shell itself (main content area scrolls).

## Sidebar (shared across Dashboard, Quick Start, Product Setup, Prospect Detail)
- Fixed width 236px, `--bg` background, right border `--border-default`, padding 20px 16px.
- Top: wordmark (see README "Design concept" for the tall-rail "ll" markup), margin-bottom 28px.
- Nav: two items, "Dashboard" and "Product setup". Active item: `--accent-soft` background, `--accent-strong` text, weight 600, small filled `--accent` dot on the left; inactive item: plain text, `--text-secondary`, no dot (transparent placeholder keeps alignment).
- "Prospects" label: 11px, weight 700, uppercase, letter-spacing 0.08em, `--text-muted`.
- Prospect list: one row per prospect — a small colored dot (stage color, see tokens.css stage colors) + company name, 13.5px, `--text-secondary`.
- Bottom: "Settings" pinned via `flex:1` spacer above it, top border `--border-default`, 13.5px `--text-secondary`.

## Main content
Padding 40px 48px, scrollable.

**Header row:** "Prospects" title (24px, weight 700) left; "+ New prospect" primary button right (filled `--accent`, white text, 6px radius).

**"Up next" — featured card (asymmetric, not part of the grid below).**
- Label above: "Up next", 11px uppercase muted.
- Card: white, 1px `--border-default`, 12px radius, padding 28px 32px, `display:grid; grid-template-columns:1fr auto`.
- Left: company name (20px bold) + stage badge pill inline, then a serif (`--font-reading`) one-line summary below in `--text-secondary`, e.g. "Ops-heavy manufacturer drowning in manual reconciliation — fresh Series A means budget is likely there."
- Right, right-aligned: "Next call" label (12px muted) over a bold value "in 2 days" (22px, `--accent-strong`).
- This card is intentionally the only asymmetric/featured element on the page — it breaks the otherwise uniform rhythm to spotlight the most time-sensitive prospect.

**Stage filter rail** — NOT pill chips. A row of text labels separated by gaps, bottom border `--border-default`. Active item ("All") has a 2px bottom border in `--text-primary` and bold weight; each label shows a count in `--text-muted` next to it (e.g. "New Lead 1"). Wraps to a second line on narrow widths rather than clipping/scrolling.

**Prospect list — compact rows, not cards.** Grid per row: `1fr 160px 140px 140px` (name+dot / industry+size / stage pill / next-action text, right-aligned), 14px vertical padding, bottom hairline `--border-default` between rows (last row no border). Stage pill uses the oklch stage tokens (background 93% lightness / text ~38% lightness, same hue).

## Copy used (verbatim, can be replaced with real data)
Prospects: Acme Corp (Qualified), Brightline Health (Proposal), Cedar Logistics (Researching), Delacroix Fintech (New Lead), Fenwick Labs (Negotiation), Elmwood Retail (Closed Won).
