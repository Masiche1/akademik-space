import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE O-Level Physics (5054).
 * Adapted from the IGCSE physics figure set for the O-Level syllabus.
 */
export {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";

// Nuclear / thermal / space factories reused from the IGCSE physics set
// (names that do not collide with the local definitions below).
export {
  decayFigure,
  halfLifeGraph,
  bindingEnergyFigure,
  nuclearProcessFigure,
  measuringCylinderFigure,
  vacuumFlaskFigure,
  heatTransferFigure,
  coolingCurveFigure,
  statesFigure,
  conductionFigure,
  convectionFigure,
  radiationFigure,
  expansionFigure,
  gasPressureFigure,
  diffusionFigure,
  solarSystemFigure,
  eclipseFigure,
  galaxyFigure,
  hrDiagram,
  starFigure,
  gasLawGraph,
  tirPrismFigure,
  prismDispersionFigure,
} from "../cie-igcse-physics/figures.ts";

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];
type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type ArtShape = LabeledSpec["shapes"][number];
type GraphSpec = Extract<DiagramSpecInput, { kind: "graph" }>;

export function geo(opts: {
  view: { x: [number, number]; y: [number, number] };
  elements: GeoElement[];
  caption?: string;
}): DiagramSpecInput {
  return {
    kind: "geometry",
    view: opts.view,
    grid: false,
    axes: false,
    elements: opts.elements,
    caption: opts.caption,
  };
}

export function graphFigure(spec: Omit<GraphSpec, "kind">): DiagramSpecInput {
  return { kind: "graph", ...spec };
}

function lbl(at: Vec, text: string, offset: Vec = [0, 0.4]): GeoElement {
  return { t: "label", at, text, offset };
}

export function line(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke = "#334155",
  width = 2.5,
  dashed = false,
): ArtShape {
  return { t: "line", x1, y1, x2, y2, stroke, strokeWidth: width, dashed };
}

export function labeledFigure(opts: {
  width?: number;
  height?: number;
  shapes: ArtShape[];
  labels?: {
    text: string;
    at: [number, number];
    target?: [number, number];
    anchor?: "start" | "middle" | "end";
  }[];
  caption?: string;
}): DiagramSpecInput {
  return {
    kind: "labeled",
    view: { width: opts.width ?? 440, height: opts.height ?? 280 },
    shapes: opts.shapes,
    labels: opts.labels ?? [],
    caption: opts.caption,
  };
}

export function curveGraph(opts: {
  x: [number, number];
  y: [number, number];
  points: [number, number][];
  markPoints?: { at: [number, number]; label: string }[];
  color?: string;
  label?: string;
  caption?: string;
}): DiagramSpecInput {
  return graphFigure({
    x: opts.x,
    y: opts.y,
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: opts.points,
        color: opts.color ?? "#2563eb",
        label: opts.label,
      },
    ],
    points: (opts.markPoints ?? []).map((p) => ({ at: p.at, label: p.label })),
    caption: opts.caption,
  });
}

// ---------------------------------------------------------------------------
// Motion and vectors
// ---------------------------------------------------------------------------

export type ForceArrow = {
  label?: string;
  deg: number;
  len?: number;
};

export function forceDiagram(opts: {
  forces: ForceArrow[];
  body?: { w?: number; h?: number; label?: string } | null;
  ground?: boolean;
  centre?: boolean;
  view?: { x: [number, number]; y: [number, number] };
  caption?: string;
}): DiagramSpecInput {
  const w = opts.body?.w ?? 2.4;
  const h = opts.body?.h ?? 1.6;
  const cy = opts.body === null ? 0 : h / 2;
  const els: GeoElement[] = [];
  if (opts.body !== null) {
    els.push({
      t: "polygon",
      points: [
        [-w / 2, 0],
        [w / 2, 0],
        [w / 2, h],
        [-w / 2, h],
      ],
      fill: "url(#g-blue)",
    });
    if (opts.body?.label) els.push(lbl([0, cy], opts.body.label));
  }
  if (opts.ground !== false && opts.body !== null) {
    els.push({
      t: "line",
      through: [
        [-w - 1, -0.6],
        [w + 1, -0.6],
      ],
    });
    for (let x = -w - 0.5; x < w + 0.8; x += 0.6) {
      els.push({ t: "segment", from: [x, -0.6], to: [x - 0.25, -0.95] });
    }
  }
  if (opts.centre) els.push({ t: "point", at: [0, cy] });
  for (const f of opts.forces) {
    const rad = (f.deg * Math.PI) / 180;
    const len = f.len ?? 2.2;
    const ex = Math.cos(rad) * len;
    const ey = cy + Math.sin(rad) * len;
    els.push({ t: "segment", from: [0, cy], to: [ex, ey], arrow: true });
    if (f.label) els.push(lbl([ex, ey], f.label, [0.3, 0.3]));
  }
  return geo({
    view: opts.view ?? { x: [-5, 5], y: [-2, 5] },
    elements: els,
    caption: opts.caption,
  });
}

export function vectorFigure(opts: {
  vectors: { label?: string; deg: number; len?: number }[];
  origin?: Vec;
  resultant?: { label?: string; deg: number; len?: number };
  view?: { x: [number, number]; y: [number, number] };
  caption?: string;
}): DiagramSpecInput {
  const o = opts.origin ?? [0, 0];
  const els: GeoElement[] = [{ t: "point", at: o, label: "O" }];
  const draw = (
    v: { label?: string; deg: number; len?: number },
    dashed = false,
  ) => {
    const rad = (v.deg * Math.PI) / 180;
    const len = v.len ?? 2;
    const ex = o[0] + Math.cos(rad) * len;
    const ey = o[1] + Math.sin(rad) * len;
    els.push({ t: "segment", from: o, to: [ex, ey], arrow: true, dashed });
    if (v.label) els.push(lbl([ex, ey], v.label, [0.3, 0.3]));
  };
  for (const v of opts.vectors) draw(v);
  if (opts.resultant) draw(opts.resultant, true);
  return geo({
    view: opts.view ?? { x: [-4, 4], y: [-4, 4] },
    elements: els,
    caption: opts.caption,
  });
}

export function freeBodyFigure(
  opts: Parameters<typeof forceDiagram>[0],
): DiagramSpecInput {
  return forceDiagram(opts);
}
export function vectorArrowFigure(
  opts: Parameters<typeof vectorFigure>[0],
): DiagramSpecInput {
  return vectorFigure(opts);
}

// ---------------------------------------------------------------------------
// Waves and light
// ---------------------------------------------------------------------------

const D2R = Math.PI / 180;

export function transverseWaveFigure(opts: {
  wavelength?: number;
  amplitude?: number;
  caption?: string;
}): DiagramSpecInput {
  const lam = opts.wavelength ?? 4;
  const A = opts.amplitude ?? 1.2;
  const pts: Vec[] = [];
  for (let x = -lam; x <= lam * 2 + 0.01; x += lam / 24) {
    pts.push([x, A * Math.sin((2 * Math.PI * x) / lam)]);
  }
  return geo({
    view: { x: [-lam - 1, lam * 2 + 1.5], y: [-A - 1.5, A + 1.5] },
    elements: [
      {
        t: "line",
        through: [
          [-lam - 0.5, 0],
          [lam * 2 + 0.5, 0],
        ],
      },
      { t: "curve", points: pts, smooth: true, arrow: true },
      { t: "segment", from: [0, 0], to: [lam, 0], dashed: true },
      {
        t: "ticks",
        on: [
          [0, 0],
          [lam, 0],
        ],
        count: 1,
      },
      lbl([lam / 2, -0.7], "$\\lambda$"),
      lbl([lam * 1.25, A], "crest"),
      lbl([lam * 1.25, -A], "trough"),
      { t: "segment", from: [0, A], to: [0, 0], dashed: true },
      lbl([0.4, A / 2], `$A=${opts.amplitude ?? 1.2}$`),
    ],
    caption: opts.caption ?? "$v = f\\lambda$",
  });
}

