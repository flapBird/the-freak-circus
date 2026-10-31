# Card

Two card containers: the **article card** (blog, updates, related guides) and the **spec card** (sticky sidebar facts like the itch.io listing).

The consumer supplies tags, title, summary, date/reading time — or the spec key/value pairs.

- Article card: `radius-lg`, `surface-raised→#0d0c13` gradient fill, hairline `border`, `card-rest` shadow. Hover lifts 6px, border warms to violet, shadow deepens to `card-hover`.
- **Covers are never empty black wells.** Without an image, the cover renders the branded placeholder: `surface-inset` ground, a violet glow top-left, a blood-red glow bottom-right, and one oversized Cinzel Decorative glyph in `gold-deep` at 80% opacity. With an image, `object-fit: cover` on the `16/10` well.
- Spec card: `surface` fill; the heading is `card-label`-style mono uppercase; rows separate with hairlines; keys are `muted` mono, values `ink` serif.
- Card titles are UI sans bold (they are links first); summaries are serif `muted`. Tag rows sit above the title.
