/**
 * Relevo Systems Atlas — parametric geometry.
 *
 * Grammar (Brand Book v1.3, 05 / Geometry): order, overlap, repetition,
 * scale, phase and curvature, derived from the two-ring isotipo. Every figure
 * is generated from a seed so it is reproducible and tunable in context.
 */
import { createRng } from "./rng";

export type Point = { x: number; y: number };

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

/** Round for compact, stable SVG output. */
export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Closed ellipse as a path, rotation baked into the arc command so CSS transforms stay free for motion. */
export function ellipsePath(cx: number, cy: number, rx: number, ry: number, rotDeg: number): string {
  const a = rotDeg * DEG;
  const ux = Math.cos(a) * rx;
  const uy = Math.sin(a) * rx;
  const x0 = r2(cx + ux);
  const y0 = r2(cy + uy);
  const x1 = r2(cx - ux);
  const y1 = r2(cy - uy);
  const R = `${r2(rx)} ${r2(ry)} ${r2(rotDeg)}`;
  return `M${x0} ${y0}A${R} 0 1 ${x1} ${y1}A${R} 0 1 ${x0} ${y0}Z`;
}

/** Point on a rotated ellipse at parametric angle tDeg (SVG coordinates, y down). */
export function pointOnEllipse(cx: number, cy: number, rx: number, ry: number, rotDeg: number, tDeg: number): Point {
  const a = rotDeg * DEG;
  const t = tDeg * DEG;
  const ex = rx * Math.cos(t);
  const ey = ry * Math.sin(t);
  return { x: cx + ex * Math.cos(a) - ey * Math.sin(a), y: cy + ex * Math.sin(a) + ey * Math.cos(a) };
}

export type OrbitSpec = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** Base rotation of the ring, degrees. */
  rot: number;
  /** Number of contour lines in the family. */
  count: number;
  /** Radius of the small orbit traced by each contour's center (ribbon thickness). */
  sweep: number;
  /** Vertical squash of that sweep orbit (perspective). */
  sweepSquash: number;
  /** Rotation drift across the family, degrees (twist). */
  twist: number;
  /** Relative radius breathing across the family. */
  breathe: number;
  /** Phase offset, degrees. */
  phase: number;
  /** Angle of the denser, darker side of the ribbon, degrees. */
  light: number;
  opacity: [min: number, max: number];
  seed: number;
};

export type Contour = { d: string; opacity: number; i: number; drift: number };

/**
 * Orbital ribbon: a family of ellipses whose centers travel a small orbit.
 * The envelope reads as a ring with an open center — the isotipo's ring,
 * repeated and phased into a surface.
 */
export function orbitalRibbon(s: OrbitSpec): Contour[] {
  const rand = createRng(s.seed);
  const a = s.rot * DEG;
  const out: Contour[] = [];
  for (let i = 0; i < s.count; i++) {
    const t = s.phase * DEG + (TAU * i) / s.count;
    const ox = s.sweep * Math.cos(t);
    const oy = s.sweep * s.sweepSquash * Math.sin(t);
    const cx = s.cx + ox * Math.cos(a) - oy * Math.sin(a);
    const cy = s.cy + ox * Math.sin(a) + oy * Math.cos(a);
    const k = 1 + s.breathe * Math.sin(2 * t);
    const jitter = (rand() - 0.5) * 0.6;
    const rot = s.rot + s.twist * Math.sin(t) + jitter;
    const shade = Math.pow(0.5 + 0.5 * Math.cos(t - s.light * DEG), 1.6);
    out.push({
      d: ellipsePath(cx, cy, s.rx * k, s.ry * (2 - k), rot),
      opacity: r2(s.opacity[0] + (s.opacity[1] - s.opacity[0]) * shade),
      i,
      // Signed dispersal used by the entrance motion (degrees); deterministic.
      drift: r2((rand() - 0.5) * 2),
    });
  }
  return out;
}

/** Smooth open path through points (centripetal-ish Catmull-Rom → cubic Bézier). */
export function smoothPath(pts: Point[], tension = 1): string {
  if (pts.length < 2) return "";
  const p = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  let d = `M${r2(pts[0].x)} ${r2(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = p(i - 1);
    const p1 = p(i);
    const p2 = p(i + 1);
    const p3 = p(i + 2);
    const c1 = { x: p1.x + ((p2.x - p0.x) / 6) * tension, y: p1.y + ((p2.y - p0.y) / 6) * tension };
    const c2 = { x: p2.x - ((p3.x - p1.x) / 6) * tension, y: p2.y - ((p3.y - p1.y) / 6) * tension };
    d += `C${r2(c1.x)} ${r2(c1.y)} ${r2(c2.x)} ${r2(c2.y)} ${r2(p2.x)} ${r2(p2.y)}`;
  }
  return d;
}
