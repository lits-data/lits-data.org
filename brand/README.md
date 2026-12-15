# LiTS brand package

This package holds the logo, favicons, colors, fonts and brand guide for the LiTS website (lits-data.org). It is meant to be copied into the website repository and used by Claude Code as the design starting point.

## Contents

```
BRAND.md               Brand guide: name, character, logo rules, colors, type, motifs, content facts
CLAUDE.md              Instructions for Claude Code (copy into the website repository root, or merge)
logo/lockup/           Symbol + wordmark (SVG, text outlined, no fonts needed)
logo/symbol/           Symbol alone; *-small.svg for 32 px and below
favicon/               favicon.svg, favicon.ico (16/32/48), apple-touch-icon.png, icon-192/512.png, site.webmanifest
social/                og-image.png / .svg (1200×630), github-avatar-500.png
tokens/                tokens.css (CSS custom properties), tokens.json
fonts/                 IBM Plex Sans and Mono (woff2), fonts.css, license (SIL OFL 1.1)
preview/index.html     Quick visual check of the main files
```

## Getting started with Claude Code

1. Copy this folder into the website repository as `brand/`.
2. Copy `CLAUDE.md` to the repository root, or merge it into an existing one.
3. Ask Claude Code, for example: "Read brand/BRAND.md and set up the site's base layout, header and home page using brand/tokens/tokens.css and brand/fonts/fonts.css."

## HTML head snippet

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#1D5FA8">
<meta property="og:image" content="https://lits-data.org/og-image.png">
```

Copy the files from `favicon/` and `social/og-image.png` to the site's public root for these paths to work.