export function longitudinalWaveFigure(opts?: {
  wavelength?: number;
  caption?: string;
}): DiagramSpecInput {
  const lam = opts?.wavelength ?? 4;
  const n = 16;
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-lam - 0.5, 0],
        [lam * 2 + 0.5, 0],
      ],
    },
  ];
  for (const ry of [0.9, -0.9]) {
    for (let i = 0; i <= n; i++) {
      const x = -lam + (lam * 3 * i) / n;
      const dx = 0.45 * Math.sin((2 * Math.PI * x) / lam);
      els.push({
        t: "circle",
        center: [x + dx, ry],
        r: 0.28,
        fill: "url(#g-blue)",
      });
    }
  }
  els.push(lbl([lam * 0.25, 1.7], "compression"));
  els.push(lbl([lam * 0.75, 1.7], "rarefaction"));
  return geo({
    view: { x: [-lam - 1, lam * 2 + 1], y: [-2.2, 2.4] },
    elements: els,
    caption:
      opts?.caption ?? "Particles oscillate parallel to the wave direction.",
  });
}

export function mirrorFigure(opts?: {
  thetaI?: number;
  caption?: string;
}): DiagramSpecInput {
  const th = (opts?.thetaI ?? 40) * D2R;
  const L = 4;
  const P: Vec = [0, 0];
  const ix = -L * Math.sin(th);
  const iy = L * Math.cos(th);
  const rx = L * Math.sin(th);
  return geo({
    view: { x: [-5.5, 5.5], y: [-1.6, 4.4] },
    elements: [
      { t: "segment", from: [-4.5, 0], to: [4.5, 0] },
      { t: "segment", from: [-4.5, -0.18], to: [4.5, -0.18] },
      { t: "segment", from: P, to: [0, 3.6], dashed: true },
      lbl([0.2, 3.4], "normal"),
      { t: "segment", from: [ix, iy], to: P, arrow: true },
      { t: "segment", from: P, to: [rx, iy], arrow: true },
      {
        t: "angle",
        at: P,
        from: [0, 2.6],
        to: [ix * 0.7, iy * 0.7],
        radius: 1.1,
        label: `$i$`,
      },
      {
        t: "angle",
        at: P,
        from: [0, 2.6],
        to: [rx * 0.7, iy * 0.7],
        radius: 1.5,
        label: "$r=i$",
      },
      lbl([ix - 0.6, iy + 0.3], "incident ray"),
      lbl([rx + 0.6, iy + 0.3], "reflected ray"),
      lbl([-4.6, -0.6], "plane mirror"),
    ],
    caption: opts?.caption ?? "Angle of incidence equals angle of reflection.",
  });
}

export function refractionFigure(opts: {
  n1?: number;
  n2?: number;
  theta1Deg?: number;
  tir?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const n1 = opts.n1 ?? 1;
  const n2 = opts.n2 ?? 1.5;
  const th1 = (opts.theta1Deg ?? 30) * D2R;
  const P: Vec = [0, 0];
  const L = 3.6;
  const sin2 = (n1 * Math.sin(th1)) / n2;
  const isTir = opts.tir === true || sin2 > 1;
  const th2 = isTir ? th1 : Math.asin(Math.min(1, sin2));
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-5, 0],
        [5, 0],
      ],
    },
    lbl([-4.6, 0.45], opts.tir ? "denser medium" : "less dense"),
    lbl([-4.6, -0.55], opts.tir ? "less dense" : "denser medium"),
    { t: "segment", from: P, to: [0, 2.8], dashed: true },
    { t: "segment", from: P, to: [0, -2.8], dashed: true },
    lbl([0.3, 2.6], "normal"),
    {
      t: "segment",
      from: [-L * Math.sin(th1), L * Math.cos(th1)],
      to: P,
      arrow: true,
    },
    {
      t: "angle",
      at: P,
      from: [0, 2.2],
      to: [-L * Math.sin(th1) * 0.7, L * Math.cos(th1) * 0.7],
      radius: 1,
      label: `${opts.theta1Deg ?? 30}°`,
    },
  ];
  if (isTir) {
    els.push({
      t: "segment",
      from: P,
      to: [L * Math.sin(th1), L * Math.cos(th1)],
      arrow: true,
    });
    els.push({
      t: "angle",
      at: P,
      from: [0, 2.2],
      to: [L * Math.sin(th1) * 0.7, L * Math.cos(th1) * 0.7],
      radius: 1.4,
      label: "TIR",
    });
    els.push(lbl([2.6, 1.2], "no refraction — reflected only"));
  } else {
    els.push({
      t: "segment",
      from: P,
      to: [L * Math.sin(th2), -L * Math.cos(th2)],
      arrow: true,
    });
    els.push({
      t: "angle",
      at: P,
      from: [0, -2.2],
      to: [L * Math.sin(th2) * 0.7, -L * Math.cos(th2) * 0.7],
      radius: 1,
      label: "$r$",
    });
    els.push(lbl([2.8, -1.4], "$\\sin i=n\\sin r$"));
  }
  return geo({
    view: { x: [-5.5, 5.5], y: [-4.2, 4] },
    elements: els,
    caption: opts.caption,
  });
}

function lensPath(converging: boolean): Vec[] {
  const lens: Vec[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const y = -2.6 + t * 5.2;
    const q = Math.sqrt(Math.max(0, 1 - (y / 2.8) ** 2));
    const half = converging ? 0.55 + 0.9 * q : 0.55 - 0.55 * q;
    lens.push([half, y]);
  }
  return [
    ...lens,
    ...lens
      .slice(0, -1)
      .reverse()
      .map(([x, y]) => [-x, y] as Vec),
  ];
}

export function convexLensFigure(opts?: {
  f?: number;
  u?: number;
  h?: number;
  caption?: string;
}): DiagramSpecInput {
  const f = opts?.f ?? 2;
  const u = opts?.u ?? 5;
  const h = opts?.h ?? 1.6;
  const v = (f * u) / (u - f);
  const hi = (h * Math.abs(v)) / u;
  const A: Vec = [-u, h];
  const m3 = -h / u;
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-u - 2.5, 0],
        [Math.max(v, f) + 2.5, 0],
      ],
    },
    { t: "polygon", points: lensPath(true), fill: "url(#g-cyan)" },
    lbl([0, -3.1], "convex lens"),
    { t: "point", at: [f, 0], label: "F" },
    { t: "point", at: [-f, 0], label: "F" },
    { t: "label", at: [0, 0.4], text: "O", offset: [0.3, -0.4] },
    { t: "segment", from: [-u, 0], to: A, arrow: true },
    lbl([-u, h + 0.3], "object"),
    { t: "segment", from: A, to: [0, h], arrow: true },
    {
      t: "segment",
      from: [0, h],
      to: [v + 1.2, h + (h / f) * (v + 1.2)],
      arrow: true,
    },
    { t: "segment", from: A, to: [0, h + (-h / (u - f)) * u], arrow: true },
    {
      t: "segment",
      from: [0, h + (-h / (u - f)) * u],
      to: [v + 1.2, h + (-h / (u - f)) * (v + 1.2 + u)],
      arrow: true,
    },
    { t: "segment", from: A, to: [v + 1.2, m3 * (v + 1.2)], arrow: true },
  ];
  if (v > 0) {
    els.push({ t: "segment", from: [v, 0], to: [v, -hi], arrow: true });
    els.push(lbl([v + 0.3, -hi - 0.2], "image"));
  } else {
    els.push({
      t: "segment",
      from: [v, 0],
      to: [v, hi],
      arrow: true,
      dashed: true,
    });
    els.push(lbl([v - 0.3, hi + 0.2], "virtual image", [-0.5, 0]));
  }
  return geo({
    view: { x: [-u - 2, Math.max(v, f) + 3], y: [-hi - 1.6, h + 1.6] },
    elements: els,
    caption: opts?.caption ?? "Three principal rays locate the image.",
  });
}

