---
version: alpha
name: Zokoza (reconstructed from heyclicky.com)
description: Reconstructed desktop landing-page design language for the Zokoza company profile, based on computed styles and loaded stylesheets from the reference site.
colors:
  background-primary: "#f5f5f5"
  foreground-primary: "#000000"
  foreground-secondary: "rgba(0, 0, 0, 0.5)"
  foreground-tertiary: "rgba(0, 0, 0, 0.3)"
  border-muted: "rgba(0, 0, 0, 0.15)"
  accent-blue: "#0f7fff"
  pricing-sky: "#2a6fb5"
typography:
  sans:
    fontFamily: Inter, "Inter Fallback", -apple-system, BlinkMacSystemFont, sans-serif
    fontWeight: 400
  mono:
    fontFamily: "Geist Mono", "Geist Mono Fallback", ui-monospace, monospace
    fontWeight: 400
  handwritten:
    fontFamily: "Instrument Serif", "Instrument Serif Fallback", serif
    fontWeight: 400
  display:
    fontFamily: Inter, "Inter Fallback", sans-serif
    fontSize: 88px
    lineHeight: 96.8px
    fontWeight: 500
    letterSpacing: -2.64px
  section-title:
    fontFamily: Inter, "Inter Fallback", sans-serif
    fontSize: 56px
    lineHeight: 67.2px
    fontWeight: 500
    letterSpacing: -1.68px
  body:
    fontFamily: Inter, "Inter Fallback", sans-serif
    fontSize: 16px
    lineHeight: 24px
    fontWeight: 400
    letterSpacing: -0.48px
rounded:
  base: 8px
  pill: 999px
  card: 12px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 64px
---

## Overview

Reconstructed draft. The reference page uses a fixed 1440px desktop stage, scaled to the viewport, with dark ink on a neutral `#f5f5f5` canvas, a dotted hero grid, glassy white controls, and one blue pricing moment. Typography is lowercase Inter with tight tracking; Geist Mono is used only inside the terminal card, and Instrument Serif italic for handwritten accents.

## Colors

Use `background-primary` as the page canvas and `foreground-primary` for headings. Secondary text uses the translucent foreground values rather than a separate grey paint. The blue accent is reserved for links and the highlighted plan CTA.

## Typography

Apply `display` to the hero wordmark and `section-title` to pricing/FAQ headings. Body copy stays lowercase and uses `body`. Keep `mono` inside the project-brief terminal only.

## Layout

Align primary content to the 1090px inner column (175px side margins on the 1440px stage). Pricing cards are 350px wide with 16px gaps.

## Elevation & Depth

Controls and cards use neutral, layered shadows: `0 10px 24px rgba(0,0,0,.12)` plus inset white hairlines. Avoid colored glows.

## Shapes

Pills use `pill`; windows and cards use `base`. Buttons, labels, and the billing toggle all share the pill radius.

## Components

The billing toggle, FAQ rows, and plan cards share the same glassy fill and thin dark border. The FAQ answer expands with a `0fr → 1fr` grid transition and a 45° icon rotation.

## Do's and Don'ts

- Do keep the hero entrance stagger at 16ms per floating element.
- Do pause looping motion under `prefers-reduced-motion`.
- Don't use default Tailwind shadow scales on the glassy cards.
