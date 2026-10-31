# PageHero

The unified inner-page heading: a full-width hero band (PageHero) and the in-section variant (kicker + display H2). Both replace the old bold-sans gradient H1.

The consumer supplies the kicker, title and lead copy.

- Hero band: `surface-hero` ground with a violet radial glow at 80% 0, hairline bottom border, centered text. Padding 60/48px.
- Order is always **mono kicker → display title → serif lead**. The kicker is `gold`, uppercase, 0.18em tracking; the title is `display-title` Cinzel Decorative in solid `ink` (never gradient, never sans); the lead is `body-lead` serif in `muted`, max 720px.
- Section headings reuse the same stack left-aligned: kicker, then `display-section` in `gold` — the section voice the home page already uses, now everywhere.
- On locale routes the copy comes from the locale files; the zh edition may keep translated headings but always in the same type styles.
