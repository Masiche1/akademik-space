import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE IGCSE Physics (0655).
 *
 * Built on the explainer diagram kinds:
 *  - `geometry`  — vector/force diagrams, ray diagrams, wave sketches, orbits
 *  - `labeled`   — apparatus: circuits, lenses-in-tube, thermometers, flask
 *  - `graph`     — motion graphs, I-V, cooling/decay curves, p-V
 *  - `table` / `process` — re-exported from the accounting factories
 */
export {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];
type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type ArtShape = LabeledSpec["shapes"][number];
type GraphSpec = Extract<DiagramSpecInput, { kind: "graph" }>;

/** Geometry figure without grid/axes (math y-up coords). */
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

/** Cartesian graph figure (motion graphs, I-V, p-V, cooling curves). */
export function graphFigure(spec: Omit<GraphSpec, "kind">): DiagramSpecInput {
  return { kind: "graph", ...spec };
}

function lbl(at: Vec, text: string, offset: Vec = [0, 0.4]): GeoElement {
  return { t: "label", at, text, offset };
}

// ---------------------------------------------------------------------------
// Vectors / forces
// ---------------------------------------------------------------------------

export type ForceArrow = {
  /** Label drawn at the arrow tip, e.g. "$W$", "$F$", "$f$". */
  label?: string;
  /** Direction in degrees, measured anticlockwise from +x (math convention). */
  deg: number;
  /** Length of the arrow in view units (default 2.2). */
  len?: number;
};

/**
 * Force/vector diagram. Body is a rectangle sitting on an optional ground
 * line; arrows radiate from the body's centre.
 */
export function forceDiagram(opts: {
  forces: ForceArrow[];
  /** Body width/height (default 2.4 × 1.6 centred at origin). */
  body?: { w: number; h: number; label?: string };
  /** Draw a ground line at the body's base (default true when body used). */
  ground?: boolean;
  /** Draw the object's centre point. */
  centre?: boolean;
  view?: { x: [number, number]; y: [number, number] };
  caption?: string;
}): DiagramSpecInput {
  const w = opts.body?.w ?? 2.4;
  const h = opts.body?.h ?? 1.6;
  const cx = 0;
  const cy = h / 2;
  const els: GeoElement[] = [];
  if (opts.body !== null) {
    els.push({
      t: "polygon",
      points: [
        [cx - w / 2, 0],
        [cx + w / 2, 0],
        [cx + w / 2, h],
        [cx - w / 2, h],
      ],
      fill: "url(#g-blue)",
    });
    if (opts.body?.label) els.push(lbl([cx, h / 2], opts.body.label));
  }
  if (opts.ground !== false) {
    els.push({
      t: "line",
      through: [
        [cx - w, -0.6],
        [cx + w, -0.6],
      ],
    });
    // hatch marks
    for (let x = cx - w + 0.3; x < cx + w; x += 0.6) {
      els.push({ t: "segment", from: [x, -0.6], to: [x - 0.25, -0.95] });
    }
  }
  if (opts.centre) els.push({ t: "point", at: [cx, cy] });
  for (const f of opts.forces) {
    const rad = (f.deg * Math.PI) / 180;
    const len = f.len ?? 2.2;
    const ex = cx + Math.cos(rad) * len;
    const ey = cy + Math.sin(rad) * len;
    els.push({ t: "segment", from: [cx, cy], to: [ex, ey], arrow: true });
    if (f.label) els.push(lbl([ex, ey], f.label, [0.3, 0.3]));
  }
  return geo({
    view: opts.view ?? { x: [-5, 5], y: [-2, 5] },
    elements: els,
    caption: opts.caption,
  });
}

/** Bare vector arrows from a common origin (e.g. momentum, resultant). */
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

// ---------------------------------------------------------------------------
// Waves
// ---------------------------------------------------------------------------

/** Transverse wave: sine profile, wavelength/frequency annotations. */
export function transverseWaveFigure(opts: {
  wavelength?: number;
  amplitude?: number;
  label?: string;
  /** Extra labelled points, e.g. crest "C" and trough "T". */
  caption?: string;
}): DiagramSpecInput {
  const lam = opts.wavelength ?? 4;
  const A = opts.amplitude ?? 1.2;
  const x0 = -lam;
  const x1 = lam * 2;
  const pts: Vec[] = [];
  for (let x = x0; x <= x1 + 0.01; x += lam / 24) {
    pts.push([x, A * Math.sin((2 * Math.PI * x) / lam)]);
  }
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [x0 - 0.5, 0],
        [x1 + 0.5, 0],
      ],
    },
    { t: "curve", points: pts, smooth: true, arrow: true },
    // wavelength bracket on the axis
    { t: "segment", from: [0, 0], to: [lam, 0], dashed: true },
    {
      t: "ticks",
      on: [
        [0, 0],
        [lam, 0],
      ],
      count: 1,
    },
    lbl([lam / 2, -0.7], opts.label ?? `$\\lambda$`),
    lbl([lam * 1.25, A], "crest"),
    lbl([lam * 1.25, -A], "trough"),
    { t: "segment", from: [0, A], to: [0, 0], dashed: true },
    lbl(
      [0.4, A / 2],
      opts.amplitude !== undefined ? `$A={${opts.amplitude}}$` : "$A$",
    ),
  ];
  return geo({
    view: { x: [x0 - 1, x1 + 1.5], y: [-A - 1.6, A + 1.6] },
    elements: els,
    caption: opts.caption ?? "$v = f\\lambda$",
  });
}

/** Longitudinal wave: two rows of particles showing compressions. */
export function longitudinalWaveFigure(opts?: {
  wavelength?: number;
  caption?: string;
}): DiagramSpecInput {
  const lam = opts?.wavelength ?? 4;
  const n = 16;
  const x0 = -lam;
  const x1 = lam * 2;
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [x0 - 0.5, 0],
        [x1 + 0.5, 0],
      ],
    },
  ];
  const rows = [0.9, -0.9];
  for (const ry of rows) {
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      const dx = 0.45 * Math.sin((2 * Math.PI * x) / lam);
      els.push({
        t: "circle",
        center: [x + dx, ry],
        r: 0.28,
        fill: "url(#g-blue)",
      });
    }
  }
  // mark one compression and one rarefaction on top row
  els.push(lbl([lam * 0.25, 1.7], "compression"));
  els.push(lbl([lam * 0.75, 1.7], "rarefaction"));
  els.push({
    t: "segment",
    from: [lam * 0.25, 1.35],
    to: [lam * 0.25, 1.0],
    dashed: true,
  });
  els.push({
    t: "segment",
    from: [lam * 0.75, 1.35],
    to: [lam * 0.75, 1.0],
    dashed: true,
  });
  return geo({
    view: { x: [x0 - 1, x1 + 1], y: [-2.2, 2.4] },
    elements: els,
    caption:
      opts?.caption ??
      "Particles oscillate parallel to wave direction — sound is longitudinal.",
  });
}

// ---------------------------------------------------------------------------
// Light: reflection, refraction, lenses
// ---------------------------------------------------------------------------

const D2R = Math.PI / 180;

/** Plane mirror reflection: incident + reflected rays, normal, angle arcs. */
export function mirrorFigure(opts: {
  thetaI?: number;
  caption?: string;
}): DiagramSpecInput {
  const th = opts.thetaI ?? 40;
  const P: Vec = [0, 0];
  // incident ray from upper left
  const iLen = 4;
  const ix = -iLen * Math.sin(th * D2R);
  const iy = iLen * Math.cos(th * D2R);
  const rx = iLen * Math.sin(th * D2R);
  const ry = iy;
  const els: GeoElement[] = [
    // mirror: thick line
    { t: "segment", from: [-4.5, 0], to: [4.5, 0] },
    { t: "segment", from: [-4.5, -0.18], to: [4.5, -0.18] },
    // normal (dashed)
    { t: "segment", from: P, to: [0, 3.6], dashed: true },
    lbl([0.2, 3.4], "normal"),
    // incident & reflected rays (arrow toward mirror / away)
    { t: "segment", from: [ix, iy], to: P, arrow: true },
    { t: "segment", from: P, to: [rx, ry], arrow: true },
    // angle arcs
    {
      t: "angle",
      at: P,
      from: [0, 2.6],
      to: [ix * 0.7, iy * 0.7],
      radius: 1.1,
      label: `$i=${th}^\\circ$`,
    },
    {
      t: "angle",
      at: P,
      from: [0, 2.6],
      to: [rx * 0.7, ry * 0.7],
      radius: 1.5,
      label: `$r=i$`,
    },
    lbl([ix - 0.6, iy + 0.3], "incident ray"),
    lbl([rx + 0.6, ry + 0.3], "reflected ray"),
    lbl([-4.6, -0.6], "plane mirror"),
  ];
  return geo({
    view: { x: [-5.5, 5.5], y: [-1.6, 4.4] },
    elements: els,
    caption:
      opts.caption ??
      "Angle of incidence = angle of reflection, measured from the **normal**.",
  });
}

/**
 * Refraction (or TIR) at a flat boundary y=0. Medium 1 above, medium 2 below.
 * `n1`/`n2` refractive indices; `theta1Deg` angle to normal. Pass `tir:true`
 * to force the total-internal-reflection diagram.
 */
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
  const sin1 = Math.sin(th1);
  const sin2 = (n1 * sin1) / n2;
  const isTir = opts.tir === true || sin2 > 1;
  const th2 = isTir ? th1 : Math.asin(Math.min(1, sin2));
  const els: GeoElement[] = [
    // boundary
    {
      t: "line",
      through: [
        [-5, 0],
        [5, 0],
      ],
    },
    lbl([-4.6, 0.45], opts.tir ? "denser medium" : "air / less dense"),
    lbl([-4.6, -0.55], opts.tir ? "less dense" : "glass / denser"),
    // normal
    { t: "segment", from: P, to: [0, 2.8], dashed: true },
    { t: "segment", from: P, to: [0, -2.8], dashed: true },
    lbl([0.3, 2.6], "normal"),
    // incident ray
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
      radius: 1.0,
      label: `$${opts.theta1Deg ?? 30}^\\circ$`,
    },
  ];
  if (isTir) {
    // reflected ray back into medium 1
    const rLen = L;
    els.push({
      t: "segment",
      from: P,
      to: [rLen * Math.sin(th1), rLen * Math.cos(th1)],
      arrow: true,
    });
    els.push({
      t: "angle",
      at: P,
      from: [0, 2.2],
      to: [rLen * Math.sin(th1) * 0.7, rLen * Math.cos(th1) * 0.7],
      radius: 1.4,
      label: "TIR",
    });
    els.push(lbl([2.6, 1.2], "no refraction — reflected only"));
  } else {
    // refracted ray into medium 2 (toward normal if n2>n1)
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
      radius: 1.0,
      label: `$r$`,
    });
    els.push(lbl([2.8, -1.4], `$\\sin i = n\\sin r$`));
  }
  return geo({
    view: { x: [-5.5, 5.5], y: [-4.2, 4] },
    elements: els,
    caption: opts.caption,
  });
}

