import type { DiagramSpecInput } from "../../../../explainer/schema.ts";

/**
 * Shared figure factories for unit-4 geometry questions.
 *
 * Figures are exam-style: configuration lines plus plain-text labels in the
 * wedges ("58°", "?", "x"). Geometry label text is NOT LaTeX — write "2x+10°",
 * never "$2x+10^\\circ$".
 */

type GeoFigure = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoFigure["elements"][number];

// ---------------------------------------------------------------------------
// Two parallel lines cut by a transversal
// ---------------------------------------------------------------------------
//
// Lines y = 3 and y = -1.5; transversal through (-3,-3) and (3,4).
// Crossings: P1 = (2.14, 3) top, P2 = (-1.71, -1.5) bottom.
//
// Wedge keys (compass of the wedge at each crossing):
//   t* = top crossing, b* = bottom crossing
//   *NW/*NE = above the parallel line, *SW/*SE = below it
// Interior angles are tSW,tSE (below top line) and bNW,bNE (above bottom line).
// Corresponding = same key at both crossings; alternate = interior, opposite
// sides of the transversal (tSW<->bNE, tSE<->bNW); co-interior = interior,
// same side (tSW<->bNW, tSE<->bNE).

export type TransversalMarks = Partial<
  Record<"tNW" | "tNE" | "tSW" | "tSE" | "bNW" | "bNE" | "bSW" | "bSE", string>
>;

const P1: [number, number] = [2.14, 3];
const P2: [number, number] = [-1.71, -1.5];

/** Label offset from each crossing vertex into the wedge (math units). */
const WEDGE_OFFSET: Record<keyof TransversalMarks & string, [number, number]> =
  {
    tNW: [-1.05, 0.5],
    tNE: [0.85, 0.4],
    tSW: [-0.85, -0.4],
    tSE: [0.42, -0.9],
    bNW: [-0.42, 0.9],
    bNE: [0.85, 0.4],
    bSW: [-0.9, -0.42],
    bSE: [0.42, -0.9],
  };

export function parallelTransversal(
  marks: TransversalMarks,
  caption?: string,
): DiagramSpecInput {
  const elements: GeoElement[] = [
    {
      t: "line",
      through: [
        [-6, 3],
        [6, 3],
      ],
    },
    {
      t: "line",
      through: [
        [-6, -1.5],
        [6, -1.5],
      ],
    },
    {
      t: "parallels",
      on: [
        [-5.6, 3],
        [-4.2, 3],
      ],
    },
    {
      t: "parallels",
      on: [
        [-5.6, -1.5],
        [-4.2, -1.5],
      ],
    },
    {
      t: "line",
      through: [
        [-3, -3],
        [3, 4],
      ],
    },
  ];
  for (const [key, text] of Object.entries(marks)) {
    if (!text) continue;
    const [vx, vy] = key.startsWith("t") ? P1 : P2;
    const [dx, dy] = WEDGE_OFFSET[key as keyof typeof WEDGE_OFFSET];
    elements.push({ t: "label", at: [vx + dx, vy + dy], text });
  }
  return {
    kind: "geometry",
    view: { x: [-7, 7], y: [-4.5, 5] },
    elements,
    caption,
  };
}

// ---------------------------------------------------------------------------
// Angles on a straight line (horizontal line + one ray through O)
// ---------------------------------------------------------------------------
//
// `rayTo` is the direction point of the ray from O; the left angle spans
// 180° minus the ray's elevation, the right angle the elevation itself.
// Pass `leftLabel`/`rightLabel` as plain text ("x", "2x+30", "A", "108°").

export function straightLineAngles(opts: {
  rayTo: [number, number];
  leftLabel?: string;
  rightLabel?: string;
  leftFrom?: [number, number];
  rightFrom?: [number, number];
  view?: GeoFigure["view"];
}): DiagramSpecInput {
  const { rayTo, leftLabel, rightLabel } = opts;
  const elements: GeoElement[] = [
    {
      t: "line",
      through: [
        [-6, 0],
        [6, 0],
      ],
    },
    { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.9] },
    { t: "segment", from: [0, 0], to: rayTo },
  ];
  if (leftLabel) {
    elements.push({
      t: "angle",
      at: [0, 0],
      from: opts.leftFrom ?? [-4, 0],
      to: rayTo,
      label: leftLabel,
    });
  }
  if (rightLabel) {
    elements.push({
      t: "angle",
      at: [0, 0],
      from: rayTo,
      to: opts.rightFrom ?? [4, 0],
      label: rightLabel,
    });
  }
  return {
    kind: "geometry",
    view: opts.view ?? { x: [-7, 7], y: [-1.5, 5] },
    elements,
  };
}

// ---------------------------------------------------------------------------
// Two straight lines intersecting at O (an "X")
// ---------------------------------------------------------------------------
//
// Wedge keys: t = top, b = bottom, l = left, r = right.
// Opposite pairs: t<->b, l<->r. Adjacent pairs share an arm.

export type CrossMarks = Partial<Record<"t" | "b" | "l" | "r", string>>;

const CROSS_DIRS: Record<
  string,
  { from: [number, number]; to: [number, number] }
> = {
  t: { from: [4, 3], to: [-4, 3] },
  b: { from: [-4, -3], to: [4, -3] },
  l: { from: [-4, 3], to: [-4, -3] },
  r: { from: [4, 3], to: [4, -3] },
};

export function intersectingLines(
  marks: CrossMarks,
  caption?: string,
): DiagramSpecInput {
  const elements: GeoElement[] = [
    {
      t: "line",
      through: [
        [-4, -3],
        [4, 3],
      ],
    },
    {
      t: "line",
      through: [
        [-4, 3],
        [4, -3],
      ],
    },
    { t: "point", at: [0, 0], label: "O", labelOffset: [0.8, 0.8] },
  ];
  for (const [key, text] of Object.entries(marks)) {
    if (!text) continue;
    const k = key as keyof typeof CROSS_DIRS;
    elements.push({
      t: "angle",
      at: [0, 0],
      ...CROSS_DIRS[k],
      label: text,
    });
  }
  return {
    kind: "geometry",
    view: { x: [-5, 5], y: [-4, 4] },
    elements,
    caption,
  };
}

