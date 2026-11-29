# Relevo — Homepage Prototype Status v1
Date: 2026-11-29. Branch `feat/atlas-homepage-v1`, merged to `main` by pull request. Local prototype only: nothing is deployed, and this repository has no deployment connected. This records where the Atlas homepage stands while the team returns to strategic definitions; the questions for that work are in [Strategy Brief — 2026-11-29](strategy-brief-2026-11-29.md). It does not approve offer, positioning, scope or production identity; those remain pending founder alignment (see AGENTS.md).

## Run it
```
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm run build
npm run test:e2e     # Playwright: chromium, firefox, webkit, iPhone 15; axe a11y
```
Remotion studies live apart in `video/` (`cd video && npm install && npm run studio`). Review captures are in `review/` (gitignored): latest hero in `review/hero-teams/` and `review/hero-datum/`.

## Decisions taken in this iteration (Fernando, 2026-11-28)
- **Typography:** Schibsted Grotesk + IBM Plex Mono, free OFL, self-hosted through `next/font`. Nothing is purchased; Söhne and Geist are no longer in use. Recorded in AGENTS.md and `design-system/atlas-v1/foundations/typography.md`.
- **Hero voice:** lead-in "Co-construimos contigo" (mono caps, the same voice as plate annotations) above the H1 "Sistemas que / trabajan para / tu equipo." No subtitle and no capability row in the hero.
- **Hero visual:** "Tu equipo, al centro" (Lám. 01). Three people sit at the center, and system work orbits and arrives to them. One task per team waits for a human approval.
- **Hero motion:** the figure cycles through three example teams, 10 s each (30 s loop). The headline stays still; Fernando rejected the rotating-word pattern under the H1.
  1. Ventas / Operaciones / Finanzas
  2. E-commerce / Logística / Atención
  3. Compras / Personas / Gerencia
- **Hero composition (desktop):** the lead-in sits on a datum line that crosses the column rule (junction dot) and lands exactly on the first figure label. Fernando chose subtle architectural refinement over bold layout changes; two bolder variants were rejected and removed.
- **Text volume:** visible copy went from ~1,300 to ~680 words. Visual explanation replaces paragraphs.
- **No founder names or photos** for now.
- **Remotion** explainer videos postponed.
- **Rejected:** "Que tu operación no dependa de copiar y pegar"; "Estudio de sistemas con IA" as lead-in; the animated order diagram in the hero; generic eyebrow + caps pattern.

## Decisions after reviewing Julio's prospecting repo (Fernando, 2026-11-28)
Julio's private repo `relevo-prospeccion` holds the outbound engine (LinkedIn hiring-signal radar, nightly public-data audits, per-prospect demos and PDF proposals). It also archives nine e-commerce catalog proposals, none with a recorded reply or close. Its details stay private: this repository is public.
- **Positioning:** a broad systems studio, not a catalog specialist. No separate catalog landing page; Catalog Intelligence stays as one Systems Lab example.
- **Identity:** Atlas only. It will replace everything on relevostudio.com, including the live site ("Hacer ligero lo que pesa", Plus Jakarta Sans / Hanken Grotesk, double-o wordmark). Deployment still needs explicit approval.
- **Credentials:** no Kheler.cl, Serchi, founder bios or similar on the site.
- **Sales method:** not published (audits, demos per prospect, paid diagnostic), because it may change.
- **Contact:** hello@relevostudio.com. The discovery flow now ends in an email draft the visitor sends from their own mail app; nothing is sent automatically.
- **Open for Julio:** the existing demos and PDFs still use the previous identity and link to relevostudio.com, which will change underneath them. Decide whether those materials move to Atlas.