/** Thin convex (converging) lens ray diagram. */
export function convexLensFigure(opts?: {
  f?: number;
  u?: number;
  h?: number;
  caption?: string;
}): DiagramSpecInput {
  const f = opts?.f ?? 2;
  const u = opts?.u ?? 5;
  const h = opts?.h ?? 1.6;
  const v = (f * u) / (u - f); // real image for u>f; negative (virtual) for u<f
  const hi = (h * Math.abs(v)) / u; // image height magnitude
  const lens: Vec[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const y = -2.6 + t * 5.2;
    const half = 0.55 + 0.9 * Math.sqrt(Math.max(0, 1 - (y / 2.8) ** 2));
    lens.push([half, y]);
  }
  const lensPath = [
    ...lens,
    ...lens
      .slice(0, -1)
      .reverse()
      .map(([x, y]) => [-x, y] as Vec),
  ];
  // Ray helper: from object tip A=(-u,h)
  const A: Vec = [-u, h];
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-u - 2.5, 0],
        [v + 2.5, 0],
      ],
    },
    { t: "polygon", points: lensPath, fill: "url(#g-cyan)" },
    lbl([0, -3.1], "convex lens"),
    // focal points
    { t: "point", at: [f, 0], label: "F" },
    { t: "point", at: [-f, 0], label: "F" },
    { t: "label", at: [0, 0.4], text: "O", offset: [0.3, -0.4] },
    // object arrow (upright)
    { t: "segment", from: [-u, 0], to: A, arrow: true },
    lbl([-u, h + 0.3], "object"),
  ];
  // Ray 1: parallel to axis then through F'
  els.push({ t: "segment", from: A, to: [0, h], arrow: true });
  const slope1 = (0 - h) / (f - 0); // direction through (f,0)
  const end1: Vec = [v + 1.2, h + slope1 * (v + 1.2)];
  els.push({ t: "segment", from: [0, h], to: end1, arrow: true });
  // Ray 2: through near focal point F=(-f,0), then emerges parallel to axis.
  // Line through A=(-u,h) and F=(-f,0): slope m = -h/(u-f); evaluate at x=0.
  const mA = -h / (u - f);
  const y0 = h + mA * u; // y at lens plane x=0
  els.push({ t: "segment", from: A, to: [0, y0], arrow: true });
  els.push({ t: "segment", from: [0, y0], to: [v + 1.2, y0], arrow: true });
  // Ray 3: through optical centre (0,0) — undeviated straight line.
  const m3 = -h / u;
  els.push({
    t: "segment",
    from: A,
    to: [v + 1.2, m3 * (v + 1.2)],
    arrow: true,
  });
  // image arrow (inverted)
  if (v > 0) {
    els.push({ t: "segment", from: [v, 0], to: [v, -hi], arrow: true });
    lbl([v + 0.3, -hi - 0.2], "image");
  } else {
    // u < f: v is negative — virtual image on the object side at x = v, upright.
    els.push({
      t: "segment",
      from: [v, 0],
      to: [v, hi],
      arrow: true,
      dashed: true,
    });
    lbl([v - 0.3, hi + 0.2], "virtual image", [-0.5, 0]);
  }
  return geo({
    view: { x: [-u - 2, Math.max(v, f) + 3], y: [-hi - 1.6, h + 1.6] },
    elements: els,
    caption: opts?.caption ?? "Three principal rays locate the image.",
  });
}

/** Thin concave (diverging) lens ray diagram — virtual upright image. */
export function concaveLensFigure(opts?: {
  f?: number;
  u?: number;
  h?: number;
  caption?: string;
}): DiagramSpecInput {
  const f = opts?.f ?? 2;
  const u = opts?.u ?? 5;
  const h = opts?.h ?? 1.6;
  // virtual image: v' = f u /(u+f) on object side, upright, m = f/(u+f)
  const v = (f * u) / (u + f);
  const hi = h * (v / u);
  const lens: Vec[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const y = -2.6 + t * 5.2;
    const half = 0.55 - 0.55 * Math.sqrt(Math.max(0, 1 - (y / 2.8) ** 2));
    lens.push([half, y]);
  }
  const lensPath = [
    ...lens,
    ...lens
      .slice(0, -1)
      .reverse()
      .map(([x, y]) => [-x, y] as Vec),
  ];
  const A: Vec = [-u, h];
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-u - 2, 0],
        [3.5, 0],
      ],
    },
    { t: "polygon", points: lensPath, fill: "url(#g-violet)" },
    lbl([0, -3.1], "concave lens"),
    { t: "point", at: [-f, 0], label: "F" },
    { t: "label", at: [0, 0.4], text: "O", offset: [0.3, -0.4] },
    { t: "segment", from: [-u, 0], to: A, arrow: true },
    lbl([-u, h + 0.3], "object"),
  ];
  // Ray 1: parallel to axis, then diverges as if from F (-f,0)
  els.push({ t: "segment", from: A, to: [0, h], arrow: true });
  // refracted ray: from (0,h) direction away from (-f,0): slope = (h-0)/(0-(-f)) = h/f
  const m1 = h / f;
  els.push({
    t: "segment",
    from: [0, h],
    to: [3.4, h + m1 * 3.4],
    arrow: true,
  });
  els.push({
    t: "segment",
    from: [0, h],
    to: [-f * 0.0 - 2.2, h + m1 * -2.2],
    dashed: true,
  });
  // Ray 2: through optical centre — straight
  const m3 = -h / u;
  els.push({ t: "segment", from: A, to: [3.2, m3 * 3.2], arrow: true });
  // virtual image (upright, same side)
  els.push({
    t: "segment",
    from: [-v, 0],
    to: [-v, hi],
    arrow: true,
    dashed: true,
  });
  lbl([-v + 0.3, hi + 0.2], "virtual image");
  // dashed extensions back to virtual tip
  els.push({ t: "segment", from: [0, h], to: [-v, hi], dashed: true });
  els.push({ t: "segment", from: [3.2, m3 * 3.2], to: [-v, hi], dashed: true });
  return geo({
    view: { x: [-u - 2, 4.2], y: [-1.4, h + 1.4] },
    elements: els,
    caption:
      opts?.caption ??
      "Rays diverge; dashed extensions meet at the **virtual** image.",
  });
}

// ---------------------------------------------------------------------------
// Circuits (labeled kind)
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

type Shape = ArtShape;

function wire(x1: number, y1: number, x2: number, y2: number): Shape {
  return { t: "line", x1, y1, x2, y2, stroke: "#334155", strokeWidth: 2.5 };
}

/** Resistor zigzag centred at (cx,cy), horizontal, ~46px wide. */
function resistorShape(cx: number, cy: number, label?: string): Shape[] {
  const x0 = cx - 23;
  const seg = 46 / 8;
  let d = `M ${x0} ${cy}`;
  for (let i = 1; i <= 8; i++) {
    const x = x0 + i * seg;
    const y = cy + (i % 2 === 1 ? -11 : 11);
    d += ` L ${x} ${y}`;
  }
  d += ` L ${cx + 23} ${cy}`;
  const shapes: Shape[] = [
    { t: "path", d, stroke: "#334155", strokeWidth: 2.5, fill: "none" },
  ];
  return shapes;
}

