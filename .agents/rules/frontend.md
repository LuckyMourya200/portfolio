# Frontend & Styling Guidelines for Lucky Portfolio

These rules align with the live Apple-inspired light portfolio architecture documented in `AGENTS.md` and `README.md`.

## Architecture & Styling

- **Single-File UI & CSS**: Keep all portfolio UI inside `src/App.jsx` and all styles inside `src/styles.css` so every section shares consistent spacing, tokens, and visual rhythm.
- **Tokens Only**: Use semantic CSS custom properties (`--bg-primary`, `--bg-surface`, `--text-primary`, `--text-secondary`, `--accent-primary`, `--space-*`, `--radius-*`) instead of hardcoded magic numbers.
- **Typography & Performance**: Self-host `Reddit Sans` (`public/fonts/reddit-sans-latin.woff2`) with `font-display: swap` alongside the native system font stack—do not re-introduce render-blocking Google Fonts stylesheets.
- **Motion & Accessibility**: Use native CSS spring transitions (`--transition-spring`), instant `:active` scale feedback, `:focus-visible` outlines, native `IntersectionObserver` reveals, and `@media (prefers-reduced-motion: reduce)` support.
- **Local WebP Assets Only**: Keep all project imagery bundled locally under `src/assets/projects/` in `.webp` format with explicit `width` and `height`.
- **SEO & AI Discovery**: Preserve build-time prerendering (`scripts/prerender.mjs` + `src/entry-server.jsx`), inline production CSS, JSON-LD `@graph`, `public/llms.txt`, `public/llms-full.txt`, `public/.well-known/ard.json`, `public/robots.txt`, and `public/sitemap.xml`.

## Verification

- Run `npm run styles:check`, `npm run lint`, and `npm run build` before committing changes.
