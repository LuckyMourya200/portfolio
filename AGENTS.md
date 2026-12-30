# Portfolio Project Architecture & Memory

This document serves as the persistent architectural knowledge base and code-review reference for human developers and AI coding agents working on Lucky Mourya's Portfolio repository.

---

## 1. Project Overview

- **Owner**: Lucky Mourya (Full Stack & React Native Developer)
- **App Type**: Single-Page Application (SPA) Portfolio Website
- **Tech Stack**:
  - **Framework**: React 19 + Vite 8
  - **Analytics**: `@vercel/analytics`
  - **Styling**: Vanilla CSS with CSS custom keyframe animations and media query responsiveness
  - **Formatters / Linters**: ESLint 9 (Flat Config), Prettier 3
  - **Icons & Media**: Inline SVG vectors and WebP images

---

## 2. Architecture

The application follows a **Modular Section-Based Architecture**:

- `src/App.jsx` acts as the single page root container, composing modular sections stacked vertically with thin divider lines (`SectionDivider`).
- Each major area of the website is organized into its own feature folder inside `src/sections/` (Hero, About, Experience, Projects, Contact).
- Shared, atomic controls (like buttons, social icon bars, and navigation links) live in `src/components/common/`.
- Site-wide layout structures live in `src/components/layout/`.
- Media assets are organized logically under `src/assets/images/` and `src/assets/projects/`.

---

## 3. Directory Structure

```
portfolio/
├── .agents/                    # Agent skills, rules, and configuration
├── public/                     # Public static files (manifest, sitemap, robots, llms.txt, llms-full.txt, og-card.png, favicon.ico, icon-512.png, IndexNow key, Resume PDF)
├── scripts/
│   ├── find-unused-styles.js   # Custom Node.js script for checking unused CSS classes
│   ├── generate-brand-assets.mjs # One-time generator for og-card.png, favicon.ico, and icon-512.png
│   └── prerender.mjs           # Zero-dependency Vite 8 + React 19 build-time prerender & hero preload injector
├── src/
│   ├── assets/
│   │   ├── images/             # Profile & general imagery (profile.webp)
│   │   └── projects/           # Local bundled WebP assets (slayd.webp, oaysis.webp, poppygrid.webp, this-or-that.webp, codewords.webp)
│   ├── components/
│   │   ├── common/             # Reusable UI widgets & standalone controls
│   │   │   ├── Navbar.jsx
│   │   │   ├── navbar.css
│   │   │   ├── ScheduleButton.jsx
│   │   │   ├── SocialMediaIcons.jsx
│   │   │   ├── WhatsAppButton.jsx
│   │   │   └── whatsapp.css
│   │   └── layout/             # Layout wrappers & site footer
│   │       ├── Footer.jsx
│   │       ├── SectionWrapper.jsx
│   │       └── sectionWrapper.css
│   ├── sections/               # Modular page sections
│   │   ├── about/
│   │   │   ├── AboutSection.jsx
│   │   │   └── aboutme.css
│   │   ├── contact/
│   │   │   └── ContactUsSection.jsx
│   │   ├── experience/
│   │   │   ├── Experience.jsx
│   │   │   └── experience.css
│   │   ├── faq/
│   │   │   ├── FaqSection.jsx
│   │   │   └── faq.css
│   │   ├── hero/
│   │   │   ├── Header.jsx
│   │   │   ├── Home.css
│   │   │   └── Home.jsx
│   │   └── projects/
│   │       ├── ProjectsSection.jsx
│   │       └── footersection.css
│   ├── styles/                 # Global design tokens & base styles
│   │   ├── global.css
│   │   └── tokens.css
│   ├── App.jsx                 # Main entry component assembling page sections
│   ├── entry-server.jsx        # React 19 renderToString SSR entry for build-time prerendering
│   └── main.jsx                # DOM root hydration (hydrateRoot with createRoot dev fallback)
├── eslint.config.js
├── package.json
├── vercel.json                 # Edge cache headers, strict CSP/security headers, cleanUrls
└── vite.config.js
```

