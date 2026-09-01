# Foundations — palette, type, components specimen

Not a real screen — a reference sheet. Everything here is captured as tokens in `tokens.css` plus the "Design tokens" and "Interactions & states" sections of the main README. This file lists what's specified, for cross-checking.

- Wordmark treatment (see README "Design concept" for the exact CSS).
- Surfaces, text, and border colors.
- Accent (canopy green) and its soft/strong variants.
- Dusk colors for warnings/errors specifically (not general UI).
- Seven pipeline stage colors (OKLCH, same lightness/chroma, hue rotates).
- Type: Inter for UI/chrome, Source Serif 4 for all generated/reading content — including italic for inferred content. Scale from 44px display down to 12px eyebrow labels.
- Spacing scale (4 → 64px) and radii (6px controls, 10px cards, full pill for badges/chips/filters).
- Buttons: primary (filled accent), secondary (outlined), ghost (text), destructive (filled error), disabled (flat muted).
- Inputs: default border, focus = accent border + soft accent outline ring; reading-content textareas use the serif font.
- Callouts: "Picture This" gradient treatment (see Reading View.md); a plain error callout (error-soft background, error-colored heading).
- Confirmed vs. inferred dot + italic pattern (see Reading View.md — used wherever generated content states a fact).
- Empty / loading / error states for cards: dashed border for empty, plain white card with inline blinking cursor for loading, error-soft card for error.