export function concaveLensFigure(opts?: {
  f?: number;
  u?: number;
  h?: number;
  caption?: string;
}): DiagramSpecInput {
  const f = opts?.f ?? 2;
  const u = opts?.u ?? 5;
  const h = opts?.h ?? 1.6;
  const v = (f * u) / (u + f);
  const hi = h * (v / u);
  const A: Vec = [-u, h];
  const m3 = -h / u;
  const y0 = h + (-h / (u + f)) * u;
  return geo({
    view: { x: [-u - 2, 4.2], y: [-1.4, h + 1.4] },
    elements: [
      {
        t: "line",
        through: [
          [-u - 2, 0],
          [3.5, 0],
        ],
      },
      { t: "polygon", points: lensPath(false), fill: "url(#g-violet)" },
      lbl([0, -3.1], "concave lens"),
      { t: "point", at: [-f, 0], label: "F" },
      { t: "label", at: [0, 0.4], text: "O", offset: [0.3, -0.4] },
      { t: "segment", from: [-u, 0], to: A, arrow: true },
      lbl([-u, h + 0.3], "object"),
      { t: "segment", from: A, to: [0, h], arrow: true },
      { t: "segment", from: [0, h], to: [3.4, h + (h / f) * 3.4], arrow: true },
      { t: "segment", from: A, to: [0, y0], arrow: true },
      { t: "segment", from: [0, y0], to: [3.2, m3 * 3.2 + y0], arrow: true },
      { t: "segment", from: [-v, 0], to: [-v, hi], arrow: true, dashed: true },
      lbl([-v + 0.3, hi + 0.2], "virtual image"),
      { t: "segment", from: [0, h], to: [-v, hi], dashed: true },
      { t: "segment", from: [3.2, m3 * 3.2 + y0], to: [-v, hi], dashed: true },
    ],
    caption: opts?.caption ?? "Diverging lens forms a virtual upright image.",
  });
}

export function eyeFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 480,
    height: 260,
    shapes: [
      {
        t: "ellipse",
        cx: 220,
        cy: 130,
        rx: 190,
        ry: 105,
        fill: "#fefce8",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "path",
        d: "M 40 80 Q 20 130 40 180",
        stroke: "#334155",
        strokeWidth: 3,
        fill: "none",
      },
      {
        t: "ellipse",
        cx: 130,
        cy: 130,
        rx: 22,
        ry: 48,
        fill: "url(#g-cyan)",
        stroke: "#334155",
        strokeWidth: 2,
      },
      {
        t: "ellipse",
        cx: 128,
        cy: 130,
        rx: 34,
        ry: 62,
        fill: "none",
        stroke: "#0369a1",
        strokeWidth: 2,
        opacity: 0.7,
      },
      {
        t: "path",
        d: "M 395 75 Q 410 130 395 185",
        stroke: "#dc2626",
        strokeWidth: 4,
        fill: "none",
      },
      line(400, 130, 455, 130, "#7c3aed", 4),
      line(20, 100, 120, 122, "#f59e0b", 1.5),
      line(20, 160, 120, 138, "#f59e0b", 1.5),
    ],
    labels: [
      { text: "cornea", at: [30, 60], target: [35, 82] },
      { text: "iris / pupil", at: [60, 30], target: [120, 80] },
      { text: "lens", at: [190, 60], target: [135, 90] },
      {
        text: "retina — real inverted image",
        at: [430, 200],
        target: [398, 180],
      },
      { text: "optic nerve", at: [460, 140], target: [452, 128] },
    ],
    caption:
      opts?.caption ?? "The lens forms a real inverted image on the retina.",
  });
}

export function emSpectrumFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const bands = [
    ["radio", "#fca5a5"],
    ["microwave", "#fdba74"],
    ["infrared", "#fde047"],
    ["visible", "#86efac"],
    ["UV", "#93c5fd"],
    ["X-ray", "#c4b5fd"],
    ["gamma", "#f0abfc"],
  ] as const;
  const w = 560 / bands.length;
  return labeledFigure({
    width: 580,
    height: 210,
    shapes: bands.map(([_, c], i) => ({
      t: "rect" as const,
      x: 10 + i * w,
      y: 55,
      w: w - 2,
      h: 42,
      fill: c,
      stroke: "#334155",
      strokeWidth: 1,
    })),
    labels: bands
      .flatMap(([name], i) => [
        {
          text: name,
          at: [10 + i * w + w / 2 - 1, 115] as [number, number],
          anchor: "middle" as const,
        },
      ])
      .concat([
        {
          text: "increasing frequency →",
          at: [300, 35],
          anchor: "middle" as const,
        },
        {
          text: "← increasing wavelength",
          at: [300, 180],
          anchor: "middle" as const,
        },
      ]),
    caption:
      opts?.caption ??
      "All EM waves travel at $c=3\\times10^{8}$ m/s in vacuum.",
  });
}

// ---------------------------------------------------------------------------
// Mechanics and energy apparatus
// ---------------------------------------------------------------------------

export function pendulumFigure(opts?: { caption?: string }): DiagramSpecInput {
  return geo({
    view: { x: [-4, 4], y: [-1, 6] },
    elements: [
      { t: "point", at: [0, 5], label: "pivot", labelOffset: [-0.6, 0.4] },
      { t: "segment", from: [0, 5], to: [2.6, 1.6] },
      {
        t: "circle",
        center: [2.6, 1.2],
        r: 0.55,
        fill: "url(#g-blue)",
        label: "bob",
      },
      {
        t: "curve",
        points: [
          [-2.6, 1.6],
          [-1.8, 2.6],
          [0, 3.4],
          [1.8, 2.6],
          [2.6, 1.6],
        ],
        dashed: true,
      },
      lbl([0, 3.7], "max GPE / min KE"),
      lbl([2.6, 0.2], "max KE / min GPE"),
    ],
    caption: opts?.caption ?? "Energy swaps between GPE and KE.",
  });
}