---

## 4. File Responsibilities

### Core & Entry

- **`src/main.jsx`**
  - _Responsibility_: Renders `<App />` into the DOM root using React `StrictMode`.
- **`src/App.jsx`**
  - _Responsibility_: Assembles page sections in vertical order (`Navbar`, `Home`, `ProjectsSection`, `Experience`, `AboutSection`, `ContactUsSection`, `Footer`, floating `WhatsAppButton`, and Vercel `Analytics`).

### Common Components (`src/components/common/`)

- **`src/components/common/Navbar.jsx`**
  - _Responsibility_: Renders sticky translucent top navigation menu items, mobile drawer, smooth-scroll triggers, and `/Lucky_Mourya_Resume.pdf` download button.
- **`src/components/common/SocialMediaIcons.jsx`**
  - _Responsibility_: Renders social link icons (LinkedIn, Upwork, GitHub, X/Twitter, Instagram). Supports custom prefix IDs for analytics tracking.
- **`src/components/common/ScheduleButton.jsx`**
  - _Responsibility_: CTA button redirecting to Calendly meeting schedule URL (`https://calendly.com/luckymourya9000/30min`).
- **`src/components/common/WhatsAppButton.jsx`**
  - _Responsibility_: Floating WhatsApp CTA button pinned to bottom-right of viewport.

### Layout (`src/components/layout/`)

- **`src/components/layout/Footer.jsx`**
  - _Responsibility_: Page footer showing brand overview, navigation links, social icons, contact email (`luckymourya634@gmail.com`), and copyright details.
- **`src/components/layout/SectionWrapper.jsx`**
  - _Responsibility_: Unified `1200px` max-width section container wrapper.

### Hero Section (`src/sections/hero/`)

- **`src/sections/hero/Home.jsx`**
  - _Responsibility_: Top section wrapper rendering `Header`.
- **`src/sections/hero/Header.jsx`**
  - _Responsibility_: Main hero banner presenting name, title, description, profile photo, social icons, and email CTA (`luckymourya634@gmail.com`).
- **`src/sections/hero/Home.css`**
  - _Responsibility_: Layout, typography, responsive media queries, and button styles for Hero.

### About Section (`src/sections/about/`)

- **`src/sections/about/AboutSection.jsx`**
  - _Responsibility_: Renders bio text column alongside a 2x2 grid of service cards with native `IntersectionObserver` reveal animations.
- **`src/sections/about/aboutme.css`**
  - _Responsibility_: Grid styles, card hover effects, card reveal animations, and responsive rules for About section.

### Experience Section (`src/sections/experience/`)

- **`src/sections/experience/Experience.jsx`**
  - _Responsibility_: Interactive timeline presenting work history (Slayd Tech, Acumensa Technologies, Lazy Trunk) and verified Anthropic credentials.
- **`src/sections/experience/experience.css`**
  - _Responsibility_: Timeline marker graphics, vertical line styling, and item entry transition rules.

### Projects & Contact Section (`src/sections/projects/` & `src/sections/contact/`)

- **`src/sections/projects/ProjectsSection.jsx`**
  - _Responsibility_: Portfolio project showcase with category filtering (`All`, `Commerce & Social`, `Multiplayer Games`), metrics cards, local WebP thumbnails, bullet points, and live store links. Tracks project view events via Vercel Analytics.
- **`src/sections/projects/footersection.css`**
  - _Responsibility_: Card grid styles, category filter button styles, contact section layout, and footer styling.
- **`src/sections/contact/ContactUsSection.jsx`**
  - _Responsibility_: Contact section inviting collaboration and embedding `ScheduleButton`.

---

## 5. Component Relationships

