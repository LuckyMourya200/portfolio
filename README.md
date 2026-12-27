# Lucky Mourya — Portfolio (`developerlucky.in`)

Personal portfolio for **Lucky Mourya** (Full-Stack & Mobile Software Engineer), built with **React 19** and **Vite 8**, styled with tokenized Vanilla CSS, and tracked via `@vercel/analytics`.

## Features

- **Design System**: Tokenized light Apple-inspired layout (`src/styles/tokens.css`, `src/styles/global.css`) using system SF/Inter typography, spring cubic-bezier transitions, `:focus-visible` states, and `prefers-reduced-motion` support.
- **Zero External Thumbnail Hotlinks**: All project visuals (`slayd.webp`, `oaysis.webp`, `poppygrid.webp`, `this-or-that.webp`, `codewords.webp`) are bundled locally under `src/assets/projects/`.
- **Conversion-Focused**: Availability badge, dual Hero CTAs (`Book a 15-Min Call` + `Email Direct`), verified Upwork 5.0/5.0 client rescue proof bar, engagement-mode pills, one-click email copy, WhatsApp CTA, and auto-synced local resume (`/Lucky_Mourya_Resume.pdf`).
- **SEO & Analytics**: Structured JSON-LD `Person` schema, Open Graph / Twitter cards, `manifest.json`, `sitemap.xml`, `robots.txt`, and Vercel Analytics event tracking.

## Project Structure

```text
src/
├── assets/
│   ├── images/          # profile.webp
│   └── projects/        # slayd.webp, oaysis.webp, poppygrid.webp, this-or-that.webp, codewords.webp
├── components/
│   ├── common/          # Navbar, ScheduleButton, SocialMediaIcons, WhatsAppButton
│   └── layout/          # SectionWrapper, Footer
├── sections/
│   ├── about/           # AboutSection
│   ├── contact/         # ContactUsSection
│   ├── experience/      # Experience
│   ├── hero/            # Home, Header
│   └── projects/        # ProjectsSection
├── styles/              # tokens.css, global.css
├── App.jsx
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
