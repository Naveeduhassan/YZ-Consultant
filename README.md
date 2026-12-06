# YZ-Consultant

Official website for **YZ Consultant** — International Education & Career Consultancy in Timergara, Dir Lower, Khyber Pakhtunkhwa, Pakistan.

> *Guiding Dreams, Building Futures.*

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion + GSAP (`ScrollTrigger`) + Lenis
- Three.js (lazy-loaded 3D WebGL horizon canvas in the Hero section)
- Lucide React

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Lint
```bash
npm run lint
npm run build
```

## Deploying on Render (Static Site)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

## Editing Business Data
All business copy, proposed destinations, services, founder details, and contact links live in `src/data/`:
- `src/data/siteConfig.ts` — address, phone, email, Facebook URL, official logo path
- `src/data/about.ts` — mission, vision, founder details & portrait (`src/assets/images/Founder.jpeg`)
- `src/data/destinations.ts` — proposed study regions (marked pending business confirmation)
- `src/data/services.ts` — advisory service cards
- `src/data/processSteps.ts` — 5-step study-abroad folio chapters
- `src/data/principles.ts` — Why Choose Us principles
- `src/data/testimonials.ts` — verified student testimonials