/** Draw one component interrupting a horizontal wire segment. */
function componentShapes(
  type: CircuitComp,
  cx: number,
  cy: number,
  label?: string,
): {
  shapes: Shape[];
  labels: { text: string; at: [number, number]; target?: [number, number] }[];
} {
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  const shapes: Shape[] = [];
  switch (type) {
    case "resistor":
    case "variable-resistor":
    case "thermistor":
    case "ldr":
      shapes.push(...resistorShape(cx, cy));
      if (type === "variable-resistor") {
        shapes.push({
          t: "line",
          x1: cx - 12,
          y1: cy - 16,
          x2: cx + 12,
          y2: cy + 16,
          stroke: "#334155",
          strokeWidth: 2,
        });
        shapes.push({
          t: "path",
          d: `M ${cx + 12} ${cy + 16} L ${cx + 20} ${cy + 20} L ${cx + 14} ${cy + 8} Z`,
          fill: "#334155",
        });
      }
      break;
    case "lamp":
      shapes.push({
        t: "circle",
        cx,
        cy,
        r: 15,
        fill: "#fef3c7",
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      shapes.push({
        t: "line",
        x1: cx - 15,
        y1: cy - 10,
        x2: cx + 15,
        y2: cy - 10,
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "line",
        x1: cx - 15,
        y1: cy + 10,
        x2: cx + 15,
        y2: cy + 10,
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      break;
    case "cell":
    case "battery": {
      const n = type === "battery" ? 3 : 1;
      for (let i = 0; i < n; i++) {
        const off = i * 12;
        shapes.push({
          t: "line",
          x1: cx - 26 + off * 0,
          y1: cy - 18 - off,
          x2: cx + 26,
          y2: cy - 18 - off,
          stroke: "#334155",
          strokeWidth: i === 0 ? 3 : 1.6,
        });
        shapes.push({
          t: "line",
          x1: cx - 14,
          y1: cy - 6 - off,
          x2: cx + 14,
          y2: cy - 6 - off,
          stroke: "#334155",
          strokeWidth: i === 0 ? 3 : 1.6,
        });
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
      break;
    }
    case "ammeter":
      shapes.push({
        t: "circle",
        cx,
        cy,
        r: 16,
        fill: "#fff",
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      labels.push({ text: "A", at: [cx, cy - 24], target: [cx, cy - 16] });
      break;
    case "voltmeter":
      shapes.push({
        t: "circle",
        cx,
        cy,
        r: 16,
        fill: "#fff",
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      labels.push({ text: "V", at: [cx, cy - 24], target: [cx, cy - 16] });
      break;
    case "switch":
      shapes.push({
        t: "line",
        x1: cx - 20,
        y1: cy,
        x2: cx - 4,
        y2: cy,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      shapes.push({
        t: "line",
        x1: cx + 4,
        y1: cy,
        x2: cx + 20,
        y2: cy,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      shapes.push({
        t: "line",
        x1: cx - 4,
        y1: cy,
        x2: cx + 18,
        y2: cy - 16,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      break;
    case "fuse":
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
      break;
    case "diode":
      shapes.push({
        t: "path",
        d: `M ${cx - 14} ${cy - 14} L ${cx - 14} ${cy + 14} L ${cx + 8} ${cy} Z`,
        fill: "#e0e7ff",
        stroke: "#334155",
        strokeWidth: 2,
      });
      shapes.push({
        t: "line",
        x1: cx + 8,
        y1: cy - 16,
        x2: cx + 8,
        y2: cy + 16,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      break;
  }
  if (label)
    labels.push({ text: label, at: [cx, cy + 34], target: [cx, cy + 12] });
  return { shapes, labels };
}

/** Vertical-orientation component for parallel branches (interrupts a vertical wire). */
function verticalComponentShapes(
  type: CircuitComp,
  cx: number,
  cy: number,
  label?: string,
): {
  shapes: Shape[];
  labels: { text: string; at: [number, number]; target?: [number, number] }[];
} {
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  const shapes: Shape[] = [];
  switch (type) {
    case "resistor":
    case "variable-resistor":
    case "thermistor":
    case "ldr": {
      const y0 = cy - 24;
      const seg = 48 / 8;
      let d = `M ${cx} ${y0}`;
      for (let i = 1; i <= 8; i++) {
        const y = y0 + i * seg;
        const x = cx + (i % 2 === 1 ? 11 : -11);
        d += ` L ${x} ${y}`;
      }
      d += ` L ${cx} ${cy + 24}`;
      shapes.push({
        t: "path",
        d,
        stroke: "#334155",
        strokeWidth: 2.5,
        fill: "none",
      });
      if (type === "variable-resistor") {
        shapes.push({
          t: "line",
          x1: cx - 16,
          y1: cy - 12,
          x2: cx + 16,
          y2: cy + 12,
          stroke: "#334155",
          strokeWidth: 2,
        });
        shapes.push({
          t: "path",
          d: `M ${cx + 16} ${cy + 12} L ${cx + 20} ${cy + 20} L ${cx + 8} ${cy + 14} Z`,
          fill: "#334155",
        });
      }
      break;
    }
    case "lamp":
      shapes.push({
        t: "circle",
        cx,
        cy,
        r: 15,
        fill: "#fef3c7",
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      shapes.push({
        t: "line",
        x1: cx - 10,
        y1: cy - 15,
        x2: cx + 10,
        y2: cy - 15,
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "line",
        x1: cx - 10,
        y1: cy + 15,
        x2: cx + 10,
        y2: cy + 15,
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      break;
    case "cell":
    case "battery": {
      const n = type === "battery" ? 3 : 1;
      for (let i = 0; i < n; i++) {
        const off = i * 12;
        shapes.push({
          t: "line",
          x1: cx - 18 - off,
          y1: cy - 26,
          x2: cx - 18 - off,
          y2: cy + 26,
          stroke: "#334155",
          strokeWidth: i === 0 ? 3 : 1.6,
        });
        shapes.push({
          t: "line",
          x1: cx + 18 + off,
          y1: cy - 26,
          x2: cx + 18 + off,
          y2: cy + 26,
          stroke: "#334155",
          strokeWidth: i === 0 ? 3 : 1.6,
        });
      }
      labels.push({
        text: "+",
        at: [cx + 26, cy - 18],
        target: [cx + 20, cy - 18],
      });
      labels.push({
        text: "−",
        at: [cx - 28, cy - 18],
        target: [cx - 22, cy - 18],
      });
      break;
    }
    case "ammeter":
    case "voltmeter":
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
      break;
    case "switch":
      shapes.push({
        t: "line",
        x1: cx,
        y1: cy - 22,
        x2: cx,
        y2: cy - 4,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      shapes.push({
        t: "line",
        x1: cx,
        y1: cy + 4,
        x2: cx,
        y2: cy + 22,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      shapes.push({
        t: "line",
        x1: cx,
        y1: cy - 4,
        x2: cx + 14,
        y2: cy + 16,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      break;
    case "fuse":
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
      break;
    case "diode":
      shapes.push({
        t: "path",
        d: `M ${cx - 14} ${cy - 8} L ${cx + 8} ${cy - 8} L ${cx - 14} ${cy + 8} L ${cx + 8} ${cy + 8} Z`,
        fill: "#e0e7ff",
        stroke: "#334155",
        strokeWidth: 2,
      });
      shapes.push({
        t: "line",
        x1: cx + 8,
        y1: cy - 16,
        x2: cx + 8,
        y2: cy + 16,
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      break;
  }
  if (label)
    labels.push({ text: label, at: [cx + 26, cy], target: [cx + 14, cy] });
  return { shapes, labels };
}

export type CircuitComponent = { type: CircuitComp; label?: string };

/**
 * Series circuit: rectangular loop. Cell(s) on the left side, ammeter on the
 * bottom, `top` components evenly spaced along the top wire.
 */
export function seriesCircuit(opts: {
  top?: CircuitComponent[];
  /** Components on the right side (usually empty or a second ammeter). */
  right?: CircuitComponent[];
  bottom?: CircuitComponent[];
  cells?: number;
  ammeter?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const W = 440;
  const H = 280;
  const L = 70;
  const R = 370;
  const T = 50;
  const B = 230;
  const shapes: Shape[] = [];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];

  const topComps = opts.top ?? [{ type: "resistor" }];
  const n = topComps.length;
  const availL = L + 30;
  const availR = R - 30;
  const step = (availR - availL) / Math.max(1, n);

  // top wire segments + components
  let prevX = L;
  for (let i = 0; i < n; i++) {
    const cx = availL + step * (i + 0.5);
    shapes.push(wire(prevX, T, cx - 26, T));
    const comp = componentShapes(topComps[i].type, cx, T, topComps[i].label);
    shapes.push(...comp.shapes);
    labels.push(...comp.labels);
    prevX = cx + 26;
  }
  shapes.push(wire(prevX, T, R, T));
  // right side
  shapes.push(wire(R, T, R, B));
  if (opts.right?.length) {
    // right-side components stacked vertically
    const m = opts.right.length;
    for (let i = 0; i < m; i++) {
      const cy = T + ((B - T) * (i + 0.5)) / m;
      const comp = componentShapes(
        opts.right[i].type,
        R,
        cy,
        opts.right[i].label,
      );
      // rotate not supported — draw vertical resistor variant manually for resistor; use lamp/cell circles ok
      shapes.push(...comp.shapes);
      labels.push(...comp.labels);
    }
  }
  // bottom side
  shapes.push(wire(L, B, R, B));
  // cells on left side (vertical): draw cell symbol rotated — approximate with horizontal plates
  const cells = opts.cells ?? 1;
  for (let i = 0; i < cells; i++) {
    const cy = B - 40 - i * 36;
    const long = 30;
    const short = 16;
    shapes.push({
      t: "line",
      x1: L - long / 2,
      y1: cy,
      x2: L + long / 2,
      y2: cy,
      stroke: "#334155",
      strokeWidth: 3,
    });
    shapes.push({
      t: "line",
      x1: L - short / 2,
      y1: cy + 18,
      x2: L + short / 2,
      y2: cy + 18,
      stroke: "#334155",
      strokeWidth: 3,
    });
  }
  labels.push({ text: "+", at: [L + 34, B - 46], target: [L + 16, B - 44] });
  labels.push({ text: "−", at: [L + 34, B - 28], target: [L + 10, B - 26] });
  // break the left wire to show cells interrupt it
  // (draw wires in two segments leaving gap where cells sit)
  shapes.push(wire(L, T, L, B - 40 - (cells - 1) * 36 - 30));
  shapes.push(wire(L, B - 10, L, B));
  // ammeter bottom centre
  if (opts.ammeter !== false) {
    const comp = componentShapes("ammeter", 220, B, undefined);
    shapes.push(...comp.shapes);
    labels.push(...comp.labels);
    // re-draw bottom wire split around ammeter
  }
  return {
    kind: "labeled",
    view: { width: W, height: H },
    shapes,
    labels,
    caption: opts.caption ?? "Series circuit — same current everywhere.",
  };
}

/**
 * Parallel circuit: two horizontal rails; `branches` (1–4) vertical branches
 * evenly spaced, each containing one component. Cell on the left rail.
 */
export function parallelCircuit(opts: {
  branches?: CircuitComponent[];
  cells?: number;
  caption?: string;
}): DiagramSpecInput {
  const W = 440;
  const H = 280;
  const L = 70;
  const R = 370;
  const T = 50;
  const B = 230;
  const shapes: Shape[] = [];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  const comps = opts.branches ?? [
    { type: "resistor", label: "R₁" },
    { type: "resistor", label: "R₂" },
  ];
  const n = comps.length;
  // rails
  shapes.push(wire(L, T, R, T));
  shapes.push(wire(L, B, R, B));
  // left cell between rails: vertical wire at x=L interrupted by cell plates
  const cells = opts.cells ?? 1;
  const cellY = (T + B) / 2;
  shapes.push(wire(L, T, L, cellY - 34));
  for (let i = 0; i < cells; i++) {
    const off = i * 16;
    shapes.push({
      t: "line",
      x1: L - 24,
      y1: cellY - 20 - off,
      x2: L + 24,
      y2: cellY - 20 - off,
      stroke: "#334155",
      strokeWidth: i === 0 ? 3 : 1.6,
    });
    shapes.push({
      t: "line",
      x1: L - 12,
      y1: cellY - 4 - off,
      x2: L + 12,
      y2: cellY - 4 - off,
      stroke: "#334155",
      strokeWidth: i === 0 ? 3 : 1.6,
    });
  }
  shapes.push(wire(L, cellY + 12, L, B));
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
  // break left rail to show cell
  // branches
  const step = (R - L - 60) / Math.max(1, n - 1);
  for (let i = 0; i < n; i++) {
    const bx = L + 50 + step * i;
    const midY = (T + B) / 2;
    // vertical wires (component occupies cy±24)
    shapes.push(wire(bx, T, bx, midY - 26));
    shapes.push(wire(bx, midY + 26, bx, B));
    const comp = verticalComponentShapes(
      comps[i].type,
      bx,
      midY,
      comps[i].label,
    );
    shapes.push(...comp.shapes);
    labels.push(...comp.labels);
    // junction dots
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

/** Simple labeled-figure helper for apparatus. */
export function labeledFigure(opts: {
  width?: number;
  height?: number;
  shapes: Shape[];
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

function lab(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  w = 2,
  stroke = "#334155",
): Shape {
  return { t: "line", x1, y1, x2, y2, stroke, strokeWidth: w };
}

// ---------------------------------------------------------------------------
// Apparatus figures (unit 11 practicals, unit 8 thermal, unit 5 eye)
// ---------------------------------------------------------------------------

/** Mercury thermometer with scale. */
export function thermometerFigure(opts?: {
  caption?: string;
  celsius?: number;
}): DiagramSpecInput {
  const bulbY = 60;
  const topY = 20;
  const x = 200;
  const raw =
    opts?.celsius !== undefined ? 40 + ((opts.celsius + 10) / 110) * 180 : 140;
  const mercury = Math.min(bulbY + 6, Math.max(topY + 14, raw));
  return labeledFigure({
    width: 440,
    height: 280,
    shapes: [
      // stem
      {
        t: "rect",
        x: x - 14,
        y: topY,
        w: 28,
        h: 230 - topY,
        rx: 10,
        fill: "#ffffff",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // bulb
      {
        t: "circle",
        cx: x,
        cy: bulbY + 12,
        r: 26,
        fill: "#fecaca",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // mercury column
      {
        t: "rect",
        x: x - 5,
        y: mercury,
        w: 10,
        h: bulbY + 8 - mercury,
        fill: "#dc2626",
      },
      { t: "circle", cx: x, cy: bulbY + 12, r: 17, fill: "#dc2626" },
      // scale ticks
      ...Array.from({ length: 11 }, (_, i) => ({
        t: "line" as const,
        x1: x + 14,
        y1: topY + 10 + i * 19,
        x2: x + (i % 5 === 0 ? 30 : 22),
        y2: topY + 10 + i * 19,
        stroke: "#334155",
        strokeWidth: 1.5,
      })),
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
    caption:
      opts?.caption ?? "Read at eye level — parallax causes systematic error.",
  });
}

/** Measuring cylinder with water and meniscus. */
export function measuringCylinderFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 280,
    shapes: [
      // cylinder walls
      lab(140, 30, 140, 250, 3),
      lab(300, 30, 300, 250, 3),
      lab(140, 250, 300, 250, 3),
      // water
      {
        t: "rect",
        x: 143,
        y: 150,
        w: 154,
        h: 97,
        fill: "#bae6fd",
        opacity: 0.8,
      },
      // meniscus curve
      {
        t: "path",
        d: "M 143 150 Q 220 142 297 150",
        stroke: "#0369a1",
        strokeWidth: 2.5,
        fill: "none",
      },
      // scale ticks right side
      ...Array.from({ length: 12 }, (_, i) => ({
        t: "line" as const,
        x1: 300,
        y1: 45 + i * 18,
        x2: 312,
        y2: 45 + i * 18,
        stroke: "#334155",
        strokeWidth: 1.5,
      })),
    ],
    labels: [
      { text: "water", at: [220, 200], target: [220, 190] },
      { text: "meniscus — read bottom", at: [360, 140], target: [290, 148] },
      { text: "scale", at: [360, 40], target: [312, 55] },
    ],
    caption: opts?.caption ?? "Read volume at the **bottom of the meniscus**.",
  });
}

/** Vacuum flask cross-section. */
export function vacuumFlaskFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 300,
    shapes: [
      // outer wall
      {
        t: "path",
        d: "M 150 40 L 150 220 Q 150 260 190 260 L 250 260 Q 290 260 290 220 L 290 40",
        fill: "#f1f5f9",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // inner wall (double wall = vacuum gap)
      {
        t: "path",
        d: "M 172 60 L 172 210 Q 172 240 205 240 L 235 240 Q 268 240 268 210 L 268 60",
        fill: "#e2e8f0",
        stroke: "#64748b",
        strokeWidth: 2,
      },
      // silvered coating hint
      {
        t: "path",
        d: "M 175 70 L 175 205 Q 175 232 205 232",
        stroke: "#94a3b8",
        strokeWidth: 6,
        fill: "none",
      },
      // stopper
      {
        t: "rect",
        x: 195,
        y: 22,
        w: 50,
        h: 22,
        rx: 4,
        fill: "#d6d3d1",
        stroke: "#334155",
        strokeWidth: 2,
      },
      // liquid inside
      {
        t: "rect",
        x: 178,
        y: 160,
        w: 84,
        h: 70,
        fill: "#fca5a5",
        opacity: 0.85,
      },
    ],
    labels: [
      {
        text: "silvered surfaces — reflect IR",
        at: [80, 120],
        target: [174, 120],
      },
      { text: "vacuum between walls", at: [370, 120], target: [270, 130] },
      { text: "insulating stopper", at: [220, 10], target: [220, 22] },
      { text: "hot liquid", at: [330, 190], target: [240, 190] },
    ],
    caption:
      opts?.caption ??
      "Vacuum + silvering minimise conduction and radiation losses.",
  });
}

/** Simple pendulum with energy annotations. */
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
      // swing arc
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
      lbl([0, -0.4], "lowest point"),
    ],
    caption: opts?.caption ?? "Energy swaps between GPE and KE each swing.",
  });
}

/** Lever / moment diagram: bar on pivot with two forces. */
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
      // pivot triangle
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
      // forces
      { t: "segment", from: [px - ld, 0], to: [px - ld, 2.2], arrow: true },
      lbl([px - ld, 2.5], "$F_1$"),
      { t: "segment", from: [px + rd, 0], to: [px + rd, -2.2], arrow: true },
      lbl([px + rd, -2.6], "$F_2$"),
      // distance labels
      lbl([px - ld / 2, -0.5], `$d_1$`),
      lbl([px + rd / 2, -0.5], `$d_2$`),
    ],
    caption:
      opts?.caption ??
      "$F_1 d_1 = F_2 d_2$ — anticlockwise moment = clockwise moment.",
  });
}

/** Centre of gravity / stability: object with vertical through CG. */
export function stabilityFigure(opts?: { caption?: string }): DiagramSpecInput {
  return geo({
    view: { x: [-4, 4], y: [-1, 5] },
    elements: [
      {
        t: "line",
        through: [
          [-3.5, 0],
          [3.5, 0],
        ],
      },
      {
        t: "polygon",
        points: [
          [-1.6, 0],
          [1.6, 0],
          [1.2, 2.6],
          [-1.2, 2.6],
        ],
        fill: "url(#g-blue)",
      },
      { t: "point", at: [0, 1.3], label: "CG", labelOffset: [0.5, 0] },
      { t: "segment", from: [0, 1.3], to: [0, -0.8], dashed: true },
      lbl([0, -1.2], "vertical through CG"),
      lbl([2.2, 1.5], "stable if CG inside base"),
    ],
    caption:
      opts?.caption ??
      "Object topples when the vertical through the CG falls outside the base.",
  });
}

/** Hydraulic press: two pistons joined by fluid. */
export function hydraulicFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 260,
    shapes: [
      // U-tube-ish container
      {
        t: "path",
        d: "M 60 200 L 60 90 Q 60 60 110 60 L 330 60 Q 380 60 380 90 L 380 200 Z",
        fill: "#dbeafe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // fluid
      {
        t: "path",
        d: "M 66 190 L 66 95 Q 66 68 112 68 L 328 68 Q 374 68 374 95 L 374 190 Z",
        fill: "#93c5fd",
        opacity: 0.7,
      },
      // small piston
      {
        t: "rect",
        x: 90,
        y: 20,
        w: 60,
        h: 30,
        fill: "#cbd5e1",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: 105,
        y: 50,
        w: 30,
        h: 30,
        fill: "#94a3b8",
        stroke: "#334155",
        strokeWidth: 2,
      },
      // large piston
      {
        t: "rect",
        x: 290,
        y: 0,
        w: 100,
        h: 34,
        fill: "#cbd5e1",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: 320,
        y: 34,
        w: 40,
        h: 40,
        fill: "#94a3b8",
        stroke: "#334155",
        strokeWidth: 2,
      },
    ],
    labels: [
      {
        text: "small piston — small force $F_1$",
        at: [60, 14],
        target: [120, 22],
      },
      {
        text: "large piston — large force $F_2$",
        at: [400, 8],
        target: [340, 20],
      },
      {
        text: "incompressible fluid — pressure equal",
        at: [220, 160],
        target: [220, 120],
      },
      { text: "$P = F_1/A_1 = F_2/A_2$", at: [220, 240], anchor: "middle" },
    ],
    caption:
      opts?.caption ??
      "Pressure is transmitted equally — force multiplies by area ratio.",
  });
}

// ---------------------------------------------------------------------------
// Electricity & magnetism apparatus (unit 6)
// ---------------------------------------------------------------------------

/** Electromagnet: coil around iron core with battery leads. */
export function electromagnetFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const loops = 5;
  const shapes: Shape[] = [];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [];
  // iron core
  shapes.push({
    t: "rect",
    x: 110,
    y: 110,
    w: 220,
    h: 40,
    rx: 8,
    fill: "#94a3b8",
    stroke: "#334155",
    strokeWidth: 2.5,
  });
  // coil turns (ellipses approximated by circles on top/bottom edges)
  for (let i = 0; i < loops; i++) {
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
  // connecting wire to battery
  shapes.push(lab(135, 130, 60, 130, 2.5));
  shapes.push(lab(60, 130, 60, 200, 2.5));
  shapes.push(lab(300, 130, 380, 130, 2.5));
  shapes.push(lab(380, 130, 380, 200, 2.5));
  // battery symbol at bottom
  shapes.push(lab(40, 200, 100, 200, 3));
  shapes.push(lab(50, 210, 90, 210, 1.5));
  labels.push({ text: "+", at: [106, 196], target: [100, 200] });
  labels.push({ text: "−", at: [106, 214], target: [92, 210] });
  labels.push({ text: "coil (many turns)", at: [220, 92], target: [220, 108] });
  labels.push({ text: "iron core", at: [220, 170], target: [220, 152] });
  labels.push({
    text: "field lines around core",
    at: [60, 90],
    target: [130, 100],
  });
  return labeledFigure({
    width: 440,
    height: 260,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Current in the coil magnetises the iron core — stronger with more turns or more current.",
  });
}

/** Transformer: primary + secondary coils on iron core. */
export function transformerFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const zigzag = (x0: number, y0: number, x1: number, y1: number, n = 6) => {
    let d = `M ${x0} ${y0}`;
    const dx = (x1 - x0) / n;
    const dy = (y1 - y0) / n;
    for (let i = 1; i <= n; i++) {
      const off = i % 2 === 1 ? 10 : -10;
      d += ` L ${x0 + dx * i + (i === n ? 0 : off)} ${y0 + dy * i}`;
    }
    return d;
  };
  return labeledFigure({
    width: 440,
    height: 260,
    shapes: [
      // iron core (closed rectangle, laminated)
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
      // primary coil on left limb
      {
        t: "path",
        d: zigzag(128, 70, 128, 190),
        stroke: "#b45309",
        strokeWidth: 3,
        fill: "none",
      },
      // secondary coil on right limb
      {
        t: "path",
        d: zigzag(312, 70, 312, 190),
        stroke: "#1d4ed8",
        strokeWidth: 3,
        fill: "none",
      },
      // leads
      lab(128, 70, 100, 40, 2.5),
      lab(100, 40, 160, 40, 2.5),
      lab(128, 190, 100, 220, 2.5),
      lab(100, 220, 160, 220, 2.5),
      lab(312, 70, 340, 40, 2.5),
      lab(340, 40, 280, 40, 2.5),
      lab(312, 190, 340, 220, 2.5),
      lab(340, 220, 280, 220, 2.5),
    ],
    labels: [
      { text: "primary coil — $N_p$ turns", at: [60, 60], target: [126, 80] },
      {
        text: "secondary coil — $N_s$ turns",
        at: [400, 60],
        target: [314, 80],
      },
      { text: "a.c. supply $V_p$", at: [60, 40], target: [110, 40] },
      { text: "output $V_s$", at: [400, 40], target: [330, 40] },
      { text: "laminated iron core", at: [220, 130], target: [230, 130] },
      {
        text: "$\\frac{V_s}{V_p} = \\frac{N_s}{N_p}$",
        at: [220, 250],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ?? "Mutual induction between coils on a shared iron core.",
  });
}

/** Bar magnet with field pattern (compass needles optional). */
export function barMagnetFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 240,
    shapes: [
      { t: "rect", x: 120, y: 95, w: 200, h: 50, rx: 8, fill: "url(#g-rose)" },
      {
        t: "line",
        x1: 220,
        y1: 95,
        x2: 220,
        y2: 145,
        stroke: "#334155",
        strokeWidth: 2,
      },
      // field lines above and below
      ...[0, 1, 2].flatMap((i) => [
        {
          t: "path" as const,
          d: `M ${140 + i * 60} 80 Q ${170 + i * 60} ${60 - i * 4} ${200 + i * 60} 80`,
          stroke: "#64748b",
          strokeWidth: 1.5,
          fill: "none",
          opacity: 0.8,
        },
        {
          t: "path" as const,
          d: `M ${140 + i * 60} 160 Q ${170 + i * 60} ${180 + i * 4} ${200 + i * 60} 160`,
          stroke: "#64748b",
          strokeWidth: 1.5,
          fill: "none",
          opacity: 0.8,
        },
      ]),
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

/** Motor effect: current-carrying wire in a magnetic field. */
export function motorEffectFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 240,
    shapes: [
      // field between pole pieces (into page shown by crosses)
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
      // crosses = field into page
      ...[-1, 1].flatMap((yy) =>
        [-1, 1].flatMap((xx) =>
          [0.3, 0.7].map((fx) => ({
            t: "line" as const,
            x1: 160 + xx * 40 * fx + 120,
            y1: 80 + yy * 30,
            x2: 160 + xx * 40 * fx + 140,
            y2: 100 + yy * 30,
            stroke: "#64748b",
            strokeWidth: 1.5,
          })),
        ),
      ),
      // current wire
      lab(120, 120, 320, 120, 4, "#b45309"),
      // force arrow
      { t: "path", d: "M 220 120 L 210 108 L 210 132 Z", fill: "#16a34a" },
      lab(220, 120, 220, 60, 3, "#16a34a"),
    ],
    labels: [
      { text: "N", at: [80, 50], target: [80, 60] },
      { text: "S", at: [360, 50], target: [360, 60] },
      { text: "B field (into page)", at: [220, 190], anchor: "middle" },
      { text: "current $I$", at: [110, 100], target: [130, 118] },
      { text: "force $F$", at: [220, 50], target: [220, 62] },
    ],
    caption:
      opts?.caption ?? "Force on a current-carrying conductor: $F = BIl$.",
  });
}

// ---------------------------------------------------------------------------
// Optics apparatus (unit 5)
// ---------------------------------------------------------------------------

/** Human eye cross-section (simplified). */
export function eyeFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 480,
    height: 260,
    shapes: [
      // eyeball outline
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
      // cornea bulge (left)
      {
        t: "path",
        d: "M 40 80 Q 20 130 40 180",
        stroke: "#334155",
        strokeWidth: 3,
        fill: "none",
      },
      // lens (biconvex)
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
      // iris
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
      // retina (right inner curve)
      {
        t: "path",
        d: "M 395 75 Q 410 130 395 185",
        stroke: "#dc2626",
        strokeWidth: 4,
        fill: "none",
      },
      // optic nerve
      lab(400, 130, 455, 130, 4, "#7c3aed"),
      lab(455, 130, 455, 105, 3, "#7c3aed"),
      // incoming light rays converging on retina
      lab(20, 100, 120, 122, 1.5, "#f59e0b"),
      lab(20, 160, 120, 138, 1.5, "#f59e0b"),
    ],
    labels: [
      { text: "cornea", at: [30, 60], target: [35, 82] },
      { text: "iris (adjusts pupil)", at: [60, 30], target: [120, 80] },
      { text: "lens — focuses light", at: [190, 60], target: [135, 90] },
      {
        text: "retina — real inverted image",
        at: [430, 200],
        target: [398, 180],
      },
      { text: "optic nerve → brain", at: [460, 140], target: [452, 128] },
    ],
    caption:
      opts?.caption ??
      "The lens forms a **real, inverted** image on the retina; the brain interprets it as upright.",
  });
}

/** Ray entering an optical fibre / TIR in a block. */
export function tirPrismFigure(opts?: { caption?: string }): DiagramSpecInput {
  const th = 48 * D2R;
  const L = 3.2;
  const P: Vec = [0, 0];
  const els: GeoElement[] = [
    // glass block (right triangle-ish via polygon)
    {
      t: "polygon",
      points: [
        [0, -3],
        [0, 3],
        [3.6, -3],
      ],
      fill: "url(#g-cyan)",
      opacity: 0.9,
    },
    // normal at hypotenuse? use vertical-ish normal at point P on sloping face
    // sloping face from (0,3) to (3.6,-3): find point where ray hits — approximate P=(1.8,0)
    { t: "segment", from: P, to: [1.8, 2.6], dashed: true },
    lbl([1.6, 2.4], "normal"),
    // incident ray inside glass toward P
    {
      t: "segment",
      from: [-L * Math.sin(th), L * Math.cos(th)],
      to: P,
      arrow: true,
    },
    // reflected ray (TIR)
    {
      t: "segment",
      from: P,
      to: [L * Math.sin(th), L * Math.cos(th)],
      arrow: true,
    },
    {
      t: "angle",
      at: P,
      from: [1.8, 2.6 - 1.8],
      to: [-L * Math.sin(th) * 0.7 + 0, L * Math.cos(th) * 0.7],
      radius: 0.9,
      label: "$i$",
    },
    lbl([2.6, 1.4], "TIR — stays inside"),
    lbl([-1.8, 2.2], "inside glass (denser)"),
  ];
  return geo({
    view: { x: [-4.5, 4.5], y: [-3.8, 3.8] },
    elements: els,
    caption:
      opts?.caption ??
      "Angle of incidence > critical angle → total internal reflection.",
  });
}

// ---------------------------------------------------------------------------
// Mechanics diagrams (units 2–3)
// ---------------------------------------------------------------------------

/** Free-body style diagram with up to 4 labelled force arrows. */
export { forceDiagram as freeBodyFigure, vectorFigure as vectorArrowFigure };

/** Object on inclined plane with resolved weight components. */
export function inclinedPlaneFigure(opts?: {
  angleDeg?: number;
  caption?: string;
}): DiagramSpecInput {
  const th = (opts?.angleDeg ?? 30) * D2R;
  const L = 5;
  const apex: Vec = [0, 0];
  const base: Vec = [L * Math.cos(th), 0];
  const top: Vec = [0, L * Math.sin(th)];
  // object box on slope, centred at mid-slope
  const mx = base[0] * 0.45;
  const my = top[1] * 0.45;
  const ux = Math.cos(th);
  const uy = Math.sin(th);
  const els: GeoElement[] = [
    {
      t: "polygon",
      points: [apex, base, top],
      fill: "url(#g-blue)",
      opacity: 0.85,
    },
    {
      t: "angle",
      at: apex,
      from: base,
      to: top,
      radius: 0.9,
      label: `${opts?.angleDeg ?? 30}°`,
    },
    lbl([base[0] + 0.4, -0.4], "horizontal"),
    // object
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
    // weight vertically down
    { t: "segment", from: [mx, my], to: [mx, my - 2.2], arrow: true },
    lbl([mx + 0.4, my - 2.3], "$mg$"),
    // components: parallel & perpendicular to slope
    // mg sinθ down the slope
    {
      t: "segment",
      from: [mx, my],
      to: [mx - 1.6 * ux, my - 1.6 * uy],
      arrow: true,
      dashed: true,
    },
    lbl([mx - 1.8 * ux, my - 1.8 * uy - 0.3], "$mg\\sin\\theta$"),
    // mg cosθ into slope
    {
      t: "segment",
      from: [mx, my],
      to: [mx + 1.6 * -uy, my + 1.6 * ux],
      arrow: true,
      dashed: true,
    },
    lbl([mx + 1.8 * -uy + 0.3, my + 1.8 * ux], "$mg\\cos\\theta$"),
    // normal reaction
    {
      t: "segment",
      from: [mx, my],
      to: [mx + 1.9 * -uy, my + 1.9 * ux + 1.0],
      arrow: true,
    },
    lbl([mx + 2.1 * -uy + 0.5, my + 2.1 * ux + 1.2], "$R$"),
  ];
  return geo({
    view: { x: [-1.5, L + 1.5], y: [-3.4, L * Math.sin(th) + 1.8] },
    elements: els,
    caption:
      opts?.caption ??
      "Resolve weight into $mg\\sin\\theta$ (down slope) and $mg\\cos\\theta$ (into slope).",
  });
}

/** Springs / Hooke's law: spring fixed at top with load. */
export function springFigure(opts?: {
  extension?: string;
  caption?: string;
}): DiagramSpecInput {
  const coils: Vec[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const y = 5 - t * 3.4;
    const x = i % 2 === 0 ? -0.35 : 0.35;
    coils.push([x, y]);
  }
  return geo({
    view: { x: [-2, 2], y: [-1, 6] },
    elements: [
      { t: "segment", from: [-1, 5.6], to: [1, 5.6] },
      { t: "curve", points: coils, smooth: false },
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
    caption:
      opts?.caption ??
      "$F = kx$ — extension proportional to force (within limit).",
  });
}

/** Density / float-sink: object in liquid with weight vs upthrust. */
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
      // liquid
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
      { t: "segment", from: [-4, 0], to: [4, 0] },
      // object partly submerged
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
      // weight down
      { t: "segment", from: [0, 0.4], to: [0, -1.6], arrow: true },
      lbl([0.4, -1.7], "$W = mg$"),
      // upthrust up
      { t: "segment", from: [0, 0.4], to: [0, 2.4], arrow: true },
      lbl([0.4, 2.5], "upthrust $U$"),
      lbl([2.6, 2.0], "floats if $U = W$"),
      lbl([2.6, -0.5], "sinks if $W > U$"),
    ],
    caption:
      opts?.caption ??
      "Upthrust equals weight of fluid displaced — object floats when $U = mg$.",
  });
}

/** Pressure in fluid: container with depth h and pressure formula. */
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
      lbl([0, -0.5], "surface — $P = P_0$"),
      lbl([0, 4.1], "deepest — greatest pressure"),
      {
        t: "segment",
        from: [-1.6, 1.2],
        to: [1.6, 1.2],
        arrow: true,
        dashed: true,
      },
      lbl([1.9, 1.2], "pressure acts equally in all directions"),
    ],
    caption:
      opts?.caption ?? "$P = h\\rho g + P_0$ — pressure increases with depth.",
  });
}

// ---------------------------------------------------------------------------
// Thermal physics (unit 8)
// ---------------------------------------------------------------------------

/** Heat transfer trio: conduction/convection/radiation icons as labeled panels. */
export function heatTransferFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 460,
    height: 250,
    shapes: [
      // conduction: rod with hot/cold ends + arrows
      { t: "rect", x: 20, y: 100, w: 110, h: 24, rx: 6, fill: "url(#g-amber)" },
      lab(20, 112, 130, 112, 3, "#dc2626"),
      lab(60, 60, 60, 95, 2.5, "#dc2626"),
      lab(60, 129, 60, 165, 2.5, "#2563eb"),
      // convection: pot with curved arrows
      {
        t: "path",
        d: "M 190 90 L 290 90 L 275 175 L 205 175 Z",
        fill: "#dbeafe",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "path",
        d: "M 210 140 Q 240 110 270 140",
        stroke: "#dc2626",
        strokeWidth: 2.5,
        fill: "none",
        opacity: 0.8,
      },
      // radiation: hot object with wavy arrows
      { t: "circle", cx: 365, cy: 112, r: 34, fill: "url(#g-rose)" },
      ...[0, 1, 2].map((i) => ({
        t: "path" as const,
        d: `M ${350 + i * 16} 55 q 8 -10 0 -18 q -8 -8 0 -16`,
        stroke: "#dc2626",
        strokeWidth: 2,
        fill: "none",
        opacity: 0.85,
      })),
    ],
    labels: [
      {
        text: "conduction — particle collisions",
        at: [75, 200],
        target: [75, 175],
        anchor: "middle",
      },
      {
        text: "convection — fluid circulation",
        at: [240, 200],
        target: [240, 180],
        anchor: "middle",
      },
      {
        text: "radiation — IR waves (no medium)",
        at: [365, 200],
        target: [365, 160],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Three ways energy transfers as heat: conduction, convection, radiation.",
  });
}

/** Heating/cooling curve or gas-law graph helper. */
export function curveGraph(opts: {
  xLabel?: string;
  yLabel?: string;
  x: [number, number];
  y: [number, number];
  points: [number, number][];
  markPoints?: { at: [number, number]; label: string }[];
  caption?: string;
}): DiagramSpecInput {
  return graphFigure({
    x: opts.x,
    y: opts.y,
    grid: true,
    axes: true,
    series: [{ kind: "points", points: opts.points, color: "#2563eb" }],
    points: (opts.markPoints ?? []).map((p) => ({ at: p.at, label: p.label })),
    caption:
      opts.caption ??
      (opts.xLabel && opts.yLabel
        ? `$${opts.xLabel}$ vs $${opts.yLabel}$`
        : undefined),
  });
}

// ---------------------------------------------------------------------------
// States of matter (unit 9)
// ---------------------------------------------------------------------------

/** Particle arrangement in solid / liquid / gas. */
export function statesFigure(opts?: { caption?: string }): DiagramSpecInput {
  const box = (x0: number, y0: number, w: number, h: number, fill: string) => ({
    t: "rect" as const,
    x: x0,
    y: y0,
    w,
    h,
    fill,
    stroke: "#334155",
    strokeWidth: 2.5,
  });
  const dots = (pts: [number, number][], r = 7) =>
    pts.map(([x, y]) => ({
      t: "circle" as const,
      cx: x,
      cy: y,
      r,
      fill: "url(#g-blue)",
      stroke: "#1e3a8a",
      strokeWidth: 1,
    }));
  // solid: regular grid
  const solid: [number, number][] = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) solid.push([60 + i * 32, 70 + j * 32]);
  // liquid: random-ish clustered
  const liquid: [number, number][] = [
    [180, 80],
    [215, 75],
    [250, 82],
    [200, 105],
    [235, 100],
    [270, 108],
    [185, 130],
    [220, 128],
    [255, 132],
    [290, 125],
    [205, 155],
    [240, 152],
    [275, 158],
    [195, 178],
    [230, 175],
  ];
  // gas: spread out
  const gas: [number, number][] = [
    [330, 70],
    [400, 90],
    [460, 65],
    [370, 130],
    [440, 140],
    [350, 190],
    [420, 195],
    [480, 180],
    [390, 60],
    [455, 115],
  ];
  return labeledFigure({
    width: 540,
    height: 260,
    shapes: [
      box(20, 40, 140, 160, "#f1f5f9"),
      box(180, 40, 140, 160, "#f1f5f9"),
      box(340, 40, 180, 160, "#f1f5f9"),
      ...dots(solid),
      ...dots(liquid),
      ...dots(gas, 6),
    ],
    labels: [
      {
        text: "solid — fixed lattice",
        at: [90, 225],
        target: [90, 210],
        anchor: "middle",
      },
      {
        text: "liquid — close, disordered",
        at: [250, 225],
        target: [250, 210],
        anchor: "middle",
      },
      {
        text: "gas — far apart, fast",
        at: [430, 225],
        target: [430, 210],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Same particles; arrangement and energy differ between the three states.",
  });
}

/** EM spectrum band with uses. */
export function emSpectrumFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const bands = [
    { name: "radio", c: "#fca5a5", use: "radio, TV" },
    { name: "microwave", c: "#fdba74", use: "cooking, comms" },
    { name: "infrared", c: "#fde047", use: "heat, remote controls" },
    { name: "visible", c: "#86efac", use: "light, vision" },
    { name: "UV", c: "#93c5fd", use: "sterilising, detection" },
    { name: "X-ray", c: "#c4b5fd", use: "medical imaging" },
    { name: "gamma", c: "#f0abfc", use: "radiotherapy, tracers" },
  ];
  const w = 560 / bands.length;
  return labeledFigure({
    width: 580,
    height: 240,
    shapes: bands.map((b, i) => ({
      t: "rect" as const,
      x: 10 + i * w,
      y: 60,
      w: w - 2,
      h: 44,
      fill: b.c,
      stroke: "#334155",
      strokeWidth: 1,
    })),
    labels: bands
      .map((b, i) => ({
        text: b.name,
        at: [10 + i * w + w / 2 - 1, 130] as [number, number],
        anchor: "middle" as const,
      }))
      .concat(
        bands.map((b, i) => ({
          text: b.use,
          at: [10 + i * w + w / 2 - 1, 165] as [number, number],
          anchor: "middle" as const,
        })),
      )
      .concat([
        {
          text: "increasing frequency →",
          at: [300, 40],
          anchor: "middle" as const,
        },
        {
          text: "← increasing wavelength",
          at: [300, 190],
          anchor: "middle" as const,
        },
      ]),
    caption:
      opts?.caption ??
      "EM spectrum: all travel at $c = 3 \\times 10^8$ m/s in vacuum.",
  });
}

// ---------------------------------------------------------------------------
// Space (unit 10)
// ---------------------------------------------------------------------------

/** Solar system overview: Sun + orbit rings + labelled planets. */
export function solarSystemFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const cx = 0;
  const cy = 0;
  const planets: { name: string; r: number; size: number }[] = [
    { name: "Mercury", r: 2.2, size: 0.28 },
    { name: "Venus", r: 3.0, size: 0.4 },
    { name: "Earth", r: 3.9, size: 0.42 },
    { name: "Mars", r: 4.8, size: 0.34 },
    { name: "Jupiter", r: 6.6, size: 0.75 },
    { name: "Saturn", r: 8.4, size: 0.65 },
    { name: "Uranus", r: 9.8, size: 0.5 },
    { name: "Neptune", r: 11.0, size: 0.5 },
  ];
  const els: GeoElement[] = [
    {
      t: "circle",
      center: [cx, cy],
      r: 1.1,
      fill: "url(#g-amber)",
      label: "Sun",
    },
  ];
  for (const p of planets) {
    els.push({ t: "circle", center: [cx, cy], r: p.r, dashed: true });
    els.push({
      t: "circle",
      center: [cx + p.r, cy],
      r: p.size,
      fill: "url(#g-cyan)",
    });
    els.push(lbl([cx + p.r, cy + p.size + 0.55], p.name, [0, 0.2]));
  }
  return geo({
    view: { x: [-12.5, 12.5], y: [-12.5, 12.5] },
    elements: els,
    caption:
      opts?.caption ??
      "Planets orbit the Sun — inner planets have shorter years (smaller orbits).",
  });
}

/** Lunar/solar eclipse geometry. */
export function eclipseFigure(opts?: {
  type?: "solar" | "lunar";
  caption?: string;
}): DiagramSpecInput {
  const solar = opts?.type !== "lunar";
  if (solar) {
    // Sun — Moon — Earth aligned; shadow cone to Earth
    const els: GeoElement[] = [
      {
        t: "circle",
        center: [-8, 0],
        r: 2.2,
        fill: "url(#g-amber)",
        label: "Sun",
      },
      { t: "circle", center: [-1.5, 0], r: 0.55, fill: "url(#g-slate)" },
      lbl([-1.5, 1.0], "Moon", [0, 0.3]),
      { t: "circle", center: [5.5, 0], r: 1.4, fill: "url(#g-blue)" },
      lbl([5.5, 2.2], "Earth", [0, 0.3]),
      // umbra cone: tangent lines from sun edges past moon to earth
      { t: "segment", from: [-8, 2.2], to: [4.1, 1.4], dashed: true },
      { t: "segment", from: [-8, -2.2], to: [4.1, -1.4], dashed: true },
      {
        t: "region",
        points: [
          [4.1, 1.4],
          [4.1, -1.4],
          [5.5, -0.7],
          [5.5, 0.7],
        ],
        fill: "#1e293b",
        opacity: 0.35,
      },
      lbl([-1.5, -1.6], "umbra — total eclipse zone"),
    ];
    return geo({
      view: { x: [-11, 8], y: [-4, 4] },
      elements: els,
      caption: opts?.caption ?? "Solar eclipse: Moon's umbra falls on Earth.",
    });
  }
  const els: GeoElement[] = [
    {
      t: "circle",
      center: [-7, 0],
      r: 2.0,
      fill: "url(#g-amber)",
      label: "Sun",
    },
    {
      t: "circle",
      center: [1.5, 0],
      r: 1.3,
      fill: "url(#g-blue)",
      label: "Earth",
    },
    { t: "circle", center: [1.5, 0], r: 2.6, dashed: true },
    lbl([1.5, 3.2], "Earth's shadow", [0, 0.3]),
    {
      t: "circle",
      center: [4.5, 0],
      r: 0.45,
      fill: "url(#g-slate)",
      label: "Moon",
    },
    { t: "segment", from: [-5, 1.6], to: [3.8, 2.2], dashed: true },
    { t: "segment", from: [-5, -1.6], to: [3.8, -2.2], dashed: true },
  ];
  return geo({
    view: { x: [-10, 6], y: [-4.5, 4.5] },
    elements: els,
    caption:
      opts?.caption ?? "Lunar eclipse: Moon passes through Earth's shadow.",
  });
}

/** Galaxy types comparison: spiral / elliptical / irregular. */
export function galaxyFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 480,
    height: 240,
    shapes: [
      // spiral: concentric arcs
      ...[14, 24, 34].map((r, i) => ({
        t: "path" as const,
        d: `M ${60 - r} 120 a ${r} ${r * 0.6} 0 1 1 ${r * 2} 0 a ${r} ${r * 0.6} 0 1 1 ${-r * 2} 0`,
        stroke: ["#f59e0b", "#fbbf24", "#fde68a"][i],
        strokeWidth: 3,
        fill: "none",
        opacity: 0.9,
      })),
      // elliptical: filled ellipse
      {
        t: "ellipse",
        cx: 240,
        cy: 120,
        rx: 70,
        ry: 45,
        fill: "url(#g-violet)",
        opacity: 0.8,
      },
      {
        t: "ellipse",
        cx: 240,
        cy: 120,
        rx: 40,
        ry: 28,
        fill: "#c4b5fd",
        opacity: 0.9,
      },
      // irregular: scattered dots cluster
      ...[
        [360, 90],
        [390, 110],
        [370, 140],
        [400, 150],
        [380, 180],
        [350, 160],
        [410, 120],
        [365, 115],
      ].map(([x, y]) => ({
        t: "circle" as const,
        cx: x,
        cy: y,
        r: 7,
        fill: "#93c5fd",
        opacity: 0.9,
      })),
    ],
    labels: [
      {
        text: "spiral — young stars in arms",
        at: [60, 40],
        target: [60, 80],
        anchor: "middle",
      },
      {
        text: "elliptical — older stars",
        at: [240, 40],
        target: [240, 78],
        anchor: "middle",
      },
      {
        text: "irregular — no clear shape",
        at: [385, 40],
        target: [385, 80],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Galaxies contain $10^9$–$10^{12}$ stars; shape hints at age and star formation.",
  });
}

/** Hertzsprung–Russell-ish sketch: luminosity vs surface temperature. */
export function hrDiagram(opts?: { caption?: string }): DiagramSpecInput {
  return graphFigure({
    x: [-1, 8],
    y: [0, 7],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: [
          [6.5, 0.8],
          [6.0, 1.0],
          [5.5, 1.3],
          [5.0, 1.7],
          [4.5, 2.2],
          [4.0, 2.8],
          [3.0, 4.2],
          [2.5, 4.8],
          [2.0, 5.3],
          [1.5, 5.8],
          [1.0, 6.3],
          [0.7, 6.6],
        ],
        color: "#2563eb",
        label: "main sequence",
      },
      {
        kind: "points",
        points: [
          [4.5, 4.0],
          [4.8, 4.6],
          [5.2, 5.2],
          [5.6, 5.8],
        ],
        color: "#dc2626",
        label: "red giants",
      },
      {
        kind: "points",
        points: [
          [1.5, 1.5],
          [1.3, 2.0],
          [1.0, 2.5],
        ],
        color: "#7c3aed",
        label: "white dwarfs",
      },
    ],
    points: [{ at: [5.0, 1.9], label: "Sun" }],
    caption:
      opts?.caption ??
      "H–R diagram: most stars sit on the main sequence; position shows temperature and luminosity.",
  });
}

// ---------------------------------------------------------------------------
// Radioactivity (unit 7)
// ---------------------------------------------------------------------------

/** Decay types: alpha / beta / gamma emission shown schematically. */
export function decayFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 480,
    height: 240,
    shapes: [
      // parent nucleus
      {
        t: "circle",
        cx: 60,
        cy: 120,
        r: 30,
        fill: "url(#g-slate)",
        stroke: "#334155",
        strokeWidth: 2,
      },
      lab(60, 120, 40, 40, 2, "#334155"),
      lab(60, 120, 80, 40, 2, "#334155"),
      lab(60, 120, 60, 70, 2, "#334155"),
      lab(60, 120, 40, 110, 2, "#334155"),
      lab(60, 120, 80, 110, 2, "#334155"),
      // alpha arrow (heavy, stops)
      {
        t: "line",
        x1: 100,
        y1: 120,
        x2: 190,
        y2: 120,
        stroke: "#dc2626",
        strokeWidth: 5,
      },
      { t: "path", d: "M 190 120 L 178 112 L 178 128 Z", fill: "#dc2626" },
      // beta arrow (light, fast)
      {
        t: "line",
        x1: 100,
        y1: 160,
        x2: 300,
        y2: 160,
        stroke: "#2563eb",
        strokeWidth: 3,
      },
      { t: "path", d: "M 300 160 L 288 152 L 288 168 Z", fill: "#2563eb" },
      // gamma arrow (wavy)
      {
        t: "path",
        d: "M 100 90 q 12 -14 24 0 q 12 14 24 0 q 12 -14 24 0 q 12 14 24 0",
        stroke: "#7c3aed",
        strokeWidth: 2.5,
        fill: "none",
      },
      // daughter nucleus
      {
        t: "circle",
        cx: 330,
        cy: 120,
        r: 22,
        fill: "url(#g-green)",
        stroke: "#334155",
        strokeWidth: 2,
      },
    ],
    labels: [
      {
        text: "parent nucleus",
        at: [60, 170],
        target: [60, 152],
        anchor: "middle",
      },
      {
        text: "$\\alpha$ — 2p+2n, stopped by paper",
        at: [160, 90],
        target: [150, 118],
      },
      {
        text: "$\\beta$ — fast electron, stopped by thin Al",
        at: [220, 190],
        target: [220, 164],
        anchor: "middle",
      },
      {
        text: "$\\gamma$ — EM wave, needs lead/concrete",
        at: [200, 40],
        target: [160, 92],
        anchor: "middle",
      },
      {
        text: "daughter nucleus",
        at: [330, 165],
        target: [330, 144],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Three decay radiations differ in charge, mass and penetrating power.",
  });
}

/** Activity–time decay curve for half-life. */
export function halfLifeGraph(
  halves = 4,
  activity0 = 100,
  caption?: string,
): DiagramSpecInput {
  const points: [number, number][] = [];
  const n = halves * 4;
  for (let i = 0; i <= n; i++) {
    const t = i / 4; // in half-lives
    points.push([t * 2, activity0 * Math.pow(0.5, t)]);
  }
  const marks = [0, 1, 2, 3, 4]
    .map((k) => ({
      at: [k * 2, activity0 * Math.pow(0.5, k)] as [number, number],
      label: `${activity0 * Math.pow(0.5, k)}`,
    }))
    .concat([{ at: [0, activity0] as [number, number], label: "A₀" }]);
  return graphFigure({
    x: [0, halves * 2 + 1],
    y: [0, activity0 * 1.15],
    grid: true,
    axes: true,
    series: [{ kind: "points", points, color: "#dc2626" }],
    points: marks,
    caption:
      caption ??
      `Half-life: activity halves every $t_{1/2}$ — ${halves} half-lives shown.`,
  });
}

/** Binding energy per nucleon curve (schematic). */
export function bindingEnergyFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const pts: [number, number][] = [];
  for (let a = 2; a <= 60; a += 1.5) {
    // schematic BE/nucleon curve: rises steeply to Fe-56 peak ~8.8, falls gently
    const x = a;
    const y =
      8.8 * Math.exp(-((a - 56) ** 2) / 1400) +
      1.5 * Math.exp(-((a - 8) ** 2) / 30);
    pts.push([x, Math.min(9, y)]);
  }
  return graphFigure({
    x: [0, 65],
    y: [0, 10],
    grid: true,
    axes: true,
    series: [{ kind: "points", points: pts, color: "#2563eb" }],
    points: [{ at: [56, 8.8], label: "Fe-56 (most stable)" }],
    caption:
      opts?.caption ??
      "Binding energy per nucleon peaks near iron — fission (heavy) and fusion (light) both move toward the peak.",
  });
}

/** Fission/fusion schematic: nucleus splitting / light nuclei joining. */
export function nuclearProcessFigure(opts?: {
  type?: "fission" | "fusion";
  caption?: string;
}): DiagramSpecInput {
  const fission = opts?.type !== "fusion";
  return labeledFigure({
    width: 480,
    height: 240,
    shapes: fission
      ? [
          {
            t: "circle",
            cx: 80,
            cy: 120,
            r: 34,
            fill: "url(#g-amber)",
            stroke: "#334155",
            strokeWidth: 2,
          },
          lab(80, 120, 30, 40, 2, "#334155"),
          lab(80, 120, 55, 60, 2, "#334155"),
          lab(80, 120, 45, 95, 2, "#334155"),
          lab(80, 120, 70, 105, 2, "#334155"),
          lab(80, 120, 35, 140, 2, "#334155"),
          lab(80, 120, 60, 145, 2, "#334155"),
          lab(80, 120, 90, 140, 2, "#334155"),
          lab(80, 120, 105, 110, 2, "#334155"),
          {
            t: "path",
            d: "M 112 100 L 150 95 L 150 145 L 112 140 Z",
            fill: "none",
            stroke: "#dc2626",
            strokeWidth: 3,
          },
          {
            t: "circle",
            cx: 210,
            cy: 100,
            r: 26,
            fill: "url(#g-blue)",
            stroke: "#334155",
            strokeWidth: 2,
          },
          {
            t: "circle",
            cx: 215,
            cy: 145,
            r: 22,
            fill: "url(#g-green)",
            stroke: "#334155",
            strokeWidth: 2,
          },
          {
            t: "circle",
            cx: 290,
            cy: 120,
            r: 10,
            fill: "#fbbf24",
            stroke: "#334155",
            strokeWidth: 1.5,
          },
          lab(290, 120, 305, 110, 2, "#b45309"),
          lab(290, 120, 330, 135, 2, "#b45309"),
          lab(290, 120, 355, 100, 2, "#b45309"),
        ]
      : [
          {
            t: "circle",
            cx: 90,
            cy: 100,
            r: 22,
            fill: "url(#g-cyan)",
            stroke: "#334155",
            strokeWidth: 2,
          },
          {
            t: "circle",
            cx: 90,
            cy: 145,
            r: 22,
            fill: "url(#g-cyan)",
            stroke: "#334155",
            strokeWidth: 2,
          },
          lab(90, 100, 30, 55, 2, "#334155"),
          lab(90, 145, 30, 190, 2, "#334155"),
          {
            t: "path",
            d: "M 115 85 L 150 80 L 150 165 L 115 160 Z",
            fill: "none",
            stroke: "#16a34a",
            strokeWidth: 3,
          },
          {
            t: "circle",
            cx: 220,
            cy: 120,
            r: 34,
            fill: "url(#g-violet)",
            stroke: "#334155",
            strokeWidth: 2,
          },
          lab(220, 120, 40, 45, 2, "#334155"),
          lab(220, 120, 65, 70, 2, "#334155"),
          lab(220, 120, 50, 105, 2, "#334155"),
          lab(220, 120, 75, 110, 2, "#334155"),
          lab(220, 120, 40, 145, 2, "#334155"),
          lab(220, 120, 65, 150, 2, "#334155"),
          lab(220, 120, 90, 145, 2, "#334155"),
          lab(220, 120, 105, 115, 2, "#334155"),
          {
            t: "circle",
            cx: 320,
            cy: 105,
            r: 9,
            fill: "#fbbf24",
            stroke: "#334155",
            strokeWidth: 1.5,
          },
          lab(320, 105, 340, 95, 2, "#b45309"),
          lab(320, 105, 360, 115, 2, "#b45309"),
        ],
    labels: fission
      ? [
          {
            text: "heavy nucleus (e.g. U-235)",
            at: [80, 185],
            target: [80, 158],
            anchor: "middle",
          },
          { text: "neutron absorbed", at: [132, 60], target: [120, 92] },
          {
            text: "two lighter nuclei + neutrons + energy",
            at: [300, 190],
            target: [280, 160],
            anchor: "middle",
          },
        ]
      : [
          {
            text: "two light nuclei (e.g. H isotopes)",
            at: [90, 190],
            target: [90, 170],
            anchor: "middle",
          },
          {
            text: "heavier nucleus + energy",
            at: [300, 190],
            target: [250, 160],
            anchor: "middle",
          },
        ],
    caption:
      opts?.caption ??
      (fission
        ? "Fission: heavy nucleus splits, releasing neutrons (chain reaction possible)."
        : "Fusion: light nuclei join — needs very high temperature/pressure (Sun's core)."),
  });
}

// ---------------------------------------------------------------------------
// Graph helpers for specific physics plots
// ---------------------------------------------------------------------------

/** I-V graph for an ohmic conductor (straight line through origin). */
export function ivGraph(opts?: {
  resistance?: number;
  caption?: string;
}): DiagramSpecInput {
  return graphFigure({
    x: [0, 12],
    y: [0, 6],
    grid: true,
    axes: true,
    series: [
      {
        kind: "fn",
        fn: { name: "linear", a: 0.5, b: 0, c: 0 },
        color: "#2563eb",
        label: "ohmic conductor",
      },
    ],
    caption:
      opts?.caption ??
      (opts?.resistance
        ? `$R = ${opts.resistance}\\ \\Omega$ — straight line through origin.`
        : "I–V for an ohmic conductor: gradient = 1/R."),
  });
}

/** Cooling curve: temperature vs time with plateaus at melting/boiling. */
export function coolingCurveFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const pts: [number, number][] = [
    [0, 90],
    [2, 60],
    [4, 30],
    [6, 0],
    [8, 0],
    [10, -10],
    [12, -30],
    [14, -50],
    [16, -50],
    [18, -60],
    [20, -60],
    [22, -80],
    [24, -100],
    [26, -120],
    [28, -120],
  ];
  return graphFigure({
    x: [0, 30],
    y: [-130, 100],
    grid: true,
    axes: true,
    series: [{ kind: "points", points: pts, color: "#2563eb" }],
    points: [
      { at: [6, 0], label: "freezing point" },
      { at: [16, -50], label: "boiling point" },
      { at: [28, -120], label: "room temp" },
    ],
    caption:
      opts?.caption ??
      "Cooling curve: plateaus occur while state changes at constant temperature.",
  });
}

/** Diffraction: plane wavefronts bending through a gap / around obstacle. */
export function diffractionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const mk = (x0: number, x1: number, yBase: number, amp = 0.5) => {
    const pts: Vec[] = [];
    for (let x = x0; x <= x1 + 0.01; x += 0.25) {
      pts.push([x, yBase + amp * Math.sin((2 * Math.PI * (x - x0)) / 1.6)]);
    }
    return pts;
  };
  return geo({
    view: { x: [-5, 6], y: [-2.6, 2.8] },
    elements: [
      // barrier with gap
      {
        t: "polygon",
        points: [
          [-0.4, -3],
          [-0.2, -3],
          [-0.2, -0.8],
          [-0.2, 0.8],
          [-0.4, 0.8],
          [-0.4, -3],
        ],
        fill: "url(#g-slate)",
      },
      lbl([-0.3, -3.5], "barrier"),
      // incident wavefronts (vertical-ish arcs left of gap)
      { t: "curve", points: mk(-5, -0.8, 0), smooth: true },
      // diffracted wavefronts spreading right
      { t: "curve", points: mk(0, 5, 0.4, 0.8), smooth: true },
      { t: "curve", points: mk(0, 5, -0.6, 0.8), smooth: true },
      lbl([-3, 1.6], "plane wavefronts"),
      lbl([3, 2.2], "circular wavefronts spread out"),
      { t: "segment", from: [-0.3, -0.8], to: [-0.3, 0.8], arrow: true },
    ],
    caption:
      opts?.caption ??
      "Diffraction: waves spread out after passing through a gap comparable to their wavelength.",
  });
}

/** Echo / ultrasound: source, wall, reflected path. */
export function echoFigure(opts?: { caption?: string }): DiagramSpecInput {
  return geo({
    view: { x: [-5, 5], y: [-2, 4] },
    elements: [
      {
        t: "line",
        through: [
          [-5, 0],
          [5, 0],
        ],
      },
      // wall
      { t: "segment", from: [4, -1.6], to: [4, 3.4] },
      lbl([4.2, -1.9], "wall / reflector"),
      // source
      { t: "circle", center: [-3.5, 0.8], r: 0.4, fill: "url(#g-amber)" },
      lbl([-3.5, 1.5], "source"),
      // incident + reflected rays
      { t: "segment", from: [-3.5, 0.8], to: [4, 1.4], arrow: true },
      {
        t: "segment",
        from: [4, 1.4],
        to: [-3.5, 0.8],
        arrow: true,
        dashed: true,
      },
      {
        t: "angle",
        at: [4, 1.4],
        from: [4, 0],
        to: [-3.5, 0.8],
        radius: 0.6,
        label: "$i$",
      },
      {
        t: "angle",
        at: [4, 1.4],
        from: [4, 0],
        to: [4, 2.4],
        radius: 0.9,
        label: "$r$",
      },
      lbl([-1.5, 2.6], "pulse travels $d$ to wall and back"),
      lbl([-1.5, -0.9], "$t = \\frac{2d}{v}$"),
    ],
    caption:
      opts?.caption ?? "Echo timing gives distance: $d = \\frac{vt}{2}$.",
  });
}

/** Dispersion through a prism: white light in, spectrum out. */
export function prismDispersionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const prism: Vec[] = [
    [0, -1.6],
    [1.8, -1.6],
    [0.9, 1.6],
  ];
  const spectrum = [
    "#dc2626",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#3b82f6",
    "#8b5cf6",
  ];
  const els: GeoElement[] = [
    { t: "polygon", points: prism, fill: "url(#g-cyan)", opacity: 0.6 },
    // incident white ray
    { t: "segment", from: [-3.2, -0.6], to: [0.5, -0.4], arrow: true },
    lbl([-3.6, -0.3], "white light"),
    // dispersed rays
    ...spectrum.map((c, i) => {
      const spread = (i - 2.5) * 0.28;
      return {
        t: "segment" as const,
        from: [0.9, -0.4] as Vec,
        to: [4.2, 0.4 + spread * 3] as Vec,
        arrow: true,
        dashed: false,
      };
    }),
    // colour the segments? geometry segments have no color — label instead
    lbl([4.5, 1.8], "red (least bent)"),
    lbl([4.5, 0.2], "violet (most bent)"),
    lbl([0.9, 2.2], "glass prism"),
  ];
  void spectrum;
  return geo({
    view: { x: [-4.5, 5.5], y: [-2.4, 3] },
    elements: els,
    caption:
      opts?.caption ??
      "Different wavelengths refract by different amounts — dispersion separates white light into colours.",
  });
}