```
App
├── header
│   └── Navbar (components/common/Navbar)
├── main
│   ├── Home (sections/hero/Home)
│   │   └── Header (sections/hero/Header)
│   │       ├── SectionWrapper (components/layout/SectionWrapper)
│   │       └── SocialMediaIcons (components/common/SocialMediaIcons)
│   ├── ProjectsSection (sections/projects/ProjectsSection)
│   │   └── SectionWrapper
│   ├── Experience (sections/experience/Experience)
│   │   └── SectionWrapper
│   ├── AboutSection (sections/about/AboutSection)
│   │   └── SectionWrapper
│   └── ContactUsSection (sections/contact/ContactUsSection)
│       ├── SectionWrapper
│       └── ScheduleButton (components/common/ScheduleButton)
├── Footer (components/layout/Footer)
│   └── SocialMediaIcons (components/common/SocialMediaIcons)
├── WhatsAppButton (components/common/WhatsAppButton)
└── Analytics (@vercel/analytics/react)
```

---

## 6. Asset Organization

All static media assets live in `src/assets/`:

- **`src/assets/images/`**: General site images (e.g., `profile.webp`).
- **`src/assets/projects/`**: Local bundled project thumbnails (`slayd.webp`, `oaysis.webp`, `poppygrid.webp`, `this-or-that.webp`, `codewords.webp`).
- **`public/`**: Favicons, `manifest.json`, `robots.txt`, `sitemap.xml`, and open-graph metadata (`profile-og.webp`).

---

## 7. Styling Architecture

- Written in **Vanilla CSS** backed by design tokens (`src/styles/tokens.css`, `src/styles/global.css`) with scoped semantic class naming (`hero-section`, `projects-grid`, `exp-timeline`, `service-card`, `footer-root`).
- Responsive breakpoints are maintained per section:
  - Small mobile: `max-width: 600px`
  - Mobile / tablet: `max-width: 768px`
  - Tablet / laptop: `max-width: 992px`

---

## 8. Data & Configuration

- **Data Models**: Inline constant arrays (`experiences`, `projects`, `services`, `categories`) defined in section components.
- **Formattings**: Standardized JS module syntax (`type: "module"` in `package.json`).

---

## 9. Refactor History

- **2026-08-10 Refactor**:
  - Reorganized unstructured top-level component folders (`header/`, `aboutme/`, `experience/`, `project/`, `whatsapp/`) into clean `src/components/common/`, `src/components/layout/`, and `src/sections/` folders.
  - Consolidated project images under `src/assets/projects/` and profile imagery under `src/assets/images/`.
  - Added custom `npm run styles:check` script (`scripts/find-unused-styles.js`) to audit unused CSS rules across the project.
  - Fully populated `AGENTS.md` with persistent architectural knowledge.

---

## 10. Code Review Rules

1. **Pure Structural Consistency**: Never alter business logic, UI design, spacing, colors, fonts, or component APIs during an architectural/reorganization task.
2. **Style Checks**: Always run `npm run styles:check` before finalizing CSS edits to prevent unused class leakage.
3. **ESLint Cleanliness**: Maintain zero ESLint errors or warnings (`npm run lint`).
4. **No Barrel Abstraction Bloat**: Do not add unnecessary `index.js` re-export files unless requested.
5. **Keep AGENTS.md Updated**: Update this file whenever new sections, components, or major folder structures are introduced or modified.

---

## 11. Instructions for Future AI Agents

- Read `AGENTS.md` before making architectural or structural edits.
- When creating new sections, place them in `src/sections/<section-name>/` along with their corresponding CSS file.
- When adding reusable UI buttons, modals, or controls, place them in `src/components/common/`.
- Ensure all relative import paths to assets and section stylesheets are updated correctly after file movements.
- Validate changes by running `npm run styles:check`, `npm run lint`, and `npm run build`.

---

## 12. Forensic Design Audit Summary (2026-08-10)

A comprehensive design audit evaluated the portfolio against Apple Design principles (`apple-design` skill):