export function leverFigure(opts?: {
  pivotX?: number;
  leftDist?: number;
  rightDist?: number;
  caption?: string;
}): DiagramSpecInput {
  const px = opts?.pivotX ?? 0;
  const ld = opts?.leftDist ?? 3;
  const rd = opts?.rightDist ?? 1.5;
  return geo({
    view: { x: [-5, 5], y: [-3, 4] },
    elements: [
      { t: "segment", from: [px - ld - 1, 0], to: [px + rd + 1, 0] },
      {
        t: "polygon",
        points: [
          [px - 0.4, -1.4],
          [px + 0.4, -1.4],
          [px, 0],
        ],
        fill: "url(#g-amber)",
      },
      lbl([px, -1.7], "pivot"),
      { t: "segment", from: [px - ld, 0], to: [px - ld, 2.2], arrow: true },
      lbl([px - ld, 2.5], "$F_1$"),
      { t: "segment", from: [px + rd, 0], to: [px + rd, -2.2], arrow: true },
      lbl([px + rd, -2.6], "$F_2$"),
      lbl([px - ld / 2, -0.5], "$d_1$"),
      lbl([px + rd / 2, -0.5], "$d_2$"),
    ],
    caption: opts?.caption ?? "$F_1d_1=F_2d_2$ — moments balance.",
  });
}

export function inclinedPlaneFigure(opts?: {
  angleDeg?: number;
  caption?: string;
}): DiagramSpecInput {
  const th = (opts?.angleDeg ?? 30) * D2R;
  const L = 5;
  const mx = L * Math.cos(th) * 0.45;
  const my = L * Math.sin(th) * 0.45;
  const ux = Math.cos(th);
  const uy = Math.sin(th);
  return geo({
    view: { x: [-1.5, L + 1.5], y: [-3.4, L * Math.sin(th) + 1.8] },
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [L * Math.cos(th), 0],
          [0, L * Math.sin(th)],
        ],
        fill: "url(#g-blue)",
        opacity: 0.85,
      },
      {
        t: "angle",
        at: [0, 0],
        from: [L * Math.cos(th), 0],
        to: [0, L * Math.sin(th)],
        radius: 0.9,
        label: `${opts?.angleDeg ?? 30}°`,
      },
      {
        t: "polygon",
        points: [
          [mx - 0.5, my - 0.3],
          [mx + 0.5, my - 0.3],
          [mx + 0.5, my + 0.3],
          [mx - 0.5, my + 0.3],
        ],
        fill: "url(#g-amber)",
      },
      { t: "segment", from: [mx, my], to: [mx, my - 2.2], arrow: true },
      lbl([mx + 0.4, my - 2.3], "$mg$"),
      {
        t: "segment",
        from: [mx, my],
        to: [mx - 1.6 * ux, my - 1.6 * uy],
        arrow: true,
        dashed: true,
      },
      lbl([mx - 1.8 * ux, my - 1.8 * uy - 0.3], "$mg\\sin\\theta$"),
      {
        t: "segment",
        from: [mx, my],
        to: [mx - 1.6 * uy, my + 1.6 * ux],
        arrow: true,
        dashed: true,
      },
      lbl([mx - 1.8 * uy + 0.3, my + 1.8 * ux], "$mg\\cos\\theta$"),
      {
        t: "segment",
        from: [mx, my],
        to: [mx - 1.9 * uy, my + 1.9 * ux + 1],
        arrow: true,
      },
      lbl([mx - 2.1 * uy + 0.5, my + 2.1 * ux + 1.2], "$R$"),
    ],
    caption:
      opts?.caption ??
      "Resolve weight into components along and into the slope.",
  });
}

export function springFigure(opts?: { caption?: string }): DiagramSpecInput {
  const coils: Vec[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    coils.push([i % 2 === 0 ? -0.35 : 0.35, 5 - t * 3.4]);
  }
  return geo({
    view: { x: [-2, 2], y: [-1, 6] },
    elements: [
      { t: "segment", from: [-1, 5.6], to: [1, 5.6] },
      { t: "curve", points: coils },
      { t: "segment", from: [0, 1.6], to: [0, 1.0] },
      {
        t: "polygon",
        points: [
          [-0.9, 1],
          [0.9, 1],
          [0.6, 0.2],
          [-0.6, 0.2],
        ],
        fill: "url(#g-blue)",
      },
      { t: "segment", from: [0, 0.2], to: [0, -0.6], arrow: true },
      lbl([0.5, -0.7], "load $W$"),
      lbl([1.2, 3.4], "extension $x$", [0.6, 0]),
      { t: "segment", from: [0.8, 4.6], to: [0.8, 1.7], dashed: true },
    ],
    caption: opts?.caption ?? "$F=kx$ — extension proportional to force.",
  });
}

export function buoyancyFigure(opts?: { caption?: string }): DiagramSpecInput {
  return geo({
    view: { x: [-4, 4], y: [-1, 5] },
    elements: [
      {
        t: "line",
        through: [
          [-4, 0],
          [4, 0],
        ],
      },
      {
        t: "region",
        points: [
          [-4, -1],
          [4, -1],
          [4, 0],
          [-4, 0],
        ],
        fill: "url(#g-cyan)",
        opacity: 0.6,
      },
      {
        t: "polygon",
        points: [
          [-1.2, -0.6],
          [1.2, -0.6],
          [1.4, 1.4],
          [-1.4, 1.4],
        ],
        fill: "url(#g-amber)",
        opacity: 0.9,
      },
      { t: "segment", from: [0, 0.4], to: [0, -1.6], arrow: true },
      lbl([0.4, -1.7], "$W=mg$"),
      { t: "segment", from: [0, 0.4], to: [0, 2.4], arrow: true },
      lbl([0.4, 2.5], "upthrust $U$"),
      lbl([2.6, 2.0], "floats if $U=W$"),
      lbl([2.6, -0.5], "sinks if $W>U$"),
    ],
    caption: opts?.caption ?? "Upthrust equals the weight of fluid displaced.",
  });
}

export function fluidPressureFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return geo({
    view: { x: [-4, 4], y: [-1, 5] },
    elements: [
      {
        t: "polygon",
        points: [
          [-3, 0],
          [3, 0],
          [1.2, 4],
          [-1.2, 4],
        ],
        fill: "url(#g-cyan)",
        opacity: 0.7,
      },
      { t: "segment", from: [0, 0], to: [0, 3.6], dashed: true },
      lbl([0.4, 1.8], "$h$"),
      lbl([0, -0.5], "surface"),
      lbl([0, 4.1], "deepest — greatest pressure"),
      {
        t: "segment",
        from: [-1.6, 1.2],
        to: [1.6, 1.2],
        arrow: true,
        dashed: true,
      },
      lbl([1.9, 1.2], "pressure acts in all directions"),
    ],
    caption:
      opts?.caption ?? "$P=h\\rho g+P_0$ — pressure increases with depth.",
  });
}

// ---------------------------------------------------------------------------
// Electricity and magnetism
// ---------------------------------------------------------------------------

type CircuitComp =
  | "resistor"
  | "lamp"
  | "cell"
  | "battery"
  | "ammeter"
  | "voltmeter"
  | "switch"
  | "variable-resistor"
  | "thermistor"
  | "ldr"
  | "fuse"
  | "diode";
type CircuitComponent = { type: CircuitComp; label?: string };

function resistorPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  vertical = false,
): string {
  const n = 8;
  let d = `M ${x1} ${y1}`;
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const x = x1 + (x2 - x1) * t + (vertical ? (i % 2 === 1 ? 11 : -11) : 0);
    const y = y1 + (y2 - y1) * t + (vertical ? 0 : i % 2 === 1 ? -11 : 11);
    d += ` L ${x} ${y}`;
  }
  return `${d} L ${x2} ${y2}`;
}

