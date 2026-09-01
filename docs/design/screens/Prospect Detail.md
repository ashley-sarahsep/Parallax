# Prospect Detail

Same sidebar, with the active prospect highlighted in the prospect list (accent-soft background, accent-strong text, like the active nav state).

## Header (top of main content, not scrolling with the tabs below in a real build — sticky is reasonable)
- Company name (24px bold) + one-line meta below in `--text-secondary` 13px: "Manufacturing · 400 employees · acmecorp.com".
- Right-aligned: a stage selector control — white pill, `--border-strong` border, colored dot + stage name (bold) + a small down-caret, click to open a stage picker (dropdown not detailed in the mock).
- Tabs below: "Context" and "Outputs", 28px gap, bottom border `--border-default`; active tab has a 2px `--accent` bottom border and full-weight `--text-primary`; inactive tab is `--text-secondary` with no bottom border.

## Outputs tab (the tab shown in the mock)
Max-width 720px.

**Outputs list** — five rows stacked with no gap between them, forming one continuous card (first row's top corners rounded 10px, last row's bottom corners rounded, middle rows square, each row bottom-bordered except handled by the next row's top border overlapping — simplest implementation: one container with `--border-default` dividers between rows). Each row: output name (15px bold) + status line below (`--text-secondary` 12.5px: "Generated Aug 29 · 4 min read", or `--text-muted`: "Not generated yet"). Right side: "Open →" link (`--accent-strong`, bold) for generated outputs, or "Generate →" (`--accent`, bold) for ungenerated ones.
- Outputs, in order: Prospect Brief (generated), Demo Talking Points (generated), Demo Script (not generated), Follow-up One-Pager (not generated), Discovery Questions (generated).

**Research enrichment panel** — below the outputs list, 32px gap. Section label "Research enrichment" (uppercase, muted). Each finding is a white card, `--border-default`, 10px radius, padding 16px, flex row: the finding text (14px) + source line below (12px muted, e.g. "Source: TechCrunch") on the left; two buttons on the right — "Accept" (filled `--accent`, small) and "Dismiss" (outlined `--border-default`, muted text).
- Findings used: "Acme raised a $12M Series A in June, led by Northbrook Ventures." (Source: TechCrunch); "Their VP Ops posted about reconciliation pain on LinkedIn last month." (Source: LinkedIn).

## Context tab
Not built in the mock — should hold an editable company profile (the fields from Product Setup's pattern, but scoped to this one prospect) plus the same Research Enrichment panel style shown above, since accept/dismiss findings naturally belongs to the "context" a rep is building, not just the outputs list.
