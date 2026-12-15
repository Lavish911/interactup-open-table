# InteractUp — The Open Table (Independent Hackathon Concept)

An independent website reimagination for **InteractUp** prepared for the **InteractUp Nexus National Hackathon** (Round 1 submission cutoff: 15 December 2026, 11:59 PM IST).

> **Disclosure:** This prototype is an independent hackathon concept. InteractUp (`https://interactup.in/`) and its external registration providers (Google Forms, Unstop, WhatsApp) handle actual participation, eligibility, scheduling, and enquiries.

## Philosophy & Visual Identity

- **Concept:** The Open Table (*"Good ideas need company."*)
- **Navigation Principle:** Discover. Experience. Connect.
- **Palette:** Paper (`#FBF7ED`), Ink (`#142629`), Pine (`#00594F`), Deep Pine (`#00433D`), Vermilion (`#B93220`), Yellow (`#FFD265`), Mint (`#DDEDE5`), Secondary Ink (`#465D5B`), Focus Blue (`#153BA0`).
- **Typography:** Local variable subsets of **Bricolage Grotesque** (display/headings) and **Inter** (body/UI) loaded via `next/font/local` with `Arial` metric fallbacks (`~89.6 KB` combined) under SIL Open Font License 1.1 (`public/bricolage-grotesque-LICENSE.txt`, `public/inter-LICENSE.txt`).

## Tech Stack & Installed Versions

- **Runtime:** Node.js `v26.13.1`, npm `11.20.0`
- **Framework:** Next.js `16.5.1` (App Router, dynamic request-time rendering with `connection()`)
- **UI:** React `19.3.1`, React DOM `19.3.1`, Tailwind CSS `4.3.5`, `lucide-react` `1.91.0`
- **Language:** TypeScript `5.9.3` (strict mode)
- **Verification:** `tsx` + `node:test`, Playwright `1.66.0`, `@axe-core/playwright` `4.14.1`, ESLint `9` + `eslint-config-next` `16.5.1`

## Implemented Routes

- `/` — Editorial homepage (Hero + worktable illustration, interactive 4-goal task preview, curated opportunity rows, Switch Sides teaser, sourced TurnCoat/MockPress report, College & Brand invitations, About, and verified footer contact).
- `/opportunities` — GET-based search and filtering by query tokens (`q`), goal (`speak`, `build`, `lead`, `meet`), and derived status (`open`, `programme`, `check`, `past`), with empty states, clear reset, and visual separation of past stages.
- `/opportunities/[slug]` — Seven reviewed opportunity detail journeys:
  - `/opportunities/fluency-sessions`
  - `/opportunities/startup-launchpad`
  - `/opportunities/mind-nutrients`
  - `/opportunities/professional-community`
  - `/opportunities/valuation-vanguard`
  - `/opportunities/great-debate`
  - `/opportunities/committee-selection`
- `/switch-sides` — Interactive perspective-switching practice exercise (`Topic A: Making room for beginners`, `Topic B: The first product test`) with native radio groups, 4-step progression, validation, opposing-argument switch, concern-specific practical revisions, skip reflection, Back, Start over, keyboard accessibility, reduced-motion support, and `<noscript>` fallback. No scoring, recording, or persistence.
- `/colleges` — Institutional collaboration page comparing Campus Chapter, New Delhi Immersion (linking to InteractUp's official estimator), and Proposed Discussion Workshop, plus a printable faculty planning checklist and local-only `#enquiry` builder.
- `/brands` — Corporate/sponsor collaboration page separating published categories from proposed briefs (Challenge, Field/Campus Project, Sponsorship), responsible reporting limits, and local-only `#enquiry` builder.
- Unknown routes & slugs — Real HTTP `404` (`app/not-found.tsx`) with recovery links.

## Setup & Commands

```bash
npm install
npm run typecheck     # tsc --noEmit
npm run lint          # eslint .
npm test              # tsx --test tests/unit.test.ts
npm run build         # next build --webpack
npm run test:browser  # playwright test (builds/serves via next start on port 3100)
npm run start         # next start (default port 3000)
```

## Content & Maintenance Guide

- **Opportunity records & links:** `lib/content.ts` (`sources`, `checked`, `number`, `items`, `paths`).
  - Update `checked` (`+05:30` IST ISO timestamp) only after re-verifying external forms, listings, and the WhatsApp number.
  - Contact/form verification expires automatically after 7 days (`lib/discovery.ts` `reviewed()`).
  - Dated openings only show `Open now` when `confirmed` is within 24 hours, `cutoff` is in the future, and `conflict` is not set.
  - To mark a conflicting registration widget, set `conflict: true` and explain the conflict in `note`.
- **Switch Sides prompts:** `lib/switch-sides.ts` (`switchSidesTopics` and pure state helpers).
- **Colleges & Brands formats & fields:** `lib/partners.ts` (`collegeFormats`, `brandFormats`, `collegeFields`, `brandFields`).

## Asset & Source Attribution

- `public/table.webp` — Original AI-assisted editorial illustration created for this hackathon concept (credited in the site footer as `Original AI-assisted illustration · 2026`; never presented as a documentary event photograph).
- Font licenses retained in `public/bricolage-grotesque-LICENSE.txt` and `public/inter-LICENSE.txt`.
- Organizational descriptions, form destinations, Unstop listings, and LinkedIn activity reports are attributed directly to InteractUp's public pages checked on 15 December 2026 (`../research/` and `../planning/`).

## Known Limitations & Deployment Status

- Not yet deployed to a public production hosting URL (verified locally as a clean release candidate ready for GitHub + Vercel deployment).
- No real backend, CRM, database, or server-side enquiry submission; partner drafts are assembled in browser memory for manual copy/paste into InteractUp's public WhatsApp channel.
- Verified locally after final visual refinement:
  - `npm run typecheck`: `0` errors
  - `npm run lint`: `0` errors, `0` warnings
  - `npm test`: `13/13` unit tests passing
  - `npm run build`: clean production `next build --webpack`
  - `npm run test:browser`: `25/25` Playwright + `@axe-core/playwright` tests passing (`0` WCAG 2.1 A/AA violations across all 12 routes + Switch Sides Step 3 spotlight; `0` horizontal overflow at `320px`, `360px`, `390px`, `768px`, `1024px`, `1440px`)
  - `200%` zoom (`640px` CSS width) & Microsoft Edge: `0px` overflow and HTTP `200` on tested primary routes
  - Lighthouse `13.8.0` on `127.0.0.1:3000` (run on final `/` and `/switch-sides` bundle): `/` Desktop Perf `99` / A11y `100` / BP `100` / SEO `69` (`noindex`, `LCP 0.5 s`, `CLS 0.001`); `/` Mobile Perf `83` / A11y `100` / BP `100` / SEO `69` (`LCP 2.0 s`, `CLS 0`); `/switch-sides` Mobile Perf `84` / A11y `100` / BP `100` / SEO `66` (`LCP 1.0 s`, `CLS 0`).
- Physical smartphone touch testing, Safari/Firefox cross-engine runs, and manual screen-reader (NVDA/VoiceOver) sweeps remain recommended post-deployment.
- All prototype pages include `robots: { index: false, follow: true }` until adopted (intentionally lowering Lighthouse SEO category scores to `66–69`).
- Comparative screenshots (`before/`, `after/`, `final/`) and the Neon creative review archive are stored outside the repo at `../neon-review/`.
