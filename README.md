# rivario.com

Source for [rivario.com](https://rivario.com), the personal site of YongHun Byun: a single page about the work, built with Next.js and served by GitHub Pages.

## Development

Requires Node 24 (the version CI builds with).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm run lint
```

The page lives in `src/components/Portfolio.tsx`; `<head>` metadata, analytics and fonts are in `src/app/layout.tsx`. Styles are plain CSS in `src/app/` (`tokens.css`, `base.css`, `globals.css`), with Tailwind v4 loaded underneath.

## Deployment

`next.config.ts` sets `output: 'export'`, so the build is static HTML in `./out`. GitHub Actions (`.github/workflows/deploy.yml`) builds every pull request and every push to `main`. Only a push to `main` deploys to GitHub Pages.
