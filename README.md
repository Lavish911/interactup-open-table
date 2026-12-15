# InteractUp — The Open Table

> **Independent Hackathon Concept:** This website is a competition reimagination of **InteractUp** built for the **InteractUp Nexus National Hackathon** (Round 1 cutoff: 15 December 2026, 11:59 PM IST). It is **not** InteractUp's official live website (`https://interactup.in/`). InteractUp and its external providers (Google Forms, Unstop, WhatsApp) handle actual registrations, schedules, and enquiries.

## Problem Addressed

Research and audit of the public InteractUp digital surface identified practical user barriers:
- Long motivational leads and competing navigation links made it hard to spot the actual commitment, eligibility, and next step.
- Dated listings mixed session end dates with later registration widgets (e.g., *The Great Debate* scheduled 13 Dec 2026 still showing registration banners) and some institutional links led to mismatched or sign-in-gated forms (chapter link pointing to a friendship circle form; MBA/PGDM form presented beside general networking).
- Mobile event tables overflowed narrow screens, while faculty and brand decision-makers lacked structured scoping without unverified reach claims or pricing tiers.

## Creative Concept & Philosophy

- **Concept:** **The Open Table** — *"Good ideas need company."*
- **Navigation Principle:** **Discover. Experience. Connect.**
- **Visual System:** Warm Paper (`#FBF7ED`), Ink (`#142629`), Pine (`#00594F`), Deep Pine (`#00433D`), Vermilion (`#B93220`), Yellow (`#FFD265`), Mint (`#DDEDE5`), Secondary Ink (`#465D5B`), and Focus Blue (`#153BA0`), set in local variable **Bricolage Grotesque** (headings) and **Inter** (body/UI) with `Arial` metric fallbacks.

## Core Functionality & Routes

- **`/` (Homepage & Editorial Narrative):**
  - **Immersive Hero (`components/HeroStage.tsx`):** Preserved `public/table.webp` worktable illustration inside an architectural `#F3EAD6` frame with multi-layer **CSS 3D perspective** (`perspective`, `rotateX`/`rotateY` pointer tilt enabled only on fine-pointer desktop devices), touch-compatible static layout on phones/tablets, zero LCP delay, and full `@media (prefers-reduced-motion: reduce)` suppression.
  - **The Living Open Table (`components/Pathways.tsx`):** Interactive 4-seat spatial workspace around a CSS 3D tabletop plinth (`Speak` north, `Build` east, `Lead` south, `Meet` west) featuring **layered SVG** tabletop objects, a rotating directional compass needle, tactile yellow paper invitations with verified cadence summaries, dynamic destination links (`/opportunities/...`), mouse/touch/Tab/Arrow-key seat navigation, and a static `<noscript>` fallback.
  - **Interactive Storytelling (`components/StoryObserver.tsx`):** Lightweight native `IntersectionObserver` section arrivals (`Discover -> Experience -> Connect`) paired with a `3px` reading-progress bar, distinct per-section transitions (rotating `pine-arc`, quote card settle, evidence lift, meeting institutional panels, About starburst turn), and zero scroll hijacking.
