# Frontend & Styling Guidelines for Lucky Portfolio

These rules align with the live Apple-inspired light portfolio architecture documented in `AGENTS.md` and `README.md`.

## Styling & Design System

- **Tokens Only (`src/styles/tokens.css` & `src/styles/global.css`)**: Use semantic CSS custom properties (`--bg-primary`, `--bg-surface`, `--text-primary`, `--text-secondary`, `--accent-primary`, `--space-*`, `--radius-*`) instead of hardcoded magic numbers.
- **Light Apple-Inspired Editorial Aesthetic**: Preserve the clean light palette, generous whitespace, translucent sticky glass navbar (`backdrop-filter: blur(20px)`), and zero raw emojis in copy.
- **Typography**: Use the native system font stack (`system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif`)—do not re-introduce external Google Fonts `<link>` tags that hurt LCP.
- **Motion & Accessibility**: Use native CSS spring transitions (`--transition-spring`), instant `:active { transform: scale(0.97); }` feedback, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` support. Do not add heavy animation dependencies like `framer-motion` unless explicitly requested.
- **Local WebP Assets Only**: Keep all imagery bundled locally under `src/assets/` in `.webp` format with zero external thumbnail hotlinks.

## React 19 & Verification

- Keep components modular under `src/sections/` and `src/components/common/` with semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), single `<h1>`, unique `id` attributes, and `aria-label` on icon buttons.
- Use native `IntersectionObserver` (no extra observer libraries).
- Run `npm run styles:check`, `npm run lint`, and `npm run build` before committing changes.