// ---------------------------------------------------------------------------
// Triangle ABC — A top, B bottom-left, C bottom-right
// ---------------------------------------------------------------------------
//
// Vertex angle labels go in `marks.a/b/c` (plain text: "x", "65°", "?").
// `isosceles` draws tick marks on AB and AC and labels the base angles equal.

export type TriangleMarks = { a?: string; b?: string; c?: string };

const TRI_A: [number, number] = [0, 3.4];
const TRI_B: [number, number] = [-3.2, -1.6];
const TRI_C: [number, number] = [3.2, -1.6];

const TRI_VIEW: { x: [number, number]; y: [number, number] } = {
  x: [-5, 5],
  y: [-3, 5],
};

function vertexLabel(
  at: [number, number],
  text: string,
  dx: number,
  dy: number,
): GeoElement {
  return { t: "label", at: [at[0] + dx, at[1] + dy], text };
}

export function triangleFigure(
  marks: TriangleMarks,
  opts?: {
    isosceles?: boolean;
    equalTicks?: "ab-ac" | "ab-bc" | "ac-bc";
    caption?: string;
  },
): DiagramSpecInput {
  const elements: GeoElement[] = [
    { t: "segment", from: TRI_A, to: TRI_B },
    { t: "segment", from: TRI_B, to: TRI_C },
    { t: "segment", from: TRI_C, to: TRI_A },
    vertexLabel(TRI_A, "A", 0, 0.75),
    vertexLabel(TRI_B, "B", -0.85, -0.55),
    vertexLabel(TRI_C, "C", 0.85, -0.55),
  ];
  const vertexAngles: [
    keyof TriangleMarks,
    [number, number],
    [number, number],
    [number, number],
  ][] = [
    ["a", TRI_A, TRI_B, TRI_C],
    ["b", TRI_B, TRI_A, TRI_C],
    ["c", TRI_C, TRI_A, TRI_B],
  ];
  for (const [key, at, from, to] of vertexAngles) {
    const text = marks[key];
    if (text) elements.push({ t: "angle", at, from, to, label: text });
  }
  if (opts?.isosceles || opts?.equalTicks) {
    const pairs: Record<string, [[number, number], [number, number]][]> = {
      "ab-ac": [
        [TRI_A, TRI_B],
        [TRI_A, TRI_C],
      ],
      "ab-bc": [
        [TRI_A, TRI_B],
        [TRI_B, TRI_C],
      ],
      "ac-bc": [
        [TRI_A, TRI_C],
        [TRI_B, TRI_C],
      ],
    };
    for (const [a, b] of pairs[opts.equalTicks ?? "ab-ac"]) {
      elements.push({ t: "ticks", on: [a, b], count: 1 });
    }
  }
  return { kind: "geometry", view: TRI_VIEW, elements, caption: opts?.caption };
}

// ---------------------------------------------------------------------------
// Triangle with an exterior angle at B (side CB extended to D)
// ---------------------------------------------------------------------------
//
// Exterior angle at B is between ray B->D and side B->A. Interior opposite
// angles are at A and C.

const EXT_D: [number, number] = [-6.4, -1.6];

export function exteriorTriangleFigure(opts: {
  exterior?: string;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  caption?: string;
}): DiagramSpecInput {
  const elements: GeoElement[] = [
    { t: "segment", from: TRI_A, to: TRI_B },
    { t: "segment", from: TRI_B, to: TRI_C },
    { t: "segment", from: TRI_C, to: TRI_A },
    { t: "segment", from: TRI_B, to: EXT_D, dashed: true },
    vertexLabel(TRI_A, "A", 0, 0.75),
    vertexLabel(TRI_B, "B", -0.85, -0.55),
    vertexLabel(TRI_C, "C", 0.85, -0.55),
    vertexLabel(EXT_D, "D", -0.4, -0.7),
  ];
  if (opts.exterior) {
    elements.push({
      t: "angle",
      at: TRI_B,
      from: EXT_D,
      to: TRI_A,
      label: opts.exterior,
    });
  }
  if (opts.angleA) {
    elements.push({
      t: "angle",
      at: TRI_A,
      from: TRI_B,
      to: TRI_C,
      label: opts.angleA,
    });
  }
  if (opts.angleB) {
    elements.push({
      t: "angle",
      at: TRI_B,
      from: TRI_C,
      to: TRI_A,
      label: opts.angleB,
    });
  }
  if (opts.angleC) {
    elements.push({
      t: "angle",
      at: TRI_C,
      from: TRI_A,
      to: TRI_B,
      label: opts.angleC,
    });
  }
  return {
    kind: "geometry",
    view: { x: [-8, 5], y: [-3, 5] },
    elements,
    caption: opts.caption,
  };
}

// ---------------------------------------------------------------------------
// Quadrilateral ABCD — A top-left, B top-right, C bottom-right, D bottom-left
// ---------------------------------------------------------------------------
//
// `shape` picks the vertex layout: "generic" (irregular), "parallelogram"
// (AB ∥ DC, AD ∥ BC with arrow marks) or "trapezium" (AB ∥ DC only).
// Angle labels go in marks.a/b/c/d as plain text.

export type QuadMarks = { a?: string; b?: string; c?: string; d?: string };
export type QuadShape = "generic" | "parallelogram" | "trapezium";

const QUAD_VERTS: Record<
  QuadShape,
  {
    A: [number, number];
    B: [number, number];
    C: [number, number];
    D: [number, number];
  }
> = {
  generic: {
    A: [-2.8, 1.7],
    B: [2.8, 1.5],
    C: [3.0, -1.6],
    D: [-2.2, -1.7],
  },
  parallelogram: {
    A: [-2.8, 1.5],
    B: [2.4, 1.5],
    C: [3.4, -1.5],
    D: [-1.8, -1.5],
  },
  trapezium: {
    A: [-1.6, 1.5],
    B: [1.6, 1.5],
    C: [3.2, -1.5],
    D: [-3.2, -1.5],
  },
};

/** Outward offsets for vertex letter labels. */
const QUAD_LABEL_OFF: Record<"A" | "B" | "C" | "D", [number, number]> = {
  A: [-0.75, 0.55],
  B: [0.75, 0.55],
  C: [0.75, -0.55],
  D: [-0.75, -0.55],
};