- **`/opportunities` (Directory):** GET-searchable, bookmarkable directory (`?q=...&goal=...&status=...`) with quick goal pills, explicit status separation (*Open now*, *Programmes*, *Check details*, *Past stages*), empty/recovery states, and browser Back support.
- **`/opportunities/[slug]` (7 Detail Pages):** `/opportunities/fluency-sessions`, `/opportunities/startup-launchpad`, `/opportunities/mind-nutrients`, `/opportunities/professional-community`, `/opportunities/valuation-vanguard`, `/opportunities/great-debate`, and `/opportunities/committee-selection`, each enforcing verified provider links, conflict warnings, and past-stage safeguards.
- **`/switch-sides` (Signature Experience):** Private, untimed 4-step tabletop perspective-switching exercise (*Topic A: Making room for beginners*, *Topic B: The first product test*). Features an animated `seat-track` rail crossing across the fulcrum, CSS 3D perspective transition (`table-mat` swing without flipping readable text), Deep Pine opposing-seat spotlighting (`Now arguing`), concern-driven practical revisions, Skip reflection, Back, Restart, keyboard accessibility, reduced-motion support, and `<noscript>` fallback — with zero artificial scoring or personal data storage.
- **`/colleges` (College Journey):** Separates published Campus Chapter and New Delhi Immersion offers (linking to InteractUp's official estimator) from a proposed discussion pilot, includes a printable `01–08` faculty checklist, and prepares local-only faculty enquiries.
- **`/brands` (Brand & Sponsor Journey):** Asymmetric Collaboration Ledger separating published categories from open proposals, a 3-stage proposed deliverable example, transparent reporting limits, and a local-only brand enquiry builder.
- **Unmatched URLs:** Real HTTP `404` (`app/not-found.tsx`) with recovery links.

*(Rendering note: dimensional depth and motion use native **CSS 3D transforms**, **CSS perspective**, **layered SVG**, **IntersectionObserver**, and standard DOM interactions — without WebGL, Three.js, VR, or third-party animation engines.)*

## Technology Stack

- **Runtime:** Node.js `v26.13.1`, npm `11.20.0`
- **Framework:** Next.js `16.5.1` (App Router, dynamic request-time rendering via `connection()`)
- **UI & Styling:** React `19.3.1`, React DOM `19.3.1`, Tailwind CSS `4.3.5`, `lucide-react` `1.91.0`, local WOFF2 variable fonts via `next/font/local`
- **Language:** TypeScript `5.9.3` (strict mode)
- **Verification:** `tsx` + `node:test`, Playwright `1.66.0`, `@axe-core/playwright` `4.14.1`, ESLint `9` (`eslint-config-next` `16.5.1`)

## Project Structure

```text
app/
  layout.tsx                  # Root layout, local fonts, header, footer, expiry guard
  page.tsx                    # Editorial homepage
  globals.css                 # Design tokens, base typography, homepage & directory styles
  activities.css              # Switch Sides tabletop & Colleges/Brands enquiry styles
  opportunities/page.tsx      # GET search & filter directory
  opportunities/[slug]/page.tsx # 7 reviewed opportunity detail pages
  switch-sides/page.tsx       # Signature exercise page + <noscript> fallback
  colleges/page.tsx           # Institutional partnership journey
  brands/page.tsx             # Corporate/sponsor partnership journey
  not-found.tsx / error.tsx   # HTTP 404 & error recovery
  robots.ts / sitemap.ts      # Prototype noindex robots & route sitemap
components/
  Common.tsx                  # Mark, External, Contact, Action, Kicker
  HeroStage.tsx               # Fine-pointer desktop CSS 3D hero plate parallax
  Navigation.tsx              # Desktop/mobile navigation + tab expiry watcher
  Pathways.tsx                # The Living Open Table 4-seat CSS 3D + SVG spatial pathways
  StoryObserver.tsx           # Scroll progress bar & IntersectionObserver story triggers
  Listing.tsx                 # Status badges & separated active/past rows
  SwitchSidesExercise.tsx     # Interactive 4-step tabletop perspective switcher
  PartnerEnquiry.tsx          # Local-only draft composer, validation & copy fallback
lib/
  content.ts                  # Verified sources, check timestamp & 7 opportunity records
  discovery.ts                # IST date/status precedence, search, filtering & boundary calc
  switch-sides.ts             # Switch Sides topics & pure state transitions
  partners.ts                 # Partner formats, field validation & draft assembly
  site.ts                     # Canonical URL origin & navigation metadata
tests/
  unit.test.ts                # 13 unit tests (integrity, clock rules, search, Switch Sides, drafts)
  browser.spec.ts             # 27 Playwright + axe-core end-to-end, seat & viewport tests
```

## Installation, Local Development & Testing

```bash
npm install
npm run dev           # Local development server (http://localhost:3000)
npm run typecheck     # TypeScript strict check (tsc --noEmit)
npm run lint          # ESLint check (eslint .)
npm test              # 13 unit tests (tsx --test tests/unit.test.ts)
npm run build         # Production build (next build --webpack)
npm run test:browser  # 27 Playwright + axe-core checks against next start
npm run start         # Local production server (port 3000)
```

## Deployment

Deployed on Vercel using the Next.js framework preset (`npm run build`, Node.js `26.x` on Vercel, compatible with `20+` / `24.x`). No database, authentication, API keys, or environment variables are required.

- **Public Production URL:** https://interactup-open-table.vercel.app
- **GitHub Repository:** https://github.com/Lavish911/interactup-open-table

## Content Verification, Accessibility & Privacy

- **Content Verification:** Every record in `lib/content.ts` pairs an audited external source with an IST `+05:30` check timestamp (`checked`). Contact links expire automatically after 7 days (`reviewed()`), and dated openings require an active 24-hour positive intake confirmation (`confirmed`) without source conflicts (`conflict`).
- **Accessibility:** Tested with `@axe-core/playwright` (`0` WCAG 2.1 A/AA violations across all 12 routes and dynamic Switch Sides spotlight states), native radio groups, visible `:focus-visible` outlines (`#153BA0` on light, `#FFD265` on dark), `Escape` menu focus restoration, `prefers-reduced-motion: reduce` support, and `<noscript>` fallbacks.
- **Privacy Approach:** Zero analytics, cookies, databases, uploads, microphones, or hidden form submissions. Search uses plain GET queries; Switch Sides choices stay purely in React state; Partner enquiries copy locally in browser memory and never embed user text inside `https://wa.me/918383848516` URLs.

## Known Limitations

- No backend database or live CRM integration; partner drafts are manually pasted by the visitor into WhatsApp.
- Automated verification ran in Chrome and Edge on Windows; physical mobile phone sweeps, Safari/Firefox cross-engine runs, and manual screen-reader (NVDA/VoiceOver) sessions were not conducted locally.
- `robots: { index: false, follow: true }` stays enabled while this remains an independent hackathon prototype.

## AI-Assisted Development & Asset Attribution

- **AI-Assisted Workflow:**
  - **ChatGPT:** Competition strategy, phased task specifications, and critical design reviews.
  - **Codex (Codex Astra Extra High):** Phase 1 organizational research, Phase 2 creative/technical planning, initial Next.js scaffold, catalogue modeling, homepage, and directory foundation.
  - **Antigravity (Gemini 4 Hydrogen High-Effort):** Remaining implementation (`/switch-sides`, `/colleges`, `/brands`, `PartnerEnquiry`), pre-existing lint/build/filter fixes, automated unit & Playwright suites, Phase 4 visual refinement, Neon review fixes, and production deployment.
  - **Neon (Google AI Studio):** Independent multimodal screenshot-based creative critique (no direct repository edits).
- **Assets & Licenses:**
  - `public/table.webp` — Original AI-assisted editorial worktable illustration created during initial implementation (credited in footer as `Original AI-assisted illustration · 2026`; never framed as documentary event photography).
  - Font licenses preserved in `public/bricolage-grotesque-LICENSE.txt` and `public/inter-LICENSE.txt` (SIL OFL 1.1).
  - Icons by `lucide-react` (ISC License).
