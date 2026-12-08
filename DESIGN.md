# DESIGN.md: Rose Hobart

How rosehobart.joekarlsson.com looks, written for agents. Every value below is read from the code and names its file. This repo has no `DECISIONS.md` yet; if one is added, it outranks this file.

## 1. Overview

A 1936 Art Deco movie palace: a black house, gold leaf, red velvet curtains and one marquee face (`src/styles/base.css`, header comment). The film plays on a framed screen between two velvet tabs that draw back when it starts; beside it sits the projection booth, a panel of brass-and-black controls for gel, speed, music and film damage.

It is not a modern video player skin, not neon, and not a glow-heavy "cinema" theme: nothing glows, the velvet is a photograph (never a CSS gradient), and the only ornament is a gold double rule (`base.css`).

## 2. Colors

Tokens in `:root`, `src/styles/base.css`. The site is dark only (`color-scheme: only dark`, plus `<meta name="color-scheme" content="only dark">` and `darkreader-lock` in `src/layouts/Base.astro`).

| Name | Hex | Role | Source |
|---|---|---|---|
| `--color-house` | `#0b0907` | Page background (the dark house), dialogs, button hover fill, browser theme color | `base.css`, `Base.astro` (`theme-color`) |
| `--color-booth` | `#17120d` | Button and select fill, status note background | `base.css` |
| `--color-ink` | `#f1e8d4` | Body text, nav links, swatch borders, link hover | `base.css` |
| `--color-gold` | `#dcb75e` | Headings, links, rules, button borders, pressed buttons, focus ring, sliders, current tab and nav | `base.css` |
| `--color-on-gold` | `#0b0907` | Text on a gold fill (pressed button, skip link) | `base.css` |
| `--color-screen` | `#000000` | The screen, and the house in theater and full-screen modes | `base.css` |
| `--color-backdrop` | `#000000cc` | Dim behind the keyboard-shortcuts dialog; the only see-through color | `base.css` |