function compShapes(
  type: CircuitComp,
  cx: number,
  cy: number,
  label?: string,
): {
  shapes: ArtShape[];
  labels: { text: string; at: [number, number]; target?: [number, number] }[];
} {
  const shapes: ArtShape[] = [];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  if (
    type === "resistor" ||
    type === "variable-resistor" ||
    type === "thermistor" ||
    type === "ldr"
  ) {
    shapes.push({
      t: "path",
      d: resistorPath(cx - 23, cy, cx + 23, cy),
      stroke: "#334155",
      strokeWidth: 2.5,
      fill: "none",
    });
    if (type === "variable-resistor") {
      shapes.push(line(cx - 12, cy - 16, cx + 12, cy + 16, "#334155", 2));
      shapes.push({
        t: "path",
        d: `M ${cx + 12} ${cy + 16} L ${cx + 20} ${cy + 20} L ${cx + 14} ${cy + 8} Z`,
        fill: "#334155",
      });
    }
  } else if (type === "lamp") {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: 15,
      fill: "#fef3c7",
      stroke: "#334155",
      strokeWidth: 2.5,
    });
    shapes.push(line(cx - 15, cy - 10, cx + 15, cy - 10, "#334155", 1.5));
    shapes.push(line(cx - 15, cy + 10, cx + 15, cy + 10, "#334155", 1.5));
  } else if (type === "cell" || type === "battery") {
    const n = type === "battery" ? 3 : 1;
    for (let i = 0; i < n; i++) {
      const off = i * 12;
      shapes.push(
        line(
          cx - 26,
          cy - 18 - off,
          cx + 26,
          cy - 18 - off,
          "#334155",
          i === 0 ? 3 : 1.6,
        ),
      );
      shapes.push(
        line(
          cx - 14,
          cy - 6 - off,
          cx + 14,
          cy - 6 - off,
          "#334155",
          i === 0 ? 3 : 1.6,
        ),
      );
    }
    labels.push({
      text: "+",
      at: [cx + 32, cy - 20],
      target: [cx + 26, cy - 20],
    });
    labels.push({
      text: "−",
      at: [cx + 32, cy - 2],
      target: [cx + 26, cy - 4],
    });
  } else if (type === "ammeter" || type === "voltmeter") {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: 16,
      fill: "#fff",
      stroke: "#334155",
      strokeWidth: 2.5,
    });
    labels.push({
      text: type === "ammeter" ? "A" : "V",
      at: [cx, cy - 24],
      target: [cx, cy - 16],
    });
  } else if (type === "switch") {
    shapes.push(line(cx - 20, cy, cx - 4, cy), line(cx + 4, cy, cx + 20, cy));
    shapes.push(line(cx - 4, cy, cx + 18, cy - 16));
  } else if (type === "fuse") {
    shapes.push({
      t: "rect",
      x: cx - 22,
      y: cy - 6,
      w: 44,
      h: 12,
      fill: "#fecaca",
      stroke: "#334155",
      strokeWidth: 2,
    });
  } else if (type === "diode") {
    shapes.push({
      t: "path",
      d: `M ${cx - 14} ${cy - 14} L ${cx - 14} ${cy + 14} L ${cx + 8} ${cy} Z`,
      fill: "#e0e7ff",
      stroke: "#334155",
      strokeWidth: 2,
    });
    shapes.push(line(cx + 8, cy - 16, cx + 8, cy + 16, "#334155", 2.5));
  }
  if (label)
    labels.push({ text: label, at: [cx, cy + 34], target: [cx, cy + 12] });
  return { shapes, labels };
}

function verticalCompShapes(
  type: CircuitComp,
  cx: number,
  cy: number,
  label?: string,
): {
  shapes: ArtShape[];
  labels: { text: string; at: [number, number]; target?: [number, number] }[];
} {
  const shapes: ArtShape[] = [];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  if (
    type === "resistor" ||
    type === "variable-resistor" ||
    type === "thermistor" ||
    type === "ldr"
  ) {
    shapes.push({
      t: "path",
      d: resistorPath(cx, cy - 24, cx, cy + 24, true),
      stroke: "#334155",
      strokeWidth: 2.5,
      fill: "none",
    });
  } else if (type === "lamp") {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: 15,
      fill: "#fef3c7",
      stroke: "#334155",
      strokeWidth: 2.5,
    });
    shapes.push(line(cx - 10, cy - 15, cx + 10, cy - 15, "#334155", 1.5));
    shapes.push(line(cx - 10, cy + 15, cx + 10, cy + 15, "#334155", 1.5));
  } else if (type === "cell" || type === "battery") {
    shapes.push(line(cx - 20, cy - 26, cx - 20, cy + 26, "#334155", 3));
    shapes.push(line(cx + 20, cy - 26, cx + 20, cy + 26, "#334155", 3));
    labels.push({
      text: "+",
      at: [cx + 28, cy - 18],
      target: [cx + 20, cy - 18],
    });
    labels.push({
      text: "−",
      at: [cx - 30, cy - 18],
      target: [cx - 20, cy - 18],
    });
  } else if (type === "ammeter" || type === "voltmeter") {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: 16,
      fill: "#fff",
      stroke: "#334155",
      strokeWidth: 2.5,
    });
    labels.push({
      text: type === "ammeter" ? "A" : "V",
      at: [cx, cy - 24],
      target: [cx, cy - 16],
    });
  } else if (type === "switch") {
    shapes.push(
      line(cx, cy - 22, cx, cy - 4),
      line(cx, cy + 4, cx, cy + 22),
      line(cx, cy - 4, cx + 14, cy + 16),
    );
  } else if (type === "fuse") {
    shapes.push({
      t: "rect",
      x: cx - 6,
      y: cy - 24,
      w: 12,
      h: 48,
      fill: "#fecaca",
      stroke: "#334155",
      strokeWidth: 2,
    });
  } else if (type === "diode") {
    shapes.push({
      t: "path",
      d: `M ${cx - 14} ${cy - 8} L ${cx + 8} ${cy - 8} L ${cx - 14} ${cy + 8} L ${cx + 8} ${cy + 8} Z`,
      fill: "#e0e7ff",
      stroke: "#334155",
      strokeWidth: 2,
    });
    shapes.push(line(cx + 8, cy - 16, cx + 8, cy + 16, "#334155", 2.5));
  }
  if (label)
    labels.push({ text: label, at: [cx + 26, cy], target: [cx + 14, cy] });
  return { shapes, labels };
}

export function seriesCircuit(opts: {
  top?: CircuitComponent[];
  cells?: number;
  caption?: string;
}): DiagramSpecInput {
  const W = 440,
    H = 280,
    L = 70,
    R = 370,
    T = 50,
    B = 230;
  const shapes: ArtShape[] = [];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  const top = opts.top ?? [{ type: "resistor" }];
  const n = top.length;
  const step = (R - 30 - (L + 30)) / Math.max(1, n);
  let prevX = L;
  for (let i = 0; i < n; i++) {
    const cx = L + 30 + step * (i + 0.5);
    shapes.push(line(prevX, T, cx - 26, T));
    const c = compShapes(top[i].type, cx, T, top[i].label);
    shapes.push(...c.shapes);
    labels.push(...c.labels);
    prevX = cx + 26;
  }
  shapes.push(line(prevX, T, R, T), line(R, T, R, B), line(L, B, R, B));
  const cells = opts.cells ?? 1;
  for (let i = 0; i < cells; i++) {
    const cy = B - 40 - i * 36;
    shapes.push(line(L - 15, cy, L + 15, cy, "#334155", 3));
    shapes.push(line(L - 8, cy + 18, L + 8, cy + 18, "#334155", 3));
  }
  labels.push({ text: "+", at: [L + 30, B - 46], target: [L + 16, B - 44] });
  labels.push({ text: "−", at: [L + 30, B - 28], target: [L + 10, B - 26] });
  shapes.push(line(L, T, L, B - 40 - (cells - 1) * 36 - 30));
  shapes.push(line(L, B - 10, L, B));
  const a = compShapes("ammeter", 220, B);
  shapes.push(...a.shapes);
  labels.push(...a.labels);
  return {
    kind: "labeled",
    view: { width: W, height: H },
    shapes,
    labels,
    caption: opts.caption ?? "Series circuit — same current everywhere.",
  };
}

