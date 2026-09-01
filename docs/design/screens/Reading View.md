# Reading View — the signature surface

Full-bleed, no sidebar. A slim 56px top bar only: back breadcrumb ("← Acme Corp / Prospect Brief") left, "Copy" (outlined) and "Export" (filled dark, `--text-primary` background) buttons right.

Content column: max-width 880px, centered, top padding 96px (clears the fixed top bar) to 100px bottom.

## Layout: editorial two-column, not a single centered column
Recurring grid: `grid-template-columns: 160px 1fr; gap: 32px`. Left (160px) = a margin/annotation rail; right = the serif reading content. This repeats per section, not just once at the top — it's the core structural idea of the page.

## Masthead
Single column (no margin rail here): eyebrow "Prospect Brief" (accent-strong, uppercase, 12.5px) → big serif title "Acme Corp" (36px, weight 600) → a short 64×2px `--accent` rule (intentionally short/offset, not full width — echoes the "shift" concept) → meta line "Generated Aug 29 · Manufacturing · 400 employees" (`--text-muted`, 13px).

## "Where they are" section
- Left rail: "60-sec scan" label (11px uppercase muted) + 3 short bold serif phrases (13.5px, `--accent-strong`) — the facts a rep needs in ten seconds, living beside the prose instead of boxed above it.
- Right column: section header "Where they are" (13px, uppercase, bold, bottom-bordered) then 2–3 serif paragraphs (17px/1.7). Each paragraph is preceded by a small dot marker at its own left, vertically aligned to the first line:
  - **Confirmed fact**: filled `--accent` dot, regular (non-italic) serif text, full `--text-primary` color.
  - **Inferred/hedged fact**: hollow dot (1.5px `--text-muted` border, no fill), *italic* serif text, `--text-secondary` color.
  - Always both cues together — never rely on color alone to signal confirmed vs. inferred.

## "Picture This" — the one moment allowed to feel special
Breaks out of the 160px/1fr grid entirely — full content width, soft two-tone gradient background (`--bg`-adjacent sage tones, see tokens), 10px radius, generous padding (32px 40px). Eyebrow "Picture this" in a warm dark-green tone, then one vivid serif paragraph (19px/1.7) painting a concrete before/after. This is the one section that should feel crafted rather than templated — do not reuse this treatment elsewhere.

## "What to lead with" section
Same left-rail-plus-content pattern as "Where they are" (rail label here: "Lead with"), same confirmed/inferred dot treatment.

## Generating / streaming state
Right column only (rail left empty), a bordered white card: eyebrow "<Document name> — generating" then serif body text ending in a blinking cursor — a small solid `--accent`-colored block (`display:inline-block; width:7px; height:16px`) sitting inline at the end of the last generated line. No spinner, no percentage.
