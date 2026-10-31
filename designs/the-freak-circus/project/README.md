# The Freak Circus — design system

The visual language of thefreakcircus.help: a psychological-horror visual-novel fan site. One theme, **Night** — the site never switches to light.

## Content fundamentals

- Voice: theatrical, ominous, precise. We describe the circus like a ringmaster who knows too much — "where every character hides a secret" — but never invent game facts; released material stays separate from planned material.
- Character names (Pierrot, Harlequin, Jester, Doctor, Ticket Taker) are always highlighted links in `gold`, bold, never underlined.
- No emoji decoration anywhere. Horror atmosphere comes from art, glows and type, never from cute glyphs.
- Every fan artwork keeps its attribution line. Unofficial-fan-site disclaimers stay in the footer.

## Visual foundations

### Color — one palette, not two

The codebase carried two parallel palettes (Tailwind `circus-*` and CSS `--color-*`) with two golds and two reds. This system is the single source; migrate by this map:

| Old | Token |
| --- | --- |
| `--color-bg` | `bg` |
| `circus-black` / `circus-deep` | `bg-deep` |
| `--color-card` | `surface` |
| `--color-card-strong` | `surface-raised` |
| `circus-card` | `surface` |
| `--color-border` | `border` |
| `circus-border` | `border-strong` |
| `--color-text` / `circus-text` | `ink` / `ink-soft` |
| `--color-gold` / `circus-gold` | `gold` / `gold-deep` |
| `circus-gold-light` | `gold-soft` |
| `--color-crimson` / `circus-crimson` | `crimson` / `ember` for warm fills |
| `circus-red` | `blood` |
| `--color-violet`, `--color-rose` | `violet`, `rose` |

- Set body copy in `body` style, `ink-soft` on `bg` and `surface`.
- `gold` is the working accent: links, kickers, article subheads, focus rings. `violet` marks tags, filters and the supernatural glows. `crimson` is a warning signal only; `blood` never carries text.
- Buttons fill with the `gold → ember` gradient and take `on-accent` text. Nothing else uses that gradient except the home wordmark.

### Type — the serif is the brand voice

Four families, each with one job:

- **Display** (`display`, Cinzel Decorative): every H1 and section heading, in solid `ink` or `gold`. Gradient text is reserved for the home hero wordmark alone — inner pages never set gradient headings.
- **Body** (`body`, Crimson Text): all long-form reading. 1.8 line height.
- **UI** (`ui`, system sans): buttons, nav, controls. Sans appears at display size only in the home hero subtitle.
- **Meta** (`mono`, Courier Prime): kickers, character epithets, spec keys — uppercase, letter-spaced.

Cinzel Decorative ships 400 and 700 only; do not fake heavier weights. IM Fell English is loaded by the site but unused — remove it at implementation.

### Spacing, radius, layout

- Sections breathe at `space-12` (96px) block padding; cards pad with `space-5`.
- Content container: `min(1180px, 100% − 2rem)`; article measure stays ≈800px.
- Radius scale replaces the old 9/15/18/22px strays: buttons `radius-sm`, cards `radius-lg`, feature panels `radius-xl`, pills `radius-pill`.
- Elevation is glow and shadow, not drop borders: `card-rest` → hover `card-hover` with `translateY(-6px)`; interactive glows use `glow-gold`/`glow-purple`.

### Imagery

- Character art is official game art on `surface` cards; fan art sits in a `4/5` frame with `object-fit: contain` on `surface-inset`.
- Ad units get a labeled glass container (`border`, backdrop blur, "Sponsored" kicker in `mono`) so network creatives never read as site content.
- Motion is scarce: card lift 0.22–0.24s ease, one flicker/float loop on decorative marks, everything silenced under `prefers-reduced-motion`.

### Accessibility

- Every text token's usage note names its grounds; all named pairs hold WCAG 2.1 AA (4.5:1 body, 3:1 large/bold) on the Night theme.
- Focus is a solid 2px `gold` outline, offset 3px — visible on every surface.
- Hit targets: controls and pills keep a 44px min-height.

## Components

Static HTML previews styled by `tokens.css` (the page preloads it). The families below are the ones the site actually ships; build new pages from these.

- **Button** — primary (gradient CTA), secondary (glass), and the arrow-link row.
- **Card** — article card with the branded no-cover placeholder, and the sidebar spec card.
- **Tag** — blog tags and filter pills (default, hover, active).
- **PageHero** — the unified inner-page hero: mono kicker, display-serif title, serif lead.