- **Core Verdict**: The codebase relies on ad-hoc CSS magic numbers, 7 distinct shades of orange, 8 body text grays, 6 border radii, broken mobile navigation (hidden menu without drawer), un-imported `Inter` font in Experience section causing system fallbacks, fragile `.offset { margin-left: 30%; }` text layout hacks in Hero, raw emojis in project cards, and un-coordinated container widths (`1440px`, `1412px`, `1200px`, `932px`, `860px`).
- **Apple-Design Score**: Overall **3/10**. Key gaps include lack of spring physics, zero translucent materials/`backdrop-filter`, missing `@media (prefers-reduced-motion)` support, and lack of optical typography tracking.
- **Action Plan**: Future redesign must establish a unified token system (`:root`), unified typography stack, responsive translucent top navigation with mobile sheet, cohesive dark/light material depth, spring-based micro-interactions, and professional engineering showcase cards without raw emojis.

---

## 13. Redesign Implementation Roadmap (2026-08-10)

The finalized design direction transforms the portfolio into a premium, Apple-inspired experience that positions the owner as a Principal/Senior Engineer. It mandates a shift from noisy "vibe coding" to extreme restraint, optical alignment, typography-driven hierarchy, and physical motion.

**Key Technical & Design Constraints:**

1. **Tokens Over Magic Numbers**: ALL styling must use a new `:root` CSS variable system (`tokens.css`) defining exact color, spacing (8px grid), and radius semantics.
2. **Typography**: Adopt `system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif`. Use negative tracking (`-0.03em`) on display headers and precise line heights.
3. **Motion**: Implement instant pointer-down scale (`transform: scale(0.97)`). Use interruptible cubic-bezier transitions (`0.4s cubic-bezier(0.16, 1, 0.3, 1)`) mimicking critically damped springs. Provide global `@media (prefers-reduced-motion: reduce)` support.
4. **Layout**: Consolidate sections into a unified `SectionWrapper` with a consistent `1200px` max-width. Fix the broken mobile navigation by implementing a translucent sticky top bar with a fluid mobile drawer.
5. **Projects Presentation**: Remove raw emojis from text. Use editorial layouts with unified 4:3 image aspect ratios on subtle `--bg-surface` cards. Move Projects higher in the page hierarchy (below Hero).
6. **No Breakage**: Vercel `@vercel/analytics` `onClick` handlers and all specific `id` attributes must remain perfectly intact.

**Implementation Phases:**

- **Phase 1 (Foundation)**: Create `styles/tokens.css` and `styles/global.css`.
- **Phase 2 (Layout)**: Build new sticky `Navbar.jsx` with mobile sheet and `SectionWrapper.jsx`.
- **Phase 3 (Hero & Typography)**: Refactor Hero to remove fragile `margin-left: 30%` hack.
- **Phase 4 (Projects)**: Redesign project cards into premium technical case studies.
- **Phase 5 (Experience & About)**: Clean up timelines and competency grids.

## 14. Final Architecture (2026-08-10 Redesign)

The application now utilizes a global `SectionWrapper` constraint for consistent maximum width (`1200px`) and centered alignment.
The root layout in `App.jsx` cleanly composes:

- `Navbar` (Sticky, translucent, with mobile drawer)
- `Home` (Hero section)
- `ProjectsSection` (Elevated in priority, editorial grid)
- `Experience`
- `AboutSection`
- `ContactUsSection`
- `Footer`

## 15. Design System

- **Typography**: A unified native font stack (`system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif`) is defined in `styles/tokens.css` and applied in `styles/global.css`. Negative tracking (`-0.03em`) is used on display headers.
- **Colors**: Defined in `styles/tokens.css` as semantic variables (`--bg-primary`, `--bg-surface`, `--text-primary`, `--text-secondary`, `--border-subtle`, `--accent-primary`).
- **Spacing**: An 8px linear grid is mapped to variables (`--space-1` through `--space-32`).
- **Radius**: Apple-style continuous corners (squircles) approximated via `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-full`.
- **Shadows**: Soft, multi-layered diffusion shadows (`--shadow-card`, `--shadow-floating`) replace harsh drop shadows.
- **Motion**: Critically damped spring physics are used for all transitions (`--transition-spring: 0.4s cubic-bezier(0.16, 1, 0.3, 1)`).

