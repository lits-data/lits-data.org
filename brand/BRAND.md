# LiTS brand guide

LiTS (Lightweight Time Series) is an open, compact binary format for sensor and measurement data. It is small enough to be written by tiny microcontrollers and efficient enough to collect months of field data over slow networks.

This guide is the source of truth for the website's look. Values live in `tokens/tokens.css` (CSS custom properties) and `tokens/tokens.json`.

## Name

- Written **LiTS**: capital L, small i, capital T, capital S. Never "LITS", "Lits" or "LiTs".
- Spelled out: "Lightweight Time Series".
- In code, file names and URLs, use lowercase: `lits`, file extension `.lits`, media type `application/lits`.
- Website: lits-data.org. GitHub organization: lits-data.

## Character

| Attribute | Meaning |
|---|---|
| Lightweight | Small and minimal, with no overhead. This is the core promise. |
| Precise | Engineering-grade and lossless: a specification with test vectors. |
| Robust | Survives power loss and broken transmissions. |
| Open | Open standard, open source, vendor-neutral. |
| Practical | Made for real devices in the field, not for data centers. |

The tone is technical and trustworthy, but friendly and approachable. The site should feel like a well-designed open standard or developer tool, not a corporate product. LiTS is vendor-neutral: it must not look like a sub-brand of Libre Solar or A Labs.

## Logo

The symbol is a measured signal running into a microcontroller, where it is recorded. The signal is amber and the chip is Signal Blue. A transparent gap around the signal separates it from the chip.

| File | Use |
|---|---|
| `logo/lockup/lits-lockup.svg` | Default logo: site header and documentation on light backgrounds |
| `logo/lockup/lits-lockup-on-dark.svg` | Header and footer on Graphite or other dark backgrounds |
| `logo/lockup/lits-lockup-descriptor.svg` | Hero or about section: adds the line "Lightweight Time Series" |
| `logo/lockup/lits-lockup-descriptor-on-dark.svg` | The same, for dark backgrounds |
| `logo/lockup/lits-lockup-black.svg`, `-white.svg` | Single-color printing, embossing, monochrome contexts |
| `logo/symbol/lits-symbol.svg` | Symbol alone, larger than 32 px, on light backgrounds |
| `logo/symbol/lits-symbol-small.svg` | Symbol alone at 32 px and below (thicker signal line) |
| `logo/symbol/lits-symbol-on-dark.svg`, `-on-dark-small.svg` | Symbol alone on dark backgrounds |
| `logo/symbol/lits-symbol-black.svg`, `-white.svg` | Single-color symbol |
| `logo/symbol/lits-symbol-tile.svg` | Symbol in a blue rounded square (avatar, app icon) |

Rules:

- **Gap:** the gap around the signal is transparent (an SVG mask), so it shows whatever is behind the logo. Don't put the logo on busy images; use a plain area.
- **Clear space:** keep at least ¼ of the symbol's height free on every side.
- **Minimum size:** 24 px high for the lockup. Below that, use the symbol alone; at 32 px and below, use the `-small` version.
- **Don't change it:** keep the colors and shapes as they are. Don't rotate, add effects or set the wordmark in another font.
- **Wordmark:** in the lockups the wordmark is outlined IBM Plex Sans SemiBold, so the files need no fonts installed. In running text, "LiTS" is ordinary text.

## Color

| Token | Hex | Use |
|---|---|---|
| Signal Blue `--color-brand-signal-blue` | #1D5FA8 | Primary: links, buttons, the chip in the logo, chart series 1 |
| Deep Blue `--color-brand-deep-blue` | #123E70 | Hover and active states, emphasis on light backgrounds |
| Amber `--color-brand-amber` | #E69F00 | Accent: the signal in the logo, highlights, chart series 2. Use sparingly. |
| Graphite `--color-neutral-graphite` | #16191D | Body text, dark sections, code blocks |
| Slate `--color-neutral-slate` | #5A6470 | Secondary text, captions, labels |
| Mist `--color-neutral-mist` | #D5DBE2 | Borders, rules, chart grid lines |
| Paper `--color-neutral-paper` | #F6F7F9 | Section and card backgrounds |
| White | #FFFFFF | Page background |