/** Conduction: metal bar, hot end → cold end, particle vibration arrows. */
export function conductionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 460,
    height: 220,
    shapes: [
      { t: "rect", x: 40, y: 90, w: 380, h: 34, rx: 8, fill: "url(#g-amber)" },
      // temperature gradient
      {
        t: "rect",
        x: 40,
        y: 90,
        w: 140,
        h: 34,
        rx: 8,
        fill: "#f97316",
        opacity: 0.7,
      },
      {
        t: "rect",
        x: 180,
        y: 90,
        w: 120,
        h: 34,
        fill: "#fde047",
        opacity: 0.7,
      },
      {
        t: "rect",
        x: 300,
        y: 90,
        w: 120,
        h: 34,
        rx: 8,
        fill: "#60a5fa",
        opacity: 0.7,
      },
      // vibration arrows inside
      lab(120, 107, 120, 80, 2, "#dc2626"),
      lab(120, 107, 140, 80, 2, "#dc2626"),
      lab(120, 107, 100, 80, 2, "#dc2626"),
      lab(330, 107, 330, 135, 2, "#2563eb"),
      lab(330, 107, 350, 135, 2, "#2563eb"),
      lab(330, 107, 310, 135, 2, "#2563eb"),
    ],
    labels: [
      {
        text: "hot end — particles vibrate vigorously",
        at: [110, 50],
        target: [110, 88],
        anchor: "middle",
      },
      {
        text: "cold end — less vibration",
        at: [360, 180],
        target: [360, 128],
        anchor: "middle",
      },
      {
        text: "energy passes by particle collisions — no bulk movement",
        at: [230, 195],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Conduction: vibrating particles pass kinetic energy along, usually in solids.",
  });
}