## 16. Component Responsibilities

- **`SectionWrapper.jsx`**: The foundational layout primitive ensuring every section has identical padding and maximum width constraints.
- **`Navbar.jsx`**: Manages window scroll state for visual changes (glassmorphism background) and local state for the mobile drawer. Contains smooth-scroll logic to `#ids`.

## 17. Section Responsibilities

- **Projects (`ProjectsSection.jsx`)**: Showcases technical case studies. Uses a 4:3 aspect ratio grid and bulleted technical accomplishments instead of generic emoji descriptions.
- **Experience (`Experience.jsx`)**: Uses `IntersectionObserver` to trigger sequential fade-in animations on timeline nodes.

## 18. Important Design Decisions

- **No Magic Numbers**: ALL hardcoded pixels in CSS must be replaced with a `var(--space-*)` or `var(--radius-*)` token.
- **Backdrop Filters**: Overlays and sticky navigation bars rely on `backdrop-filter: blur(20px)` and semi-transparent backgrounds to simulate glass/material depth.
- **No Emojis**: Emojis were stripped from project and capability descriptions to maintain an editorial, senior-level tone.
- **Accessibility**: A global `:focus-visible` outline is enforced, and `@media (prefers-reduced-motion: reduce)` globally disables all CSS animations and transitions for users who request it.

## 19. Motion Principles

- **Pointer Feedback**: Interactive elements (buttons, project cards, social icons) use `:active { transform: scale(0.97); }` to simulate physical hardware resistance when tapped.
- **Interruptibility**: Animations strictly use `transition` instead of CSS `@keyframes` where possible so that user interaction can interrupt them seamlessly (e.g., hovering off a card midway through its hover animation).

## 20. Responsive Rules

- **Mobile First**: The base CSS targets mobile layouts.
- **Breakpoints**:
  - `<= 480px`: Single column layouts.
  - `<= 768px`: Tablet refinements (tighter padding).
  - `<= 1024px`: Breakpoints for 2-column to 1-column grid shifts.
- **Fluid Drawer**: The mobile menu uses a side-sheet that slides in rather than abruptly displaying a stacked list.

## 21. Completed Redesign

The 6-phase Redesign Implementation Roadmap was fully executed:

1. `tokens.css` and `global.css` were created and imported into `main.jsx`.
2. Layouts were wrapped in `SectionWrapper` and `Navbar` was modernized.
3. The Hero section `.offset` hacks were removed.
4. Projects were redesigned into 4:3 cards and shifted up in the hierarchy.
5. Experience timelines were simplified and About cards updated.
6. Reduced motion and focus states were validated.
   The build runs perfectly and the design achieves a premium, Apple-inspired aesthetic.

## 22. Content & Live-Links Overhaul (2026-12-26)

- **Strict Live-Links Only**: Removed discontinued backend projects and inactive store links so every link on `developerlucky.in` resolves to a live App Store, Google Play, or production web destination (`Slayd`, `Oaysis`, `PoppyGrid & PoppyGrid Business [Android]`, `This or That`, `Codewords`).
- **Local Resume Delivery**: Replaced the outdated external link in `Navbar.jsx` with `/Lucky_Mourya_Resume.pdf` (served from `public/Lucky_Mourya_Resume.pdf` and auto-synced by `/Users/lucky/Desktop/sandbox/resume_engine/generate_resume.mjs --base`).
- **Senior Copy & Verified Credentials**: Upgraded Hero, Projects, Experience, and Stack copy to concise, factual senior engineering proof and added verified Anthropic certifications (`Claude Code in Action` & `Claude 101`).

## 23. Performance, Conversion & Asset Cleanup (2026-12-27)

