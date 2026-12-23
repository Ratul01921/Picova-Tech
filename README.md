# Picova Tech

Official website for **Picova Tech** — *Build · Innovate · Grow*.

A dark-theme, interactive digital agency website built with Next.js (App Router), TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, Framer Motion, and GSAP.

## Features

- **Interactive 3D Hero Ecosystem:** Custom beveled geometric **P** sculpture surrounded by 6 sculpted orbiting 3D service objects (Web, Mobile, Custom Software, UI/UX, AI & Automation, Digital Marketing) with hover states, click-through navigation, and mouse parallax.
- **Interactive 3D Global Presence Globe:** Accurate `world-atlas` / `topojson-client` dark Earth with glowing coastlines, Fresnel atmosphere shader, animated geodesic arcs, cross-platform SVG flag badges, and an editable market config highlighting Bangladesh as home base alongside proposed target markets.
- **Asymmetrical Capabilities Bento:** Distinct editorial layouts for all six services linking to dedicated `/services/[slug]` pages.
- **Scalable Featured Projects Carousel:** Data-driven horizontal slider with drag/swipe, keyboard navigation, progress bar, and auto-advance (`Picobazar`, `Jamdani Artistry`, `Natural Cure BD`).
- **Logo-Only Technology Marquee:** Three seamless infinite-scrolling rows of vector tech logos with pause-on-hover and color reveal.
- **Connected Process Timeline:** Scroll-driven horizontal 5-stage desktop timeline adapting to a vertical timeline on mobile.
- **Dynamic Team Grid:** Data-driven leadership section (`src/data/team.ts`) supporting seamless future expansion.
- **Validated Contact API:** `POST /api/contact` with Zod validation, honeypot spam protection, and rate limiting. Supports Resend when `RESEND_API_KEY` is configured; otherwise returns validated pre-filled WhatsApp and `mailto:` handoff links.

## Tech Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS v4
- **3D Graphics:** Three.js · React Three Fiber · `@react-three/drei` · `world-atlas` · `topojson-client`
- **Motion:** Framer Motion · GSAP + ScrollTrigger
- **Validation & Icons:** Zod · Lucide React

## Routes

- `/` — Homepage
- `/about` — Story, mission, vision, values, process, and leadership
- `/services` & `/services/[slug]` — Capabilities index + 6 service detail pages
- `/projects` & `/projects/[slug]` — Filterable portfolio + case studies
- `/careers` — Career tracks and CV submission details
- `/contact` — Inquiry form and direct contact channels
- `/api/contact` — Validated inquiry endpoint
- `/sitemap.xml` & `/robots.txt` — SEO routes

## Editable Content Files

All agency content is centralized in `src/data/`:

- `src/data/site.ts` — Brand metadata, contact details, navigation, socials
- `src/data/markets.ts` — Home base & proposed target market entries for the 3D globe
- `src/data/services.ts` — Service descriptions, deliverables, process steps, FAQs
- `src/data/projects.ts` — Portfolio entries (sorted automatically by `displayOrder`)
- `src/data/team.ts` — Leadership & team profiles
- `src/data/technologies.ts` — Logo marquee rows
- `src/data/faq.ts` — FAQs and career tracks

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type check (`tsc --noEmit`)

## Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you want direct server-side email delivery via [Resend](https://resend.com/):

```env
RESEND_API_KEY=
CONTACT_TO_EMAIL=info@picovatech.com
CONTACT_FROM_EMAIL=Picova Tech <onboarding@resend.dev>
```

Without `RESEND_API_KEY`, the contact form still validates securely on the server and provides pre-filled WhatsApp and email handoff links.

## Deployment

Compatible with [Vercel](https://vercel.com/) or any Node.js host supporting Next.js App Router.
