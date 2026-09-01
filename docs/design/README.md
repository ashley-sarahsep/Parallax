# Handoff: Parallax Visual Identity & Screens

## Overview
Visual identity and six core screens for Parallax, a sales-enablement tool that generates prospect-specific documents (Prospect Brief, Demo Talking Points, Demo Script, Follow-up One-Pager, Discovery Questions). Design goal: warm, editorial, "craft and care" — explicitly not another default-Tailwind AI-wrapper look.

## About the Design Files
The `screens/` folder contains **written design specs in Markdown** (layout, components, states, copy) rather than raw HTML — meant to be read directly, no HTML/CSS parsing required. They describe design references built and reviewed in a design tool; recreate them as React components using Tailwind + the token layer below, following the codebase's existing component patterns.

## Fidelity
**High-fidelity.** Colors, type, spacing, and copy are final. Recreate pixel-for-pixel where reasonable; use judgment on responsive behavior, which wasn't in scope (screens are designed at a ~1440px desktop app width, not mobile-responsive).

## Design concept
"Parallax" = the way something looks different when your position shifts. The signature visual move lives in the wordmark itself: the double "l" is stretched vertically (`transform: scaleY(1.85); transform-origin: center 42%`) and tinted the accent green, so the two rails rise above and drop below the rest of the word, roughly centered on the line — like looking between two verticals as your position shifts. There is no separate logomark/icon; the wordmark carries the whole identity.

```css
/* Wordmark markup pattern, any size */
.wordmark { font-family: var(--font-ui); font-weight: 700; letter-spacing: -0.02em; color: var(--text-primary); }
.wordmark .rails { display: inline-block; transform: scaleY(1.85); transform-origin: center 42%; color: var(--accent); }
```
```html
<div class="wordmark">Para<span class="rails">ll</span>ax</div>
```

## Design tokens
See `tokens.css` — drop-in for `src/styles/tokens.css`. Summary:

**Surfaces & text**
- bg `#F5F6F2`, card `#FFFFFF`
- text primary `#1C201A`, secondary `#656B5C`, muted `#999D8C`
- border default `#E3E4D7`, strong `#D0D2C0`

**Accent — canopy green.** The single confident accent, used for primary buttons, active nav/tab states, links, and the "confirmed" indicator dot. Not the old clay/terracotta — shifted toward the green of sunlit leaves per the latest direction.
- accent `#3E6B45`, strong `#2C4F32`, soft `#E8EFE1`

**Sunlight** `#E3A83E` / soft `#FBF0D9` — documented as an optional, very sparing highlight (e.g. a future "just generated" glow). Not used in the current six screens; skip it unless a real case comes up rather than sprinkling it in.

**Dusk — warnings & errors only.** The old clay/terracotta warmth was repurposed here rather than discarded — sunset, not sunrise.
- error `#A34A2A` / soft `#FBEEE6` / border `#EAC7B2`
- warning `#B8790B` / soft `#FCF0DC` / border `#EFD9A6`

**Stage pipeline colors (7 stages).** Same OKLCH lightness/chroma, hue rotates — a functional spectrum, not a second brand color. Loosely follows the arc of a day: dawn gold (New Lead) → canopy green (Qualified) → dusk violet (Negotiation). Exact values in `tokens.css`.

**Type**
- UI/chrome: **Inter** (system-ui fallback) — nav, labels, buttons, form fields.
- Reading/generated content: **Source Serif 4** — every generated document renders in this serif. This split is deliberate and should never blur (don't use Inter for document body copy, or serif for chrome).
- Inferred/hedged content in reading views: same serif, *italic*, secondary text color (`#656B5C`) — never color alone as the confirmed/inferred signal, always pair with italic + a hollow vs. filled dot.

**Spacing/radii:** 4/8/12/16/24/32/48/64px scale. Radius 6px for controls, 10px for cards, full pill for badges/chips/filters. No radius-16 bubble look.

**Shadows:** near-none. `0 1px 2px rgba(28,32,26,.04)` and `0 4px 12px rgba(28,32,26,.06)` only, on the rare elevated surface (e.g. a dropdown). No drop-shadow stacking.

## Screens
All in `screens/`. Sidebar (236px, prospect list with stage-colored dots, Settings pinned bottom) repeats across Dashboard, Quick Start, Product Setup, and Prospect Detail — build it as one shared shell component.

1. **Foundations.html** — not a real screen; the palette/type/component specimen sheet. Reference for exact values and states (buttons, inputs, callouts, empty/loading/error states, confirmed-vs-inferred).
2. **Dashboard.html** — App shell + prospect list. Deliberately not a uniform card grid: one "Up next" prospect (nearest call) gets a wide featured treatment with a serif one-line summary; the rest render as compact table-like rows (dot, name, industry, stage pill, next action) under a text-tab stage filter rail (not chip pills) with counts.
3. **Quick Start.html** — Onboarding checklist, self-checking as setup completes (green check for done, empty ring for pending, muted styling for not-yet-actionable steps).
4. **Product Setup.html** — Long-form "note-taking, not CRM" form: open textareas with guidance in placeholders, a document-drop affordance, tone picker and sales-framework picker as radio-card lists.
5. **Prospect Detail.html** — Header (company, stage selector) over Context/Outputs tabs. Shown: Outputs tab — list of the five output types (generated ones show date/read-time and "Open", ungenerated show "Generate") plus a Research Enrichment panel with accept/dismiss finding cards.
6. **Reading View.html** — The signature surface, for a generated document. Editorial two-column layout: a narrow (160px) left margin column carries the "60-second scan" facts and the confirmed (filled dot) / inferred (hollow dot, italic) markers; the wide right column is the serif reading content, ~680px measure, 1.7 line-height. The "Picture This" callout breaks out of the column as a full-width soft-gradient band — the one moment on the page allowed to feel special. A live-generating state shows a blinking accent-colored cursor block at the end of in-progress text.

## Interactions & states
- Buttons: primary (filled accent), secondary (outlined), ghost (text-only), destructive (filled error), disabled (flat muted, no hover).
- Inputs: default border, focus = accent border + soft accent outline ring.
- Stage badges/filters: pill for badges on cards/rows; underlined text tab (not pill) for the dashboard filter rail.
- Confirmed vs inferred: filled accent dot + regular serif for confirmed; hollow muted-outline dot + italic secondary-color serif for inferred. Always both cues together, never color alone.
- Loading/generating: inline blinking cursor block (`--accent`) at the end of the last generated line, no spinner.
- Error: soft error-tinted card with a bold error-colored heading and calm secondary body text — never a plain alert red.

## Assets
No logo/icon file — the identity is the offset-echo wordmark, rendered in code (two stacked text nodes, one offset + soft-tinted). No external image assets used; a "drop in a document" affordance on Product Setup is a placeholder control, not an illustration.

## Files
- `tokens.css` — CSS custom properties, ready to drop into `src/styles/tokens.css`.
- `screens/Foundations.md`, `Dashboard.md`, `Quick Start.md`, `Product Setup.md`, `Prospect Detail.md`, `Reading View.md` — written descriptions of layout, components, states, and copy for each screen described above.
