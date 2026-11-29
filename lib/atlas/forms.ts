/**
 * Series A — Generative Forms (after the approved v3 board). One gesture per
 * figure, fine contours, generous air, no labels inside the form. Each form is
 * a family of open or closed paths in a 240×160 viewBox, generated from
 * parameters so it stays reproducible and tunable.
 */
import { ellipsePath, r2, type Point } from "./geometry";

export const FORM_VB = { w: 240, h: 160 } as const;

export type FormLine = { d: string; o: number };

const TAU = Math.PI * 2;
const poly = (pts: Point[], close = false) =>
  pts.map((p, i) => `${i ? "L" : "M"}${r2(p.x)} ${r2(p.y)}`).join("") + (close ? "Z" : "");

/** A01 Looping Flow — two unequal lobes joined by a fluid, narrow waist; the ribbon twists as it loops. */
function loopingFlow(): FormLine[] {
  const out: FormLine[] = [];
  const n = 40;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1) - 0.5;
    const pts: Point[] = [];
    for (let s = 0; s <= 160; s++) {
      const t = (s / 160) * TAU;
      const right = Math.sin(t) >= 0;
      const sx = right ? 96 : 64; // unequal lobes
      const x0 = 126 + sx * Math.sin(t);
      const y0 = 80 + (right ? 46 : 30) * Math.sin(t) * Math.cos(t) * 1.6;
      // Ribbon width: wide on the large lobe, pinched at the waist.
      const w = 76 * Math.pow(Math.abs(Math.sin(t)), 0.8) * (right ? 1 : 0.58);
      // Twist: the ribbon turns over across each lobe.
      const tw = Math.cos(t * 1.5 + 0.6);
      pts.push({ x: x0 + u * w * 0.35 * Math.sin(t * 2), y: y0 + u * w * tw });
    }
    out.push({ d: poly(pts), o: r2(0.22 + 0.55 * (1 - Math.abs(u) * 2) ** 1.5) });
  }
  return out;
}

/** A02 Layered Surfaces — three offset rounded panels standing in depth, each a stack of fine contours. */
function layeredSurfaces(): FormLine[] {
  const out: FormLine[] = [];
  const panel = (ox: number, oy: number) => {
    const w = 104;
    const h = 58;
    const r = 16;
    const n = 16;
    for (let i = 0; i < n; i++) {
      const dx = ox + i * 1.5;
      const dy = oy + i * 1.1;
      // Upright panel in light perspective: the far edge rises.
      const P = (x: number, y: number): Point => ({ x: dx + x * 0.92, y: dy + y - x * 0.26 });
      const pts: Point[] = [];
      const arc = (cx: number, cy: number, a0: number) => {
        for (let k = 0; k <= 8; k++) {
          const a = a0 + (k / 8) * (Math.PI / 2);
          pts.push(P(cx + r * Math.cos(a), cy + r * Math.sin(a)));
        }
      };
      arc(w - r, r, -Math.PI / 2);
      arc(w - r, h - r, 0);
      arc(r, h - r, Math.PI / 2);
      arc(r, r, Math.PI);
      const front = i === n - 1;
      out.push({ d: poly(pts, true), o: r2(front ? 0.9 : 0.16 + (i / n) * 0.4) });
    }
  };
  panel(14, 62);
  panel(58, 78);
  panel(102, 94);
  return out;
}

/** A03 Radial Arc — an open fan of gently curved lines around an off-center void. */
function radialArc(): FormLine[] {
  const out: FormLine[] = [];
  const n = 58;
  const c = { x: 150, y: 146 };
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const a = Math.PI + u * Math.PI; // 180° → 360°
    const r0 = 34;
    const r1 = 96 + 22 * Math.sin(u * Math.PI);
    const p0 = { x: c.x + r0 * Math.cos(a), y: c.y + r0 * Math.sin(a) };
    const p1 = { x: c.x - 34 + r1 * 1.25 * Math.cos(a), y: c.y + r1 * Math.sin(a) };
    const bend = a - 0.35;
    const cp = { x: c.x + (r0 + r1) * 0.55 * Math.cos(bend), y: c.y + (r0 + r1) * 0.5 * Math.sin(bend) };
    out.push({
      d: `M${r2(p0.x)} ${r2(p0.y)}Q${r2(cp.x)} ${r2(cp.y)} ${r2(p1.x)} ${r2(p1.y)}`,
      o: r2(0.3 + 0.55 * u),
    });
  }
  return out;
}

/** A04 Cylindrical Overlap — elongated elliptical contours around a clear central opening. */
function cylindricalOverlap(): FormLine[] {
  const out: FormLine[] = [];
  const n = 26;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const cx = 74 + u * 92;
    const cy = 82 - Math.sin(u * Math.PI) * 6;
    const rx = 56 - Math.sin(u * Math.PI) * 6;
    const ry = 50;
    out.push({ d: ellipsePath(cx, cy, rx, ry, -8 + u * 4), o: r2(0.25 + 0.55 * Math.pow(Math.abs(u - 0.5) * 2, 1.4)) });
  }
  return out;
}

export const forms = {
  A01: loopingFlow(),
  A02: layeredSurfaces(),
  A03: radialArc(),
  A04: cylindricalOverlap(),
} as const;

export type FormCode = keyof typeof forms;
