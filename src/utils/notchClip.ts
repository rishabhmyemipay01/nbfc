interface Point {
  /** Horizontal position: percent of width plus px offset. */
  xPct: number;
  xPx: number;
  /** Vertical position: percent of height plus px offset. */
  yPct: number;
  yPx: number;
}

type Vec = readonly [number, number];

const fmt = (pct: number, px: number) => `calc(${pct}% + ${px.toFixed(2)}px)`;
const toCss = (p: Point) => `${fmt(p.xPct, p.xPx)} ${fmt(p.yPct, p.yPx)}`;
const offset = (p: Point, v: Vec, k: number): Point => ({
  ...p,
  xPx: p.xPx + v[0] * k,
  yPx: p.yPx + v[1] * k,
});
const norm = (v: Vec): Vec => {
  const len = Math.hypot(v[0], v[1]);
  return [v[0] / len, v[1] / len];
};

/** Samples a circular corner arc whose centre is `c` (xPct/yPct anchored), from angle a0 to a1. */
function arc(c: Point, r: number, a0: number, a1: number): string[] {
  const out: string[] = [];
  const steps = 6;
  for (let i = 0; i <= steps; i += 1) {
    const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
    out.push(toCss(offset(c, [Math.cos(a), Math.sin(a)], r)));
  }
  return out;
}

/** Rounds the corner at `v` where the path arrives along `uIn` and leaves along `uOut`. */
function roundedVertex(v: Point, uIn: Vec, uOut: Vec, s: number): string[] {
  const a = offset(v, uIn, -s);
  const b = offset(v, uOut, s);
  const out: string[] = [];
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    const w0 = (1 - t) * (1 - t);
    const w1 = 2 * (1 - t) * t;
    const w2 = t * t;
    out.push(
      toCss({
        xPct: v.xPct,
        yPct: v.yPct,
        xPx: w0 * a.xPx + w1 * v.xPx + w2 * b.xPx,
        yPx: w0 * a.yPx + w1 * v.yPx + w2 * b.yPx,
      }),
    );
  }
  return out;
}

interface NotchClipOptions {
  /** Corner radius of the outer panel, px. */
  radius: number;
  /** Height of the notch, px. */
  depth: number;
  /** Notch edges as a percentage of width. */
  start: number;
  end: number;
  /** Horizontal run of each slanted side, px. */
  slant: number;
  /** Radius used to soften the notch corners, px. */
  notchRadius: number;
}

/** Builds a CSS polygon(): rounded rectangle with a rounded, slanted notch dropping from the bottom. */
export function notchClip({
  radius: r,
  depth,
  start,
  end,
  slant,
  notchRadius,
}: NotchClipOptions): string {
  const pt = (xPct: number, xPx: number, yPct: number, yPx: number): Point => ({
    xPct,
    xPx,
    yPct,
    yPx,
  });
  const yEdge = -depth;
  const down = norm([-slant, depth]);
  const up = norm([-slant, -depth]);
  const left: Vec = [-1, 0];

  const points = [
    ...arc(pt(0, r, 0, r), r, 180, 270),
    ...arc(pt(100, -r, 0, r), r, 270, 360),
    ...arc(pt(100, -r, 100, yEdge - r), r, 0, 90),
    ...roundedVertex(pt(end, 0, 100, yEdge), left, down, notchRadius),
    ...roundedVertex(pt(end, -slant, 100, 0), down, left, notchRadius),
    ...roundedVertex(pt(start, slant, 100, 0), left, up, notchRadius),
    ...roundedVertex(pt(start, 0, 100, yEdge), up, left, notchRadius),
    ...arc(pt(0, r, 100, yEdge - r), r, 90, 180),
  ];
  return `polygon(${points.join(', ')})`;
}
