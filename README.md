# lits-data.org

Website of [LiTS](https://lits-data.org) (Lightweight Time Series), an open binary format for sensor and measurement data.

Built with [Astro](https://astro.build), [Svelte](https://svelte.dev), [Tailwind CSS](https://tailwindcss.com) and [shadcn-svelte](https://shadcn-svelte.com). It is deployed to GitHub Pages by `.github/workflows/deploy.yml` for every push to `main`.

## Structure

```text
brand/                  Brand package: guide (BRAND.md), logo, favicons, fonts and color tokens
public/                 Static files (favicons, og-image.png, CNAME, robots.txt)
src/components/home/    Sections of the landing page
src/lib/site.ts         Site metadata and links to the repositories and the specification
src/pages/              Landing page, imprint, privacy policy and 404 page
src/styles/global.css   Brand tokens mapped to the shadcn theme and Tailwind utilities
```

## Commands

| Command         | Action                                       |
| :-------------- | :------------------------------------------- |
| `bun install`   | Install dependencies                         |
| `bun dev`       | Start the dev server at `localhost:4321`     |
| `bun run build` | Build the site to `./dist/`                  |
| `bun preview`   | Preview the build locally                    |
| `bun run check` | Type-check Astro, Svelte and TypeScript code |