/** Convection: fluid loop with rising hot / sinking cold arrows. */
export function convectionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 300,
    height: 300,
    shapes: [
      // beaker
      lab(60, 40, 60, 260, 3),
      lab(240, 40, 240, 260, 3),
      lab(60, 260, 240, 260, 3),
      // liquid
      {
        t: "rect",
        x: 63,
        y: 100,
        w: 174,
        h: 157,
        fill: "#bfdbfe",
        opacity: 0.7,
      },
      // rising arrow (hot, left side)
      lab(110, 240, 110, 120, 4, "#dc2626"),
      { t: "path", d: "M 110 110 L 102 128 L 118 128 Z", fill: "#dc2626" },
      // sinking arrow (cold, right side)
      lab(190, 120, 190, 240, 4, "#2563eb"),
      { t: "path", d: "M 190 250 L 182 232 L 198 232 Z", fill: "#2563eb" },
      // horizontal returns
      lab(110, 120, 190, 120, 3, "#dc2626"),
      lab(190, 240, 110, 240, 3, "#2563eb"),
      // flame under left
      {
        t: "path",
        d: "M 100 270 q 10 -18 20 0 q 10 -18 20 0",
        stroke: "#dc2626",
        strokeWidth: 3,
        fill: "none",
      },
    ],
    labels: [
      {
        text: "heated fluid expands, becomes less dense, rises",
        at: [30, 80],
        target: [105, 110],
      },
      { text: "cooled fluid sinks", at: [255, 80], target: [195, 115] },
      {
        text: "convection current",
        at: [150, 285],
        target: [150, 262],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Convection: density differences drive circulating currents in fluids.",
  });
}

