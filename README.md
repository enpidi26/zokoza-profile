# Zokoza

> A small studio turning rough ideas into shipped software.

Zokoza is a software studio building web apps, AI agents, and RAG systems for teams that want to ship, not just experiment. This repository contains the company's public-facing landing page.

## Highlights

- Product-focused landing page with a fixed 1440px desktop stage that scales to the viewport
- Interactive work gallery, manifesto, testimonial marquee, pricing toggle, and FAQ accordion
- Custom motion system with reduced-motion support and semantic, accessible markup
- Production metadata, Open Graph/Twitter cards, and structured data for the organization

## Tech stack

| Layer | Technology | Version |
| --- | --- | --- |
| Framework | Next.js (App Router) | 16.4.6 |
| UI | React | 19.3.1 |
| Styling | Tailwind CSS | 4.3.5 |
| Language | TypeScript | 5.9.3 |
| Linting | ESLint | 9.39.4 |

> The `dev` and `build` scripts pass `--webpack` because native Turbopack bindings are not available in this Windows development environment.

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- npm

### Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |

## Project structure

```text
app/
  globals.css       Design tokens, layout, and component styles
  layout.tsx        Root layout, metadata, and structured data
  page.tsx          Landing page composition
components/
  Hero.tsx          Hero, floating media, and primary CTAs
  WorkSection.tsx   Selected projects
  DreamSection.tsx  Manifesto and founder note
  FeedbackSection.tsx Testimonials
  PricingSection.tsx Engagement plans and billing toggle
  FaqSection.tsx    Frequently asked questions
  SiteNav.tsx       Navigation
  SiteFooter.tsx    Footer
  StageMotion.tsx   Scroll reveal and motion orchestration
  Icons.tsx         Shared icons
  Scenes.tsx        Scene helpers
public/
  assets/           Images, video, and UI graphics
  fonts/            Self-hosted web fonts
DESIGN.md           Design tokens and visual language reference
```

## Configuration

- **Site identity, metadata, and canonical URL:** `app/layout.tsx`
- **Contact links:** `components/SiteNav.tsx`, `components/SiteFooter.tsx`, and `components/FaqSection.tsx`
- **Work cards and project links:** `components/WorkSection.tsx`
- **Pricing copy and rates:** `components/PricingSection.tsx`
- **FAQ content:** `components/FaqSection.tsx`

### Before publishing

- Replace the placeholder rates in `components/PricingSection.tsx` with official quotes.
- Replace the `mailto:` link for Nongtong in `components/WorkSection.tsx` with the public project URL when available.
- Confirm the canonical domain in `app/layout.tsx` and the legal name in `components/SiteFooter.tsx`.
- Refresh client quotes and studio footage when newer material is available.

## License

Copyright (c) 2026 Zokoza. All rights reserved.

This source code, design assets, and content are proprietary to Zokoza. No part of this work may be copied, modified, distributed, or used without prior written permission. See [LICENSE](LICENSE) for details.

## Contact

hello@zokoza.com
