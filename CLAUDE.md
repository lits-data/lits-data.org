# LiTS website: instructions for Claude Code

This repository holds the website for LiTS (Lightweight Time Series), an open binary format for sensor and measurement data on microcontrollers. The site lives at lits-data.org and is built with Astro, Svelte, Tailwind CSS and shadcn-svelte. See @AGENTS.md for Astro development notes.

The site is a single landing page (`src/pages/index.astro`) plus the legal pages (`imprint.md`, `privacy.md`). Links and texts shared between pages are in `src/lib/site.ts`. The formal specification is the Internet-Draft in the lits-spec repository, published at https://lits-data.github.io/lits-spec/.

## Before any design work

- Read `brand/BRAND.md`. It is the source of truth for name spelling, logo use, colors, type and tone.
- Use the values in `brand/tokens/tokens.css` (CSS custom properties). Don't hard-code new colors, and don't add colors outside the palette. `src/styles/global.css` maps the tokens to the shadcn theme variables and to Tailwind utilities (`bg-paper`, `text-slate`, `border-mist`, `bg-amber`, …).
- Fonts are loaded from `brand/fonts/fonts.css` (self-hosted IBM Plex Sans and Mono).
- Use the logo files in `brand/logo/` as they are. Don't redraw, recolor or rebuild the logo in CSS.
  - Header on light: `logo/lockup/lits-lockup.svg`.
  - Header on dark: `logo/lockup/lits-lockup-on-dark.svg`.
- Favicons and social images are copied from `brand/favicon/` and `brand/social/` to `public/`.

## Design rules

- The look should be like an open standard or developer tool: calm, precise, mostly white and Paper (#F6F7F9) with Graphite (#16191D) text.
- Signal Blue (#1D5FA8) is for links, buttons and focus.
- Amber (#E69F00) is a small accent. Never use it as text on white.
- Spell the name "LiTS" in text. Use `lits`, `.lits` and `application/lits` in code.
- No gradients, glows, stock photos, emoji or generic cloud/database/zip imagery.
- Diagrams use the block, delta and trace motifs from `BRAND.md`.
- Charts use the five series colors in order.
- Accessibility:
  - Text contrast of at least 4.5:1.
  - Real `<button>` and `<a>` elements.
  - Visible focus styles.
  - Pages that work at 360 px width.
- Don't invent figures or claims. Use the content facts in `BRAND.md` and check them against the specification and the benchmark in lits-rs. Where a number or text is missing, leave a visible `[TODO: …]` placeholder.
- LiTS is vendor-neutral: no credits to Libre Solar or A Labs on the page (the imprint names the operator).
