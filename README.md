# Northloop — Agent Audit Landing Page

A landing page for **Northloop**, a B2B SaaS concept that audits AI-agent workflows for
operations teams: stale permissions, unapproved tool access, runaway loops, and drifting
cost, reported weekly with a named owner for every finding.

Northloop is an original brand concept built as a portfolio / client-style project. The
brand, copy, design, and code were created for this project; nothing is copied from an
existing product. Figures and quotes on the page are illustrative examples written for the
concept, not claims about real companies.

## Who it's for

Operations, support-ops, and platform leads who run fleets of AI agents in production and
need to answer three questions: what can our agents access, what are they actually doing,
and what is it costing us?

## Stack

- **Vite** — dev server and production build
- **TypeScript** (strict mode) — vanilla, no framework
- **Hand-written CSS** — design tokens, editorial report-style layout, no CSS framework
- System font stacks only (serif display + sans body), so the page loads fast with no
  webfont requests

## Features

- Editorial, print-inspired design: warm paper background, ink text, one deep-green
  accent, ruled lines, and numbered sections — deliberately avoiding generic SaaS styling
- Hero with a product report mock built entirely in HTML/CSS, including status chips and a
  CSS bar chart with a hatched "waste" portion
- Proof strip with specific numbers and role-based quotes (no invented company logos)
- "What we check" numbered list rendered from typed content data (`src/data.ts`)
- Interactive waste calculator: sliders for agents, runs per agent per day, and cost per
  run, with live-updating monthly spend and recoverable-waste estimates
- How-it-works in three steps
- Pricing with a working monthly/annual toggle that updates every price and billing note
- Accessible FAQ accordion (`aria-expanded`, `aria-controls`, labelled regions)
- Final CTA email form with validation, inline error/success messages, and no backend
- Mobile navigation with an accessible menu button (Escape to close, closes on navigation)
- Accessibility throughout: skip link, semantic landmarks, visible focus styles, labelled
  controls, sufficient contrast, and `prefers-reduced-motion` support
- Responsive from small phones to desktop; SEO and Open Graph meta in `index.html`

## Project structure

```
northloop-agent-audit/
├── index.html        # Page markup, SEO/OG meta, semantic landmarks
├── src/
│   ├── main.ts       # Menu, calculator, pricing toggle, FAQ, form logic
│   ├── data.ts       # Typed content: checks, pricing tiers, FAQs, calculator defaults
│   └── style.css     # Design tokens and all styling
├── vite.config.ts
└── tsconfig.json     # Strict TypeScript configuration
```

## How to run

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # start the dev server (prints a local URL)
npm run build    # type-check with tsc, then build to dist/
npm run preview  # preview the production build locally
```

## Notes

- The calculator assumes an 18% recoverable-waste rate, stated openly on the page; it is
  an estimate to start a conversation, not a measurement.
- The email form validates in the browser and shows a confirmation message. Wiring it to a
  real endpoint is a one-line change in `src/main.ts` (`initCtaForm`).