- **Local Asset Bundling & Favicon Diet**: Converted all 4 external project thumbnails to local `src/assets/projects/*.webp` (`slayd.webp`, `poppygrid.webp`, `this-or-that.webp`, `codewords.webp`) and resized `public/icon.png` from 1.15 MB (`1454x1454`) to 9 KB (`192x192`), adding `apple-touch-icon.png` (`180x180`) and `favicon-32x32.png`.
- **Dead File Removal**: Removed legacy unimported assets and deprecated wrapper components.
- **SEO & Render Performance**: Removed unused Google Fonts `Poppins` `<link>` tags from `index.html`, aligned `theme-color` to `#ff6b00` (`tokens.css` & `manifest.json`), fixed JSON-LD `sameAs` (removed `mailto:`), updated descriptions to `2.5+ years`, updated `sitemap.xml` `lastmod`, and bumped ESLint React version to `19.0`.
- **Email, A11y & Audit Alignment (2026-12-29)**: Standardized contact email across `index.html`, `Header.jsx`, `Footer.jsx`, and synced `public/Lucky_Mourya_Resume.pdf` to `luckymourya634@gmail.com`; added `<header>`/`<main>` landmarks, mobile drawer keyboard/focus/scroll-lock accessibility, WhatsApp `wa.me` format & z-index fixes, mobile grid/link overflow guards, Twitter card `name=` attributes, reduced-motion visibility/delay rules, and aligned `.agents/` rules, `README.md`, and `AGENTS.md` with live code.

## 24. Technical SEO, AI Prerender, CWV & WCAG AA Overhaul (2026-12-30)

- **Zero-Dependency Build-Time Prerender**: Added `src/entry-server.jsx`, `scripts/prerender.mjs`, and `hydrateRoot` fallback in `src/main.jsx` (`npm run build` runs `vite build && node scripts/prerender.mjs`), injecting full prerendered HTML and a disk-verified hashed hero `<link rel="preload" as="image" fetchpriority="high">` into `dist/index.html` while removing `dist-ssr/`.
- **Edge Caching & Security Headers (`vercel.json`)**: Added immutable 1-year caching on `/assets/*`, `X-Robots-Tag: index, follow` on `/Lucky_Mourya_Resume.pdf`, `text/plain; charset=utf-8` on `/llms.txt` & `/llms-full.txt`, strict CSP & security headers, and `cleanUrls: true` / `trailingSlash: false` without soft-404 catch-all rewrites.
- **WCAG AA Contrast, Progressive Reveals & LCP**: Upgraded `--text-secondary` to `#6e6e73` (`5.07:1` on `#ffffff`, `4.66:1` on `#f5f5f7`) and `:focus-visible` to `var(--accent-hover)` (`#e56000`, `3.50:1`); switched `.exp-item` and `.service-card` to default-visible CSS with `[data-reveal="hidden"]` below-the-fold progressive enhancement; eliminated Hero frame-0 `opacity: 0` animation and `decoding="async"`.
- **Structured Data, FAQ & AI Discovery**: Added `src/sections/faq/FaqSection.jsx` (`#faq`, 10 verified Q&As matching the unified 6-node JSON-LD `@graph` in `index.html` 1:1), `public/llms.txt`, `public/llms-full.txt`, explicit AI crawler allowlist in `public/robots.txt`, IndexNow key file, branded `1200×630` `public/og-card.png`, multi-size `public/favicon.ico`, and `public/icon-512.png`.
- **Hygiene & Conversion**: Removed `prop-types` (React 19 no-op) and unwhitelisted Instagram icon, converted Navbar/Footer Resume controls to crawlable `<a href="/Lucky_Mourya_Resume.pdf">`, added `track("Clicked Calendly")`, updated Slayd iOS URL to canonical `slayd-trend-shopping-app`, set intrinsic square project logo dimensions, and added PDF `/Keywords` metadata in `sandbox/resume_engine/generate_resume.mjs`.
