# Button

The only three interactive link/button shapes on the site. The consumer supplies the label, href and (for primary) whether the action is the page's main conversion.

- **Primary** — the gold→ember gradient fill with `on-accent` text. At most one per view; it is always "Play here now" or an equivalent top-level conversion.
- **Secondary** — glass button (`on-dark-glass` on a dark translucent fill, hairline border). Pairs beside primary for lower-commitment actions.
- **Text link** — serif arrow links (`gold` on rest, `gold-soft` on hover). Used inside cards and related-guide lists; never for form controls.

All three keep a 44px+ hit height and the shared `radius-sm` (the old 9px). Hover lifts 2px; focus is the 2px `gold` outline offset 3px. Labels are sentence case without trailing punctuation; the arrow (→ / ↓) is part of the label text.