export function quadrilateralFigure(
  shape: QuadShape,
  marks: QuadMarks,
  opts?: {
    caption?: string;
    /** Draw a dashed diagonal, e.g. "ac" splits the quad into two triangles. */
    diagonal?: "ac" | "bd";
    /** Tick marks on sides (1/2/3 = number of ticks), for equal-side pairs. */
    sideTicks?: Partial<Record<"ab" | "bc" | "cd" | "da", 1 | 2 | 3>>;
  },
): DiagramSpecInput {
  const v = QUAD_VERTS[shape];
  const elements: GeoElement[] = [
    { t: "segment", from: v.A, to: v.B },
    { t: "segment", from: v.B, to: v.C },
    { t: "segment", from: v.C, to: v.D },
    { t: "segment", from: v.D, to: v.A },
  ];
  if (shape === "parallelogram") {
    elements.push(
      { t: "parallels", on: [v.A, v.B], arrows: 1 },
      { t: "parallels", on: [v.D, v.C], arrows: 1 },
      { t: "parallels", on: [v.A, v.D], arrows: 2 },
      { t: "parallels", on: [v.B, v.C], arrows: 2 },
    );
  } else if (shape === "trapezium") {
    elements.push(
      { t: "parallels", on: [v.A, v.B], arrows: 1 },
      { t: "parallels", on: [v.D, v.C], arrows: 1 },
    );
  }
  if (opts?.diagonal === "ac") {
    elements.push({ t: "segment", from: v.A, to: v.C, dashed: true });
  } else if (opts?.diagonal === "bd") {
    elements.push({ t: "segment", from: v.B, to: v.D, dashed: true });
  }
  const sideEnds: Record<
    "ab" | "bc" | "cd" | "da",
    [[number, number], [number, number]]
  > = {
    ab: [v.A, v.B],
    bc: [v.B, v.C],
    cd: [v.C, v.D],
    da: [v.D, v.A],
  };
  for (const [side, count] of Object.entries(opts?.sideTicks ?? {})) {
    if (!count) continue;
    const [a, b] = sideEnds[side as keyof typeof sideEnds];
    elements.push({ t: "ticks", on: [a, b], count: count as 1 | 2 | 3 });
  }
  for (const key of ["A", "B", "C", "D"] as const) {
    const [dx, dy] = QUAD_LABEL_OFF[key];
    elements.push(vertexLabel(v[key], key, dx, dy));
  }
  const vertexAngles: [
    keyof QuadMarks,
    "A" | "B" | "C" | "D",
    "A" | "B" | "C" | "D",
    "A" | "B" | "C" | "D",
  ][] = [
    ["a", "A", "B", "D"],
    ["b", "B", "A", "C"],
    ["c", "C", "B", "D"],
    ["d", "D", "C", "A"],
  ];
  for (const [key, at, from, to] of vertexAngles) {
    const text = marks[key];
    if (text)
      elements.push({
        t: "angle",
        at: v[at],
        from: v[from],
        to: v[to],
        label: text,
      });
  }
  return {
    kind: "geometry",
    view: { x: [-5, 5], y: [-3, 4] },
    elements,
    caption: opts?.caption,
  };
}

// ---------------------------------------------------------------------------
// Regular polygon with n sides (vertex 0 at top, clockwise)
// ---------------------------------------------------------------------------
//
// `vertexAngles[i]` labels the interior angle at vertex i (plain text).
// `exteriorAngles` maps vertex index -> label drawn outside that vertex
// (extends the incoming side). `triangulate` draws dashed diagonals from
// vertex 0 to show the (n-2) triangle split.

export type PolygonOpts = {
  vertexAngles?: (string | undefined)[];
  exteriorAngles?: Record<number, string>;
  triangulate?: boolean;
  radius?: number;
  caption?: string;
};

const POLY_R = 4;
const POLY_VIEW: { x: [number, number]; y: [number, number] } = {
  x: [-5.5, 5.5],
  y: [-5.5, 5.5],
};

function polyVertex(n: number, i: number, r = POLY_R): [number, number] {
  const theta = Math.PI / 2 - (i * 2 * Math.PI) / n;
  return [r * Math.cos(theta), r * Math.sin(theta)];
}

export function regularPolygonFigure(
  n: number,
  opts: PolygonOpts = {},
): DiagramSpecInput {
  const r = opts.radius ?? POLY_R;
  const verts: [number, number][] = Array.from({ length: n }, (_, i) =>
    polyVertex(n, i, r),
  );
  const elements: GeoElement[] = [
    { t: "polygon", points: verts, fill: "none" },
  ];
  if (opts.triangulate) {
    for (let i = 2; i <= n - 2; i++) {
      elements.push({
        t: "segment",
        from: verts[0]!,
        to: verts[i]!,
        dashed: true,
      });
    }
  }
  const at = (i: number) => verts[i]!;
  const prev = (i: number) => verts[(i - 1 + n) % n]!;
  const next = (i: number) => verts[(i + 1) % n]!;
  opts.vertexAngles?.forEach((text, i) => {
    if (text) {
      elements.push({
        t: "angle",
        at: at(i),
        from: next(i),
        to: prev(i),
        label: text,
      });
    }
  });
  for (const [iStr, text] of Object.entries(opts.exteriorAngles ?? {})) {
    const i = Number(iStr);
    const ext: [number, number] = [
      at(i)[0] + (at(i)[0] - prev(i)[0]),
      at(i)[1] + (at(i)[1] - prev(i)[1]),
    ];
    elements.push({ t: "segment", from: at(i), to: ext, dashed: true });
    elements.push({
      t: "angle",
      at: at(i),
      from: ext,
      to: next(i),
      label: text,
    });
  }
  return {
    kind: "geometry",
    view: POLY_VIEW,
    elements,
    caption: opts.caption,
  };
}

// ---------------------------------------------------------------------------
// Triangle pair — congruence figures
// ---------------------------------------------------------------------------
//
// Two triangles side by side (left = ABC-ish, right = DEF-ish) with tick
// marks for equal sides, arc labels for equal/given angles, right-angle
// squares and optional side-length labels. `shape: "right"` draws a
// right-angled triangle (right angle at C) for RHS questions.

export type TriShape = "generic" | "right";