/** Radiation: hot object emitting IR waves (no medium needed). */
export function radiationFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 380,
    height: 240,
    shapes: [
      { t: "rect", x: 150, y: 120, w: 80, h: 60, rx: 8, fill: "url(#g-rose)" },
      // wavy IR rays upward
      ...[0, 1, 2, 3].map((i) => ({
        t: "path" as const,
        d: `M ${160 + i * 20} 115 q 8 -12 0 -24 q -8 -12 0 -24`,
        stroke: "#dc2626",
        strokeWidth: 2.5,
        fill: "none",
      })),
      // dark surface absorber on right
      { t: "rect", x: 300, y: 90, w: 50, h: 90, rx: 6, fill: "#1e293b" },
    ],
    labels: [
      {
        text: "hot object emits infrared radiation",
        at: [60, 60],
        target: [170, 110],
      },
      {
        text: "travels through vacuum at $3\\times10^8$ m/s",
        at: [190, 30],
        target: [190, 65],
        anchor: "middle",
      },
      {
        text: "dull dark surfaces absorb well",
        at: [325, 200],
        target: [325, 185],
        anchor: "middle",
      },
      { text: "shiny surfaces reflect", at: [120, 200], target: [150, 180] },
    ],
    caption:
      opts?.caption ?? "Radiation needs no medium — IR waves from hot objects.",
  });
}

