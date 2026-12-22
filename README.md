# Prachi Gupta — React Native & Frontend Engineer

Personal portfolio of **Prachi Gupta**, a React Native & Frontend Engineer with 2+ years of experience shipping production cross-platform mobile apps (iOS & Android) and web apps with React Native, React, and TypeScript. Open to **React Native Developer**, **Mobile Application Developer**, and **Frontend / React Developer** roles.

- **GitHub:** [prachigupta8015](https://github.com/prachigupta8015)
- **LinkedIn:** [in/prachigupta8015](https://www.linkedin.com/in/prachigupta8015)
- **Résumé:** [`public/resume.pdf`](public/resume.pdf)

## At a glance

| | |
| --- | --- |
| **Experience** | Software Engineer – React Native & Frontend at Daffodil Software (Sep 2024 – present) |
| **Domains** | Healthcare, education, and transportation client apps |
| **Highlights** | End-to-end Play Store & App Store releases · AI lesson-planning assistant · HealthKit & Health Connect sync engine · Razorpay payments |
| **Core stack** | React Native, React, TypeScript, Redux Toolkit, MMKV, Firebase, React Navigation |

## Featured work

The first two are client projects under NDA, so the portfolio shows screenshots and write-ups instead of public code.

### 1. School Management Platform: AI, Mobile, Web
- AI lesson-planning assistant with AI-suggested content, AI-generated images, and formatted PDF export
- End-to-end Android and iOS releases with Remote Config force-update and maintenance screens
- FCM + Crashlytics with deep linking, Razorpay payments, offline caching with MMKV, live GPS bus tracking

### 2. Healthcare App: Mobile (iOS & Android)
- Platform-agnostic health data sync engine over HealthKit and Health Connect, with backfill, lookback, and per-metric retry
- Bilingual Arabic/English experience with full RTL, native fonts, and runtime direction switching
- Notification foundation with pre-permission prompt and per-channel preferences; Jest tests for sync and time-zone logic

### 3. NearCall: Peer-to-Peer Video Calling App (Android, personal project)
- Video calls between two Android phones on the same Wi-Fi with no cloud backend: no internet, account, or server needed
- WebRTC (ICE/SDP) audio and video with WebSocket signaling and mDNS/NSD discovery
- Kotlin native modules on React Native's New Architecture (TurboModules, Fabric), Zustand for UI state

## About this site

The portfolio is also a frontend sample in its own right:

- **Next.js 16** (App Router, Cache Components) and **React 19**, written in strict **TypeScript**
- **Tailwind CSS v4** with CSS-variable design tokens for light and dark themes
- **Framer Motion** text reveals, parallax, and a one-time intro animation. Every animation respects `prefers-reduced-motion`
- **Lenis** smooth scrolling, with a native-scroll fallback
- **Accessibility:** a single `h1` with a logical heading order, skip link, keyboard-friendly `<dialog>` lightbox, and labelled controls
- **SEO:** generated Open Graph image, canonical URL, `sitemap.xml`, `robots.txt`, and schema.org `Person` JSON-LD
- **Performance:** `next/image` serves responsive, modern-format screenshots with lazy loading

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed domain (for example, in Vercel project settings). The canonical URL, social previews, sitemap, and structured data all use it. On Vercel, the production URL is used automatically if it isn't set.

## Editing content

All copy lives in [`src/data/versions.ts`](src/data/versions.ts). Components contain no hard-coded content.

| Field | What it controls |
| --- | --- |
| `name`, `role`, `location`, `typed` | Hero, sidebar, and structured data |
| `about`, `stats` | About section and stats strip |
| `expertise` | Three expertise cards |
| `experience[].highlights` | Bullet points under each role |
| `projects[]` | Project rows (`image`, `gallery`, `highlights`, `meta`, optional `link` / `status`) |
| `stack`, `skillGroups` | Skills marquee and categorized skills list |
| `education`, `testimonials` | Education rows and the testimonials section (hidden when empty) |
| `resumeUrl`, `resumeFileName`, `socials` | Résumé download and social links |

Project screenshots live in `public/assets/projects/<project>/`. Phone screenshots (9:16) work best in `gallery`.

Adding another key to `VERSIONS` (for example, a `mobile` variant) automatically shows a version switcher in the sidebar.

## Project structure

```
src/
├── app/            # layout, page, global styles, OG image, sitemap, robots
├── components/
│   ├── layout/     # Sidebar, nav, theme toggle, version switcher
│   ├── sections/   # Hero, About, Expertise, Experience, Projects, Skills, Education, Contact
│   ├── motion/     # SplitText, Typewriter, Reveal, ParallaxLayer
│   ├── providers/  # Theme, smooth scroll, version context
│   ├── seo/        # Person JSON-LD
│   └── ui/         # Button, ListItem, ImageLightbox, Portrait, StatsStrip, ...
├── data/           # versions.ts (content) and types.ts
├── hooks/
└── lib/            # constants, site URL, motion presets, cn()
```

## Deployment

Deploys to Vercel (recommended) or Netlify with the default Next.js settings.
