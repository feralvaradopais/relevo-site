# Relevo — Homepage Prototype Status v1
Date: 2026-11-28. Branch `feat/atlas-homepage-v1`. Local prototype only: nothing committed, merged or deployed. This records where the Atlas homepage stands before the team returns to strategic definitions. It does not approve offer, positioning, scope or production identity; those remain pending founder alignment (see AGENTS.md).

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
  3. Revenue / Producto / Administración
- **Hero composition (desktop):** the lead-in sits on a datum line that crosses the column rule (junction dot) and lands exactly on the first figure label. Fernando chose subtle architectural refinement over bold layout changes; two bolder variants were rejected and removed.
- **Text volume:** visible copy went from ~1,300 to ~680 words. Visual explanation replaces paragraphs.
- **No founder names or photos** for now.
- **Remotion** explainer videos postponed.
- **Rejected:** "Que tu operación no dependa de copiar y pegar"; "Estudio de sistemas con IA" as lead-in; the animated order diagram in the hero; generic eyebrow + caps pattern.

## What is built
Single page, all copy in `lib/content.ts`. Running heads use "Lám. NN — kicker".
| # | Section | Content and visual |
|---|---|---|
| 01 | Hero | Datum lead-in, H1, CTAs "Exploremos tu operación" + "Probar la demo"; GSAP team figure with pause control |
| 02 | Problema | Two-line thesis on building the right software; four recognizable phrases ("¿Te suena?") with tags |
| 03 | Visión | "No necesitas convertirte en una empresa tecnológica para operar como una." Isometric four-layer plate C1 Datos → C4 Personas |
| 04 | Soluciones | Matrix: four capabilities (A01 Automatización inteligente, A02 Custom Apps, A03 Sistemas conectados, A04 Inteligencia operativa) × four domains (Comercial, Operaciones, Personas y equipos, Finanzas y administración); generative forms A01–A04 |
| 05 | Systems Lab | Maturity scale (Concepto → Sistema en uso); Catalog Intelligence interactive prototype, synthetic data, no AI; two upcoming concepts |
| 06 | Método | Entendemos / Diseñamos / Construimos / Evolucionamos × Hacemos / Recibes / Decides tú |
| 07 | Estudio | Two-sentence note + four principles, signed "— Relevo Studio" |
| 08 | Conversemos | Sentence-style discovery (area, team size, tools, free text) → cautious hypothesis. Clearly labeled local prototype; nothing is sent |
| — | Footer | Plate index and colophon; G key toggles the grid overlay |

## Technical baseline
- **Stack:** Next.js 16 App Router (static prerender), React 19, TypeScript, CSS Modules on Atlas tokens (`data-theme="atlas-preview"`), GSAP 3 only in the hero client component. No backend, analytics or auth.
- **Graphics:** illustrations are original, seeded, generative SVG in code (`lib/atlas/`, `components/hero/heroGeometry.ts`, `components/sections/visionGeometry.ts`).
- **Accessibility and motion:** mobile-first, container queries for compact figure labels, and reduced-motion static fallbacks. Motion pauses off-screen and in hidden tabs, and a visible pause control covers WCAG 2.2.2. There is no scroll hijacking.
- **Verification (measured 2026-11-28):**
  - lint, typecheck and build pass.
  - 30 Playwright tests pass (6 skipped by design): no horizontal overflow from 320 to 1440 px, hero visible, axe serious/critical clean, keyboard navigation.
  - The datum aligns within 1 px across three engines.
  - Not yet checked systematically: 200% zoom and manual screen-reader passes.

## Not done / open
- **Strategy (blocking production):** validated offer, positioning and scope with Julio; whether the hero voice and the four-capability × four-domain framing survive that alignment.
- **Conversion:**
  - Real contact path and endpoint. The copy currently reads "dirección pendiente de definir".
  - Privacy and consent before any data collection.
- **Evidence:** Systems Lab holds only one interactive concept. Any further demo needs an honest maturity label, and no clients or metrics may be shown.
- **Visual backlog:**
  - Problem "antes" plate (tangled tools) to replace phrases with a picture.
  - Per-stage mini-diagrams in Método.
  - Refine forms A01/A02.
  - Target about 450 words.
- **Brand:** final optical lockup of isotipo 02 + wordmark; brand QA.
- **Remotion explainers:** postponed.
- **Process:** creative review against the approved reference boards, an optional Codex technical audit, then a commit/PR decision.

## Next
Return to strategic definitions (direction to be given by Fernando). Website work resumes once those decisions are recorded in relevo-studio-os and reflected here; copy changes should land in `lib/content.ts`.