/** Thermal expansion: bar with expansion arrows / bridge gap. */
export function expansionFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 460,
    height: 220,
    shapes: [
      // two bars side by side expanding differently (bimetal)
      { t: "rect", x: 60, y: 90, w: 340, h: 30, rx: 6, fill: "url(#g-amber)" },
      { t: "rect", x: 60, y: 124, w: 340, h: 26, rx: 6, fill: "url(#g-cyan)" },
      // expansion arrows
      lab(60, 105, 30, 105, 3, "#dc2626"),
      lab(60, 105, 30, 95, 3, "#dc2626"),
      lab(400, 137, 430, 137, 3, "#2563eb"),
      lab(400, 137, 430, 147, 3, "#2563eb"),
      // bridge gap inset
      {
        t: "rect",
        x: 150,
        y: 40,
        w: 160,
        h: 24,
        rx: 4,
        fill: "#e2e8f0",
        stroke: "#334155",
        strokeWidth: 2,
      },
      {
        t: "rect",
        x: 150,
        y: 176,
        w: 160,
        h: 24,
        rx: 4,
        fill: "#e2e8f0",
        stroke: "#334155",
        strokeWidth: 2,
      },
    ],
    labels: [
      {
        text: "expands when heated — different metals expand differently",
        at: [230, 60],
        target: [230, 64],
        anchor: "middle",
      },
      {
        text: "expansion gaps prevent buckling",
        at: [230, 215],
        target: [230, 200],
        anchor: "middle",
      },
      {
        text: "$\\Delta L = \\alpha L \\Delta T$",
        at: [60, 190],
        target: [90, 176],
      },
    ],
    caption:
      opts?.caption ??
      "Most substances expand on heating; the gap allows for thermal expansion.",
  });
}