export function parallelCircuit(opts: {
  branches?: CircuitComponent[];
  cells?: number;
  caption?: string;
}): DiagramSpecInput {
  const W = 440,
    H = 280,
    L = 70,
    R = 370,
    T = 50,
    B = 230;
  const shapes: ArtShape[] = [];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  const comps = opts.branches ?? [
    { type: "resistor", label: "R₁" },
    { type: "resistor", label: "R₂" },
  ];
  shapes.push(line(L, T, R, T), line(L, B, R, B));
  const cellY = (T + B) / 2;
  shapes.push(line(L, T, L, cellY - 34));
  for (let i = 0; i < (opts.cells ?? 1); i++) {
    const off = i * 16;
    shapes.push(
      line(
        L - 24,
        cellY - 20 - off,
        L + 24,
        cellY - 20 - off,
        "#334155",
        i === 0 ? 3 : 1.6,
      ),
    );
    shapes.push(
      line(
        L - 12,
        cellY - 4 - off,
        L + 12,
        cellY - 4 - off,
        "#334155",
        i === 0 ? 3 : 1.6,
      ),
    );
  }
  shapes.push(line(L, cellY + 12, L, B));
  labels.push({
    text: "+",
    at: [L + 30, cellY - 26],
    target: [L + 24, cellY - 20],
  });
  labels.push({
    text: "−",
    at: [L + 30, cellY - 8],
    target: [L + 12, cellY - 4],
  });
  const n = comps.length;
  const step = (R - L - 60) / Math.max(1, n - 1);
  for (let i = 0; i < n; i++) {
    const bx = L + 50 + step * i;
    const midY = (T + B) / 2;
    shapes.push(line(bx, T, bx, midY - 26), line(bx, midY + 26, bx, B));
    const c = verticalCompShapes(comps[i].type, bx, midY, comps[i].label);
    shapes.push(...c.shapes);
    labels.push(...c.labels);
    shapes.push({ t: "circle", cx: bx, cy: T, r: 3.5, fill: "#334155" });
    shapes.push({ t: "circle", cx: bx, cy: B, r: 3.5, fill: "#334155" });
  }
  labels.push({
    text: "same voltage across each branch",
    at: [220, 262],
    anchor: "middle",
  });
  return {
    kind: "labeled",
    view: { width: W, height: H },
    shapes,
    labels,
    caption:
      opts.caption ?? "Parallel circuit — same voltage across each branch.",
  };
}

export function ivGraph(opts?: {
  resistance?: number;
  caption?: string;
}): DiagramSpecInput {
  const R = opts?.resistance ?? 6;
  return graphFigure({
    x: [0, 5],
    y: [0, 15],
    grid: true,
    axes: true,
    series: [
      {
        kind: "fn",
        fn: { name: "linear", a: R, b: 0 },
        color: "#2563eb",
        label: `V=${R}I`,
      },
    ],
    points: [{ at: [2, 2 * R], label: "(2 A, 12 V)" }],
    caption: opts?.caption ?? "Ohmic resistor: gradient = resistance.",
  });
}

export function electromagnetFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 110,
      y: 110,
      w: 220,
      h: 40,
      rx: 8,
      fill: "#94a3b8",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
  ];
  for (let i = 0; i < 5; i++) {
    const x = 135 + i * 38;
    shapes.push({
      t: "ellipse",
      cx: x,
      cy: 110,
      rx: 12,
      ry: 20,
      fill: "none",
      stroke: "#b45309",
      strokeWidth: 3,
    });
    shapes.push({
      t: "ellipse",
      cx: x,
      cy: 150,
      rx: 12,
      ry: 20,
      fill: "none",
      stroke: "#b45309",
      strokeWidth: 3,
    });
  }
  shapes.push(
    line(135, 130, 60, 130),
    line(60, 130, 60, 200),
    line(300, 130, 380, 130),
    line(380, 130, 380, 200),
  );
  shapes.push(
    line(40, 200, 100, 200, "#334155", 3),
    line(50, 210, 90, 210, "#334155", 1.5),
  );
  return labeledFigure({
    width: 440,
    height: 260,
    shapes,
    labels: [
      { text: "+", at: [106, 196], target: [100, 200] },
      { text: "−", at: [106, 214], target: [92, 210] },
      { text: "coil", at: [220, 92], target: [220, 108] },
      { text: "iron core", at: [220, 170], target: [220, 152] },
    ],
    caption: opts?.caption ?? "Current in the coil magnetises the iron core.",
  });
}

export function transformerFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const zigzag = (x: number) => {
    let d = `M ${x - 12} 70`;
    for (let i = 1; i <= 6; i++)
      d += ` L ${x - 12 + i * 4 + (i % 2 ? 10 : -10)} ${70 + i * 20}`;
    return `${d} L ${x + 12} 190`;
  };
  return labeledFigure({
    width: 440,
    height: 260,
    shapes: [
      {
        t: "rect",
        x: 140,
        y: 50,
        w: 160,
        h: 160,
        fill: "none",
        stroke: "#64748b",
        strokeWidth: 5,
      },
      {
        t: "rect",
        x: 150,
        y: 60,
        w: 140,
        h: 140,
        fill: "none",
        stroke: "#94a3b8",
        strokeWidth: 2,
      },
      {
        t: "path",
        d: zigzag(128),
        stroke: "#b45309",
        strokeWidth: 3,
        fill: "none",
      },
      {
        t: "path",
        d: zigzag(312),
        stroke: "#1d4ed8",
        strokeWidth: 3,
        fill: "none",
      },
      line(128, 70, 100, 40),
      line(100, 40, 160, 40),
      line(128, 190, 100, 220),
      line(100, 220, 160, 220),
      line(312, 70, 340, 40),
      line(340, 40, 280, 40),
      line(312, 190, 340, 220),
      line(340, 220, 280, 220),
    ],
    labels: [
      { text: "primary $N_p$", at: [60, 60], target: [126, 80] },
      { text: "secondary $N_s$", at: [400, 60], target: [314, 80] },
      { text: "a.c. supply $V_p$", at: [60, 40], target: [110, 40] },
      { text: "output $V_s$", at: [400, 40], target: [330, 40] },
      { text: "laminated iron core", at: [220, 130], target: [230, 130] },
      {
        text: "$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$",
        at: [220, 250],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ?? "Mutual induction between coils on a shared iron core.",
  });
}

export function barMagnetFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 240,
    shapes: [
      { t: "rect", x: 120, y: 95, w: 200, h: 50, rx: 8, fill: "url(#g-rose)" },
      line(220, 95, 220, 145, "#334155", 2),
      {
        t: "path",
        d: "M 140 80 Q 170 60 200 80",
        stroke: "#64748b",
        strokeWidth: 1.5,
        fill: "none",
      },
      {
        t: "path",
        d: "M 200 80 Q 230 60 260 80",
        stroke: "#64748b",
        strokeWidth: 1.5,
        fill: "none",
      },
      {
        t: "path",
        d: "M 260 80 Q 290 60 320 80",
        stroke: "#64748b",
        strokeWidth: 1.5,
        fill: "none",
      },
    ],
    labels: [
      { text: "N pole", at: [160, 80], target: [160, 92] },
      { text: "S pole", at: [300, 80], target: [300, 92] },
      {
        text: "field lines leave N, enter S",
        at: [220, 200],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ?? "Magnetic field direction: N → S outside the magnet.",
  });
}