export type TriMarkSpec = {
  shape?: TriShape;
  /** Tick counts per side: 1/2/3 ticks = that many equal-side marks. */
  ticks?: Partial<Record<"ab" | "bc" | "ca", 1 | 2 | 3>>;
  /** Interior angle arc labels at a/b/c (plain text: "=", "60°", "?"). */
  angles?: Partial<Record<"a" | "b" | "c", string>>;
  /** Draw a right-angle square at this vertex (implied "c" for shape "right"). */
  rightAt?: "a" | "b" | "c";
  /** Vertex letter overrides (defaults A,B,C / D,E,F). */
  vertexLabels?: Partial<Record<"a" | "b" | "c", string>>;
  /** Side length labels (plain text: "5", "9 cm" -> write "9"). */
  sideLabels?: Partial<Record<"ab" | "bc" | "ca", string>>;
};

const TRI_TEMPLATES: Record<
  TriShape,
  { a: [number, number]; b: [number, number]; c: [number, number] }
> = {
  generic: { a: [0, 2.8], b: [-2.6, -1.5], c: [2.6, -1.5] },
  right: { a: [1.6, 2.4], b: [-2.8, -1.5], c: [1.6, -1.5] },
};

function triVerts(spec: TriMarkSpec, ox: number) {
  const t = TRI_TEMPLATES[spec.shape ?? "generic"];
  return {
    a: [t.a[0] + ox, t.a[1]] as [number, number],
    b: [t.b[0] + ox, t.b[1]] as [number, number],
    c: [t.c[0] + ox, t.c[1]] as [number, number],
  };
}

function triElements(
  spec: TriMarkSpec,
  ox: number,
  defaultLabels: [string, string, string],
): GeoElement[] {
  const v = triVerts(spec, ox);
  const map = { a: v.a, b: v.b, c: v.c } as const;
  const elements: GeoElement[] = [
    { t: "segment", from: v.a, to: v.b },
    { t: "segment", from: v.b, to: v.c },
    { t: "segment", from: v.c, to: v.a },
  ];
  const sides: Record<
    "ab" | "bc" | "ca",
    [[number, number], [number, number]]
  > = {
    ab: [v.a, v.b],
    bc: [v.b, v.c],
    ca: [v.c, v.a],
  };
  for (const [side, count] of Object.entries(spec.ticks ?? {})) {
    if (!count) continue;
    const [p, q] = sides[side as keyof typeof sides];
    elements.push({ t: "ticks", on: [p, q], count: count as 1 | 2 | 3 });
  }
  // Side length labels — pushed after angle arcs so arcs render beneath text.
  const sideLabelEls: GeoElement[] = [];
  const centroid: [number, number] = [
    (v.a[0] + v.b[0] + v.c[0]) / 3,
    (v.a[1] + v.b[1] + v.c[1]) / 3,
  ];
  for (const [side, text] of Object.entries(spec.sideLabels ?? {})) {
    if (!text) continue;
    const [p, q] = sides[side as keyof typeof sides];
    const mid: [number, number] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const dx = mid[0] - centroid[0];
    const dy = mid[1] - centroid[1];
    const len = Math.hypot(dx, dy) || 1;
    sideLabelEls.push({
      t: "label",
      at: [mid[0] + (dx / len) * 0.62, mid[1] + (dy / len) * 0.62],
      text,
    });
  }
  const neighbors: Record<"a" | "b" | "c", ["a" | "b" | "c", "a" | "b" | "c"]> =
    {
      a: ["b", "c"],
      b: ["a", "c"],
      c: ["a", "b"],
    };
  for (const key of ["a", "b", "c"] as const) {
    const text = spec.angles?.[key];
    if (text) {
      const [n1, n2] = neighbors[key];
      elements.push({
        t: "angle",
        at: map[key],
        from: map[n1],
        to: map[n2],
        label: text,
      });
    }
  }
  const rightAt = spec.rightAt ?? (spec.shape === "right" ? "c" : undefined);
  if (rightAt) {
    const [n1, n2] = neighbors[rightAt];
    elements.push({
      t: "rightAngle",
      at: map[rightAt],
      from: map[n1],
      to: map[n2],
    });
  }
  (["a", "b", "c"] as const).forEach((key, i) => {
    const letter = spec.vertexLabels?.[key] ?? defaultLabels[i]!;
    const off: Record<string, [number, number]> = {
      a: [0, 0.65],
      b: [-0.7, -0.55],
      c: [0.7, -0.55],
    };
    elements.push(vertexLabel(map[key], letter, off[key]![0], off[key]![1]));
  });
  elements.push(...sideLabelEls);
  return elements;
}

export function trianglePair(
  left: TriMarkSpec,
  right: TriMarkSpec,
  opts?: { caption?: string },
): DiagramSpecInput {
  const elements: GeoElement[] = [
    ...triElements(left, -5.1, ["A", "B", "C"]),
    ...triElements(right, 5.1, ["D", "E", "F"]),
  ];
  return {
    kind: "geometry",
    view: { x: [-9, 9], y: [-3.2, 4.2] },
    elements,
    caption: opts?.caption,
  };
}

// ---------------------------------------------------------------------------
// Similar triangle pair — same shape, different size, side labels
// ---------------------------------------------------------------------------

const SIM_LEFT: {
  a: [number, number];
  b: [number, number];
  c: [number, number];
} = {
  a: [-7.4, 1.5],
  b: [-3.2, -1.8],
  c: [-5.8, -1.8],
};
// Right triangle = left scaled ~1.4 about its own centroid, shifted right.
const SIM_RIGHT: {
  a: [number, number];
  b: [number, number];
  c: [number, number];
} = {
  a: [1.9, 3.1],
  b: [7.8, -1.5],
  c: [4.1, -1.5],
};

function sideMidpointLabel(
  p: [number, number],
  q: [number, number],
  centroid: [number, number],
  text: string,
): GeoElement {
  const mid: [number, number] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const dx = mid[0] - centroid[0];
  const dy = mid[1] - centroid[1];
  const len = Math.hypot(dx, dy) || 1;
  return {
    t: "label",
    at: [mid[0] + (dx / len) * 0.6, mid[1] + (dy / len) * 0.6],
    text,
  };
}

