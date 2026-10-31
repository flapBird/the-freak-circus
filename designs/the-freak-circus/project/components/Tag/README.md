# Tag

Two pill families: **filter pills** (gallery/catalog navigation, aria-current marks the active filter) and **tags** (article metadata, non-navigational until part of a tag index).

The consumer supplies the label and, for filters, the `aria-current` state.

- Filter pill: 44px hit height, `radius-pill`, `surface` fill, hairline `border`, `muted` UI text. Hover: text to `ink`, border to `violet`. Active: `violet-deep` fill, white text, `#ac84e5` border.
- Tag: 30px chip, violet wash (`rgba(154,103,255,.11)`), `tag-text` label. Tags never appear as the only signal of state — they are metadata.
- Both are sentence case as written by the source (character names keep their capitalization).
