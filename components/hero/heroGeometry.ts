import { ellipsePath, orbitalRibbon, pointOnEllipse, r2, smoothPath, type OrbitSpec, type Point } from "@/lib/atlas/geometry";

/** FIG. 01 canvas, in viewBox units. */
export const VB = { w: 800, h: 640 } as const;
export const CENTER = { x: 400, y: 320 } as const;

/*
 * Two interlaced rings, an editorial evolution of isotipo 02: same order
 * (left forest-weighted, right moss-weighted), horizontal overlap, open center.
 */
export const LEFT: OrbitSpec = {
  cx: 314, cy: 326, rx: 206, ry: 160, rot: -13,
  count: 72, sweep: 30, sweepSquash: 0.5, twist: 22, breathe: 0.07,
  phase: 0, light: 210, opacity: [0.12, 0.54], seed: 11,
};

export const RIGHT: OrbitSpec = {
  cx: 486, cy: 314, rx: 214, ry: 166, rot: 15,
  count: 72, sweep: 32, sweepSquash: 0.5, twist: -24, breathe: 0.07,
  phase: 40, light: 330, opacity: [0.12, 0.54], seed: 23,
};

export const ribbons = [orbitalRibbon(LEFT), orbitalRibbon(RIGHT)];

/** Single bolder orbits that carry the annotation points. */
export const guides = [
  ellipsePath(LEFT.cx, LEFT.cy, LEFT.rx, LEFT.ry, LEFT.rot),
  ellipsePath(RIGHT.cx, RIGHT.cy, RIGHT.rx, RIGHT.ry, RIGHT.rot),
];

type Box = { x0: number; x1: number; y: number };

const on = (sp: OrbitSpec, t: number): Point => {
  const p = pointOnEllipse(sp.cx, sp.cy, sp.rx, sp.ry, sp.rot, t);
  return { x: r2(p.x), y: r2(p.y) };
};

/* ---------- The team, at the center ---------- */

/** Open space at the heart of the rings where the team sits. */
export const LENS_R = 106;

export type Person = { at: Point; r: number };

/** Order matches hero.figure.team. */
export const people: Person[] = [
  { at: { x: 354, y: 294 }, r: 15 },
  { at: { x: 446, y: 294 }, r: 15 },
  { at: { x: 400, y: 370 }, r: 15 },
];

export const teamLinks = [
  [0, 1],
  [1, 2],
  [2, 0],
].map(([a, b]) => `M${people[a].at.x} ${people[a].at.y}L${people[b].at.x} ${people[b].at.y}`);

/* ---------- Callouts: one per person ---------- */

export type Callout = {
  /** Where the leader lands: the person's outer ring. */
  dot: Point;
  box: Box;
  /** Wider box for small figures. */
  compact: Box;
  side: "left" | "right" | "center";
};

const L = (y: number): Box => ({ x0: 16, x1: 236, y });
const R = (y: number): Box => ({ x0: 564, x1: 784, y });
const Lc = (y: number): Box => ({ x0: 8, x1: 290, y });
const Rc = (y: number): Box => ({ x0: 510, x1: 792, y });
const C = (y: number): Box => ({ x0: 290, x1: 510, y });
const Cc = (y: number): Box => ({ x0: 240, x1: 560, y });

const RING = 24;
const toward = (p: Point, q: Point, d: number): Point => {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: r2(p.x + (dx / len) * d), y: r2(p.y + (dy / len) * d) };
};

export const callouts: Callout[] = [
  { box: L(104), compact: Lc(120), side: "left", dot: toward(people[0].at, { x: 236, y: 104 }, RING) },
  { box: R(104), compact: Rc(120), side: "right", dot: toward(people[1].at, { x: 564, y: 104 }, RING) },
  { box: C(586), compact: Cc(586), side: "center", dot: toward(people[2].at, { x: 400, y: 586 }, RING) },
];

/** Leader: from the label's inner end (or top center) to the person's ring. */
export const leaderPath = (c: Callout, box: Box = c.box) => {
  const ex = c.side === "left" ? box.x1 : c.side === "right" ? box.x0 : (box.x0 + box.x1) / 2;
  return `M${ex} ${box.y}L${c.dot.x} ${c.dot.y}`;
};

/* ---------- Work the system carries to the team ---------- */

export type Task = {
  label: string;
  person: number;
  /** Waits for the person's approval before handing over. */
  approval: boolean;
  /** Orbit leg along a guide ring. */
  orbit: string;
  /** Short approach from the ring into the person. */
  approach: string;
  /** Resting position for the static (no-motion) figure. */
  rest: Point;
};

const sample = (sp: OrbitSpec, a0: number, a1: number, n = 36) =>
  Array.from({ length: n + 1 }, (_, i) => on(sp, a0 + ((a1 - a0) * i) / n));

/** Angle on a ring closest to a point. */
const nearest = (sp: OrbitSpec, q: Point) => {
  let best = 0;
  let bd = Infinity;
  for (let t = 0; t < 360; t += 1) {
    const p = on(sp, t);
    const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
    if (d < bd) {
      bd = d;
      best = t;
    }
  }
  return best;
};

function task(label: string, ring: OrbitSpec, a0: number, person: number, approval = false): Task {
  const target = people[person].at;
  const tn = nearest(ring, target);
  // Travel at least ~140° before turning in.
  let a1 = tn;
  while (a1 < a0 + 140) a1 += 360;
  const leg = sample(ring, a0, a1);
  const end = leg[leg.length - 1];
  const stop = toward(target, end, RING + 18);
  const mid = { x: (end.x + stop.x) / 2 + (stop.y - end.y) * 0.18, y: (end.y + stop.y) / 2 - (stop.x - end.x) * 0.18 };
  return {
    label,
    person,
    approval,
    orbit: smoothPath(leg, 1),
    approach: smoothPath([end, mid, stop], 1),
    rest: on(ring, a0 + (a1 - a0) * 0.42),
  };
}

/** Order matters: tasks are staggered in this order. */
export const tasks: Task[] = [
  task("Pedido", LEFT, 196, 0),
  task("Solicitud", RIGHT, 40, 1, true),
  task("Factura", LEFT, 70, 2),
  task("Cotización", RIGHT, 150, 0),
  task("Reporte", LEFT, 300, 1),
  task("Conciliación", RIGHT, 300, 2),
];

export const pct = (v: number, of: number) => `${r2((v / of) * 100)}%`;
