# Lucky Mourya — Portfolio (`developerlucky.in`)

Personal portfolio for **Lucky Mourya** (Full-Stack & Mobile Software Engineer), built with **React 19** and **Vite 8**, styled with tokenized Vanilla CSS, and tracked via `@vercel/analytics`.

## Features

- **Design System**: Tokenized light Apple-inspired layout (`src/styles/tokens.css`, `src/styles/global.css`) using system SF/Inter typography, spring cubic-bezier transitions, `:focus-visible` states, and `prefers-reduced-motion` support.
- **Zero External Thumbnail Hotlinks**: All project visuals (`slayd.webp`, `oaysis.webp`, `poppygrid.webp`, `this-or-that.webp`, `codewords.webp`) are bundled locally under `src/assets/projects/`.
- **Conversion-Focused**: Clean Hero email CTA (`luckymourya634@gmail.com`), Calendly booking CTA (`Schedule a Meeting`), live App Store & Google Play links, verified Upwork 5.0/5.0 proof, WhatsApp CTA, and auto-synced local resume (`/Lucky_Mourya_Resume.pdf`).
- **SEO & Analytics**: Structured JSON-LD `Person` schema, Open Graph / Twitter cards, `manifest.json`, `sitemap.xml`, `robots.txt`, and Vercel Analytics event tracking.

## Project Structure

```text
src/
├── assets/
│   └── projects/        # slayd.webp, oaysis.webp, poppygrid.webp, this-or-that.webp, codewords.webp
├── components/          # Footer, ScheduleButton, SectionWrapper, SocialMediaIcons, WhatsAppButton
├── sections/            # Header, ProjectsSection, Experience, AboutSection, ContactUsSection
├── styles/              # tokens.css, global.css, sections.css
├── useReveal.js         # Shared IntersectionObserver scroll-reveal hook
├── App.jsx
├── entry-server.jsx
└── main.jsx
```

## Scripts

```bash
npm run dev           # Local Vite dev server
npm run styles:check  # Check for unused CSS class names
npm run lint          # Run ESLint (React 19 flat config)
npm run build         # Compile production bundle to dist/
```

Resume PDF (`public/Lucky_Mourya_Resume.pdf`) is auto-synced from `/Users/lucky/Desktop/sandbox/resume_engine/generate_resume.mjs --base`.