**Gels** (the projector's color filters, after Roscolux swatches a 1930s booth would carry; `src/theater/effects.ts`, `GELS`):

| Gel | Hex |
|---|---|
| No gel | `#ffffff` (shown as an empty frame with a slash) |
| Cornell blue | `#3048d8` |
| Pink | `#ff6fae` |
| Amber | `#ffb347` |
| Green | `#4fb36a` |
| Red | `#d0213a` |
| Your own (color input default) | `#7a3fd0` (`src/pages/index.astro`) |

The gels color the film only (through the WebGL shader in `src/theater/shaders.ts`), never the page. Each swatch button's background is set to its gel from `data-color` in `src/theater/stage.ts`.

Accent rationing: gold is the only accent and it carries all structure (headings, rules, borders, links, focus). Red appears only in the velvet photograph (`public/textures/velvet.webp`); the film supplies every other color.

## 3. Typography

Two self-hosted fonts, both SIL OFL, preloaded in `Base.astro`, `font-display: swap` (`base.css`):

- **Limelight** (`/fonts/limelight-latin.woff2`, 400): the marquee face. Fallback `'Futura', serif`.
- **Jost** (`/fonts/jost-latin.woff2`, variable 400-600): all text. Fallback `'Futura', 'Century Gothic', sans-serif`.

Scale tokens (`base.css`): `--text-sm 1rem`, `--text-md 1.125rem`, `--text-lg 1.375rem`, `--text-xl 2rem`, `--text-marquee clamp(2.25rem, 7vw, 4.5rem)`.

| Role | Font | Size | Weight | Line height | Where used |
|---|---|---|---|---|---|
| Marquee title | Limelight, ALL CAPS | `clamp(2.25rem, 7vw, 4.5rem)` | 400 | 1 | "ROSE HOBART" in the header |
| Page heading `h1` | Limelight, gold | 2rem | 400 | 1.15 | Statements and 404 pages (the film page's `h1` is visually hidden) |
| Section heading `h2` | Limelight, gold | 1.375rem | 400 | 1.15 | Booth controls (Age, Gel, Glitch, Speed, Music), about sections |
| Body | Jost | 1.125rem | 400 | 1.6 | `body` |
| Small text | Jost | 1rem | 400 | 1.6 | Marquee credit, footer, notes, buttons, captions |
| Share heading | Jost, ink | 1rem | 600 | 1.6 | Footer "Share this page" |
| Now playing title | Jost, gold | 1.125rem | 500 | 1.6 | Record player, truncated with an ellipsis |

Numbers that change (time, slider values) use `font-variant-numeric: tabular-nums` (`src/styles/theater.css`). Prose is capped at `--measure: 65ch`.

## 4. Layout

Spacing scale (`base.css`): `--space-1 .25rem`, `--space-2 .5rem`, `--space-3 1rem`, `--space-4 1.5rem`, `--space-5 2rem`, `--space-6 3rem`, `--space-7 4rem`. Side gutter `--gutter: max(1rem, env(safe-area-inset-left))`.

- **Header and footer:** max 1280 px, centered, gold double rule under the header and over the footer (`base.css`).
- **Film page:** max 1440 px (`.theater-page` in `theater.css`). The screen keeps the film's ratio, `--screen-ratio: 496 / 360`, with a 12 px velvet tab on each side on phones.
- **Stage:** the screen, its transport bar and the booth of controls, in one of three layouts (see Responsive behavior).
- **Statements page:** a single 65ch column (`.prose`).

## 5. Responsive behavior

One breakpoint, 960 px, set in `src/styles/theater.css:348` (`max-width: 959px`) and `:361` (`min-width: 960px`). There are no container queries and no JS width checks.

- **Under 960 px (phones, tablets):** one column. The screen sticks to the top, capped at 42dvh tall (`max-width: min(100%, calc(42dvh * 496 / 360))`, `theater.css:350`), and the booth scrolls under it. The Theater button is hidden, since this already is that layout. The header (`base.css:151`) is a wrapping flex row, so the nav drops under the marquee title when it runs out of room; it never becomes a menu. Button rows, tabs, swatches and share links all `flex-wrap`.
- **960 px and up, default:** the screen sticks in view on the left; the booth is a 400 px column on the right (`--booth-width`, `theater.css:16`) that scrolls on its own, so every slider can be watched as it moves. The screen width is the smaller of what fits the window height with the play bar showing and what fits beside the booth (`theater.css:375`).
- **960 px and up, theater (`html.theater`):** the film spreads across the page on black, edge to edge, sized by the window height (`min(calc((100dvh - 17rem) * 496 / 360), 100vw)`); the booth moves below it, max 720 px.
- **Full screen (`html.immersive`, any width, `theater.css:418`):** the film fills the display at its ratio above the transport bar, letterboxed on the screen black; header, footer and booth are hidden; the booth opens as a drawer from the right, `min(440px, 100%)` wide. The page itself stops scrolling (`overflow: hidden`).
- **Phone (390 px) and 320 px:** checked headless at both widths on the film page and the Statements page (2026-12-08): nothing scrolls sideways. At 320 px the screen is still capped by the 42dvh rule and the sliders fill the column.
- **Wide (2560 px):** the film page stops at 1440 px (`.theater-page`, `theater.css:9`) and the header and footer at 1280 px (`base.css:160`, `:215`), centered on the house color. In theater mode the film's width is limited by the window's height. No sideways scroll at 1440 or 2560 px.
- **Touch:** every control takes a tap anywhere in at least 44 × 44 px on touch screens; desktop is drawn and laid out exactly as before (Joe, 2026-12-08). `.button`, the booth tabs, the transport selects and the record select are 44 px tall everywhere (`base.css:272`, `theater.css:150`, `:299`). The smaller controls keep their drawn size and get the rest from `(pointer: coarse)` rules (`base.css:344`, `theater.css:502`): `.button.small` (40 px), the gel swatches (40 × 40) and the footer share links and "Copy link" (34 px tall, "X" 9 px wide) carry a centred `::before` hit box of `max(100%, 44px)`; the custom gel, an input with no `::before`, grows to 44 px behind a 2 px clear border with a -2 px margin and paints its 1 px ink ring where the 40 px swatch was; sliders are 44 px tall with -6 px block margins, so the track does not move. The one visible change on touch: share-link rows sit 16 px apart instead of 4, so their hit boxes don't overlap. `e2e/tap-targets.spec.ts` taps the edges of each 44 px square on the phone projects. Hover styles still apply everywhere; there are no `(hover: hover)` rules.
- **Canvas scaling:** the WebGL canvas is sized by a `ResizeObserver` on its own box, using `devicePixelContentBoxSize` when the browser has it, with the device pixel ratio capped at 2 (`MAX_PIXEL_RATIO`, `src/theater/stage.ts:28`, `:132`). The screen box keeps the film's 496 / 360 ratio with `aspect-ratio` (`theater.css:72`), so the film is never stretched.

## 6. Shapes and depth

- **Radius:** `--radius: 3px` on buttons, selects and swatches (`base.css`). Everything else is square.
- **Rule:** `--rule: 4px double var(--color-gold)`, the one ornament: under the header, over the footer, around the screen, under the tab row, around the dialog, on the full-screen drawer's left edge.
- **Borders:** 1 px gold on buttons and the record select; 1 px ink on gel swatches; 4 px gold left border on the status note.
- **Shadows:** none. Nothing glows.

## 7. Components

### Buttons

| Variant | Rest | Hover | Pressed | Keyboard focus | Disabled |
|---|---|---|---|---|---|
| `.button` | `--color-booth` fill, 1 px gold border, ink text, 3 px radius, 44 px min height | Fill `--color-house`, text gold | `aria-pressed="true"` (selected preset, Theater on): gold fill, `--color-on-gold` text; `:active` not styled | 3 px gold outline, 3 px offset | not styled |
| `.button.small` (speed detents, record prev/next) | Same, 40 px min height, tighter padding | Same | Same | Same | not styled |
| `.link-button` ("Copy link") | Looks like a gold underlined link | Ink | not styled | Same ring | not styled |
| Gel swatch | 40×40, filled with the gel, 1 px ink border, 3 px radius; "No gel" is the booth color with a diagonal ink slash | not styled | Selected: 3 px gold outline, 2 px offset | 3 px gold ring | n/a |
| Custom gel (`input type=color`) | Same 40×40 swatch | not styled | Active (a custom color is in use): gold outline | Ring | n/a |

### Links and navigation

| Variant | Rest | Hover | Pressed | Keyboard focus | Disabled |
|---|---|---|---|---|---|
| Inline link | Gold, underlined (0.2em offset) | Ink | not styled | 3 px gold ring | n/a |
| Header nav | Ink, no underline | Gold (the site's gold/ink link swap, reversed because nav rests in ink) | not styled | Ring | n/a |
| Header nav, current page | Gold, underlined | Unchanged | | Ring | |
| Marquee (home link) | Gold Limelight caps, ink credit line | not styled | not styled | Ring | n/a |
| Skip link | Off screen | | | Drops in at top left: gold fill, `--color-on-gold` text | |
| Booth tab | Ink, no border | not styled | Selected: gold, underlined (0.35em offset) | Ring | n/a |

### Inputs

| Variant | Rest | Hover | Focus | Disabled |
|---|---|---|---|---|
| Range slider | Full width, 32 px min height, native, `accent-color` gold; label left, value right above it | Native | 3 px gold ring | not styled |
| Master slider (Age, Glitch, Speed) | Same, label is a Limelight `h2`, value in gold | Native | Ring | not styled |
| Record select | Booth fill, 1 px gold border, 3 px radius, 44 px min height | not styled | Ring | not styled |
| Radio | Native, 20×20, gold accent | Native | Ring | Native |

### Screen and transport

| Part | Look | Source |
|---|---|---|
| Screen | Black, gold double rule around it (no rule in theater and full screen); poster image until the WebGL canvas has a frame; click to play | `theater.css`, `index.astro` |
| Curtains | Velvet photo tabs either side; the right one mirrored so both hang from the middle; squeeze to 55% width toward the walls while playing | `.curtain` in `theater.css` |
| Transport | Play (min 6em), scrub slider, time `0:00 / 18:44` (tabular), Controls (full screen only), Theater, Full screen | `index.astro` |
| No WebGL | Canvas hidden; the plain `<video>` shows instead | `.stage.no-webgl` |
| Status note | Booth fill, 4 px gold left border, 1rem text (for example the reduced-motion notice) | `.note[role='status']` |
| Keyboard shortcuts dialog | House fill, gold double rule, max 28rem, keys in gold on a two-column list, `#000c` backdrop | `dialog` in `theater.css` |

## 8. Motion

| What | Duration | Easing | Source |
|---|---|---|---|
| Curtains draw back on play, close on pause | 1.4 s | `cubic-bezier(0.3, 0, 0.2, 1)` | `.curtain` in `theater.css` |
| Transport fades out when idle in full screen | 0.4 s | default | `.transport`; idle after 3 s (`IDLE_MS` in `src/theater/stage.ts`), never while a keyboard user has focus |
| Film effects (grain, flicker, gate weave, dust, signal tear, block corruption) | per frame | n/a | `shaders.ts`, `effects.ts` |

Safety limits on the film effects (WCAG 2.3.1, `README.md`, `effects.ts`): flicker never swings brightness more than 15% (`MAX_FLICKER_SWING = 0.15`); signal tears come at most twice a second.

Reduced motion (`prefers-reduced-motion: reduce`): every CSS transition and animation is off (`base.css`), and presets start with the motion effects (grain, flicker, weave, dust, tears, blocks) switched off, with a note saying so and that the sliders can turn them up (`applyPreset` in `effects.ts`, `stage.ts`). Nothing else animates on the page.

## 9. Do's and don'ts

There is no `DECISIONS.md`; these come from the code's own comments.

- **Do** keep the Art Deco palace: black house, gold leaf, red velvet, one marquee face; ALL CAPS marquee type and ornamental double rules are allowed (`base.css`).
- **Don't** draw velvet with a CSS gradient; it comes from the photograph (`base.css`).
- **Don't** make anything glow: no shadows, no neon, no text glow (`base.css`).
- **Do** keep gold as the only UI accent; color belongs to the film and the gels.
- **Do** keep flicker under a 15% brightness swing and tears at two a second or fewer (`README.md`, WCAG 2.3.1).
- **Don't** hide the transport from a keyboard user in full screen (`stage.ts`, `wake`).
- **Do** keep the film in view while the sliders move: the booth scrolls, the screen sticks (`theater.css`).
- **Don't** add inline styles or third-party assets: the CSP allows only this site's styles, fonts and media, plus Plausible (`Base.astro`).

## 10. Example prompts

1. "Add a 'Sepia' gel to the Rose Hobart booth: one entry in `GELS` in `src/theater/effects.ts` with a hex picked like the Roscolux swatches (around `#a0662b`); the swatch is the same 40×40 button with a 1 px `#f1e8d4` border and 3 px radius, gold 3 px outline when selected. Don't touch page colors."
2. "Add a 'Credits' section to the Statements page: a Limelight `h2` in gold `#dcb75e` at 1.375rem, Jost 1.125rem body at line height 1.6 inside the 65ch `.prose` column, links gold and underlined that turn `#f1e8d4` on hover."
3. "Add a 'Loop' button to the transport bar: a `.button` (booth `#17120d` fill, 1 px gold border, 3 px radius, 44 px tall) that toggles `aria-pressed`, turning gold with `#0b0907` text when on; it must wrap with the other transport buttons on a phone."

## 11. Known gaps

- No `DECISIONS.md`, so there are no dated verdicts; the don'ts above are the code's own rules.
- Pressed (`:active`) and disabled states are not styled for buttons, selects or sliders.
- Hover is not styled on the booth tabs, gel swatches or the record select.
- `.byline` on the Statements page has no style of its own (it renders as a plain paragraph).
- Line heights other than body (1.6), headings (1.15) and the marquee (1) are inherited, not set.
- The curtain draw is the one decorative animation; its 1.4 s duration is longer than the site's other motion and has no recorded verdict.