## What is built
Single page, all copy in `lib/content.ts`. Running heads use "Lám. NN — kicker".
| # | Section | Content and visual |
|---|---|---|
| 01 | Hero | Datum lead-in, H1, CTAs "Exploremos tu operación" + "Probar la demo"; GSAP team figure with pause control |
| 02 | Lo que no se ve | **Provisional, rejected; to be rethought with the full page journey.** The current build shows "Tu empresa funciona. Pero demasiado trabajo todavía depende de alguien." with four phrases struck through on scroll and the real cause set beside each. See "Lámina 02 explorations" below |
| 03 | Visión | "No necesitas convertirte en una empresa tecnológica para operar como una." Isometric four-layer plate C1 Datos → C4 Personas |
| 04 | Soluciones | Matrix: four capabilities (A01 Automatización inteligente, A02 Custom Apps, A03 Sistemas conectados, A04 Inteligencia operativa) × four domains (Comercial, Operaciones, Personas y equipos, Finanzas y administración); generative forms A01–A04 |
| 05 | Systems Lab | Maturity scale (Concepto → Sistema en uso); Catalog Intelligence interactive prototype, synthetic data, no AI; two upcoming concepts |
| 06 | Método | Entendemos / Diseñamos / Construimos / Evolucionamos × Hacemos / Recibes / Decides tú |
| 07 | Estudio | Two-sentence note + four principles, signed "— Relevo Studio" |
| 08 | Conversemos | Sentence-style discovery (area, team size, tools, free text) → cautious hypothesis → "Escríbenos con esto" opens an email draft to hello@; direct mailto fallback |
| — | Footer | Plate index and colophon; G key toggles the grid overlay |

## Lámina 02 explorations (2026-11-28/29), all rejected
What survives is the content: four real pains, distilled from the outbound work (no prospect details here):
1. The same data says different things depending on where you look (no single source).
2. Information is written for people, not for systems.
3. The connections between systems are people.
4. The customer discovers the error, and late.
One-line synthesis: the company's operation is not legible.

What was tried, and why Fernando rejected it:
| Version | Why it did not work |
|---|---|
| "¿Te suena?" 2×2 quotes with tags (first build) | Needed "vanguard web design"; quotes read as a little childish |
| "Un día cualquiera", scroll-driven plate | Too similar to the hero's visual grammar |
| Vacation-note concept | Did not convince |
| Exhibit "Un producto, cuatro versiones", contradiction table | Too complex, too many numbers, too much text; disliked the title and the explicit "El problema" label |
| "Fuera de registro" | Liked the idea, but the concept did not explain itself |
| Architectural section drawing ("Construir software nunca fue tan fácil. Construir el correcto sigue siendo difícil.") | Did not convince visually |
| Editorial correction (current build) | Rejected; the section must be rethought from the page journey, not as an isolated plate |

Lessons for the next attempt: conceptual over explanatory, little text, no numbers or tables, no hero-like scroll mechanics, and decide first what the visitor must understand at this point in the journey. The thesis "building software is easy now; building the right one is not" is still liked as an idea.

## Technical baseline
- **Stack:** Next.js 16 App Router (static prerender), React 19, TypeScript, CSS Modules on Atlas tokens (`data-theme="atlas-preview"`), GSAP 3 only in the hero client component. No backend, analytics or auth.
- **Graphics:** illustrations are original, seeded, generative SVG in code (`lib/atlas/`, `components/hero/heroGeometry.ts`, `components/sections/visionGeometry.ts`).
- **Accessibility and motion:** mobile-first, container queries for compact figure labels, and reduced-motion static fallbacks. Motion pauses off-screen and in hidden tabs, and a visible pause control covers WCAG 2.2.2. There is no scroll hijacking.
- **Verification (measured 2026-11-28, re-run 2026-11-29):**
  - lint, typecheck and build pass.
  - 30 Playwright tests pass (6 skipped by design): no horizontal overflow from 320 to 1440 px, hero visible, axe serious/critical clean, keyboard navigation.
  - The datum aligns within 1 px across three engines.
  - Not yet checked systematically: 200% zoom and manual screen-reader passes.

## Not done / open
- **Strategy:** positioning resolved as a broad studio (see decisions above). Still open: the commercial offer and pricing, which stay off the site.
- **Conversion:** contact is hello@ via mailto. Any future form endpoint needs privacy and consent review first.
- **Evidence:** Systems Lab holds only one interactive concept. Any further demo needs an honest maturity label, and no clients or metrics may be shown.
- **Visual backlog:**
  - Per-stage mini-diagrams in Método.
  - Refine forms A01/A02.
  - Target about 450 words.
- **Brand:** final optical lockup of isotipo 02 + wordmark; brand QA.
- **Remotion explainers:** postponed.
- **Page journey:** not defined. Before more visual work, map each plate to what the visitor must understand, feel and do (see the strategy brief).
- **Process:** creative review against the approved reference boards and an optional Codex technical audit.

## Next
Fernando continues the strategic work outside this repository, using [Strategy Brief — 2026-11-29](strategy-brief-2026-11-29.md). Website work resumes with decisions taken: first a plate-by-plate journey map for approval, then Lámina 02 and the remaining sections. Strategic decisions belong in relevo-studio-os and should be reflected here; copy changes land in `lib/content.ts`.
