/**
 * Shared figure factories for CIE IGCSE Maths (extended, 0580/0581).
 *
 * Re-exports the unit-4 geometry factories plus the accounting table/process
 * factories — maths content uses tables for laws, classifications and worked
 * calculations just as much as geometry diagrams.
 */
export * from "./unit-4/figures.ts";
export {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";

import type { DiagramSpecInput } from "../../../explainer/schema.ts";

type GraphSpec = Extract<DiagramSpecInput, { kind: "graph" }>;

/**
 * Cartesian graph figure. `series` uses the explainer graph syntax:
 * `{ kind: "fn", fn: { name: "linear"|"quadratic"|..., a, b, c }, label }`
 * or `{ kind: "points", points: [[x,y],...] }`.
 */
export function graphFigure(spec: Omit<GraphSpec, "kind">): DiagramSpecInput {
  return { kind: "graph", ...spec };
}

// ---------------------------------------------------------------------------
// Coordinate-geometry figures (geometry kind with a real x–y window)
// ---------------------------------------------------------------------------

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];

export type CoordFigureOpts = {
  /** Visible window, e.g. { x: [-2, 8], y: [-2, 8] }. */
  view?: { x: [number, number]; y: [number, number] };
  /** Draw the coordinate grid (default true). */
  grid?: boolean;
  /** Draw x/y axes (default true). */
  axes?: boolean;
  elements: GeoElement[];
  caption?: string;
};

/** Raw coordinate-plane figure — segments, lines, circles, labels, angles. */
export function coordFigure(opts: CoordFigureOpts): DiagramSpecInput {
  return {
    kind: "geometry",
    view: opts.view,
    grid: opts.grid ?? true,
    axes: opts.axes ?? true,
    elements: opts.elements,
    caption: opts.caption,
  };
}

/** Labelled point on the coordinate plane. */
export function coordPoint(
  p: Vec,
  text?: string,
  offset: Vec = [0.3, 0.3],
): GeoElement {
  return {
    t: "point",
    at: p,
    label: text ?? `(${p[0]},${p[1]})`,
    labelOffset: offset,
  };
}

/** Segment between two points, optionally labelled at its midpoint. */
export function coordSegment(a: Vec, b: Vec, label?: string): GeoElement[] {
  const els: GeoElement[] = [{ t: "segment", from: a, to: b }];
  if (label) {
    els.push({
      t: "label",
      at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      text: label,
      offset: [0, 0.35],
    });
  }
  return els;
}

/** Infinite straight line through two points. */
export function coordLine(a: Vec, b: Vec, dashed?: boolean): GeoElement {
  return { t: "line", through: [a, b], dashed };
}

/** Line y = mx + c clipped to a window — sample two x values. */
export function coordLineEq(
  m: number,
  c: number,
  view: { x: [number, number] },
  dashed?: boolean,
): GeoElement {
  const [x1, x2] = view.x;
  return coordLine([x1, m * x1 + c], [x2, m * x2 + c], dashed);
}

/** Circle centred at `c` with radius `r`, plus optional labelled points on it. */
export function coordCircle(opts: {
  center: Vec;
  r: number;
  /** Named points: absolute coords (drawn as dots + labels). */
  points?: Record<string, { at: Vec; label?: string }>;
  /** Radius segments from centre to each named point. */
  radii?: string[];
  /** Tangent lines at named points (uses `at` coords). */
  tangents?: Record<string, Vec>;
  dashed?: boolean;
  label?: string;
}): GeoElement[] {
  const els: GeoElement[] = [
    {
      t: "circle",
      center: opts.center,
      r: opts.r,
      dashed: opts.dashed,
      label: opts.label,
    },
    coordPoint(opts.center, "O", [0.3, 0.3]),
  ];
  for (const [name, pt] of Object.entries(opts.points ?? {})) {
    els.push(coordPoint(pt.at, pt.label ?? name));
    if (opts.radii?.includes(name)) {
      els.push({ t: "segment", from: opts.center, to: pt.at });
    }
  }
  for (const [name, pt] of Object.entries(opts.tangents ?? {})) {
    // Tangent is perpendicular to the radius at `pt.at`.
    const dx = pt.at[0] - opts.center[0];
    const dy = pt.at[1] - opts.center[1];
    const len = Math.hypot(dx, dy) || 1;
    const tx = -dy / len;
    const ty = dx / len;
    const L = opts.r * 1.2;
    els.push(
      coordLine(
        [pt.at[0] - tx * L, pt.at[1] - ty * L],
        [pt.at[0] + tx * L, pt.at[1] + ty * L],
      ),
    );
    els.push(coordPoint(pt.at, name, [0.3, 0.3]));
  }
  return els;
}