Contrast:

- Amber is not a text color on white, because it fails WCAG contrast. On Graphite, amber text is fine (for example code highlights or a URL).
- White on Signal Blue passes for buttons.
- Slate on white passes for body-size secondary text.

The page should be mostly white and Paper with Graphite text. Blue is for interaction and amber for a few accents, so it doesn't look like a wall of blue.

### Charts (benchmarks, documentation)

Use the series colors in order: Signal Blue, Amber, Sky #56B4E9, Bluish Green #009E73, Reddish Purple #CC79A7. They are based on the Okabe–Ito palette, which stays distinguishable for the common forms of color blindness.

- Use Mist for grid lines and Slate for axes and labels.
- Above five series, add direct labels or different line styles rather than more colors.
- Don't use red and green to mean good and bad.

## Typography

- **IBM Plex Sans** (400, 500, 600) for headings and text.
- **IBM Plex Mono** (400, 500) for code, data, file names, media types, numbers in tables and small uppercase labels.
- Both are self-hosted from `fonts/` (`fonts/fonts.css` holds the `@font-face` rules, licensed under SIL OFL 1.1). They can also be loaded from Google Fonts.

Suggested scale:

| Element | Font, weight, size and spacing |
|---|---|
| Display | Plex Sans 600, 56 px or more, letter-spacing −0.02em, line-height 1.05 |
| H1 | Plex Sans 600, 40 px, −0.01em |
| H2 | Plex Sans 600, 28 px |
| H3 | Plex Sans 600, 20 px |
| Body | Plex Sans 400, 17 px, line-height 1.6 |
| Small | Plex Sans 400, 14 px |
| Eyebrow label | Plex Mono 400, 13 px, uppercase, letter-spacing 0.08em, Slate |
| Code | Plex Mono 400, 14 px, Graphite background (#16191D), light text (#E6EAEE) |

## Shapes and visual motifs

- Corner radii are 4, 8, 12 and 16 px. Cards use 12–16 px, buttons and inputs 8 px.
- Spacing follows an 8 px grid (tokens `--space-1` … `--space-9`).
- Motifs that come from the format:
  - **Independent blocks:** a row of tiles, each with its own checksum. One broken block is drawn as an empty dashed outline, never in red.
  - **Deltas:** a signal reduced to its changes.
  - **The trace:** the irregular signal line from the logo.
- Draw these as simple, flat diagrams in Signal Blue, Mist and Amber.
- Avoid generic clichés (cloud plus chart, zip icon, database cylinder), gradients, glows, stock photos, and anything that suggests lossy compression or a commercial product.

## Content facts (from the design brief)

Use these for website copy. Check the figures against the current specification and benchmarks before publishing.

- **What it is:** a specification (an Internet-Draft, aimed at the IETF) for storing time series: timestamps with values such as temperature, energy, current or vibration.
- **Implementations:** a Rust reference implementation with tools, and a C encoder for microcontrollers (a module for the Zephyr RTOS).
- **Use case:** devices in the field (sensors, meters, battery systems, IoT nodes) record data. The data is collected over radio networks (LoRa, NB-IoT, BLE) or stored in flash memory, for example as training data for machine learning (edge AI).
- **How it works:**
  - **Only what changes is stored:** the difference to the previous value (delta), and the change of the time interval (delta-of-delta).
  - **Repetitions are counted** (run-length encoding).
  - **Small changes are packed tightly:** groups of 8 small differences are packed bit by bit.
  - **Independent blocks:** data is split into blocks (for example 256 bytes, one radio message or flash page), each with a checksum. If something breaks, only one block is lost.
- **Result** (benchmark in lits-rs, `benchmark/results/results.md`): median 15 % of the size of raw float values across 20 sensor and meter datasets. Smaller than deflate on most of them (17 of 20, typically about 1.5×) and often close to xz, which compresses a whole dataset at once. The Zephyr encoder needs about 3 KB of flash and 328 bytes of RAM for its state, plus the block buffer and 16 bytes per channel.