export function motorEffectFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 240,
    shapes: [
      {
        t: "rect",
        x: 40,
        y: 40,
        w: 80,
        h: 160,
        fill: "#fecaca",
        stroke: "#334155",
        strokeWidth: 2,
      },
      {
        t: "rect",
        x: 320,
        y: 40,
        w: 80,
        h: 160,
        fill: "#bfdbfe",
        stroke: "#334155",
        strokeWidth: 2,
      },
      ...[-1, 1].flatMap((yy) =>
        [-1, 1].flatMap((xx) =>
          [0.3, 0.7].map((fx) =>
            line(
              160 + xx * 40 * fx + 120,
              80 + yy * 30,
              160 + xx * 40 * fx + 140,
              100 + yy * 30,
              "#64748b",
              1.5,
            ),
          ),
        ),
      ),
      line(120, 120, 320, 120, "#b45309", 4),
      { t: "path", d: "M 220 120 L 210 108 L 210 132 Z", fill: "#16a34a" },
      line(220, 120, 220, 60, "#16a34a", 3),
    ],
    labels: [
      { text: "N", at: [80, 50], target: [80, 60] },
      { text: "S", at: [360, 50], target: [360, 60] },
      { text: "B field (into page)", at: [220, 190], anchor: "middle" },
      { text: "current $I$", at: [110, 100], target: [130, 118] },
      { text: "force $F$", at: [220, 50], target: [220, 62] },
    ],
    caption: opts?.caption ?? "Force on a current-carrying conductor: $F=BIl$.",
  });
}

export function generatorFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 260,
    shapes: [
      {
        t: "rect",
        x: 150,
        y: 70,
        w: 140,
        h: 120,
        fill: "none",
        stroke: "#64748b",
        strokeWidth: 5,
      },
      {
        t: "path",
        d: "M 130 90 L 130 170 L 160 170 M 270 90 L 270 170 L 240 170",
        stroke: "#b45309",
        strokeWidth: 3,
        fill: "none",
      },
      {
        t: "path",
        d: "M 180 150 L 220 110 L 260 150",
        stroke: "#16a34a",
        strokeWidth: 4,
        fill: "none",
      },
      line(110, 70, 110, 190),
      line(110, 190, 160, 190),
      line(280, 190, 330, 190),
      line(330, 190, 330, 70),
      line(330, 70, 280, 70),
    ],
    labels: [
      {
        text: "coil turns in magnetic field",
        at: [80, 120],
        target: [135, 120],
      },
      {
        text: "induced e.m.f.",
        at: [220, 40],
        target: [220, 70],
        anchor: "middle",
      },
      { text: "output circuit", at: [400, 140], target: [335, 130] },
    ],
    caption: opts?.caption ?? "Changing flux linkage induces an e.m.f.",
  });
}

export function thermometerFigure(opts?: {
  celsius?: number;
  caption?: string;
}): DiagramSpecInput {
  const x = 200,
    topY = 20,
    bulbY = 60;
  const raw =
    opts?.celsius !== undefined ? 40 + ((opts.celsius + 10) / 110) * 180 : 140;
  const mercury = Math.min(bulbY + 6, Math.max(topY + 14, raw));
  return labeledFigure({
    width: 440,
    height: 280,
    shapes: [
      {
        t: "rect",
        x: x - 14,
        y: topY,
        w: 28,
        h: 230 - topY,
        rx: 10,
        fill: "#fff",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "circle",
        cx: x,
        cy: bulbY + 12,
        r: 26,
        fill: "#fecaca",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: x - 5,
        y: mercury,
        w: 10,
        h: bulbY + 8 - mercury,
        fill: "#dc2626",
      },
      { t: "circle", cx: x, cy: bulbY + 12, r: 17, fill: "#dc2626" },
      ...Array.from({ length: 11 }, (_, i) =>
        line(
          x + 14,
          topY + 10 + i * 19,
          x + (i % 5 === 0 ? 30 : 22),
          topY + 10 + i * 19,
          "#334155",
          1.5,
        ),
      ),
    ],
    labels: [
      {
        text: "mercury thread",
        at: [x + 60, mercury - 10],
        target: [x + 5, mercury],
      },
      { text: "bulb", at: [x - 90, bulbY + 14], target: [x - 26, bulbY + 12] },
      { text: "scale / °C", at: [x + 90, 40], target: [x + 28, 55] },
    ],
    caption: opts?.caption ?? "Read at eye level to avoid parallax error.",
  });
}

/** Diffraction of a wave through a narrow gap. */
export function diffractionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return geo({
    view: { x: [-5, 7], y: [-3, 3] },
    elements: [
      {
        t: "line",
        through: [
          [1.2, -3],
          [1.2, 3],
        ],
      },
      { t: "segment", from: [1.2, -0.5], to: [1.2, 0.5] },
      {
        t: "curve",
        points: [
          [-5, 0.2],
          [-3.5, -0.2],
          [-2, 0.2],
          [-0.5, -0.2],
          [0.8, 0],
        ],
        smooth: true,
        arrow: true,
      },
      {
        t: "curve",
        points: [
          [1.4, -0.2],
          [2.4, 1.0],
          [3.6, 1.8],
          [5.0, 2.3],
        ],
        smooth: true,
        arrow: true,
      },
      {
        t: "curve",
        points: [
          [1.4, 0.2],
          [2.4, -1.0],
          [3.6, -1.8],
          [5.0, -2.3],
        ],
        smooth: true,
        arrow: true,
      },
      lbl([1.2, -0.8], "gap"),
      lbl([4.2, 2.5], "diffracted wavefronts"),
      lbl([-4.4, 0.7], "plane wavefronts"),
    ],
    caption:
      opts?.caption ??
      "Waves spread out after passing through a gap comparable to λ.",
  });
}

