# Adele — 10 Urte! 🛹

A skate-themed PWA birthday landing page built for my daughter Adele's 10th birthday party at [UK Skatepark Bilbao](https://ukskatepark.com/). Bilingual Basque / Spanish, fully static, installable as a PWA.

## Live demo

Deployed on Netlify → *(add URL here once deployed)*

## Features

- **Animated intro** — fireworks + multi-burst confetti sequence triggered by a tap
- **SVG hero animation** — a skateboard rides the halfpipe and "draws" the name *Adele* with a neon spray-can reveal effect, driven by a hand-tuned keyframe animation loop via `requestAnimationFrame`
- **Live countdown** — counts down to the event date (June 22, 2026, 16:30)
- **Interactive map** — embedded Leaflet map pinned to UK Skatepark Bilbao with a directions link
- **Bilingual** (🇪🇸 Spanish / Basque) — language switcher persisted across the session; all copy lives in typed translation files
- **PWA** — installable on mobile (manifest + Workbox service worker via `vite-plugin-pwa`)
- **Fully static** — no backend, no auth, no forms; deploys anywhere as plain HTML/JS/CSS

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Map | Leaflet + react-leaflet |
| Animations | `fireworks-js`, `canvas-confetti`, native `requestAnimationFrame` |
| PWA | `vite-plugin-pwa` (Workbox) |
| Deploy | Netlify |

## Design

Dark background (`#0d0d1a`) with neon accent palette: pink `#ff006e`, cyan `#00d4ff`, lime `#a8ff00`, orange `#ff6b00`. Typography: **Permanent Marker** (Google Fonts) for the graffiti headers, **Exo 2** for body text.

## Project structure

```
src/
├── components/
│   ├── IntroScreen.tsx     # Fireworks → confetti intro gate
│   ├── HeroSection.tsx     # SVG halfpipe + skateboard animation
│   ├── EventDetails.tsx    # Date, time & live countdown
│   ├── Activities.tsx      # Activity grid cards
│   ├── LocationMap.tsx     # Leaflet map + directions link
│   ├── LanguageSwitcher.tsx
│   └── Footer.tsx
└── i18n/
    ├── eu.ts               # Basque translations (source of truth for the Translations interface)
    ├── es.ts               # Spanish translations
    └── index.tsx           # I18nContext + useI18n hook
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

## Deploying to Netlify

Connect the repo, set build command `npm run build` and publish directory `dist`. No environment variables needed.

---

Made with love for a 10-year-old skater. 🛹💖
