# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal portfolio site for rivario.com: a single-page Next.js 15 (App Router, React 19, TypeScript) site exported as static HTML and served by GitHub Pages. The page is deliberately a short, one-column document about real work (topic.bz at Exporum), not a template-style portfolio.

## Commands

```bash
npm run dev     # dev server with Turbopack, http://localhost:3000
npm run build   # static export to ./out (this is what CI deploys)
npm run lint    # next lint (next/core-web-vitals + next/typescript)
npm run export:bookmarks  # snapshot Markly bookmarks into src/data + public/bookmarks/thumbs
```

There is no test suite. `npm run build` is the check that matters: CI runs `npm ci && npm run build` on Node 24 for every PR and push to `main`.

## Deployment

`.github/workflows/deploy.yml` builds on PRs and pushes to `main`; only a push to `main` uploads `./out` and deploys to GitHub Pages. Pushing to `main` publishes the live site.

`next.config.ts` sets `output: 'export'`, `trailingSlash: true` and `images.unoptimized: true`. Anything requiring a server (API routes, middleware, SSR, `next/image` optimization, dynamic routes without `generateStaticParams`) will break the export.

## Structure

- `src/app/layout.tsx` — Google Analytics (gtag, loaded with `next/script` `afterInteractive` at the end of `<body>`) and the Google Fonts link (Host Grotesk, Atkinson Hyperlegible Mono) in `<head>`; fonts load via `<link>`, not `next/font`. Canonical, Open Graph and Twitter tags come from the `metadata` export (`metadataBase` is https://rivario.com), never from raw `<meta>`/`<link>` tags, or they duplicate Next's. A page that sets `openGraph` replaces the layout's object, so new pages spread `sharedOpenGraph` from `src/app/shared-metadata.ts` and set their own `alternates.canonical` and `openGraph.url`.
- `src/app/page.tsx` — renders `<Portfolio />` (`src/components/Portfolio.tsx`): intro (a statement, then a `php artisan about` facts block), topic.bz, laravelrocks, Open source, About (with the portrait), Contact.
- `src/app/bookmarks/page.tsx` — `/bookmarks/`, rendered at build time from `src/data/bookmarks.json`.
- `src/components/SiteNav.tsx` — shared nav and the dark-mode toggle. Section links are `/#topicbz`, `/#laravelrocks`, `/#about` (Contact has no nav link); on the home page they smooth-scroll via `scrollToSection`. `SiteFooter.tsx` is the shared footer.
- `public/` — portrait images and `public/work/*.jpg` topic.bz and laravelrocks screenshots.

## Bookmarks data

`scripts/export-markly.mjs` reads a local Markly SQLite database (sibling project, default `../../project/markly/server/data/markly.db`, override with `--db`/`MARKLY_DB`) with `node:sqlite`, read-only. It exports every bookmark of one user (`--email` when the DB has several users), including private ones, and copies ready screenshots from `<DATA_DIR>/thumbnails/` to `public/bookmarks/thumbs/`, clearing that folder first. `src/data/bookmarks.json` and the thumbs are committed generated output: regenerate them rather than editing by hand. Use absolute `/bookmarks/thumbs/...` image paths; relative paths only resolve on the root page.

## Styling

Tailwind v4 is imported, but the page is styled with plain semantic CSS classes (`.doc`, `.intro`, `.block`, `.shots`, `.contact`, …) rather than utility classes. CSS is layered:

- `tokens.css` — `@theme static` design tokens (type scale, colors, fonts, radii) plus `:root` spacing/z-index/gutter variables. The token defaults are the **dark** ("graphite") palette.
- `base.css` — imported into `layer(base)`: resets, heading/paragraph defaults, and the `[data-slot]` image treatment (duotone filter on images placed inside a `data-slot` wrapper, e.g. the portrait).
- `globals.css` — overrides colors to the light ("paper") palette under `:root:not(.dark)`, defines the `dark` custom variant, and holds all component classes.

Theme: `SiteNav.tsx` toggles the `dark` class on `<html>` and persists it in `localStorage.theme`, falling back to `prefers-color-scheme`. Light mode is the CSS default when `.dark` is absent.

## Design notes

The `/* Hallmark · … */` comments at the top of `globals.css` record the design decisions from the Hallmark design skill (what was cut, reworded, or waived, and why). Read them before changing layout or copy; they explain choices that would otherwise look like omissions (no skill chips, no stack credit in the footer, plain section labels, a 40rem text measure with wider screenshots). `.hallmark/` and `.omc/` are local tool state and are gitignored.