/** Gas pressure: particles bombarding container walls. */
export function gasPressureFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const dots: [number, number][] = [
    [150, 100],
    [220, 80],
    [300, 110],
    [180, 160],
    [260, 150],
    [340, 170],
    [200, 210],
    [320, 230],
    [140, 220],
    [290, 200],
  ];
  return labeledFigure({
    width: 440,
    height: 300,
    shapes: [
      {
        t: "rect",
        x: 100,
        y: 50,
        w: 280,
        h: 230,
        fill: "#eff6ff",
        stroke: "#334155",
        strokeWidth: 3,
      },
      ...dots.map(([x, y]) => ({
        t: "circle" as const,
        cx: x,
        cy: y,
        r: 8,
        fill: "url(#g-blue)",
      })),
      // velocity arrows bouncing off walls
      lab(160, 100, 120, 90, 2, "#dc2626"),
      lab(160, 100, 200, 60, 2, "#dc2626"),
      lab(350, 160, 385, 160, 2, "#dc2626"),
      lab(350, 160, 385, 190, 2, "#dc2626"),
      lab(250, 270, 250, 300, 2, "#dc2626"),
      lab(250, 270, 280, 295, 2, "#dc2626"),
    ],
    labels: [
      {
        text: "gas particles move randomly at high speed",
        at: [40, 60],
        target: [160, 95],
      },
      {
        text: "collisions with walls = pressure",
        at: [390, 120],
        target: [372, 160],
      },
      {
        text: "heat → faster particles → more frequent/harder collisions → higher $P$",
        at: [220, 290],
        target: [220, 280],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Gas pressure is caused by particle collisions with the container walls.",
  });
}

/** Diffusion/Brownian: dye spreading through water (or smoke particles). */
export function diffusionFigure(opts?: { caption?: string }): DiagramSpecInput {
  const dots: [number, number][] = [];
  // dense cluster left, sparse right — random-ish fixed positions
  const left: [number, number][] = [
    [90, 90],
    [110, 120],
    [85, 150],
    [115, 170],
    [95, 200],
    [125, 100],
    [100, 140],
  ];
  const right: [number, number][] = [
    [300, 110],
    [340, 150],
    [380, 100],
    [420, 170],
    [360, 210],
    [300, 220],
    [430, 130],
    [320, 190],
  ];
  dots.push(...left, ...right);
  return labeledFigure({
    width: 520,
    height: 280,
    shapes: [
      {
        t: "rect",
        x: 40,
        y: 50,
        w: 440,
        h: 200,
        fill: "#f0f9ff",
        stroke: "#334155",
        strokeWidth: 3,
      },
      // divider removed — show spread
      ...dots.map(([x, y]) => ({
        t: "circle" as const,
        cx: x,
        cy: y,
        r: 8,
        fill: "url(#g-violet)",
        opacity: 0.85,
      })),
      // a few random motion arrows
      lab(150, 90, 170, 80, 2, "#7c3aed"),
      lab(370, 180, 350, 195, 2, "#7c3aed"),
    ],
    labels: [
      { text: "ink drop added here", at: [95, 70], target: [95, 82] },
      {
        text: "particles spread randomly → concentration equalises (diffusion)",
        at: [280, 265],
        target: [280, 255],
        anchor: "middle",
      },
      {
        text: "Brownian motion: visible particles jittered by invisible ones",
        at: [280, 20],
        target: [200, 50],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Diffusion is net movement from high to low concentration; Brownian motion is the random jiggling evidence.",
  });
}

/** AC generator: coil rotating between magnet poles. */
export function generatorFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 260,
    shapes: [
      // magnet poles
      { t: "rect", x: 30, y: 60, w: 60, h: 140, fill: "url(#g-rose)" },
      { t: "rect", x: 350, y: 60, w: 60, h: 140, fill: "url(#g-violet)" },
      // coil (rotating rectangle)
      {
        t: "rect",
        x: 170,
        y: 80,
        w: 100,
        h: 100,
        fill: "none",
        stroke: "#b45309",
        strokeWidth: 4,
      },
      {
        t: "rect",
        x: 185,
        y: 95,
        w: 70,
        h: 70,
        fill: "none",
        stroke: "#b45309",
        strokeWidth: 2,
        opacity: 0.5,
      },
      // axle + rotation arrow
      lab(220, 130, 220, 40, 3, "#334155"),
      {
        t: "path",
        d: "M 250 45 A 40 40 0 1 1 190 60",
        stroke: "#16a34a",
        strokeWidth: 2.5,
        fill: "none",
      },
      { t: "path", d: "M 190 60 L 180 62 L 188 70 Z", fill: "#16a34a" },
      // slip rings + brushes
      {
        t: "circle",
        cx: 220,
        cy: 40,
        r: 10,
        fill: "#cbd5e1",
        stroke: "#334155",
        strokeWidth: 2,
      },
      lab(60, 210, 200, 210, 2.5, "#334155"),
      lab(240, 210, 380, 210, 2.5, "#334155"),
    ],
    labels: [
      { text: "N", at: [60, 50], target: [60, 62] },
      { text: "S", at: [380, 50], target: [380, 62] },
      {
        text: "coil rotates in magnetic field",
        at: [220, 20],
        target: [220, 75],
        anchor: "middle",
      },
      {
        text: "slip rings + brushes → a.c. output",
        at: [310, 220],
        target: [310, 214],
      },
    ],
    caption:
      opts?.caption ??
      "Electromagnetic induction: rotating coil cuts field lines → alternating voltage induced.",
  });
}

/** Simple star: glowing sphere with labelled layers. */
export function starFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 300,
    shapes: [
      { t: "circle", cx: 220, cy: 160, r: 90, fill: "url(#g-amber)" },
      { t: "circle", cx: 220, cy: 160, r: 55, fill: "#f97316", opacity: 0.8 },
      { t: "circle", cx: 220, cy: 160, r: 25, fill: "#fde047" },
      // rays
      ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const rad = (a * Math.PI) / 180;
        return {
          t: "line" as const,
          x1: 220 + Math.cos(rad) * 100,
          y1: 160 + Math.sin(rad) * 100,
          x2: 220 + Math.cos(rad) * 125,
          y2: 160 + Math.sin(rad) * 125,
          stroke: "#f59e0b",
          strokeWidth: 3,
        };
      }),
    ],
    labels: [
      { text: "core — nuclear fusion", at: [140, 130], target: [220, 150] },
      { text: "radiative zone", at: [90, 200], target: [160, 190] },
      {
        text: "photosphere (visible surface)",
        at: [340, 90],
        target: [290, 110],
      },
      {
        text: "energy escapes as light + neutrinos",
        at: [220, 290],
        target: [220, 255],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "A star is a sphere of plasma powered by nuclear fusion in its core.",
  });
}

/** p-V or V-T sketch for gas laws. */
export function gasLawGraph(opts?: {
  law?: "boyle" | "charles" | "pressure";
  caption?: string;
}): DiagramSpecInput {
  const law = opts?.law ?? "boyle";
  if (law === "boyle") {
    return graphFigure({
      x: [0, 10],
      y: [0, 10],
      grid: true,
      axes: true,
      series: [
        {
          kind: "fn",
          fn: { name: "reciprocal", a: 30, b: 0, c: 0 },
          color: "#2563eb",
          label: "constant T",
        },
      ],
      caption:
        opts?.caption ??
        "Boyle's law: $P \\propto \\frac{1}{V}$ at constant temperature — rectangular hyperbola.",
    });
  }
  if (law === "charles") {
    return graphFigure({
      x: [-280, 120],
      y: [0, 6],
      grid: true,
      axes: true,
      series: [
        {
          kind: "fn",
          fn: { name: "linear", a: 0.02, b: 5.6, c: 0 },
          color: "#2563eb",
          label: "constant P",
        },
      ],
      points: [{ at: [-273, 0], label: "absolute zero" }],
      caption:
        opts?.caption ??
        "Charles's law: $V \\propto T$ at constant pressure — line extrapolates to absolute zero.",
    });
  }
  return graphFigure({
    x: [0, 600],
    y: [0, 400],
    grid: true,
    axes: true,
    series: [
      {
        kind: "fn",
        fn: { name: "linear", a: 0.5, b: 60, c: 0 },
        color: "#2563eb",
        label: "constant V",
      },
    ],
    caption:
      opts?.caption ?? "Pressure law: $P \\propto T$ at constant volume.",
  });
}