export function similarTrianglePair(opts?: {
  /** Corresponding side to label: which side, and the text on each triangle. */
  side?: { which: "ab" | "bc" | "ca"; left: string; right: string };
  /** Draw "=" arc labels at vertex A of each triangle (equal angles). */
  equalAngles?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const sidesOf = (v: {
    a: [number, number];
    b: [number, number];
    c: [number, number];
  }) => ({
    ab: [v.a, v.b] as [[number, number], [number, number]],
    bc: [v.b, v.c] as [[number, number], [number, number]],
    ca: [v.c, v.a] as [[number, number], [number, number]],
  });
  const centroidOf = (v: {
    a: [number, number];
    b: [number, number];
    c: [number, number];
  }): [number, number] => [
    (v.a[0] + v.b[0] + v.c[0]) / 3,
    (v.a[1] + v.b[1] + v.c[1]) / 3,
  ];
  const elements: GeoElement[] = [];
  for (const [v, labels] of [
    [SIM_LEFT, ["A", "B", "C"]],
    [SIM_RIGHT, ["D", "E", "F"]],
  ] as const) {
    elements.push(
      { t: "segment", from: v.a, to: v.b },
      { t: "segment", from: v.b, to: v.c },
      { t: "segment", from: v.c, to: v.a },
    );
    const centroid = centroidOf(v);
    if (opts?.equalAngles) {
      elements.push({ t: "angle", at: v.a, from: v.b, to: v.c, label: "=" });
    }
    (["a", "b", "c"] as const).forEach((key, i) => {
      const off: Record<string, [number, number]> = {
        a: [0, 0.65],
        b: [-0.7, -0.55],
        c: [0.7, -0.55],
      };
      elements.push(
        vertexLabel(v[key], labels[i]!, off[key]![0], off[key]![1]),
      );
    });
    void centroid;
    void sidesOf;
  }
  if (opts?.side) {
    const { which, left, right } = opts.side;
    const ls = sidesOf(SIM_LEFT)[which];
    const rs = sidesOf(SIM_RIGHT)[which];
    elements.push(
      sideMidpointLabel(ls[0], ls[1], centroidOf(SIM_LEFT), left),
      sideMidpointLabel(rs[0], rs[1], centroidOf(SIM_RIGHT), right),
    );
  }
  return {
    kind: "geometry",
    view: { x: [-9, 9], y: [-3.4, 4.4] },
    elements,
    caption: opts?.caption,
  };
}

// ---------------------------------------------------------------------------
// Two rectangles side by side, different sizes (photos, maps, models)
// ---------------------------------------------------------------------------

export function rectPairFigure(opts: {
  /** Lengths being compared, e.g. 4 and 10 for a 4cm -> 10cm photo. */
  left: number;
  right: number;
  leftLabel: string;
  rightLabel: string;
  /** Small caption above each rect, e.g. "original" / "enlarged". */
  leftTag?: string;
  rightTag?: string;
  caption?: string;
}): DiagramSpecInput {
  // Right rect fixed at width 5; left scaled by the ratio.
  const rw = 5;
  const rh = 3.4;
  const scale = opts.left / opts.right;
  const lw = rw * scale;
  const lh = rh * scale;
  const leftX = -2.4 - lw;
  const rightX = 0.4;
  const baseY = -1.7;
  const elements: GeoElement[] = [
    {
      t: "polygon",
      points: [
        [leftX, baseY],
        [leftX + lw, baseY],
        [leftX + lw, baseY + lh],
        [leftX, baseY + lh],
      ],
      fill: "none",
    },
    {
      t: "polygon",
      points: [
        [rightX, baseY],
        [rightX + rw, baseY],
        [rightX + rw, baseY + rh],
        [rightX, baseY + rh],
      ],
      fill: "none",
    },
    { t: "label", at: [leftX + lw / 2, baseY - 0.55], text: opts.leftLabel },
    { t: "label", at: [rightX + rw / 2, baseY - 0.55], text: opts.rightLabel },
  ];
  if (opts.leftTag) {
    elements.push({
      t: "label",
      at: [leftX + lw / 2, baseY + lh + 0.55],
      text: opts.leftTag,
    });
  }
  if (opts.rightTag) {
    elements.push({
      t: "label",
      at: [rightX + rw / 2, baseY + rh + 0.55],
      text: opts.rightTag,
    });
  }
  return {
    kind: "geometry",
    view: { x: [-8.5, 8.5], y: [-3, 5.5] },
    elements,
    caption: opts.caption,
  };
}

// ---------------------------------------------------------------------------
// Triangle with median AD to midpoint D of BC, AD perpendicular to BC
// ---------------------------------------------------------------------------

export function medianAltitudeFigure(opts?: {
  /** Label for angle BAD (between AB and the median). */
  angleLeft?: string;
  /** Label for angle CAD (between the median and AC). */
  angleRight?: string;
  caption?: string;
}): DiagramSpecInput {
  const A: [number, number] = [0, 3];
  const B: [number, number] = [-3, -1.6];
  const C: [number, number] = [3, -1.6];
  const D: [number, number] = [0, -1.6];
  const elements: GeoElement[] = [
    { t: "segment", from: A, to: B },
    { t: "segment", from: B, to: C },
    { t: "segment", from: C, to: A },
    { t: "segment", from: A, to: D },
    { t: "rightAngle", at: D, from: B, to: A },
    { t: "ticks", on: [B, D], count: 1 },
    { t: "ticks", on: [D, C], count: 1 },
    vertexLabel(A, "A", 0, 0.7),
    vertexLabel(B, "B", -0.85, -0.55),
    vertexLabel(C, "C", 0.85, -0.55),
    vertexLabel(D, "D", 0.75, -0.55),
  ];
  if (opts?.angleLeft) {
    elements.push({ t: "angle", at: A, from: B, to: D, label: opts.angleLeft });
  }
  if (opts?.angleRight) {
    elements.push({
      t: "angle",
      at: A,
      from: D,
      to: C,
      label: opts.angleRight,
    });
  }
  return {
    kind: "geometry",
    view: { x: [-5, 5], y: [-3, 4] },
    elements,
    caption: opts?.caption,
  };
}

// ---------------------------------------------------------------------------
// Circle figures — circle theorems
// ---------------------------------------------------------------------------
//
// `circleFigure` is a generic builder: named points are either angles in
// degrees on the circumference or absolute [x,y] coordinates (external
// points like P). Segments connect two point names ("OA", "AB", "PT"),
// where "O" is always the centre. Angle specs accept the same point names;
// suffix "~" places a point 0.9 units along the tangent direction at that
// circumference point (perpendicular to the radius), and "~-" reverses it —
// used to mark tangent–chord angles.

export type CirclePointSpec = number | [number, number];

export type CircleFigureOpts = {
  /** Circle radius (default 4). */
  radius?: number;
  /** Centre (default [0,0]). */
  center?: [number, number];
  /** Named points: angle in degrees on the circumference, or absolute coords. */
  points?: Record<string, CirclePointSpec>;
  /** Two-letter point-name pairs to draw as segments ("OA", "AB", "PT"). */
  segments?: string[];
  /** Two-letter pairs drawn as infinite lines. */
  lines?: string[];
  /** Point names on the circumference; draws the tangent line at each. */
  tangents?: string[];
  /** Angle markers: arc at `at` between rays to `from` and `to`. */
  angles?: {
    at: string;
    from: string;
    to: string;
    label?: string;
    radius?: number;
  }[];
  /** Equal-side tick counts per segment name. */
  ticks?: { on: string; count: 1 | 2 | 3 }[];
  /** Right-angle squares. */
  rightAngles?: { at: string; from: string; to: string }[];
  /** Point label overrides (default = point name). */
  labels?: Record<string, string>;
  /** Hide a point's label entirely. */
  hideLabels?: string[];
  caption?: string;
};

function circlePointCoords(
  spec: CirclePointSpec,
  center: [number, number],
  r: number,
): [number, number] {
  if (typeof spec === "number") {
    const rad = (spec * Math.PI) / 180;
    return [center[0] + r * Math.cos(rad), center[1] + r * Math.sin(rad)];
  }
  return spec;
}

export function circleFigure(opts: CircleFigureOpts): DiagramSpecInput {
  const r = opts.radius ?? 4;
  const c: [number, number] = opts.center ?? [0, 0];
  const coords = new Map<string, [number, number]>();
  coords.set("O", c);
  for (const [name, spec] of Object.entries(opts.points ?? {})) {
    coords.set(name, circlePointCoords(spec, c, r));
  }

  const resolve = (name: string): [number, number] => {
    if (name === "O") return c;
    const direct = coords.get(name);
    if (direct) return direct;
    // "~" suffix: point pushed 0.9 along the tangent at that circumference
    // point (perpendicular to the radius). "~-" flips the direction.
    let neg = false;
    let base = name;
    if (base.endsWith("~-")) {
      neg = true;
      base = base.slice(0, -2);
    } else if (base.endsWith("~")) {
      base = base.slice(0, -1);
    }
    const p = coords.get(base);
    if (!p) return c;
    const dx = p[0] - c[0];
    const dy = p[1] - c[1];
    const len = Math.hypot(dx, dy) || 1;
    const s = neg ? -0.9 : 0.9;
    return [p[0] + (-dy / len) * s, p[1] + (dx / len) * s];
  };
  const pair = (seg: string): [[number, number], [number, number]] => [
    resolve(seg[0]!),
    resolve(seg[1]!),
  ];

  const elements: GeoElement[] = [{ t: "circle", center: c, r }];
  for (const seg of opts.segments ?? []) {
    const [p, q] = pair(seg);
    elements.push({ t: "segment", from: p, to: q });
  }
  for (const ln of opts.lines ?? []) {
    const [p, q] = pair(ln);
    elements.push({ t: "line", through: [p, q] });
  }
  for (const tn of opts.tangents ?? []) {
    const tp = resolve(tn);
    const dx = tp[0] - c[0];
    const dy = tp[1] - c[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = (-dy / len) * (r + 2.5);
    const py = (dx / len) * (r + 2.5);
    elements.push({
      t: "line",
      through: [
        [tp[0] - px, tp[1] - py],
        [tp[0] + px, tp[1] + py],
      ],
    });
  }
  for (const a of opts.angles ?? []) {
    elements.push({
      t: "angle",
      at: resolve(a.at),
      from: resolve(a.from),
      to: resolve(a.to),
      radius: a.radius,
      label: a.label,
    });
  }
  for (const t of opts.ticks ?? []) {
    const [p, q] = pair(t.on);
    elements.push({ t: "ticks", on: [p, q], count: t.count });
  }
  for (const ra of opts.rightAngles ?? []) {
    elements.push({
      t: "rightAngle",
      at: resolve(ra.at),
      from: resolve(ra.from),
      to: resolve(ra.to),
    });
  }

  // Labels: circumference points push outward from centre; external
  // (absolute) points push away from centre too; O sits offset up-right.
  const hidden = new Set(opts.hideLabels ?? []);
  const labelFor = (name: string, p: [number, number]) => {
    if (hidden.has(name)) return;
    const text = opts.labels?.[name] ?? name;
    let dx = p[0] - c[0];
    let dy = p[1] - c[1];
    if (name === "O") {
      dx = 0.55;
      dy = 0.55;
    }
    const len = Math.hypot(dx, dy) || 1;
    const dist = name === "O" ? 0.75 : 0.85;
    elements.push({
      t: "label",
      at: [p[0] + (dx / len) * dist, p[1] + (dy / len) * dist],
      text,
    });
  };
  for (const [name, p] of coords) {
    if (name === "O") continue;
    labelFor(name, p);
  }
  labelFor("O", c);

  // View: bounding box over circle + all points, with margin.
  let minX = c[0] - r - 1.4;
  let maxX = c[0] + r + 1.4;
  let minY = c[1] - r - 1.4;
  let maxY = c[1] + r + 1.4;
  for (const [, p] of coords) {
    minX = Math.min(minX, p[0] - 1.2);
    maxX = Math.max(maxX, p[0] + 1.2);
    minY = Math.min(minY, p[1] - 1.2);
    maxY = Math.max(maxY, p[1] + 1.2);
  }
  const w = maxX - minX;
  const h = maxY - minY;
  const pad = Math.max(0.4, (w - h) * 0.08);
  return {
    kind: "geometry",
    view: {
      x: [minX - pad, maxX + pad],
      y: [minY - pad * 0.7, maxY + pad * 0.7],
    },
    elements,
    caption: opts.caption,
  };
}

/**
 * Two tangents from external point P touching the circle at A and B.
 * `p` is P's absolute position, or pass `pPolar: [angleDeg, distance]`.
 * The true tangent points are computed from the circle geometry.
 */
export function twoTangentsFigure(opts: {
  /** Circle radius (default 4). */
  radius?: number;
  /** External point as absolute [x,y] coordinates. */
  p?: [number, number];
  /** External point as [angleDeg, distance] from the centre. */
  pPolar?: [number, number];
  /** Point names: external point, tangent1, tangent2 (defaults P, A, B). */
  names?: { p?: string; t1?: string; t2?: string };
  /** Draw chord AB between the tangent points. */
  chord?: boolean;
  /** Draw radius OM to midpoint M of chord AB (adds point M + segment OM). */
  midpoint?: boolean;
  /** Angle marker at P between PO and the first tangent. */
  angleAtP?: { label?: string };
  caption?: string;
}): DiagramSpecInput {
  const r = opts.radius ?? 4;
  const c: [number, number] = [0, 0];
  const P: [number, number] = opts.pPolar
    ? [
        c[0] + opts.pPolar[1] * Math.cos((opts.pPolar[0] * Math.PI) / 180),
        c[1] + opts.pPolar[1] * Math.sin((opts.pPolar[0] * Math.PI) / 180),
      ]
    : (opts.p ?? [7, -5]);
  const d = Math.hypot(P[0] - c[0], P[1] - c[1]);
  const thetaP = Math.atan2(P[1] - c[1], P[0] - c[0]);
  const alpha = Math.acos(Math.min(1, r / d)); // half-angle between the two radii to touch points
  const touch = (sign: 1 | -1): [number, number] => [
    c[0] + r * Math.cos(thetaP + sign * alpha),
    c[1] + r * Math.sin(thetaP + sign * alpha),
  ];
  const T1 = touch(1);
  const T2 = touch(-1);
  const np = opts.names ?? {};
  const PN = np.p ?? "P";
  const T1N = np.t1 ?? "A";
  const T2N = np.t2 ?? "B";

  const points: Record<string, CirclePointSpec> = {
    [PN]: P,
    [T1N]: T1,
    [T2N]: T2,
  };
  const segments = [`${PN}${T1N}`, `${PN}${T2N}`, `O${T1N}`, `O${T2N}`];
  if (opts.chord || opts.midpoint) segments.push(`${T1N}${T2N}`);
  const rightAngles = [
    { at: T1N, from: PN, to: "O" },
    { at: T2N, from: PN, to: "O" },
  ];
  const ticks = [
    { on: `${PN}${T1N}`, count: 1 as const },
    { on: `${PN}${T2N}`, count: 1 as const },
  ];
  const angles: CircleFigureOpts["angles"] = [];
  if (opts.angleAtP) {
    angles.push({ at: PN, from: "O", to: T1N, label: opts.angleAtP.label });
  }

  if (opts.midpoint) {
    const M: [number, number] = [(T1[0] + T2[0]) / 2, (T1[1] + T2[1]) / 2];
    points["M"] = M;
    segments.push("OM");
  }

  return circleFigure({
    radius: r,
    points,
    segments,
    angles,
    ticks,
    rightAngles,
    labels: { [PN]: PN, [T1N]: T1N, [T2N]: T2N },
    caption: opts.caption,
  });
}

// ---------------------------------------------------------------------------
// 3D solids — isometric-style solids for volume/surface-area questions
// ---------------------------------------------------------------------------
//
// Built on the `labeled` diagram kind (rects/circles/ellipses/paths in px).
// Cabinet projection: front face true shape, depth recedes up-right.
// Dimension labels use leader lines; pass `dims` texts like "4", "6 cm".

type LabeledFigure = Extract<DiagramSpecInput, { kind: "labeled" }>;
type ArtEl = LabeledFigure["shapes"][number];
type FigLabel = NonNullable<LabeledFigure["labels"]>[number];

const INK = "#334155";
const FACE_FRONT = "#e2e8f0";
const FACE_TOP = "#cbd5e1";
const FACE_SIDE = "#94a3b8";
const FACE_DARK = "#64748b";

function path(d: string, fill = "none"): ArtEl {
  return { t: "path", d, fill, stroke: INK, strokeWidth: 1.6 };
}
function ell(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill = "none",
): ArtEl {
  return { t: "ellipse", cx, cy, rx, ry, fill, stroke: INK, strokeWidth: 1.6 };
}
function ln(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  dashed = false,
): ArtEl {
  return { t: "line", x1, y1, x2, y2, stroke: INK, strokeWidth: 1.4, dashed };
}
function dimLabel(
  text: string,
  at: [number, number],
  target?: [number, number],
): FigLabel {
  return { text, at, target, anchor: "middle" };
}

type SolidKind = "cube" | "cuboid" | "cylinder" | "sphere" | "cone" | "pyramid";

/** Draw one solid centred on (cx, cy-baseline) inside a labeled figure. */
function solidShapes(
  kind: SolidKind,
  cx: number,
  baseY: number,
  size: number,
): { shapes: ArtEl[]; dims: Record<string, [number, number]> } {
  const dims: Record<string, [number, number]> = {};
  const shapes: ArtEl[] = [];
  const s = size; // nominal px size

  if (kind === "cube" || kind === "cuboid") {
    const w = kind === "cube" ? s : s * 1.25;
    const h = kind === "cube" ? s : s * 0.8;
    const dx = s * 0.5;
    const dy = s * 0.28;
    const x0 = cx - w / 2;
    const y0 = baseY - h; // top of front face
    // front face
    shapes.push(
      path(
        `M${x0} ${baseY} L${x0 + w} ${baseY} L${x0 + w} ${y0} L${x0} ${y0} Z`,
        FACE_FRONT,
      ),
    );
    // top face
    shapes.push(
      path(
        `M${x0} ${y0} L${x0 + w} ${y0} L${x0 + w + dx} ${y0 - dy} L${x0 + dx} ${y0 - dy} Z`,
        FACE_TOP,
      ),
    );
    // right face
    shapes.push(
      path(
        `M${x0 + w} ${baseY} L${x0 + w} ${y0} L${x0 + w + dx} ${y0 - dy} L${x0 + w + dx} ${baseY - dy} Z`,
        FACE_SIDE,
      ),
    );
    dims.w = [cx, baseY + 16];
    dims.h = [x0 - 14, baseY - h / 2];
    dims.d = [x0 + w + dx / 2 + 12, y0 - dy / 2 - 6];
    return { shapes, dims };
  }

  if (kind === "cylinder") {
    const rx = s * 0.55;
    const ry = rx * 0.32;
    const h = s * 1.15;
    const topY = baseY - h;
    // bottom rim (back half implied), body, top rim
    shapes.push(ell(cx, baseY, rx, ry));
    shapes.push({
      t: "rect",
      x: cx - rx,
      y: topY,
      w: rx * 2,
      h,
      fill: FACE_FRONT,
      stroke: INK,
      strokeWidth: 1.6,
    });
    shapes.push(ell(cx, topY, rx, ry, FACE_TOP));
    // hide the bottom half of the top ellipse is overkill; schematic is fine
    dims.d = [cx, baseY + 16];
    dims.h = [cx + rx + 14, topY + h / 2];
    return { shapes, dims };
  }

  if (kind === "sphere") {
    const r = s * 0.62;
    const cy = baseY - r;
    shapes.push(ell(cx, cy, r, r * 0.32)); // equator
    shapes.push({
      t: "circle",
      cx,
      cy,
      r,
      fill: FACE_FRONT,
      stroke: INK,
      strokeWidth: 1.6,
    });
    shapes.push(ell(cx, cy, r, r * 0.32)); // redraw equator over fill
    dims.d = [cx, cy + 16];
    return { shapes, dims };
  }

  if (kind === "cone") {
    const rx = s * 0.6;
    const ry = rx * 0.3;
    const h = s * 1.05;
    const apexY = baseY - h;
    const leftX = cx - rx;
    const rightX = cx + rx;
    shapes.push(ell(cx, baseY, rx, ry)); // base rim
    shapes.push(
      path(
        `M${cx} ${apexY} L${leftX} ${baseY} A${rx} ${ry} 0 0 1 ${rightX} ${baseY} Z`,
        FACE_SIDE,
      ),
    );
    dims.h = [cx + rx + 16, apexY + h / 2];
    dims.d = [cx, baseY + 16];
    return { shapes, dims };
  }

  // pyramid: square base (parallelogram) + apex
  const w = s * 1.1;
  const dx = s * 0.45;
  const dy = s * 0.26;
  const h = s * 0.95;
  const x0 = cx - w / 2;
  const baseY0 = baseY;
  const apex: [number, number] = [cx + dx / 2, baseY - h];
  const back: [number, number] = [x0 + dx, baseY - dy];
  const frontRight: [number, number] = [x0 + w, baseY];
  const backRight: [number, number] = [x0 + w + dx, baseY - dy];
  const frontLeft: [number, number] = [x0, baseY];
  const backLeft: [number, number] = [x0 + dx, baseY - dy];
  // base parallelogram
  shapes.push(
    path(
      `M${frontLeft[0]} ${frontLeft[1]} L${frontRight[0]} ${frontRight[1]} L${backRight[0]} ${backRight[1]} L${backLeft[0]} ${backLeft[1]} Z`,
      FACE_TOP,
    ),
  );
  // left face
  shapes.push(
    path(
      `M${frontLeft[0]} ${frontLeft[1]} L${backLeft[0]} ${backLeft[1]} L${apex[0]} ${apex[1]} Z`,
      FACE_FRONT,
    ),
  );
  // right face
  shapes.push(
    path(
      `M${frontRight[0]} ${frontRight[1]} L${backRight[0]} ${backRight[1]} L${apex[0]} ${apex[1]} Z`,
      FACE_SIDE,
    ),
  );
  dims.d = [cx + dx / 2 + 14, baseY - dy / 2];
  dims.h = [apex[0] - 14, apex[1] + h / 2];
  dims.w = [cx, baseY + 16];
  return { shapes, dims };
}

export type SolidFigureOpts = {
  shape: SolidKind;
  /** Label text per dimension key (w/h/d/r) shown with leader lines. */
  dims?: Partial<Record<"w" | "h" | "d" | "r", string>>;
  /** Nominal px size (default 110). */
  size?: number;
  caption?: string;
};

export function solidFigure(opts: SolidFigureOpts): DiagramSpecInput {
  const W = 320;
  const H = 250;
  const cx = W / 2;
  const baseY = H - 42;
  const { shapes, dims } = solidShapes(opts.shape, cx, baseY, opts.size ?? 110);
  const labels: FigLabel[] = [];
  for (const [key, text] of Object.entries(opts.dims ?? {})) {
    const at = dims[key as keyof typeof dims];
    if (at && text) labels.push(dimLabel(text, at));
  }
  return {
    kind: "labeled",
    view: { width: W, height: H },
    shapes,
    labels,
    caption: opts.caption,
  };
}

/** Two similar solids side by side, each with optional dimension labels. */
export function solidPairFigure(
  shape: SolidKind,
  left: {
    dims?: Partial<Record<"w" | "h" | "d" | "r", string>>;
    tag?: string;
    scale?: number;
  },
  right: {
    dims?: Partial<Record<"w" | "h" | "d" | "r", string>>;
    tag?: string;
    scale?: number;
  },
  opts?: { caption?: string },
): DiagramSpecInput {
  const W = 620;
  const H = 260;
  const baseY = H - 46;
  const shapes: ArtEl[] = [];
  const labels: FigLabel[] = [];
  const centers: [number, number][] = [
    [W * 0.27, baseY],
    [W * 0.73, baseY],
  ];
  [left, right].forEach((side, i) => {
    const [cx, by] = centers[i]!;
    const scale = side.scale ?? (i === 0 ? 0.62 : 1);
    const { shapes: ss, dims } = solidShapes(shape, cx, by, 110 * scale);
    shapes.push(...ss);
    for (const [key, text] of Object.entries(side.dims ?? {})) {
      const at = dims[key as keyof typeof dims];
      if (at && text) labels.push(dimLabel(text, at));
    }
    if (side.tag) labels.push(dimLabel(side.tag, [cx, 26]));
  });
  return {
    kind: "labeled",
    view: { width: W, height: H },
    shapes,
    labels,
    caption: opts?.caption,
  };
}