// ---------------------------------------------------------------------------
// Mensuration figures (unit 5) — plain geometry, no axes/grid
// ---------------------------------------------------------------------------

export type ShapeFigureOpts = {
  view: { x: [number, number]; y: [number, number] };
  elements: GeoElement[];
  caption?: string;
};

/** 2D shape figure — geometry kind without grid/axes. */
export function shapeFigure(opts: ShapeFigureOpts): DiagramSpecInput {
  return {
    kind: "geometry",
    view: opts.view,
    grid: false,
    axes: false,
    elements: opts.elements,
    caption: opts.caption,
  };
}

function dimLabel(at: Vec, text: string, offset: Vec = [0, -0.35]): GeoElement {
  return { t: "label", at, text, offset };
}

/** Rectangle l × w with side dimensions. */
export function rectangleFigure(
  l: number,
  w: number,
  opts: { caption?: string; unit?: string; fill?: string } = {},
): DiagramSpecInput {
  const u = opts.unit ?? "";
  return shapeFigure({
    view: { x: [-1, l + 1], y: [-1.5, w + 1] },
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [l, 0],
          [l, w],
          [0, w],
        ],
        fill: opts.fill ?? "url(#g-blue)",
      },
      dimLabel([l / 2, -0.7], `$${l}${u}$`),
      dimLabel([-0.7, w / 2], `$${w}${u}$`),
    ],
    caption: opts.caption,
  });
}

/** Right triangle: base b on x-axis, perpendicular height h. */
export function triangleFigure(
  b: number,
  h: number,
  opts: { caption?: string; unit?: string; acute?: boolean } = {},
): DiagramSpecInput {
  const u = opts.unit ?? "";
  const apex: Vec = opts.acute ? [b * 0.6, h] : [b, h];
  return shapeFigure({
    view: { x: [-1, b + 1.5], y: [-1.5, h + 1.5] },
    elements: [
      {
        t: "polygon",
        points: [[0, 0], [b, 0], apex],
        fill: "url(#g-blue)",
      },
      ...(opts.acute
        ? []
        : [
            {
              t: "segment",
              from: apex,
              to: [b, 0],
              dashed: true,
            } as GeoElement,
          ]),
      dimLabel([b / 2, -0.7], `$\\text{base}=${b}${u}$`),
      dimLabel([apex[0] + 0.5, h / 2], `$h=${h}${u}$`, [0.6, 0]),
    ],
    caption: opts.caption,
  });
}

/** Parallelogram: base b, perpendicular height h, horizontal offset s. */
export function parallelogramFigure(
  b: number,
  h: number,
  s = 1.5,
  opts: { caption?: string; unit?: string } = {},
): DiagramSpecInput {
  const u = opts.unit ?? "";
  return shapeFigure({
    view: { x: [-1, b + s + 1.5], y: [-1.5, h + 1.5] },
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [b, 0],
          [b + s, h],
          [s, h],
        ],
        fill: "url(#g-green)",
      },
      { t: "segment", from: [s, h], to: [s, 0], dashed: true },
      { t: "rightAngle", at: [s, 0], from: [0, 0], to: [s, h] },
      dimLabel([b / 2, -0.7], `$b=${b}${u}$`),
      dimLabel([s - 0.6, h / 2], `$h=${h}${u}$`, [-0.7, 0]),
    ],
    caption:
      opts.caption ??
      "Height is the **perpendicular** distance, not the slant side.",
  });
}