/** Echo / sonar path: source, reflector and receiver. */
export function echoFigure(opts?: {
  distance?: number;
  speed?: number;
  time?: number;
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 520,
    height: 220,
    shapes: [
      {
        t: "rect",
        x: 30,
        y: 80,
        w: 60,
        h: 60,
        rx: 8,
        fill: "#dbeafe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "line",
        x1: 90,
        y1: 80,
        x2: 90,
        y2: 60,
        stroke: "#334155",
        strokeWidth: 2,
      },
      {
        t: "line",
        x1: 300,
        y1: 60,
        x2: 300,
        y2: 220,
        stroke: "#334155",
        strokeWidth: 4,
      },
      {
        t: "path",
        d: "M 120 100 Q 210 60 285 70",
        stroke: "#f59e0b",
        strokeWidth: 3,
        fill: "none",
      },
      {
        t: "path",
        d: "M 285 80 Q 210 100 120 120",
        stroke: "#16a34a",
        strokeWidth: 3,
        fill: "none",
      },
      line(110, 130, 280, 130, "#64748b", 1.5, true),
    ],
    labels: [
      {
        text: "source / receiver",
        at: [60, 35],
        target: [60, 78],
        anchor: "middle",
      },
      { text: "reflecting surface", at: [390, 140], target: [302, 140] },
      {
        text:
          opts?.distance !== undefined && opts?.time !== undefined
            ? `d = ${opts.distance} m, t = ${opts.time} s`
            : "pulse travels to surface and back",
        at: [210, 190],
        anchor: "middle",
      },
      {
        text: opts?.speed !== undefined ? `v = ${opts.speed} m/s` : "v = fλ",
        at: [210, 25],
        anchor: "middle",
      },
    ],
    caption: opts?.caption ?? "Echo distance = v × t ÷ 2.",
  });
}

/** Prism dispersion of white light. */
export function prismFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 460,
    height: 260,
    shapes: [
      {
        t: "path",
        d: "M 180 60 L 110 220 L 250 220 Z",
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 3,
      },
      line(20, 90, 105, 175, "#f8fafc", 4),
      line(105, 175, 140, 170, "#f87171", 2),
      line(105, 175, 145, 178, "#fbbf24", 2),
      line(105, 175, 150, 186, "#4ade80", 2),
      line(105, 175, 155, 194, "#60a5fa", 2),
      line(105, 175, 160, 202, "#a78bfa", 2),
      line(105, 175, 165, 210, "#f472b6", 2),
    ],
    labels: [
      { text: "white light", at: [45, 65], target: [70, 88] },
      {
        text: "glass prism",
        at: [180, 250],
        target: [180, 222],
        anchor: "middle",
      },
      {
        text: "spectrum — red least, violet most deviated",
        at: [350, 210],
        target: [160, 205],
      },
    ],
    caption:
      opts?.caption ?? "Different frequencies refract by different amounts.",
  });
}

/** Eye pupil comparison for light-intensity questions. */
export function pupilFigure(opts?: {
  smallDiameter?: number;
  largeDiameter?: number;
  caption?: string;
}): DiagramSpecInput {
  const s = opts?.smallDiameter ?? 2;
  const l = opts?.largeDiameter ?? 4;
  return labeledFigure({
    width: 460,
    height: 190,
    shapes: [
      {
        t: "circle",
        cx: 120,
        cy: 85,
        r: 70,
        fill: "#fefce8",
        stroke: "#334155",
        strokeWidth: 3,
      },
      { t: "circle", cx: 120, cy: 85, r: s * 8, fill: "#111827" },
      {
        t: "circle",
        cx: 340,
        cy: 85,
        r: 70,
        fill: "#fefce8",
        stroke: "#334155",
        strokeWidth: 3,
      },
      { t: "circle", cx: 340, cy: 85, r: l * 8, fill: "#111827" },
    ],
    labels: [
      { text: `bright light: d = ${s} mm`, at: [120, 25], anchor: "middle" },
      { text: `dim light: d = ${l} mm`, at: [340, 25], anchor: "middle" },
      { text: "pupil area ∝ d²", at: [230, 170], anchor: "middle" },
    ],
    caption:
      opts?.caption ??
      "Pupil diameter controls the amount of light entering the eye.",
  });
}

/** Stability: vertical through centre of gravity must stay within the base. */
export function stabilityFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 260,
    shapes: [
      // base
      {
        t: "rect",
        x: 120,
        y: 190,
        w: 200,
        h: 20,
        fill: "url(#g-blue)",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // block standing on the base
      {
        t: "rect",
        x: 155,
        y: 95,
        w: 130,
        h: 95,
        fill: "url(#g-amber)",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // centre of gravity
      { t: "circle", cx: 220, cy: 142, r: 7, fill: "#dc2626" },
      // vertical line through CoG down to the base
      line(220, 60, 220, 190, "#dc2626", 2, true),
      // base-width marker
      line(120, 235, 320, 235, "#64748b", 1.5),
      line(120, 228, 120, 242, "#64748b", 1.5),
      line(320, 228, 320, 242, "#64748b", 1.5),
    ],
    labels: [
      {
        text: "block / object",
        at: [220, 78],
        target: [220, 95],
        anchor: "middle",
      },
      { text: "centre of gravity", at: [330, 146], target: [228, 142] },
      { text: "base", at: [220, 218], target: [220, 205], anchor: "middle" },
      {
        text: "wider base / lower CoG → more stable",
        at: [220, 16],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Stable while the vertical line through the centre of gravity stays inside the base.",
  });
}

/** Hydraulic system: Pascal's principle F₁/A₁ = F₂/A₂. */
export function hydraulicFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 480,
    height: 280,
    shapes: [
      // small cylinder walls and base
      {
        t: "rect",
        x: 100,
        y: 90,
        w: 8,
        h: 140,
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: 177,
        y: 90,
        w: 8,
        h: 140,
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: 100,
        y: 222,
        w: 85,
        h: 10,
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // large cylinder walls and base
      {
        t: "rect",
        x: 298,
        y: 60,
        w: 8,
        h: 172,
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: 410,
        y: 60,
        w: 8,
        h: 172,
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: 298,
        y: 222,
        w: 120,
        h: 10,
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // connecting channel
      {
        t: "rect",
        x: 185,
        y: 218,
        w: 113,
        h: 18,
        fill: "#e0f2fe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // fluid
      {
        t: "rect",
        x: 108,
        y: 152,
        w: 72,
        h: 74,
        fill: "url(#g-cyan)",
        opacity: 0.7,
      },
      {
        t: "rect",
        x: 306,
        y: 118,
        w: 96,
        h: 108,
        fill: "url(#g-cyan)",
        opacity: 0.7,
      },
      {
        t: "rect",
        x: 185,
        y: 223,
        w: 113,
        h: 8,
        fill: "url(#g-cyan)",
        opacity: 0.7,
      },
      // pistons
      {
        t: "rect",
        x: 98,
        y: 142,
        w: 89,
        h: 10,
        fill: "url(#g-amber)",
        stroke: "#334155",
        strokeWidth: 2,
      },
      {
        t: "rect",
        x: 296,
        y: 104,
        w: 120,
        h: 14,
        fill: "url(#g-amber)",
        stroke: "#334155",
        strokeWidth: 2,
      },
      // input force (downward on small piston)
      line(142, 78, 142, 140, "#dc2626", 3),
      { t: "path", d: "M 133 132 L 151 132 L 142 144 Z", fill: "#dc2626" },
      // output force (upward on large piston)
      line(356, 104, 356, 44, "#16a34a", 3),
      { t: "path", d: "M 347 56 L 365 56 L 356 44 Z", fill: "#16a34a" },
    ],
    labels: [
      { text: "$F_1$", at: [160, 82], target: [148, 80] },
      { text: "$A_1$ small piston", at: [52, 176], target: [110, 172] },
      { text: "$A_2$ large piston", at: [438, 150], target: [402, 150] },
      { text: "$F_2$ output force", at: [430, 62], target: [362, 52] },
      {
        text: "incompressible fluid — pressure transmitted equally",
        at: [240, 258],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Pascal's principle: $F_1/A_1 = F_2/A_2$ — a small force gives a large output force.",
  });
}
