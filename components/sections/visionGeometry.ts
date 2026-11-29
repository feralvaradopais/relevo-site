/**
 * Lám. 03 — exploded isometric stack (Series B01, Operating System).
 * Four plates: data & systems at the base, people at the top.
 */
import { r2, type Point } from "@/lib/atlas/geometry";

export const VVB = { w: 640, h: 600 } as const;

const C = 0.866;
const S = 0.5;
const O = { x: 436, y: 382 };
export const W = 196;
export const D = 196;
export const T = 10;
/** z of each plate, bottom (C1) to top (C4). */
export const Z = [0, 118, 236, 354];

export const P = (x: number, y: number, z: number): Point => ({
  x: r2(O.x + (x - y) * C),
  y: r2(O.y + (x + y) * S - z),
});

const poly = (pts: Point[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("") + "Z";
const line = (pts: Point[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");

export type Plate = { top: string; right: string; left: string; detail: string[]; boxes?: { top: string; right: string; left: string }[] };

function box(x: number, y: number, w: number, d: number, h: number, z: number) {
  return {
    top: poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)]),
    right: poly([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)]),
    left: poly([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)]),
  };
}

function plate(z: number): Omit<Plate, "detail"> {
  const b = box(0, 0, W, D, T, z);
  return { top: b.top, right: b.right, left: b.left };
}

const zt = (k: number) => Z[k] + T;

/** C1 — data rows: a ledger of fine lines with a few column rules. */
const c1: string[] = [];
for (let y = 20; y <= D - 16; y += 13) c1.push(line([P(18, y, zt(0)), P(W - 18, y, zt(0))]));
for (const x of [60, 130]) c1.push(line([P(x, 18, zt(0)), P(x, D - 18, zt(0))]));

/** C2 — application modules sitting on the plate. */
const k = W / 230;
const c2Boxes = [
  box(22 * k, 22 * k, 84 * k, 64 * k, 16, zt(1)),
  box(124 * k, 30 * k, 84 * k, 74 * k, 26, zt(1)),
  box(34 * k, 122 * k, 168 * k, 84 * k, 10, zt(1)),
];

/** C3 — a contour surface: information shaped into a decision landscape. */
const h = (x: number, y: number) =>
  44 * Math.exp(-((x / k - 140) ** 2 + (y / k - 96) ** 2) / (2 * 50 ** 2)) +
  22 * Math.exp(-((x / k - 62) ** 2 + (y / k - 166) ** 2) / (2 * 32 ** 2));
const c3: string[] = [];
for (let y = 14; y <= D - 14; y += 10) {
  const pts: Point[] = [];
  for (let x = 12; x <= W - 12; x += 5) pts.push(P(x, y, zt(2) + h(x, y)));
  c3.push(line(pts));
}

/** C4 — people: nodes on a dark plate, the layer that decides. */
const c4: string[] = [];
const people = [
  { x: 56, y: 60 },
  { x: 138, y: 72 },
  { x: 92, y: 140 },
];
for (const p of people) {
  const pts: Point[] = [];
  for (let a = 0; a <= 24; a++) {
    const t = (a / 24) * Math.PI * 2;
    pts.push(P(p.x + 14 * Math.cos(t), p.y + 14 * Math.sin(t), zt(3)));
  }
  c4.push(line(pts));
}
c4.push(line([...people, people[0]].map((p) => P(p.x, p.y, zt(3)))));

export const plates: Plate[] = [
  { ...plate(Z[0]), detail: c1 },
  { ...plate(Z[1]), detail: [], boxes: c2Boxes },
  { ...plate(Z[2]), detail: c3 },
  { ...plate(Z[3]), detail: c4 },
];

/** Vertical construction lines through the four corners. */
export const risers = [
  [0, 0],
  [W, 0],
  [0, D],
  [W, D],
].map(([x, y]) => line([P(x, y, 0), P(x, y, Z[3] + T)]));

/** Label anchor of each plate: its left (west) corner. */
export const anchors = Z.map((z) => P(0, D, z + T / 2));