/** Isosceles trapezium: parallel sides a (bottom) and c (top), height h. */
export function trapeziumFigure(
  a: number,
  c: number,
  h: number,
  opts: { caption?: string; unit?: string } = {},
): DiagramSpecInput {
  const u = opts.unit ?? "";
  const inset = (a - c) / 2;
  const cx = a / 2;
  return shapeFigure({
    view: { x: [-1, a + 1], y: [-1.5, h + 1.5] },
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [a, 0],
          [a - inset, h],
          [inset, h],
        ],
        fill: "url(#g-amber)",
      },
      { t: "segment", from: [inset, h], to: [inset, 0], dashed: true },
      { t: "rightAngle", at: [inset, 0], from: [0, 0], to: [inset, h] },
      dimLabel([a / 2, -0.7], `$a=${a}${u}$`),
      dimLabel([cx - c / 2 - 0.4, h / 2], `$c=${c}${u}$`, [-0.8, 0]),
      dimLabel([inset - 0.6, h / 2], `$h=${h}${u}$`, [-0.8, 0]),
    ],
    caption:
      opts.caption ??
      "$A=\\frac12(a+c)h$ — add the parallel sides, halve, times height.",
  });
}

/** Circle with centre O, radius r, optional labelled circumference point. */
export function circleAreaFigure(
  r: number,
  opts: { caption?: string; unit?: string; point?: Vec; label?: string } = {},
): DiagramSpecInput {
  const els: GeoElement[] = [
    { t: "circle", center: [0, 0], r, fill: "url(#g-violet)" },
    { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
    dimLabel([r * 0.7, r * 0.7], `$r=${r}$`),
  ];
  if (opts.point) {
    els.push({ t: "segment", from: [0, 0], to: opts.point });
    els.push(coordPoint(opts.point, opts.label ?? "P", [0.3, 0.3]));
  }
  return shapeFigure({
    view: { x: [-r - 1.5, r + 1.5], y: [-r - 1.5, r + 1.5] },
    elements: els,
    caption: opts.caption ?? "$A=\\pi r^2$",
  });
}

/** L-shaped (or general) compound polygon from vertex list. */
export function compoundFigure(
  points: Vec[],
  dims: { at: Vec; text: string; offset?: Vec }[],
  opts: { caption?: string; unit?: string; fill?: string } = {},
): DiagramSpecInput {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  return shapeFigure({
    view: {
      x: [Math.min(...xs) - 1.2, Math.max(...xs) + 1.2],
      y: [Math.min(...ys) - 1.2, Math.max(...ys) + 1.2],
    },
    elements: [
      { t: "polygon", points, fill: opts.fill ?? "url(#g-slate)" },
      ...dims.map((d) => ({
        t: "label" as const,
        at: d.at,
        text: d.text,
        offset: d.offset ?? ([0, -0.35] as Vec),
      })),
    ],
    caption: opts.caption,
  });
}

/** Sector of a circle: centre O, radius r, angle thetaDeg, radius along +x axis. */
export function sectorFigure(
  r: number,
  thetaDeg: number,
  opts: { caption?: string; chord?: boolean; unit?: string } = {},
): DiagramSpecInput {
  const th = (thetaDeg * Math.PI) / 180;
  const p2: Vec = [r * Math.cos(th), r * Math.sin(th)];
  // Sample the arc.
  const arc: Vec[] = [];
  const n = Math.max(8, Math.ceil(thetaDeg / 8));
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * th;
    arc.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  const els: GeoElement[] = [
    { t: "circle", center: [0, 0], r, dashed: true },
    {
      t: "region",
      points: [[0, 0], arc[0], ...arc.slice(1)],
      fill: "url(#g-violet)",
      label: `$\\theta=${thetaDeg}^\\circ$`,
      labelAt: [r * 0.55 * Math.cos(th / 2), r * 0.55 * Math.sin(th / 2)],
    },
    { t: "segment", from: [0, 0], to: arc[0] },
    { t: "segment", from: [0, 0], to: p2 },
    { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
    {
      t: "angle",
      at: [0, 0],
      from: arc[0],
      to: p2,
      radius: r * 0.35,
      label: `${thetaDeg}°`,
    },
  ];
  if (opts.chord) {
    els.push({ t: "segment", from: arc[0], to: p2, dashed: true });
  }
  return shapeFigure({
    view: { x: [-r - 1.5, r * 1.3 + 1.5], y: [-r - 1.5, r * 1.2 + 1.5] },
    elements: els,
    caption:
      opts.caption ??
      `$A_{\\text{sector}}=\\frac{${thetaDeg}}{360}\\pi r^2$,\\ \\ell_{\\text{arc}}=\\frac{${thetaDeg}}{360}2\\pi r$`,
  });
}

// ---------------------------------------------------------------------------
// Trigonometry figures (unit 6)
// ---------------------------------------------------------------------------

/**
 * Right-angled triangle for SOH CAH TOA.
 * Right angle at bottom-right B; angle θ at bottom-left A.
 * Sides: AB = adjacent, BC = opposite, AC = hypotenuse.
 */
export function rightTriangleFigure(opts: {
  angle?: string;
  adjacent?: string;
  opposite?: string;
  hypotenuse?: string;
  caption?: string;
}): DiagramSpecInput {
  const A: Vec = [0, 0];
  const B: Vec = [4, 0];
  const C: Vec = [4, 3];
  const els: GeoElement[] = [
    { t: "polygon", points: [A, B, C], fill: "url(#g-blue)" },
    { t: "rightAngle", at: B, from: A, to: C },
  ];
  if (opts.angle) {
    els.push({
      t: "angle",
      at: A,
      from: B,
      to: C,
      radius: 0.9,
      label: opts.angle,
    });
  }
  const sideLabel = (a: Vec, b: Vec, text?: string, off: Vec = [0, -0.45]) => {
    if (!text) return;
    els.push({
      t: "label",
      at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      text,
      offset: off,
    });
  };
  sideLabel(A, B, opts.adjacent);
  sideLabel(B, C, opts.opposite, [0.45, 0]);
  sideLabel(A, C, opts.hypotenuse, [-0.55, 0.35]);
  return shapeFigure({
    view: { x: [-1.5, 5.5], y: [-1.5, 4.5] },
    elements: els,
    caption: opts.caption,
  });
}

/**
 * Scalene triangle ABC for sine/cosine rule questions.
 * A top, B bottom-left, C bottom-right. Side labels = text on each side,
 * angle labels at each vertex.
 */
export function triangleRuleFigure(opts: {
  sideAB?: string;
  sideBC?: string;
  sideCA?: string;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  caption?: string;
}): DiagramSpecInput {
  const A: Vec = [0, 3.2];
  const B: Vec = [-2.6, 0];
  const C: Vec = [2.8, 0];
  const els: GeoElement[] = [
    { t: "polygon", points: [A, B, C], fill: "url(#g-green)" },
  ];
  const mid = (p: Vec, q: Vec): Vec => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const outward = (p: Vec, q: Vec): Vec => {
    const m = mid(p, q);
    const cx = (A[0] + B[0] + C[0]) / 3;
    const cy = (A[1] + B[1] + C[1]) / 3;
    const dx = m[0] - cx;
    const dy = m[1] - cy;
    const len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  };
  const side = (p: Vec, q: Vec, text?: string) => {
    if (!text) return;
    const [ox, oy] = outward(p, q);
    const m = mid(p, q);
    els.push({ t: "label", at: m, text, offset: [ox * 0.7, oy * 0.7] });
  };
  side(A, B, opts.sideAB);
  side(B, C, opts.sideBC);
  side(C, A, opts.sideCA);
  const ang = (at: Vec, f: Vec, t: Vec, text?: string) => {
    if (text)
      els.push({ t: "angle", at, from: f, to: t, radius: 0.7, label: text });
  };
  ang(A, B, C, opts.angleA);
  ang(B, A, C, opts.angleB);
  ang(C, A, B, opts.angleC);
  els.push({ t: "label", at: A, text: "A", offset: [0, 0.4] });
  els.push({ t: "label", at: B, text: "B", offset: [-0.4, -0.4] });
  els.push({ t: "label", at: C, text: "C", offset: [0.4, -0.4] });
  return shapeFigure({
    view: { x: [-4.5, 4.5], y: [-1.5, 5] },
    elements: els,
    caption: opts.caption,
  });
}

/** Compass bearing: north arrow + ray at `deg` clockwise from north. */
export function bearingFigure(
  deg: number,
  opts: {
    caption?: string;
    label?: string;
    secondDeg?: number;
    secondLabel?: string;
  } = {},
): DiagramSpecInput {
  const toXY = (d: number, r: number): Vec => [
    r * Math.sin((d * Math.PI) / 180),
    r * Math.cos((d * Math.PI) / 180),
  ];
  const els: GeoElement[] = [
    { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, -0.4] },
    { t: "segment", from: [0, 0], to: [0, 3.4] },
    { t: "label", at: [0, 3.6], text: "N", offset: [0, 0.2] },
    {
      t: "curve",
      points: [
        [0.25, 3.2],
        [0.45, 3.0],
        [0.5, 2.8],
      ],
      dashed: true,
    },
    {
      t: "angle",
      at: [0, 0],
      from: [0, 3],
      to: toXY(deg, 3),
      radius: 0.9,
      label: opts.label ?? `${deg}°`,
    },
    { t: "segment", from: [0, 0], to: toXY(deg, 3.2), arrow: true },
  ];
  if (opts.secondDeg != null) {
    els.push({
      t: "segment",
      from: [0, 0],
      to: toXY(opts.secondDeg, 2.8),
      arrow: true,
    });
    els.push({
      t: "angle",
      at: [0, 0],
      from: [0, 3],
      to: toXY(opts.secondDeg, 2.6),
      radius: 1.3,
      label: opts.secondLabel ?? `${opts.secondDeg}°`,
    });
  }
  return shapeFigure({
    view: { x: [-4, 4], y: [-1, 4.5] },
    elements: els,
    caption: opts.caption ?? "Bearings are measured **clockwise from north**.",
  });
}

/**
 * Transformation figure: object polygon (+ optional image polygon) on a
 * coordinate grid. Object = blue, image = green. Optional centre/enlargement
 * labels via `points`.
 */
export function transformFigure(opts: {
  object: Vec[];
  image?: Vec[];
  /** Extra labelled points, e.g. centre of enlargement or rotation. */
  points?: Record<string, { at: Vec; label?: string }>;
  view?: { x: [number, number]; y: [number, number] };
  objectLabel?: string;
  imageLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const all = [...opts.object, ...(opts.image ?? [])];
  for (const p of Object.values(opts.points ?? {})) all.push(p.at);
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const view = opts.view ?? {
    x: [Math.min(...xs) - 2, Math.max(...xs) + 2],
    y: [Math.min(...ys) - 2, Math.max(...ys) + 2],
  };
  const els: GeoElement[] = [];
  if (opts.objectLabel) {
    const cx = opts.object.reduce((s, p) => s + p[0], 0) / opts.object.length;
    const cy = opts.object.reduce((s, p) => s + p[1], 0) / opts.object.length;
    els.push({ t: "label", at: [cx, cy], text: opts.objectLabel });
  }
  if (opts.image && opts.imageLabel) {
    const cx = opts.image.reduce((s, p) => s + p[0], 0) / opts.image.length;
    const cy = opts.image.reduce((s, p) => s + p[1], 0) / opts.image.length;
    els.push({ t: "label", at: [cx, cy], text: opts.imageLabel });
  }
  els.push({ t: "polygon", points: opts.object, fill: "url(#g-blue)" });
  if (opts.image) {
    els.push({
      t: "polygon",
      points: opts.image,
      fill: "url(#g-green)",
      dashed: true,
    });
  }
  for (const [name, pt] of Object.entries(opts.points ?? {})) {
    els.push(coordPoint(pt.at, pt.label ?? name));
  }
  return coordFigure({
    view,
    grid: true,
    axes: true,
    elements: els,
    caption: opts.caption,
  });
}

// ---------------------------------------------------------------------------
// Probability figures (unit 8) — Venn diagrams and probability trees
// ---------------------------------------------------------------------------

/**
 * Two-set Venn diagram. `aLabel`/`bLabel` name the sets; optional region
 * annotations place counts/probabilities inside each region.
 */
export function vennFigure(opts: {
  aLabel: string;
  bLabel: string;
  /** Text inside each region (A-only, A∩B, B-only, neither). */
  regions?: { aOnly?: string; both?: string; bOnly?: string; neither?: string };
  /** Universal-set label, e.g. "$$" or "40 students". */
  universe?: string;
  caption?: string;
}): DiagramSpecInput {
  const r = 1.6;
  const cA: Vec = [-0.8, 0];
  const cB: Vec = [0.8, 0];
  const els: GeoElement[] = [
    { t: "circle", center: cA, r, label: opts.aLabel },
    { t: "circle", center: cB, r, label: opts.bLabel },
    {
      t: "label",
      at: [0, 0],
      text: opts.regions?.both ?? "",
      anchor: "middle",
    },
    {
      t: "label",
      at: [-1.7, 0.55],
      text: opts.regions?.aOnly ?? "",
      anchor: "middle",
    },
    {
      t: "label",
      at: [1.7, 0.55],
      text: opts.regions?.bOnly ?? "",
      anchor: "middle",
    },
    {
      t: "label",
      at: [0, -2.4],
      text: opts.regions?.neither ?? "",
      anchor: "middle",
    },
  ];
  if (opts.universe) {
    els.push({
      t: "label",
      at: [0, 2.3],
      text: opts.universe,
      anchor: "middle",
    });
  }
  return {
    kind: "geometry",
    view: { x: [-3, 3], y: [-3, 3] },
    grid: false,
    axes: false,
    elements: els,
    caption: opts.caption,
  };
}

/** One branch of a probability tree. */
export type TreeBranch = {
  /** Outcome label, e.g. "$H$" or "red". */
  label: string;
  /** Probability written on the branch, e.g. "$\frac12$". */
  p?: string;
  children?: TreeBranch[];
};

/**
 * Probability tree figure. Levels are laid out left-to-right; each leaf gets
 * an equal horizontal slot so the tree stays readable.
 */
export function probTree(opts: {
  /** First-level branches from the root. */
  branches: TreeBranch[];
  caption?: string;
}): DiagramSpecInput {
  type Placed = {
    node: TreeBranch;
    depth: number;
    leafIndex: number;
    parent?: Placed;
  };
  const placed: Placed[] = [];
  let leafCount = 0;
  const countLeaves = (b: TreeBranch): number =>
    b.children?.length ? b.children.reduce((s, c) => s + countLeaves(c), 0) : 1;
  const walk = (b: TreeBranch, depth: number, parent?: Placed) => {
    const node: Placed = { node: b, depth, leafIndex: -1, parent };
    if (b.children?.length) {
      for (const c of b.children) walk(c, depth + 1, node);
    } else {
      node.leafIndex = leafCount++;
    }
    placed.push(node);
  };
  for (const b of opts.branches) walk(b, 1, undefined);

  // Re-walk to assign each node the midpoint of its descendant leaves.
  const span = (node: Placed): [number, number] => {
    if (node.node.children?.length) {
      const kids = placed.filter((p) => p.parent === node);
      return [
        Math.min(...kids.map((k) => span(k)[0])),
        Math.max(...kids.map((k) => span(k)[1])),
      ];
    }
    return [node.leafIndex, node.leafIndex + 1];
  };
  const totalLeaves = Math.max(
    1,
    countLeaves({ label: "", children: opts.branches }),
  );
  const xOf = (node: Placed): number => {
    const [a, b] = span(node);
    return (a + b) / 2;
  };
  const depthCount = Math.max(...placed.map((p) => p.depth));
  const W = totalLeaves * 2.2;
  const H = depthCount * 2.4 + 1.2;
  const x = (leafX: number) => leafX * (W / totalLeaves) - W / 2;
  const y = (depth: number) => H / 2 - depth * 2.4;

  const els: GeoElement[] = [];
  for (const p of placed) {
    const px = x(xOf(p));
    const py = y(p.depth);
    if (p.parent) {
      const ppx = x(xOf(p.parent));
      const ppy = y(p.parent.depth);
      els.push({ t: "segment", from: [ppx, ppy], to: [px, py] });
      if (p.node.p) {
        els.push({
          t: "label",
          at: [(ppx + px) / 2 + 0.15, (ppy + py) / 2],
          text: p.node.p,
          anchor: "start",
        });
      }
    } else {
      els.push({ t: "point", at: [0, y(0)], label: "start" });
    }
    els.push({
      t: "label",
      at: [px + 0.15, py],
      text: p.node.label,
      anchor: "start",
    });
  }
  return {
    kind: "geometry",
    view: { x: [-W / 2 - 0.5, W / 2 + 0.5], y: [-H / 2 - 0.5, H / 2 + 0.5] },
    grid: false,
    axes: false,
    elements: els,
    caption: opts.caption,
  };
}

/**
 * Vector diagram on a coordinate plane: labelled points plus arrowed
 * displacement vectors between them.
 */
export function vectorFigure(opts: {
  points?: Record<string, Vec>;
  /** Arrows [from, to] — drawn with arrowhead; label placed at midpoint. */
  arrows?: { from: Vec; to: Vec; label?: string }[];
  /** Dashed construction lines [from, to]. */
  lines?: { from: Vec; to: Vec; dashed?: boolean }[];
  view?: { x: [number, number]; y: [number, number] };
  caption?: string;
}): DiagramSpecInput {
  const all: Vec[] = [...Object.values(opts.points ?? {})];
  for (const a of opts.arrows ?? []) all.push(a.from, a.to);
  for (const l of opts.lines ?? []) all.push(l.from, l.to);
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const view = opts.view ?? {
    x: [Math.min(...xs) - 2, Math.max(...xs) + 2],
    y: [Math.min(...ys) - 2, Math.max(...ys) + 2],
  };
  const els: GeoElement[] = [];
  for (const l of opts.lines ?? []) {
    els.push({
      t: "segment",
      from: l.from,
      to: l.to,
      dashed: l.dashed ?? true,
    });
  }
  for (const a of opts.arrows ?? []) {
    els.push({ t: "segment", from: a.from, to: a.to, arrow: true });
    if (a.label) {
      els.push({
        t: "label",
        at: [(a.from[0] + a.to[0]) / 2, (a.from[1] + a.to[1]) / 2],
        text: a.label,
        offset: [0.2, 0.3],
        anchor: "start",
      });
    }
  }
  for (const [name, p] of Object.entries(opts.points ?? {})) {
    els.push(coordPoint(p, name));
  }
  return coordFigure({
    view,
    grid: true,
    axes: true,
    elements: els,
    caption: opts.caption,
  });
}
