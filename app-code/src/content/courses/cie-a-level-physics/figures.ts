import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import {
  geo,
  graphFigure,
  labeledFigure,
} from "../cie-igcse-physics/figures.ts";

/**
 * Shared figure factories for CIE A-Level Physics (9702), units 4–6.
 *
 * All IGCSE factories (waves, circuits, optics, mechanics, EM, nuclear) are
 * re-exported below. The additional factories at the end cover A-Level-only
 * content: standing waves, interference/diffraction patterns, resonance
 * curves, electrostatics, RC/AC circuits, magnetic orbits, induction
 * apparatus, particle detectors and annihilation.
 */
export * from "../cie-igcse-physics/figures.ts";

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];
type LabSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type LabShape = LabSpec["shapes"][number];
type LabLabel = LabSpec["labels"][number];

function albl(at: Vec, text: string, offset: Vec = [0, 0.4]): GeoElement {
  return { t: "label", at, text, offset };
}

function slab(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  w = 2,
  stroke = "#334155",
): LabShape {
  return { t: "line", x1, y1, x2, y2, stroke, strokeWidth: w };
}

// ---------------------------------------------------------------------------
// Standing waves (9702 topic 9)
// ---------------------------------------------------------------------------

/**
 * Standing wave envelope on a string (fixed–fixed) or pipe (open–open /
 * closed–open). `harmonic` = 1 is the fundamental. Nodes are points of the
 * envelope crossing zero; antinodes are the maxima.
 */
export function standingWaveFigure(opts?: {
  type?: "string" | "open" | "closed";
  harmonic?: number;
  caption?: string;
}): DiagramSpecInput {
  const type = opts?.type ?? "string";
  const h = Math.max(1, Math.round(opts?.harmonic ?? 1));
  const L = 10;
  const A = 1.5;
  const x0 = -L / 2;
  const x1 = L / 2;
  const env = (x: number): number => {
    const u = (x - x0) / L;
    if (type === "string") return A * Math.sin(h * Math.PI * u);
    if (type === "open") return A * Math.cos(h * Math.PI * u);
    return A * Math.sin(((2 * h - 1) * Math.PI * u) / 2);
  };
  const up: Vec[] = [];
  const dn: Vec[] = [];
  for (let i = 0; i <= 240; i++) {
    const x = x0 + ((x1 - x0) * i) / 240;
    up.push([x, env(x)]);
    dn.push([x, -env(x)]);
  }
  // node positions u ∈ [0,1]
  const nodeU: number[] = [];
  const antiU: number[] = [];
  if (type === "string") {
    for (let k = 0; k <= h; k++) nodeU.push(k / h);
    for (let k = 0; k < h; k++) antiU.push((2 * k + 1) / (2 * h));
  } else if (type === "open") {
    for (let k = 0; k < h; k++) nodeU.push((2 * k + 1) / (2 * h));
    for (let k = 0; k <= h; k++) antiU.push(k / h);
  } else {
    for (let k = 0; k < h; k++) nodeU.push((2 * k) / (2 * h - 1));
    for (let k = 0; k < h; k++) antiU.push((2 * k + 1) / (2 * h - 1));
  }
  const els: GeoElement[] = [
    { t: "segment", from: [x0 - 0.7, 0], to: [x1 + 0.7, 0] },
    { t: "curve", points: up, smooth: true },
    { t: "curve", points: dn, smooth: true, dashed: true },
  ];
  for (const u of nodeU) {
    const x = x0 + u * L;
    els.push({
      t: "segment",
      from: [x, -A - 0.35],
      to: [x, A + 0.35],
      dashed: true,
    });
  }
  for (const u of antiU) {
    const x = x0 + u * L;
    els.push({
      t: "segment",
      from: [x, -0.22],
      to: [x, 0.22],
      dashed: true,
    });
  }
  const firstNode = nodeU.find((u) => u > 0.01 && u < 0.99);
  const firstAnti = antiU.find((u) => u > 0.01 && u < 0.99);
  if (firstNode !== undefined) {
    const x = x0 + firstNode * L;
    els.push(albl([x, A + 0.75], "node (zero amplitude)", [0, 0.2]));
  }
  if (firstAnti !== undefined) {
    const x = x0 + firstAnti * L;
    els.push(albl([x, A + 0.75], "antinode", [0, 0.2]));
  }
  const endLabel =
    type === "string"
      ? "fixed end"
      : type === "open"
        ? "open end"
        : "closed end";
  els.push(albl([x0 - 0.4, -A - 0.9], endLabel, [-0.6, -0.2]));
  els.push(
    albl(
      [x1 + 0.4, type === "closed" ? A + 0.5 : -A - 0.9],
      type === "closed" ? "open end" : endLabel,
      [0.6, -0.2],
    ),
  );
  const modeName =
    h === 1
      ? "fundamental"
      : `${["", "2nd", "3rd", "4th"][h] ?? `${h}th`} harmonic`;
  return geo({
    view: { x: [x0 - 1.6, x1 + 1.6], y: [-A - 2.1, A + 2.1] },
    elements: els,
    caption:
      opts?.caption ??
      `${modeName} on a ${type === "string" ? "string fixed at both ends" : type === "open" ? "pipe open at both ends" : "pipe closed at one end"} — envelope shown; nodes stay fixed.`,
  });
}

// ---------------------------------------------------------------------------
// Interference & diffraction (9702 topic 9)
// ---------------------------------------------------------------------------

/** Young's double-slit arrangement with fringe pattern on the screen. */
export function doubleSlitFigure(opts?: {
  slitSep?: string;
  screenDist?: string;
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // incident plane wavefronts (left of barrier)
    { t: "segment", from: [-5.2, -2.6], to: [-3.4, -2.6] },
    { t: "segment", from: [-5.2, -1.3], to: [-3.4, -1.3] },
    { t: "segment", from: [-5.2, 0], to: [-3.4, 0] },
    { t: "segment", from: [-5.2, 1.3], to: [-3.4, 1.3] },
    { t: "segment", from: [-5.2, 2.6], to: [-3.4, 2.6] },
    albl([-4.3, 3.0], "plane wavefronts (coherent)"),
    // barrier at x=-2 with two slits
    { t: "segment", from: [-2, -3], to: [-2, -0.35] },
    { t: "segment", from: [-2, 0.35], to: [-2, 3] },
    albl([-1.6, -3.4], "barrier"),
    // secondary wavefront arcs from each slit
    {
      t: "curve",
      points: [
        [-2, 0.35],
        [-0.6, 1.1],
        [0.8, 1.5],
        [2.4, 1.6],
      ],
      smooth: true,
    },
    {
      t: "curve",
      points: [
        [-2, -0.35],
        [-0.6, -1.1],
        [0.8, -1.5],
        [2.4, -1.6],
      ],
      smooth: true,
    },
    // screen
    { t: "segment", from: [4.6, -3], to: [4.6, 3] },
    albl([4.9, -3.4], "screen"),
    // fringes: alternating bright/dark dots on screen
    ...[-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2].flatMap((y, i) => {
      const bright = i % 2 === 0;
      return [
        bright
          ? ({
              t: "circle",
              center: [4.6, y] as Vec,
              r: 0.14,
              fill: "url(#g-amber)",
            } as GeoElement)
          : ({
              t: "circle",
              center: [4.6, y] as Vec,
              r: 0.14,
              dashed: true,
            } as GeoElement),
      ];
    }),
    albl([4.9, 0], "central maximum", [0.4, 0]),
  ];
  if (opts?.slitSep) els.push(albl([-2.4, 0.05], opts.slitSep, [0, -0.4]));
  if (opts?.screenDist) els.push(albl([1.3, -3.2], opts.screenDist, [0, 0.3]));
  els.push(albl([-0.6, 2.0], "constructive: path diff = $n\\lambda$"));
  els.push(
    albl([-0.6, -2.0], "destructive: path diff = $(n+\\tfrac12)\\lambda$"),
  );
  return geo({
    view: { x: [-6, 6.5], y: [-4, 4] },
    elements: els,
    caption:
      opts?.caption ??
      "Young's double slit: fringe spacing $w = \\frac{\\lambda D}{d}$.",
  });
}

/** Single-slit diffraction: slit, screen, marked minima positions. */
export function singleSlitFigure(opts?: {
  slitWidth?: string;
  screenDist?: string;
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // incident wavefronts
    { t: "segment", from: [-5, -2], to: [-3.2, -2] },
    { t: "segment", from: [-5, 0], to: [-3.2, 0] },
    { t: "segment", from: [-5, 2], to: [-3.2, 2] },
    albl([-4.1, 2.5], "plane wavefronts"),
    // barrier with single slit
    { t: "segment", from: [-2, -3], to: [-2, -0.3] },
    { t: "segment", from: [-2, 0.3], to: [-2, 3] },
    albl([-1.6, -3.4], "single slit"),
    // spreading wavefront arcs
    {
      t: "curve",
      points: [
        [-2, 0.3],
        [-0.4, 1.0],
        [1.0, 1.3],
        [2.6, 1.4],
      ],
      smooth: true,
    },
    {
      t: "curve",
      points: [
        [-2, -0.3],
        [-0.4, -1.0],
        [1.0, -1.3],
        [2.6, -1.4],
      ],
      smooth: true,
    },
    // screen
    { t: "segment", from: [4.4, -3], to: [4.4, 3] },
    albl([4.7, -3.4], "screen"),
    // intensity bands on screen: central wide + two side lobes
    {
      t: "region",
      points: [
        [4.4, -1.4],
        [4.4, 1.4],
        [4.62, 1.4],
        [4.62, -1.4],
      ],
      fill: "url(#g-amber)",
      opacity: 0.85,
      label: "central maximum",
      labelAt: [4.75, 0],
    },
    {
      t: "region",
      points: [
        [4.4, 1.9],
        [4.4, 2.5],
        [4.62, 2.5],
        [4.62, 1.9],
      ],
      fill: "url(#g-slate)",
      opacity: 0.5,
    },
    {
      t: "region",
      points: [
        [4.4, -2.5],
        [4.4, -1.9],
        [4.62, -1.9],
        [4.62, -2.5],
      ],
      fill: "url(#g-slate)",
      opacity: 0.5,
    },
    // first minima dashed lines
    { t: "segment", from: [4.4, 1.4], to: [5.2, 1.4], dashed: true },
    { t: "segment", from: [4.4, -1.4], to: [5.2, -1.4], dashed: true },
    albl([5.35, 1.4], "first minimum", [0.2, 0.2]),
    albl([5.35, -1.4], "", [0.2, -0.2]),
  ];
  if (opts?.slitWidth) els.push(albl([-2.5, 0], opts.slitWidth, [0, -0.5]));
  if (opts?.screenDist) els.push(albl([1.2, -3.3], opts.screenDist, [0, 0.3]));
  els.push(
    albl(
      [5.0, 3.0],
      "central maximum is twice as wide as each secondary maximum",
    ),
  );
  return geo({
    view: { x: [-6, 6.5], y: [-4, 4.2] },
    elements: els,
    caption:
      opts?.caption ??
      "Single-slit diffraction: minima at $\\sin\\theta = \\pm\\lambda/a$; narrower slit → wider pattern.",
  });
}

/** Diffraction grating: incident ray, orders n = 0, ±1, grating spacing d. */
export function gratingFigure(opts?: {
  orders?: number[];
  caption?: string;
}): DiagramSpecInput {
  const orders = opts?.orders ?? [-1, 0, 1];
  const els: GeoElement[] = [
    // grating: vertical ruled surface
    { t: "segment", from: [0, -3], to: [0, 3] },
    ...[-2.4, -1.8, -1.2, -0.6, 0.6, 1.2, 1.8, 2.4].map(
      (y) =>
        ({
          t: "segment",
          from: [-0.18, y],
          to: [0.18, y],
        }) as GeoElement,
    ),
    albl([-0.4, -3.4], "grating"),
    albl([0.45, -3.4], "spacing $d$"),
    // incident ray from upper left
    { t: "segment", from: [-3.4, 2.2], to: [0, 0.6], arrow: true },
    albl([-3.6, 2.5], "incident ray"),
  ];
  orders.forEach((n) => {
    // schematic: higher orders at larger angles (8° per order, capped)
    const deg = Math.max(-38, Math.min(38, n * 8));
    const rad = (deg * Math.PI) / 180;
    const ex = 4.6 * Math.cos(rad);
    const ey = 0.6 + 4.6 * Math.sin(rad);
    els.push({
      t: "segment",
      from: [0, 0.6],
      to: [ex, ey],
      arrow: true,
    });
    els.push(
      albl([ex + 0.3, ey + 0.3], `n = ${n > 0 ? `+${n}` : n}`, [0.3, 0.2]),
    );
    // angle arc to normal (vertical dashed)
    els.push({
      t: "angle",
      at: [0, 0.6],
      from: [0, 2.4],
      to: [ex * 0.55, 0.6 + (ey - 0.6) * 0.55],
      radius: 0.8,
      label: n === 0 ? "" : "$\\theta$",
    });
  });
  els.push({ t: "segment", from: [0, -2.6], to: [0, 2.4], dashed: true });
  albl([0.3, 2.6], "normal");
  els.push(albl([2.4, -3.6], "$d\\sin\\theta = n\\lambda$"));
  return geo({
    view: { x: [-5, 5.5], y: [-4.2, 4] },
    elements: els,
    caption:
      opts?.caption ??
      "Diffraction grating maxima: $d\\sin\\theta = n\\lambda$ — sharper and brighter with more slits.",
  });
}

// ---------------------------------------------------------------------------
// Resonance (9702 topic 9)
// ---------------------------------------------------------------------------

/** Resonance curves: amplitude vs driving frequency for light/heavy damping. */
export function resonanceGraph(opts?: {
  fNatural?: number;
  caption?: string;
}): DiagramSpecInput {
  const fn = opts?.fNatural ?? 5;
  const light: [number, number][] = [];
  const heavy: [number, number][] = [];
  for (let i = 0; i <= 80; i++) {
    const x = (10 * i) / 80;
    const u = (x - fn) / 1.1;
    light.push([x, 0.06 + 0.94 * Math.exp(-u * u * 6)]);
    const v = (x - fn) / 2.2;
    heavy.push([x, 0.08 + 0.55 * Math.exp(-v * v * 2.2)]);
  }
  return graphFigure({
    x: [0, 10],
    y: [0, 1.15],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: light,
        color: "#dc2626",
        label: "light damping",
      },
      {
        kind: "points",
        points: heavy,
        color: "#2563eb",
        label: "heavy damping",
      },
    ],
    points: [
      { at: [fn, 1.0], label: "natural frequency $f_0$" },
      { at: [fn, 0.6], label: "" },
    ],
    caption:
      opts?.caption ??
      "Resonance: amplitude peaks when driving frequency $=$ natural frequency; heavier damping lowers and broadens the peak.",
  });
}

// ---------------------------------------------------------------------------
// Electrostatics (9702 topic 4)
// ---------------------------------------------------------------------------

/** Two point charges with field lines between/around them. */
export function coulombFigure(opts?: {
  q1?: string;
  q2?: string;
  separation?: string;
  caption?: string;
}): DiagramSpecInput {
  const q1 = opts?.q1 ?? "$+q$";
  const q2 = opts?.q2 ?? "$-q$";
  const els: GeoElement[] = [
    {
      t: "circle",
      center: [-2.6, 0],
      r: 0.55,
      fill: "url(#g-rose)",
      label: q1,
    },
    {
      t: "circle",
      center: [2.6, 0],
      r: 0.55,
      fill: "url(#g-slate)",
      label: q2,
    },
    // field lines: arcs above and below, + → −
    {
      t: "curve",
      points: [
        [-2.05, 0.25],
        [-1.2, 1.7],
        [0, 2.1],
        [1.2, 1.7],
        [2.05, 0.25],
      ],
      smooth: true,
      arrow: true,
    },
    {
      t: "curve",
      points: [
        [-2.05, -0.25],
        [-1.2, -1.7],
        [0, -2.1],
        [1.2, -1.7],
        [2.05, -0.25],
      ],
      smooth: true,
      arrow: true,
    },
    {
      t: "curve",
      points: [
        [-2.05, 0.1],
        [-0.9, 0.9],
        [0.9, 0.9],
        [2.05, 0.1],
      ],
      smooth: true,
      arrow: true,
    },
    {
      t: "curve",
      points: [
        [-2.05, -0.1],
        [-0.9, -0.9],
        [0.9, -0.9],
        [2.05, -0.1],
      ],
      smooth: true,
      arrow: true,
    },
    // outer loops
    {
      t: "curve",
      points: [
        [-3.0, 0.4],
        [-2.0, 2.6],
        [0, 3.1],
        [2.0, 2.6],
        [3.0, 0.4],
      ],
      smooth: true,
      arrow: true,
    },
    {
      t: "curve",
      points: [
        [-3.0, -0.4],
        [-2.0, -2.6],
        [0, -3.1],
        [2.0, -2.6],
        [3.0, -0.4],
      ],
      smooth: true,
      arrow: true,
    },
    albl([0, 0.4], opts?.separation ?? "$r$", [0, -0.6]),
    albl([0, 3.4], "field lines: $+$ to $-$"),
    albl([-4.0, 0], ""),
  ];
  return geo({
    view: { x: [-5.5, 5.5], y: [-4, 4] },
    elements: els,
    caption:
      opts?.caption ??
      "Field lines leave positive charges and enter negative charges; $F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}$.",
  });
}

/** Uniform field between two large parallel charged plates. */
export function fieldPlatesFigure(opts?: {
  sigma?: string;
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // plates
    { t: "segment", from: [-2.4, -2.6], to: [-2.4, 2.6] },
    { t: "segment", from: [2.4, -2.6], to: [2.4, 2.6] },
    albl([-2.4, 3.0], opts?.sigma ?? "$+\\sigma$"),
    albl([2.4, 3.0], "$-\\sigma$"),
    // field arrows (left plate +, right plate −)
    { t: "segment", from: [-1.8, -1.8], to: [1.8, -1.8], arrow: true },
    { t: "segment", from: [-1.8, 0], to: [1.8, 0], arrow: true },
    { t: "segment", from: [-1.8, 1.8], to: [1.8, 1.8], arrow: true },
    albl([0, 2.4], "$\\vec{E}$ uniform"),
    albl([0, -3.2], "$E = \\dfrac{\\sigma}{\\varepsilon_0}$"),
    albl([-3.4, 0], "field ~ zero outside (ideal)"),
    albl([3.6, 0], ""),
  ];
  return geo({
    view: { x: [-5, 5], y: [-4, 4] },
    elements: els,
    caption:
      opts?.caption ??
      "Between large parallel plates the field is uniform: $E = V/d$; field lines perpendicular to plates.",
  });
}

/** Parallel-plate capacitor apparatus. */
export function capacitorFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: LabShape[] = [
    // top plate (+Q)
    { t: "rect", x: 100, y: 60, w: 240, h: 16, rx: 3, fill: "url(#g-rose)" },
    // bottom plate (−Q)
    { t: "rect", x: 100, y: 190, w: 240, h: 16, rx: 3, fill: "url(#g-slate)" },
    // E-field arrows downward between plates
    ...[140, 190, 240, 290].flatMap((x) => [
      slab(x, 100, x, 160, 2.5),
      {
        t: "path" as const,
        d: `M ${x} 168 L ${x - 7} 156 L ${x + 7} 156 Z`,
        fill: "#dc2626",
      },
    ]),
    // dielectric slab (optional, hatched)
    {
      t: "rect",
      x: 100,
      y: 120,
      w: 240,
      h: 46,
      fill: "#e0f2fe",
      opacity: 0.7,
      stroke: "#0284c7",
      strokeWidth: 1.5,
    },
    // leads
    slab(220, 60, 220, 30, 2.5),
    slab(220, 206, 220, 236, 2.5),
  ];
  const labels: LabLabel[] = [
    { text: "+Q on plates", at: [150, 40], target: [170, 60] },
    { text: "−Q", at: [370, 220], target: [350, 205] },
    { text: "electric field $\\vec{E}$", at: [360, 140], target: [305, 140] },
    {
      text: "dielectric (optional) — increases $C$",
      at: [360, 100],
      target: [345, 140],
    },
    { text: "$C = Q/V$", at: [110, 255], target: [150, 230] },
    { text: "$E = V/d$ between plates", at: [110, 275], anchor: "start" },
  ];
  return labeledFigure({
    width: 440,
    height: 300,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Parallel-plate capacitor: $C = \\varepsilon_0 A/d$ (×$\\varepsilon_r$ with dielectric); stores $E = \\tfrac12 CV^2$.",
  });
}

/** Series RC charging circuit. */
export function rcCircuitFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: LabShape[] = [
    // rectangular loop wires
    slab(80, 60, 360, 60, 2.5),
    slab(360, 60, 360, 220, 2.5),
    slab(80, 220, 360, 220, 2.5),
    slab(80, 60, 80, 220, 2.5),
    // battery on left side
    slab(80, 130, 80, 170, 3),
    slab(64, 142, 96, 142, 1.6),
    slab(70, 158, 90, 158, 1.6),
    // resistor zigzag on top
    (() => {
      const d =
        "M 170 60 L 185 48 L 200 72 L 215 48 L 230 72 L 245 48 L 260 72 L 275 60 L 290 60";
      return {
        t: "path" as const,
        d,
        stroke: "#334155",
        strokeWidth: 2.5,
        fill: "none",
      };
    })(),
    // capacitor on right side: two horizontal plates
    slab(360, 120, 360, 140, 3),
    slab(344, 128, 376, 128, 1.6),
    slab(360, 160, 360, 180, 3),
    slab(344, 168, 376, 168, 1.6),
    // current arrow on bottom wire
    slab(200, 220, 280, 220, 2.5, "#2563eb"),
    { t: "path", d: "M 280 220 L 268 214 L 268 226 Z", fill: "#2563eb" },
  ];
  const labels: LabLabel[] = [
    { text: "$V$ supply", at: [40, 150], target: [72, 145] },
    { text: "resistor $R$", at: [230, 30], target: [230, 52] },
    { text: "capacitor $C$", at: [390, 150], target: [368, 150] },
    {
      text: "charging current $I = I_0 e^{-t/RC}$",
      at: [220, 250],
      anchor: "middle",
    },
    { text: "$\\tau = RC$", at: [120, 250], target: [120, 235] },
  ];
  return labeledFigure({
    width: 440,
    height: 280,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Series RC circuit: charge builds as $Q = Q_0(1 - e^{-t/RC})$; after $5\\tau$ the capacitor is ~fully charged.",
  });
}

/** RC charging curve: V_C/V₀ vs t/τ. */
export function rcChargingGraph(opts?: { caption?: string }): DiagramSpecInput {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 100; i++) {
    const x = (6 * i) / 100;
    pts.push([x, 1 - Math.exp(-x)]);
  }
  return graphFigure({
    x: [0, 6],
    y: [0, 1.15],
    grid: true,
    axes: true,
    series: [
      { kind: "points", points: pts, color: "#2563eb", label: "$V_C/V_0$" },
      {
        kind: "points",
        points: [
          [0, 1],
          [6, 1],
        ],
        color: "#94a3b8",
        dashed: true,
        label: "$V_0$",
      },
    ],
    points: [
      { at: [1, 1 - Math.exp(-1)], label: "$\\tau$: $V_C = 0.63V_0$" },
      { at: [5, 0.993], label: "~fully charged ($5\\tau$)" },
    ],
    caption:
      opts?.caption ??
      "Charging curve: $V_C = V_0(1-e^{-t/RC})$ — time constant $\\tau = RC$ is the time to reach 63% of $V_0$.",
  });
}

/** AC supply voltage vs time (one or more cycles) with peak/RMS marked. */
export function acWaveformFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 120; i++) {
    const x = (4 * i) / 120; // two periods of T=2
    pts.push([x, Math.sin(Math.PI * x)]);
  }
  const rms: [number, number][] = [
    [0, Math.SQRT1_2],
    [4, Math.SQRT1_2],
  ];
  const rmsN: [number, number][] = [
    [0, -Math.SQRT1_2],
    [4, -Math.SQRT1_2],
  ];
  return graphFigure({
    x: [0, 4],
    y: [-1.4, 1.4],
    grid: true,
    axes: true,
    series: [
      { kind: "points", points: pts, color: "#2563eb", label: "$V(t)$" },
      {
        kind: "points",
        points: rms,
        color: "#dc2626",
        dashed: true,
        label: "$+V_{rms}$",
      },
      {
        kind: "points",
        points: rmsN,
        color: "#dc2626",
        dashed: true,
      },
    ],
    points: [
      { at: [0.5, 1], label: "$V_0$ peak" },
      { at: [2, 0], label: "" },
      { at: [1, Math.SQRT1_2], label: "$V_{rms} = V_0/\\sqrt{2}$" },
    ],
    caption:
      opts?.caption ??
      "Sinusoidal a.c.: $V(t) = V_0\\sin\\omega t$; $V_{rms} = V_0/\\sqrt{2}$ gives the same power as d.c.",
  });
}

// ---------------------------------------------------------------------------
// Magnetism (9702 topic 5)
// ---------------------------------------------------------------------------

/** Charged particle in uniform B field (into page) → circular orbit. */
export function chargedParticleOrbitFigure(opts?: {
  particle?: string;
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // orbit circle
    { t: "circle", center: [0, 0], r: 2.6, dashed: true },
    // B field into page: crosses (⊗) at grid points
    ...[-3, -1.5, 1.5, 3]
      .flatMap((x) =>
        [-1.5, 1.5].map((y) => {
          const els2: GeoElement[] = [
            { t: "circle", center: [x, y], r: 0.22, dashed: true },
            {
              t: "segment",
              from: [x - 0.13, y - 0.13],
              to: [x + 0.13, y + 0.13],
            },
            {
              t: "segment",
              from: [x - 0.13, y + 0.13],
              to: [x + 0.13, y - 0.13],
            },
          ];
          return els2;
        }),
      )
      .flat(),
    // particle at top of orbit
    { t: "circle", center: [0, 2.6], r: 0.22, fill: "url(#g-rose)" },
    albl([0.5, 2.85], opts?.particle ?? "$q$"),
    // velocity tangent (to the right at top)
    { t: "segment", from: [0.25, 2.6], to: [1.7, 2.6], arrow: true },
    albl([1.0, 2.95], "$\\vec{v}$"),
    // force toward centre
    { t: "segment", from: [0, 2.35], to: [0, 0.4], arrow: true },
    albl([0.4, 1.3], "$\\vec{F} = q\\vec{v}\\times\\vec{B}$"),
    // radius
    { t: "segment", from: [0, 0], to: [0, 2.6], dashed: true },
    albl([-0.4, 1.3], "$r = \\dfrac{mv}{qB}$"),
    albl([0, -3.4], "$B$ directed into page"),
  ];
  return geo({
    view: { x: [-4.6, 4.6], y: [-4, 4.2] },
    elements: els,
    caption:
      opts?.caption ??
      "A charge moving perpendicular to $B$ follows a circle: $r = mv/qB$ — momentum from track curvature.",
  });
}

/** Bar magnet moved into a coil → galvanometer (Faraday induction). */
export function inductionFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: LabShape[] = [
    // bar magnet (left half N, right half S) with motion arrow
    { t: "rect", x: 40, y: 80, w: 90, h: 44, rx: 6, fill: "url(#g-rose)" },
    { t: "rect", x: 130, y: 80, w: 90, h: 44, rx: 6, fill: "url(#g-slate)" },
    slab(130, 80, 130, 124, 2),
    // motion arrow to the right
    slab(240, 102, 320, 102, 3, "#16a34a"),
    { t: "path", d: "M 320 102 L 306 94 L 306 110 Z", fill: "#16a34a" },
    // coil: series of vertical ellipses
    ...[0, 1, 2, 3, 4].map(
      (i) =>
        ({
          t: "ellipse" as const,
          cx: 380,
          cy: 60 + i * 26,
          rx: 16,
          ry: 20,
          fill: "none",
          stroke: "#b45309",
          strokeWidth: 3,
        }) as LabShape,
    ),
    // coil leads down to galvanometer
    slab(396, 164, 430, 164, 2.5),
    slab(430, 164, 430, 200, 2.5),
    slab(396, 164, 396, 60, 2.5),
    slab(396, 60, 430, 60, 2.5),
    {
      t: "circle",
      cx: 460,
      cy: 130,
      r: 34,
      fill: "#fff",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    // meter needle
    slab(460, 130, 478, 112, 2.5, "#dc2626"),
  ];
  const labels: LabLabel[] = [
    { text: "N", at: [85, 66], target: [85, 80] },
    { text: "S", at: [175, 66], target: [175, 80] },
    {
      text: "moving magnet → changing flux linkage",
      at: [280, 40],
      target: [280, 100],
    },
    { text: "coil", at: [440, 40], target: [396, 55] },
    { text: "galvanometer $G$", at: [520, 130], target: [496, 130] },
    {
      text: "$\\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$",
      at: [230, 230],
      anchor: "middle",
    },
  ];
  return labeledFigure({
    width: 560,
    height: 280,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Moving a magnet into a coil changes the flux linkage → induced e.m.f. (Faraday); direction opposes the change (Lenz).",
  });
}

// ---------------------------------------------------------------------------
// Particle physics (9702 topic 6)
// ---------------------------------------------------------------------------

/** Particle–antiparticle annihilation into two photons. */
export function annihilationFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: LabShape[] = [
    // incoming e− and e+
    slab(40, 170, 170, 150, 3, "#2563eb"),
    { t: "path", d: "M 170 150 L 156 144 L 158 158 Z", fill: "#2563eb" },
    slab(400, 90, 270, 110, 3, "#dc2626"),
    { t: "path", d: "M 270 110 L 284 104 L 282 118 Z", fill: "#dc2626" },
    // outgoing gamma photons (wavy paths, back-to-back)
    {
      t: "path",
      d: "M 220 130 q 14 -12 28 0 q 14 12 28 0 q 14 -12 28 0 q 14 12 28 0 q 14 -12 28 0",
      stroke: "#7c3aed",
      strokeWidth: 3,
      fill: "none",
    },
    {
      t: "path",
      d: "M 220 130 q -14 12 -28 0 q -14 -12 -28 0 q -14 12 -28 0 q -14 -12 -28 0 q -14 12 -28 0",
      stroke: "#7c3aed",
      strokeWidth: 3,
      fill: "none",
    },
    // vertex
    {
      t: "circle",
      cx: 220,
      cy: 130,
      r: 8,
      fill: "#fbbf24",
      stroke: "#334155",
      strokeWidth: 2,
    },
  ];
  const labels: LabLabel[] = [
    { text: "electron $e^-$", at: [60, 195], target: [100, 165] },
    { text: "positron $e^+$", at: [380, 60], target: [340, 95] },
    {
      text: "annihilation",
      at: [220, 165],
      target: [220, 140],
      anchor: "middle",
    },
    { text: "gamma photon $\\gamma$", at: [370, 165], target: [350, 128] },
    { text: "gamma photon $\\gamma$", at: [70, 95], target: [90, 128] },
    {
      text: "energy $\\rightarrow$ photons; momentum conserved",
      at: [220, 230],
      anchor: "middle",
    },
  ];
  return labeledFigure({
    width: 440,
    height: 260,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Matter–antimatter annihilation: $e^- + e^+ \\rightarrow \\gamma + \\gamma$ — rest mass becomes photon energy ($E = mc^2$ each).",
  });
}

/** Cloud chamber: ion trail condenses vapour into a visible track. */
export function cloudChamberFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const track: [number, number][] = [
    [90, 200],
    [140, 170],
    [160, 130],
    [140, 90],
    [170, 60],
    [230, 55],
  ];
  const droplets = track.map(([x, y]) => ({
    t: "circle" as const,
    cx: x + ((y * 7) % 9) - 4,
    cy: y,
    r: 3.5,
    fill: "#e2e8f0",
    stroke: "#64748b",
    strokeWidth: 1,
  }));
  const shapes: LabShape[] = [
    {
      t: "rect",
      x: 50,
      y: 40,
      w: 340,
      h: 220,
      rx: 10,
      fill: "#f8fafc",
      stroke: "#334155",
      strokeWidth: 3,
    },
    { t: "rect", x: 60, y: 50, w: 320, h: 200, fill: "#eef2ff", opacity: 0.8 },
    {
      t: "path",
      d: "M 90 200 Q 140 170 160 130 T 170 60 Q 200 50 230 55",
      stroke: "#334155",
      strokeWidth: 2,
      fill: "none",
    },
    ...droplets,
    // incoming particle arrow
    slab(50, 60, 80, 68, 2.5, "#dc2626"),
    { t: "path", d: "M 80 68 L 68 63 L 70 74 Z", fill: "#dc2626" },
    // B field crosses
    ...[120, 200, 280]
      .flatMap((x) =>
        [80, 140, 200].map((y) => [
          {
            t: "circle" as const,
            cx: x,
            cy: y,
            r: 7,
            stroke: "#64748b",
            strokeWidth: 1.5,
            fill: "none",
          },
          slab(x - 4, y - 4, x + 4, y + 4, 1.2, "#64748b"),
          slab(x - 4, y + 4, x + 4, y - 4, 1.2, "#64748b"),
        ]),
      )
      .flat(),
  ];
  const labels: LabLabel[] = [
    {
      text: "supersaturated alcohol vapour",
      at: [230, 230],
      target: [230, 245],
      anchor: "middle",
    },
    {
      text: "charged particle ionises vapour",
      at: [60, 30],
      target: [120, 55],
    },
    {
      text: "droplets condense on ions → visible track",
      at: [380, 120],
      target: [250, 110],
    },
    {
      text: "track curvature in $B$ field → $p/q$",
      at: [380, 60],
      target: [240, 75],
    },
  ];
  return labeledFigure({
    width: 440,
    height: 290,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Cloud chamber: charged particles leave trails of condensed droplets; curvature in a magnetic field gives momentum per unit charge.",
  });
}

/** Bubble chamber: boiling liquid, spiral track in a magnetic field. */
export function bubbleChamberFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: LabShape[] = [
    {
      t: "rect",
      x: 50,
      y: 40,
      w: 340,
      h: 220,
      rx: 10,
      fill: "#dbeafe",
      stroke: "#334155",
      strokeWidth: 3,
    },
    { t: "rect", x: 60, y: 50, w: 320, h: 200, fill: "#bfdbfe", opacity: 0.6 },
    // spiral-ish track
    {
      t: "path",
      d: "M 100 190 q 40 -10 55 -45 q 15 -40 -10 -60 q -30 -25 -55 -5 q -25 20 -10 45 q 15 25 40 15",
      stroke: "#1e293b",
      strokeWidth: 2.5,
      fill: "none",
    },
    // bubbles along track
    ...[
      [100, 190],
      [135, 160],
      [155, 120],
      [140, 85],
      [120, 70],
      [150, 60],
      [190, 75],
      [175, 105],
    ].map(([x, y]) => ({
      t: "circle" as const,
      cx: x,
      cy: y,
      r: 4,
      fill: "#ffffff",
      stroke: "#64748b",
      strokeWidth: 1,
    })),
    // expanding bubble
    {
      t: "circle",
      cx: 260,
      cy: 170,
      r: 12,
      fill: "#ffffff",
      stroke: "#64748b",
      strokeWidth: 1.5,
      opacity: 0.9,
    },
    {
      t: "circle",
      cx: 300,
      cy: 200,
      r: 7,
      fill: "#ffffff",
      stroke: "#64748b",
      strokeWidth: 1,
      opacity: 0.9,
    },
    // B field note
    ...[140, 220, 300]
      .flatMap((x) =>
        [90, 150].map((y) => [
          {
            t: "circle" as const,
            cx: x,
            cy: y,
            r: 7,
            stroke: "#64748b",
            strokeWidth: 1.5,
            fill: "none",
          },
          slab(x - 4, y - 4, x + 4, y + 4, 1.2, "#64748b"),
          slab(x - 4, y + 4, x + 4, y - 4, 1.2, "#64748b"),
        ]),
      )
      .flat(),
  ];
  const labels: LabLabel[] = [
    {
      text: "superheated liquid hydrogen",
      at: [230, 230],
      target: [230, 245],
      anchor: "middle",
    },
    {
      text: "ionisation → vapour bubbles along track",
      at: [60, 30],
      target: [140, 60],
    },
    {
      text: "spiral track in $B$ field → momentum & charge sign",
      at: [380, 130],
      target: [230, 120],
    },
  ];
  return labeledFigure({
    width: 440,
    height: 290,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Bubble chamber: charged particles leave trails of bubbles in superheated liquid; radius of curvature gives $p/q$.",
  });
}

/** Two charged-particle tracks of different curvature in a uniform B field. */
export function trackCurvatureFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // B field into page: crosses on a grid
    ...[-4, -2, 0, 2, 4]
      .flatMap((x) =>
        [-2.5, 0.5].map((y) => [
          { t: "circle", center: [x, y], r: 0.22, dashed: true } as GeoElement,
          {
            t: "segment",
            from: [x - 0.13, y - 0.13],
            to: [x + 0.13, y + 0.13],
          } as GeoElement,
          {
            t: "segment",
            from: [x - 0.13, y + 0.13],
            to: [x + 0.13, y - 0.13],
          } as GeoElement,
        ]),
      )
      .flat(),
    // wide track (large radius)
    { t: "circle", center: [-0.8, 0], r: 2.6, dashed: true },
    { t: "segment", from: [-0.8, 0], to: [-0.8 + 2.6, 0], dashed: true },
    albl([-0.8 + 1.3, -0.5], "$r_1$ (wide)"),
    // tight track (small radius)
    { t: "circle", center: [2.2, -0.6], r: 1.3, dashed: true },
    { t: "segment", from: [2.2, -0.6], to: [2.2 + 1.3, -0.6], dashed: true },
    albl([2.2 + 0.65, -1.3], "$r_2$ (tight)"),
    // arrows showing opposite sense of curvature
    {
      t: "segment",
      from: [-0.8 + 2.6, 0],
      to: [-0.8 + 2.45, 0.45],
      arrow: true,
    },
    {
      t: "segment",
      from: [2.2 + 1.3, -0.6],
      to: [2.2 + 1.15, -0.1],
      arrow: true,
    },
    albl([0, -3.6], "$B$ into page; $r = p/qB$"),
    albl([0, -4.2], "tighter curve → smaller $r$ → smaller $p/q$"),
  ];
  return geo({
    view: { x: [-5.5, 5.5], y: [-4.8, 3.4] },
    elements: els,
    caption:
      opts?.caption ??
      "Track curvature in a magnetic field: $r = \\dfrac{p}{qB}$ — radius gives momentum per unit charge.",
  });
}

/** Lepton vs hadron classification (simplified standard model). */
export function particleClassificationFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const q = (cx: number, cy: number, fill: string): LabShape => ({
    t: "circle",
    cx,
    cy,
    r: 24,
    fill,
    stroke: "#334155",
    strokeWidth: 2,
  });
  const dot = (cx: number, cy: number): LabShape => ({
    t: "circle",
    cx,
    cy,
    r: 15,
    fill: "url(#g-blue)",
    stroke: "#334155",
    strokeWidth: 2,
  });
  const shapes: LabShape[] = [
    // Leptons panel
    {
      t: "rect",
      x: 30,
      y: 30,
      w: 200,
      h: 210,
      rx: 10,
      fill: "#eff6ff",
      stroke: "#334155",
      strokeWidth: 2,
    },
    dot(75, 85),
    dot(145, 85),
    dot(75, 160),
    dot(145, 160),
    // Hadrons panel
    {
      t: "rect",
      x: 250,
      y: 30,
      w: 240,
      h: 210,
      rx: 10,
      fill: "#fffbeb",
      stroke: "#334155",
      strokeWidth: 2,
    },
    // baryon: three quark circles (proton uud)
    q(310, 80, "url(#g-rose)"),
    q(360, 80, "url(#g-rose)"),
    q(335, 130, "url(#g-cyan)"),
    // meson: quark + antiquark
    q(300, 190, "url(#g-rose)"),
    q(360, 190, "url(#g-green)"),
  ];
  const labels: LabLabel[] = [
    {
      text: "Leptons — fundamental, no quarks",
      at: [130, 16],
      anchor: "middle",
    },
    { text: "Hadrons — made of quarks", at: [370, 16], anchor: "middle" },
    { text: "e⁻", at: [75, 85], anchor: "middle" },
    { text: "μ⁻", at: [145, 85], anchor: "middle" },
    { text: "τ⁻", at: [75, 160], anchor: "middle" },
    { text: "ν", at: [145, 160], anchor: "middle" },
    { text: "u", at: [310, 80], anchor: "middle" },
    { text: "u", at: [360, 80], anchor: "middle" },
    { text: "d", at: [335, 130], anchor: "middle" },
    { text: "proton = uud (baryon)", at: [335, 165], anchor: "middle" },
    { text: "u", at: [300, 190], anchor: "middle" },
    { text: "d̄", at: [360, 190], anchor: "middle" },
    { text: "meson = q q̄", at: [425, 190], anchor: "start" },
    { text: "baryon = qqq", at: [425, 80], anchor: "start" },
    { text: "e⁻, μ⁻, τ⁻, νₑ, νμ, ντ", at: [130, 255], anchor: "middle" },
    { text: "qqq or qq̄ of quarks", at: [370, 255], anchor: "middle" },
  ];
  return labeledFigure({
    width: 520,
    height: 290,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Leptons are fundamental; hadrons are composite — baryons of three quarks, mesons of a quark–antiquark pair.",
  });
}

/** Quark compositions of proton, neutron and charged pion. */
export function quarkCompositionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const quark = (cx: number, cy: number, fill: string): LabShape => ({
    t: "circle",
    cx,
    cy,
    r: 24,
    fill,
    stroke: "#334155",
    strokeWidth: 2,
  });
  const shapes: LabShape[] = [
    // Proton uud
    quark(60, 70, "url(#g-rose)"),
    quark(110, 70, "url(#g-rose)"),
    quark(85, 118, "url(#g-cyan)"),
    // Neutron udd
    quark(225, 70, "url(#g-rose)"),
    quark(275, 70, "url(#g-cyan)"),
    quark(250, 118, "url(#g-cyan)"),
    // Pion+ u d̄
    quark(395, 70, "url(#g-rose)"),
    quark(445, 70, "url(#g-green)"),
  ];
  const labels: LabLabel[] = [
    { text: "u", at: [60, 70], anchor: "middle" },
    { text: "u", at: [110, 70], anchor: "middle" },
    { text: "d", at: [85, 118], anchor: "middle" },
    { text: "proton: u u d → +1e", at: [85, 160], anchor: "middle" },
    { text: "u", at: [225, 70], anchor: "middle" },
    { text: "d", at: [275, 70], anchor: "middle" },
    { text: "d", at: [250, 118], anchor: "middle" },
    { text: "neutron: u d d → 0", at: [250, 160], anchor: "middle" },
    { text: "u", at: [395, 70], anchor: "middle" },
    { text: "d̄", at: [445, 70], anchor: "middle" },
    { text: "π⁺: u d̄ → +1e", at: [420, 160], anchor: "middle" },
    { text: "u = +2e/3", at: [20, 230], anchor: "start" },
    { text: "d = −e/3", at: [20, 255], anchor: "start" },
    {
      text: "antiquark charge is opposite sign",
      at: [20, 280],
      anchor: "start",
    },
  ];
  return labeledFigure({
    width: 500,
    height: 300,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Quark compositions: proton $uud$, neutron $udd$, $\\pi^+ = u\\bar{d}$ — quark charges add to give the hadron charge.",
  });
}

/** Nuclear chain reaction: one fission → neutrons → more fissions. */
export function chainReactionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // first U nucleus
    {
      t: "circle",
      center: [-4.6, 0],
      r: 0.75,
      fill: "url(#g-amber)",
      label: "$^{235}U$",
    },
    // incoming neutron
    {
      t: "circle",
      center: [-5.9, 0.9],
      r: 0.28,
      fill: "url(#g-slate)",
      label: "n",
    },
    { t: "segment", from: [-5.6, 0.75], to: [-4.9, 0.25], arrow: true },
    // fission fragments
    {
      t: "circle",
      center: [-1.6, 1.6],
      r: 0.6,
      fill: "url(#g-blue)",
      label: "frag.",
    },
    {
      t: "circle",
      center: [-1.2, -1.6],
      r: 0.5,
      fill: "url(#g-green)",
      label: "frag.",
    },
    // three neutrons fanning right
    ...[
      [-1.0, 1.9],
      [-0.6, 0.2],
      [-1.0, -1.9],
    ]
      .map(
        (to) =>
          [
            {
              t: "segment",
              from: [-2.0, 0] as Vec,
              to: to as Vec,
              arrow: true,
            },
            { t: "circle", center: to as Vec, r: 0.26, fill: "url(#g-slate)" },
          ] as GeoElement[],
      )
      .flat(),
    // next generation nuclei (faint)
    { t: "circle", center: [2.2, 2.6], r: 0.75, dashed: true },
    { t: "circle", center: [3.4, -0.6], r: 0.75, dashed: true },
    { t: "circle", center: [2.4, -2.8], r: 0.75, dashed: true },
    albl([2.2, 3.6], "$^{235}U$"),
    albl([4.4, -0.6], "$^{235}U$"),
    albl([2.4, -3.8], "$^{235}U$"),
    albl([0.2, 3.4], "each neutron can cause another fission"),
    albl([-4.0, -2.6], "~200 MeV + 2–3 neutrons per fission"),
  ];
  return geo({
    view: { x: [-6.8, 5.5], y: [-4.5, 4.5] },
    elements: els,
    caption:
      opts?.caption ??
      "Chain reaction: released neutrons induce further fissions — controlled by moderators and control rods.",
  });
}

/** Thermal fission reactor schematic: core, control rods, coolant loop, turbine. */
export function fissionReactorFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: LabShape[] = [
    // reactor core (left)
    {
      t: "rect",
      x: 50,
      y: 80,
      w: 120,
      h: 120,
      rx: 10,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    // control rods descending into core
    slab(80, 20, 80, 80, 5, "#475569"),
    slab(110, 20, 110, 80, 5, "#475569"),
    // coolant pipes out of core (top and bottom)
    slab(170, 60, 300, 60, 4, "#2563eb"),
    slab(300, 60, 300, 130, 4, "#2563eb"),
    slab(300, 130, 170, 130, 4, "#2563eb"),
    // steam generator / turbine (right)
    {
      t: "circle",
      cx: 360,
      cy: 95,
      r: 55,
      fill: "url(#g-cyan)",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    slab(330, 95, 390, 95, 3),
    slab(360, 65, 360, 125, 3),
    slab(415, 95, 480, 95, 4, "#16a34a"),
    { t: "path", d: "M 480 95 L 466 87 L 466 103 Z", fill: "#16a34a" },
  ];
  const labels: LabLabel[] = [
    { text: "control rods (absorber)", at: [95, 12], target: [95, 20] },
    {
      text: "reactor core — moderator + fuel",
      at: [110, 225],
      anchor: "middle",
    },
    { text: "coolant", at: [235, 45], target: [235, 60] },
    { text: "steam / turbine", at: [360, 185], target: [360, 152] },
    { text: "electricity", at: [505, 80], target: [495, 93] },
  ];
  return labeledFigure({
    width: 560,
    height: 250,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Thermal reactor: moderated neutrons sustain fission; coolant carries heat to turbine.",
  });
}

// ---------------------------------------------------------------------------
// Mechanics & kinematics (9702 units 1–2, topics 2–3, 14)
// ---------------------------------------------------------------------------

/**
 * Generic kinematics graph drawn as a polyline in math space.
 * `points` are [t, quantity] pairs already in axis units.
 */
export function motionGraph(opts: {
  xLabel?: string;
  yLabel?: string;
  x: [number, number];
  y: [number, number];
  points: [number, number][];
  marks?: { at: [number, number]; label: string }[];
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
    points: (opts.marks ?? []).map((p) => ({ at: p.at, label: p.label })),
    caption:
      opts.caption ??
      (opts.xLabel && opts.yLabel
        ? `$${opts.xLabel}$ vs $${opts.yLabel}$`
        : undefined),
  });
}

/**
 * v–t graph from a list of segments: each segment is
 * { t: [start,end], v: value | [vStart,vEnd] }.
 */
export function vtFromSegments(opts: {
  segments: { t: [number, number]; v: number | [number, number] }[];
  xLabel?: string;
  yLabel?: string;
  marks?: { at: [number, number]; label: string }[];
  caption?: string;
}): DiagramSpecInput {
  const pts: [number, number][] = [];
  for (const s of opts.segments) {
    const [t0, t1] = s.t;
    const v = s.v;
    if (typeof v === "number") {
      pts.push([t0, v], [t1, v]);
    } else {
      const [v0, v1] = v;
      pts.push([t0, v0], [t1, v1]);
    }
  }
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return motionGraph({
    x: [Math.min(...xs) - 0.5, Math.max(...xs) + 0.5],
    y: [Math.min(0, ...ys) - 2, Math.max(...ys) + 2],
    points: pts,
    xLabel: opts.xLabel ?? "t / s",
    yLabel: opts.yLabel ?? "v / m s^{-1}",
    marks: opts.marks,
    caption: opts.caption ?? "Area under the v–t graph = displacement.",
  });
}

/** Projectile trajectory: launch at angle, parabola, component arrows. */
export function projectileFigure(opts: {
  speed?: number;
  angleDeg?: number;
  caption?: string;
}): DiagramSpecInput {
  const v = opts.speed ?? 20;
  const th = ((opts.angleDeg ?? 45) * Math.PI) / 180;
  const g = 9.81;
  const T = (2 * v * Math.sin(th)) / g;
  const R = (v * v * Math.sin(2 * th)) / g;
  const H = (v * v * Math.sin(th) ** 2) / (2 * g);
  const sx = R > 0 ? 9 / R : 1;
  const sy = H > 0 ? 4.5 / H : 1;
  const s = Math.min(sx, sy);
  const P = (x: number, y: number): Vec => [x * s, y * s];
  const pts: Vec[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = (T * i) / 60;
    const x = v * Math.cos(th) * t;
    const y = v * Math.sin(th) * t - 0.5 * g * t * t;
    pts.push(P(x, Math.max(0, y)));
  }
  const els: GeoElement[] = [
    { t: "line", through: [P(-0.5, 0), P(R + 1.5, 0)] },
    { t: "curve", points: pts, smooth: true, arrow: true },
    {
      t: "segment",
      from: P(0, 0),
      to: P(v * Math.cos(th) * 0.28, v * Math.sin(th) * 0.28),
      arrow: true,
    },
    albl(P(v * Math.cos(th) * 0.3, v * Math.sin(th) * 0.32), "$v$"),
    {
      t: "segment",
      from: P(0, 0),
      to: P(v * Math.cos(th) * 0.28, 0),
      dashed: true,
      arrow: true,
    },
    {
      t: "segment",
      from: P(v * Math.cos(th) * 0.28, 0),
      to: P(v * Math.cos(th) * 0.28, v * Math.sin(th) * 0.28),
      dashed: true,
      arrow: true,
    },
    albl(P(v * Math.cos(th) * 0.14, -0.7), "$v_x = v\\cos\\theta$"),
    albl(
      P(v * Math.cos(th) * 0.28 + 0.4, v * Math.sin(th) * 0.16),
      "$v_y = v\\sin\\theta$",
    ),
    { t: "point", at: P(R / 2, H), label: "max height" },
    albl(P(R + 0.3, -0.9), "$t = \\frac{2v\\sin\\theta}{g}$"),
  ];
  return geo({
    view: { x: [-1.5, R * s + 3.5], y: [-2.2, H * s + 2.2] },
    elements: els,
    caption:
      opts.caption ??
      "Horizontal velocity stays constant; vertical motion is accelerated by $g$.",
  });
}

/** Horizontal circular motion: mass on string, v tangent, F centripetal. */
export function circularMotionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const r = 3;
  const els: GeoElement[] = [
    { t: "circle", center: [0, 0], r, dashed: true },
    { t: "segment", from: [0, 0], to: [r, 0] },
    albl([r / 2, -0.5], "$r$"),
    {
      t: "circle",
      center: [r, 0],
      r: 0.45,
      fill: "url(#g-blue)",
      label: "mass",
    },
    { t: "segment", from: [0, 0], to: [r - 0.45, 0], dashed: true },
    { t: "segment", from: [r, 0], to: [-0.4, 0], arrow: true },
    albl([r / 2, 0.9], "$F = \\frac{mv^2}{r}$"),
    { t: "segment", from: [r, 0], to: [r, 2.4], arrow: true },
    albl([r + 0.5, 2.2], "$v$"),
    { t: "point", at: [0, 0], label: "centre" },
    albl([-3.4, 2.6], "direction of $v$ changes → acceleration inward"),
  ];
  return geo({
    view: { x: [-4.6, 5.2], y: [-3.4, 4] },
    elements: els,
    caption:
      opts?.caption ??
      "Uniform circular motion: speed constant, velocity direction changes.",
  });
}

/** Satellite orbiting Earth: gravity = centripetal force. */
export function satelliteOrbitFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    {
      t: "circle",
      center: [0, 0],
      r: 1.4,
      fill: "url(#g-blue)",
      label: "Earth",
    },
    { t: "circle", center: [0, 0], r: 4.2, dashed: true },
    albl([0, 4.7], "orbit radius $r$"),
    { t: "circle", center: [0, 4.2], r: 0.4, fill: "url(#g-amber)" },
    albl([0.9, 4.6], "satellite"),
    { t: "segment", from: [0, 4.2], to: [0, 1.8], arrow: true },
    albl([-1.4, 3.0], "$F = \\frac{GMm}{r^2}$"),
    { t: "segment", from: [0, 4.2], to: [-2.4, 4.2], arrow: true },
    albl([-3.0, 4.7], "$v = \\sqrt{GM/r}$"),
    albl([2.6, -1.6], "gravity supplies the centripetal force"),
  ];
  return geo({
    view: { x: [-5.5, 5.5], y: [-3, 6] },
    elements: els,
    caption:
      opts?.caption ??
      "Orbit: gravitational attraction provides the centripetal force.",
  });
}

// ---------------------------------------------------------------------------
// Mechanics apparatus (A-level units 1–2)
// ---------------------------------------------------------------------------

/** Atwood machine: two masses over a frictionless pulley. */
export function atwoodFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: LabShape[] = [
    slab(60, 20, 300, 20, 4),
    {
      t: "circle",
      cx: 180,
      cy: 52,
      r: 20,
      fill: "#cbd5e1",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    { t: "circle", cx: 180, cy: 52, r: 6, fill: "#94a3b8" },
    slab(180, 72, 120, 90, 2.5),
    slab(180, 72, 240, 90, 2.5),
    slab(120, 90, 120, 240, 2.5),
    slab(240, 90, 240, 240, 2.5),
    {
      t: "rect",
      x: 88,
      y: 240,
      w: 64,
      h: 44,
      rx: 6,
      fill: "url(#g-blue)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 208,
      y: 240,
      w: 64,
      h: 44,
      rx: 6,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    slab(120, 284, 120, 306, 3, "#dc2626"),
    { t: "path", d: "M 120 310 L 114 300 L 126 300 Z", fill: "#dc2626" },
    slab(240, 284, 240, 306, 3, "#dc2626"),
    { t: "path", d: "M 240 310 L 234 300 L 246 300 Z", fill: "#dc2626" },
  ];
  const labels: LabLabel[] = [
    { text: "light inextensible string", at: [300, 150], target: [242, 160] },
    { text: "mass $m_1$", at: [50, 262], target: [90, 262] },
    { text: "mass $m_2$", at: [310, 262], target: [270, 262] },
    { text: "frictionless pulley", at: [300, 40], target: [200, 46] },
    {
      text: "$a = \\frac{(m_2-m_1)g}{m_1+m_2}$",
      at: [180, 316],
      anchor: "middle",
    },
  ];
  return labeledFigure({
    width: 360,
    height: 330,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Atwood machine — take the whole system or each mass separately.",
  });
}

/** Two blocks joined by a string on a smooth horizontal table. */
export function connectedBlocksFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: LabShape[] = [
    slab(40, 210, 400, 210, 4),
    slab(50, 214, 40, 240, 3),
    {
      t: "rect",
      x: 110,
      y: 160,
      w: 90,
      h: 50,
      rx: 6,
      fill: "url(#g-blue)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 250,
      y: 160,
      w: 90,
      h: 50,
      rx: 6,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    slab(200, 185, 250, 185, 2.5),
    slab(110, 185, 60, 185, 3, "#16a34a"),
    { t: "path", d: "M 56 185 L 66 179 L 66 191 Z", fill: "#16a34a" },
    slab(250, 200, 250, 230, 2.5, "#b45309"),
  ];
  const labels: LabLabel[] = [
    { text: "$m_1$", at: [155, 185], target: [155, 185] },
    { text: "$m_2$", at: [295, 185], target: [295, 185] },
    { text: "applied force $F$", at: [60, 160], target: [80, 183] },
    { text: "tension $T$", at: [270, 240], target: [250, 228] },
    { text: "light inextensible string", at: [225, 165], target: [225, 183] },
    { text: "smooth table", at: [380, 240], target: [300, 212] },
  ];
  return labeledFigure({
    width: 440,
    height: 260,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Connected bodies: same acceleration; tension is internal to the system.",
  });
}

/** Collision of two trolleys/masses — momentum conservation diagram. */
export function collisionFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: LabShape[] = [
    slab(40, 190, 420, 190, 3),
    {
      t: "rect",
      x: 80,
      y: 150,
      w: 80,
      h: 40,
      rx: 6,
      fill: "url(#g-blue)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 105,
      cy: 192,
      r: 10,
      fill: "#cbd5e1",
      stroke: "#334155",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 135,
      cy: 192,
      r: 10,
      fill: "#cbd5e1",
      stroke: "#334155",
      strokeWidth: 1.5,
    },
    slab(160, 170, 230, 170, 3, "#16a34a"),
    { t: "path", d: "M 226 170 L 216 165 L 216 175 Z", fill: "#16a34a" },
    {
      t: "rect",
      x: 300,
      y: 150,
      w: 80,
      h: 40,
      rx: 6,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 325,
      cy: 192,
      r: 10,
      fill: "#cbd5e1",
      stroke: "#334155",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 355,
      cy: 192,
      r: 10,
      fill: "#cbd5e1",
      stroke: "#334155",
      strokeWidth: 1.5,
    },
    {
      t: "path",
      d: "M 245 175 l 4 -8 l 4 8 l 8 4 l -8 4 l -4 8 l -4 -8 l -8 -4 Z",
      fill: "#f59e0b",
      stroke: "#334155",
      strokeWidth: 1,
    },
  ];
  const labels: LabLabel[] = [
    { text: "$m_1$ moving at $u_1$", at: [120, 120], target: [120, 150] },
    { text: "$m_2$ at rest ($u_2 = 0$)", at: [340, 120], target: [340, 150] },
    { text: "$v_1$", at: [195, 155], target: [195, 168] },
    {
      text: "collision — no external force",
      at: [230, 215],
      target: [250, 192],
      anchor: "middle",
    },
    {
      text: "$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$",
      at: [230, 30],
      anchor: "middle",
    },
  ];
  return labeledFigure({
    width: 460,
    height: 240,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Collision on a smooth track: total momentum is conserved.",
  });
}

/** Force–time graph for impulse: area = change in momentum. */
export function forceTimeGraph(opts?: { caption?: string }): DiagramSpecInput {
  return motionGraph({
    x: [0, 6],
    y: [0, 60],
    xLabel: "t / s",
    yLabel: "F / N",
    points: [
      [0, 0],
      [0, 40],
      [4, 40],
      [4, 0],
      [6, 0],
    ],
    marks: [{ at: [2, 20], label: "area = Ft = Δp" }],
    caption:
      opts?.caption ??
      "Force–time graph: area under the curve = impulse = change in momentum.",
  });
}

/** Energy transfer diagram for a falling/rising mass (GPE ↔ KE). */
export function energyTransferFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-4, 0],
        [4, 0],
      ],
    },
    { t: "segment", from: [-2.5, 0], to: [-2.5, 4], dashed: true },
    albl([-2.8, 2], "$h$"),
    {
      t: "circle",
      center: [-2.5, 4.2],
      r: 0.4,
      fill: "url(#g-amber)",
      label: "mass",
    },
    { t: "circle", center: [1.5, 0.4], r: 0.4, fill: "url(#g-blue)" },
    albl([1.5, 1.2], "reaches ground"),
    { t: "segment", from: [1.5, 0.4], to: [3.2, 0.4], arrow: true },
    albl([3.4, 0.7], "$v = \\sqrt{2gh}$"),
    albl([0.5, 3.4], "$E_p = mgh$ at top"),
    albl([1.5, -0.9], "$E_k = \\frac12 mv^2$ at bottom — energy conserved"),
  ];
  return geo({
    view: { x: [-4.5, 5], y: [-1.8, 5] },
    elements: els,
    caption:
      opts?.caption ??
      "Falling mass: gravitational PE converts to kinetic energy ($E_p = mgh = E_k$).",
  });
}

// ---------------------------------------------------------------------------
// SHM (9702 topic 14)
// ---------------------------------------------------------------------------

/** Displacement–time graph for SHM: x = A sin(ωt). */
export function shmGraph(opts?: {
  amplitude?: number;
  period?: number;
  caption?: string;
}): DiagramSpecInput {
  const A = opts?.amplitude ?? 1;
  const T = opts?.period ?? 2;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 200; i++) {
    const t = (2 * T * i) / 200;
    pts.push([t, A * Math.sin((2 * Math.PI * t) / T)]);
  }
  return graphFigure({
    x: [0, 2 * T],
    y: [-A - 0.3, A + 0.3],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: pts,
        color: "#2563eb",
        label: "$x = A\\sin\\omega t$",
      },
    ],
    points: [
      { at: [T / 4, A], label: "+A" },
      { at: [(3 * T) / 4, -A], label: "−A" },
      { at: [T / 2, 0], label: "eq." },
    ],
    caption:
      opts?.caption ??
      "SHM: $x = A\\sin\\omega t$ — sinusoidal displacement; period $T = 2\\pi/\\omega$.",
  });
}

/** Mass on a spring horizontal oscillator with displacement annotation. */
export function horizontalOscillatorFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const coils: Vec[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const y = 2.2 - t * 1.6;
    const x = 0.5 + (i % 2 === 0 ? 0.3 : -0.3);
    coils.push([x, y]);
  }
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-3.4, -1.5],
        [-3.4, 4.5],
      ],
    },
    albl([-3.4, -1.9], "fixed support"),
    {
      t: "curve",
      points: coils.map(([x, y]) => [x - 2.4, y] as Vec),
      smooth: false,
    },
    {
      t: "polygon",
      points: [
        [1.6, 1.2],
        [2.8, 1.2],
        [2.8, 3.0],
        [1.6, 3.0],
      ],
      fill: "url(#g-blue)",
      label: "mass $m$",
    },
    albl([2.2, 3.6], "displacement $x$", [0, 0.3]),
    { t: "segment", from: [2.2, 0.6], to: [2.2, 3.4], dashed: true },
    albl([2.6, 0.9], "equilibrium"),
    { t: "segment", from: [2.8, 2.1], to: [4.4, 2.1], arrow: true },
    albl([4.6, 2.4], "$F = -kx$"),
  ];
  return geo({
    view: { x: [-4, 5.5], y: [-1.5, 5] },
    elements: els,
    caption:
      opts?.caption ??
      "Restoring force $F = -kx$ is proportional to displacement, opposite in direction.",
  });
}

// ---------------------------------------------------------------------------
// Thermal physics (9702 topic 17)
// ---------------------------------------------------------------------------

/** p–V diagram: isothermal (hyperbola), isobaric (horizontal), isochoric (vertical). */
export function pvDiagram(opts?: { caption?: string }): DiagramSpecInput {
  const iso: [number, number][] = [];
  for (let i = 0; i <= 100; i++) {
    const V = 1 + (i / 100) * 8;
    iso.push([V, 8 / V]);
  }
  const adia: [number, number][] = [];
  for (let i = 0; i <= 100; i++) {
    const V = 1 + (i / 100) * 8;
    adia.push([V, 12 / Math.pow(V, 1.4)]);
  }
  return graphFigure({
    x: [0, 9],
    y: [0, 12],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: iso,
        color: "#2563eb",
        label: "isothermal $PV = $ const",
      },
      {
        kind: "points",
        points: adia,
        color: "#dc2626",
        label: "adiabatic (steeper)",
      },
      {
        kind: "points",
        points: [
          [2, 5],
          [7, 5],
        ],
        color: "#16a34a",
        label: "isobaric",
      },
    ],
    points: [{ at: [7, 5], label: "B" }],
    caption:
      opts?.caption ??
      "p–V diagram: area under curve = work done by gas; isotherm is shallower than adiabat.",
  });
}

/** Manometer: U-tube with liquid column height difference h. */
export function manometerFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: LabShape[] = [
    slab(110, 30, 110, 250, 4),
    slab(310, 30, 310, 250, 4),
    slab(110, 250, 310, 250, 4),
    slab(110, 30, 310, 30, 4),
    {
      t: "path",
      d: "M 114 200 L 114 60 Q 114 34 140 34 L 280 34 Q 306 34 306 60 L 306 200 L 306 246 L 114 246 Z",
      fill: "#bfdbfe",
      opacity: 0.85,
    },
    {
      t: "path",
      d: "M 306 110 L 306 246 L 114 246 L 114 200 L 114 200 L 306 200 Z",
      fill: "#93c5fd",
      opacity: 0.5,
    },
    slab(120, 200, 120, 140, 2, "#dc2626"),
    slab(115, 200, 125, 200, 2, "#dc2626"),
    slab(115, 140, 125, 140, 2, "#dc2626"),
  ];
  const labels: LabLabel[] = [
    { text: "gas at pressure $P$", at: [210, 18], target: [210, 32] },
    { text: "liquid", at: [90, 220], target: [120, 230] },
    { text: "height difference $h$", at: [60, 170], target: [118, 170] },
    { text: "$\\Delta P = \\rho gh$", at: [210, 268], anchor: "middle" },
  ];
  return labeledFigure({
    width: 420,
    height: 280,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Manometer: pressure difference shown by liquid column height $h$.",
  });
}

/** Heat engine schematic: hot reservoir → engine → cold reservoir, work out. */
export function heatEngineFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: LabShape[] = [
    {
      t: "rect",
      x: 40,
      y: 40,
      w: 90,
      h: 50,
      rx: 8,
      fill: "url(#g-rose)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 40,
      y: 170,
      w: 90,
      h: 50,
      rx: 8,
      fill: "url(#g-cyan)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 220,
      y: 95,
      w: 110,
      h: 70,
      rx: 10,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    slab(240, 130, 310, 130, 3),
    slab(240, 140, 310, 140, 1.5),
    slab(130, 65, 218, 115, 3, "#dc2626"),
    { t: "path", d: "M 214 110 L 222 118 L 208 122 Z", fill: "#dc2626" },
    slab(130, 195, 218, 145, 3, "#2563eb"),
    { t: "path", d: "M 214 150 L 222 142 L 208 138 Z", fill: "#2563eb" },
    slab(330, 130, 410, 130, 3, "#16a34a"),
    { t: "path", d: "M 406 130 L 396 124 L 396 136 Z", fill: "#16a34a" },
  ];
  const labels: LabLabel[] = [
    { text: "hot reservoir $T_h$", at: [85, 28], target: [85, 40] },
    { text: "cold reservoir $T_c$", at: [85, 236], target: [85, 222] },
    { text: "heat engine", at: [275, 80], target: [275, 95] },
    { text: "$Q_h$ in", at: [160, 75], target: [170, 95] },
    { text: "$Q_c$ out", at: [160, 190], target: [170, 165] },
    { text: "work $W$", at: [410, 112], target: [408, 128] },
    {
      text: "$\\eta = \\frac{W}{Q_h} = \\frac{T_h - T_c}{T_h}$ (Carnot limit)",
      at: [230, 195],
      anchor: "middle",
    },
  ];
  return labeledFigure({
    width: 460,
    height: 260,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Heat engine: absorbs $Q_h$ from hot reservoir, rejects $Q_c$, does work $W$.",
  });
}

/** Black-body spectrum: intensity vs wavelength, peak shifts with T. */
export function blackbodySpectrumFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const curve = (T: number, scale: number): [number, number][] => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 200; i++) {
      const lam = 0.05 + (i / 200) * 2.5; // μm
      const peak = (2898 / T) * 1e-3; // μm
      const y =
        scale * Math.pow(lam / peak, 4) * Math.exp(-4 * (lam / peak - 1));
      pts.push([lam * 1000, Math.max(0, y * 80)]);
    }
    return pts;
  };
  return graphFigure({
    x: [0, 2500],
    y: [0, 120],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: curve(5800, 1.0),
        color: "#dc2626",
        label: "hotter — peak at shorter $\\lambda$",
      },
      {
        kind: "points",
        points: curve(1500, 0.8),
        color: "#2563eb",
        label: "cooler — peak at longer $\\lambda$",
      },
    ],
    points: [{ at: [500, 80], label: "Sun peak ≈ 500 nm" }],
    caption:
      opts?.caption ??
      "Black-body spectra: hotter objects radiate more strongly and peak at shorter wavelengths ($\\lambda_{max}T = $ const).",
  });
}

/** Vertical circle: tension and weight at top and bottom positions. */
export function verticalCircleFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const R = 2.6;
  const els: GeoElement[] = [
    { t: "circle", center: [0, 3.4], r: R, dashed: true },
    // top point mass
    {
      t: "circle",
      center: [0, 3.4 + R],
      r: 0.32,
      fill: "url(#g-blue)",
      label: "top",
    },
    // bottom point mass
    {
      t: "circle",
      center: [0, 3.4 - R],
      r: 0.32,
      fill: "url(#g-blue)",
      label: "bottom",
    },
    // radius lines
    { t: "segment", from: [0, 3.4], to: [0, 3.4 + R], dashed: true },
    { t: "segment", from: [0, 3.4], to: [0, 3.4 - R], dashed: true },
    albl([0.5, 3.4], "$r$"),
    // top: tension down (toward centre), weight down
    { t: "segment", from: [0, 3.4 + R], to: [0, 3.4 + R + 1.2], arrow: true },
    albl([0.4, 3.4 + R + 1.4], "$T + mg = \\frac{mv^2}{r}$"),
    { t: "segment", from: [0, 3.4 + R], to: [0, 3.4 + R + 0.7], arrow: true },
    albl([-1.9, 3.4 + R + 0.5], "$mg$"),
    // bottom: tension up, weight down
    { t: "segment", from: [0, 3.4 - R], to: [0, 3.4 - R - 1.4], arrow: true },
    albl([0.4, 3.4 - R - 1.6], "$T - mg = \\frac{mv^2}{r}$"),
    { t: "segment", from: [0, 3.4 - R], to: [0, 3.4 - R + 0.8], arrow: true },
    albl([-1.9, 3.4 - R + 0.6], "$mg$"),
    albl([0, 0.2], "centre"),
    albl([3.6, 3.4], "complete the circle needs $v_{top} \\geq \\sqrt{gr}$"),
  ];
  return geo({
    view: { x: [-4.2, 5], y: [-0.6, 7.6] },
    elements: els,
    caption:
      opts?.caption ??
      "Vertical circle: at the top $T + mg$ supplies the centripetal force; at the bottom $T - mg$ does.",
  });
}

/** Two point masses attracting each other — Newton's law of gravitation. */
export function gravitationPairFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    {
      t: "circle",
      center: [-2.6, 0],
      r: 0.7,
      fill: "url(#g-blue)",
      label: "$M$",
    },
    {
      t: "circle",
      center: [2.6, 0],
      r: 0.55,
      fill: "url(#g-amber)",
      label: "$m$",
    },
    // separation
    { t: "segment", from: [-2.6, -1.3], to: [2.6, -1.3], dashed: true },
    albl([0, -1.7], "separation $r$ (centre to centre)"),
    // attractive forces toward each other
    { t: "segment", from: [-1.9, 0.9], to: [-1.2, 0.35], arrow: true },
    { t: "segment", from: [1.9, -0.9], to: [1.2, -0.35], arrow: true },
    albl([-2.0, 1.5], "$F = \\frac{GMm}{r^2}$"),
    albl([2.0, -1.5], "equal and opposite"),
    albl([0, 3.0], "force ∝ $1/r^2$ — double $r$, quarter $F$"),
  ];
  return geo({
    view: { x: [-4.6, 4.6], y: [-2.4, 3.8] },
    elements: els,
    caption:
      opts?.caption ??
      "Newton's law of gravitation: every mass attracts every other mass, $F = GMm/r^2$.",
  });
}

// ---------------------------------------------------------------------------
// Work, energy and power (9702 topic 5)
// ---------------------------------------------------------------------------

/** Force applied at an angle to the displacement — W = Fs cos θ. */
export function workAngleFigure(opts?: {
  angleDeg?: number;
  caption?: string;
}): DiagramSpecInput {
  const th = ((opts?.angleDeg ?? 60) * Math.PI) / 180;
  const fx = 2.6 * Math.cos(th);
  const fy = 2.6 * Math.sin(th);
  const els: GeoElement[] = [
    {
      t: "line",
      through: [
        [-4.5, -1.4],
        [5.5, -1.4],
      ],
    },
    {
      t: "polygon",
      points: [
        [0, -1.4],
        [1.1, -1.4],
        [1.1, -0.4],
        [0, -0.4],
      ],
      fill: "url(#g-blue)",
    },
    // displacement
    { t: "segment", from: [1.1, -0.7], to: [4.6, -0.7], arrow: true },
    albl([2.8, -1.0], "$s$"),
    // applied force at angle from top of block
    {
      t: "segment",
      from: [0.55, -0.4],
      to: [0.55 + fx, -0.4 + fy],
      arrow: true,
    },
    albl([0.55 + fx + 0.5, -0.4 + fy + 0.3], "$F$"),
    // angle marker between s and F
    {
      t: "angle",
      at: [0.55, -0.7],
      from: [3.8, -0.7],
      to: [0.55 + fx * 0.7, -0.7 + fy * 0.7],
      radius: 1.1,
      label: "$\\theta$",
    },
    albl(
      [1.6, 2.2],
      "$W = Fs\\cos\\theta$ — only the $F\\cos\\theta$ component does work",
    ),
  ];
  return geo({
    view: { x: [-5, 6], y: [-2.2, 3.4] },
    elements: els,
    caption:
      opts?.caption ??
      "Work done depends on the force component parallel to the displacement: $W = Fs\\cos\\theta$.",
  });
}

/** Energy-flow diagram: input splits into useful output and wasted energy. */
export function efficiencyFigure(opts?: {
  inputLabel?: string;
  usefulLabel?: string;
  wastedLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // device box
    {
      t: "polygon",
      points: [
        [-0.9, -0.8],
        [0.9, -0.8],
        [0.9, 0.8],
        [-0.9, 0.8],
      ],
      fill: "url(#g-amber)",
      label: "device",
    },
    // input arrow (left)
    { t: "segment", from: [-4.4, 0], to: [-1.1, 0], arrow: true },
    albl([-3.4, 0.6], opts?.inputLabel ?? "$E_{in}$"),
    // useful output (right, upper)
    { t: "segment", from: [1.1, 0.45], to: [4.4, 0.45], arrow: true },
    albl([3.0, 0.9], opts?.usefulLabel ?? "$E_{useful}$"),
    // wasted output (right, lower, dashed)
    {
      t: "segment",
      from: [1.1, -0.45],
      to: [4.4, -0.45],
      arrow: true,
      dashed: true,
    },
    albl([3.0, -0.1], opts?.wastedLabel ?? "$E_{wasted}$ (heat/sound)"),
    albl(
      [0, 2.0],
      "$\\eta = \\frac{E_{useful}}{E_{in}} \\times 100\\% < 100\\%$",
    ),
  ];
  return geo({
    view: { x: [-5.2, 5.2], y: [-1.8, 3] },
    elements: els,
    caption:
      opts?.caption ??
      "Efficiency: useful output is always less than total input — the rest is dissipated.",
  });
}

/** SHM energy exchange: KE and PE vs time over one period (constant total). */
export function shmEnergyGraph(opts?: {
  amplitude?: number;
  period?: number;
  caption?: string;
}): DiagramSpecInput {
  const A = opts?.amplitude ?? 1;
  const T = opts?.period ?? 2;
  const E = A * A; // arbitrary units, total = A²
  const ke: [number, number][] = [];
  const pe: [number, number][] = [];
  for (let i = 0; i <= 200; i++) {
    const t = (T * i) / 200;
    const ph = (2 * Math.PI * t) / T;
    ke.push([t, (E / 2) * (1 + Math.cos(2 * ph))]);
    pe.push([t, (E / 2) * (1 - Math.cos(2 * ph))]);
  }
  return graphFigure({
    x: [0, T],
    y: [0, E + 0.15],
    grid: true,
    axes: true,
    series: [
      { kind: "points", points: ke, color: "#2563eb", label: "$E_k$" },
      { kind: "points", points: pe, color: "#dc2626", label: "$E_p$" },
      {
        kind: "points",
        points: [
          [0, E],
          [T, E],
        ],
        color: "#16a34a",
        label: "$E_{total} = \\frac12 kA^2$",
      },
    ],
    points: [
      { at: [T / 4, E], label: "max KE" },
      { at: [(3 * T) / 4, E], label: "max PE" },
    ],
    caption:
      opts?.caption ??
      "SHM energy: $E_k = \\frac12 kA^2\\cos^2\\omega t$ and $E_p = \\frac12 kA^2\\sin^2\\omega t$ sum to a constant.",
  });
}

// ---------------------------------------------------------------------------
// Density, pressure and fluids (9702 topic 5 continuation)
// ---------------------------------------------------------------------------

/** Object floating partially submerged: upthrust up, weight down. */
export function buoyancyFigure(opts?: {
  fractionSubmerged?: number; // 0..1, default 0.6
  caption?: string;
}): DiagramSpecInput {
  const f = opts?.fractionSubmerged ?? 0.6;
  // water surface at y = 0; block of total height 3 with fraction f below it
  const totalH = 3.0;
  const bottom = -f * totalH; // submerged depth
  const top = bottom + totalH; // may be above 0
  const waterBottom = bottom - 0.8;
  const els: GeoElement[] = [
    // water body
    {
      t: "polygon",
      points: [
        [-4.5, waterBottom],
        [4.5, waterBottom],
        [4.5, 0],
        [-4.5, 0],
      ],
      fill: "#bfdbfe",
    },
    // water surface line
    {
      t: "line",
      through: [
        [-4.5, 0],
        [4.5, 0],
      ],
    },
    albl([-4.0, -0.7], "fluid $\\rho_f$"),
    // floating object
    {
      t: "polygon",
      points: [
        [-1.1, bottom],
        [1.1, bottom],
        [1.1, top],
        [-1.1, top],
      ],
      fill: "url(#g-amber)",
      label: "object $\\rho_o$",
    },
    // submerged volume bracket (dashed)
    { t: "segment", from: [-1.5, 0], to: [-1.5, bottom], dashed: true },
    albl([-2.2, bottom / 2], "$V_{sub}$"),
    // upthrust (up arrow inside submerged part)
    {
      t: "segment",
      from: [-0.6, bottom * 0.5],
      to: [-0.6, bottom * 0.5 + 1.4],
      arrow: true,
    },
    albl([-0.6, bottom * 0.5 + 1.8], "$U$"),
    // weight (down arrow through object centre)
    {
      t: "segment",
      from: [0.6, top - 0.4],
      to: [0.6, bottom + 0.4],
      arrow: true,
    },
    albl([0.6, bottom + 0.9], "$W = mg$"),
    albl(
      [0, waterBottom - 0.5],
      "fraction submerged $= \\rho_o/\\rho_f = " + f.toFixed(2),
    ),
    albl([0, top + 0.7], "$U = \\rho_f V_{sub} g$ balances $W$ when floating"),
  ];
  return geo({
    view: { x: [-5, 5], y: [waterBottom - 1.2, top + 1.4] },
    elements: els,
    caption:
      opts?.caption ??
      "Archimedes' principle: upthrust equals the weight of displaced fluid.",
  });
}

/** Hydraulic press / Pascal's principle: small piston → large piston. */
export function hydraulicPressFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // U-shaped vessel outline
    {
      t: "polygon",
      points: [
        [-4.5, -1.4],
        [-4.5, 2.2],
        [-1.6, 2.2],
        [-1.6, 0.4],
        [1.6, 0.4],
        [1.6, 2.2],
        [4.5, 2.2],
        [4.5, -1.4],
      ],
      fill: "#bfdbfe",
    },
    // fluid surface in each arm
    {
      t: "line",
      through: [
        [-4.0, 0.2],
        [-2.1, 0.2],
      ],
    },
    {
      t: "line",
      through: [
        [2.1, 0.2],
        [4.0, 0.2],
      ],
    },
    // small piston (left, narrow)
    {
      t: "polygon",
      points: [
        [-3.9, 0.2],
        [-2.2, 0.2],
        [-2.2, 1.4],
        [-3.9, 1.4],
      ],
      fill: "url(#g-slate)",
      label: "small piston $A_1$",
    },
    // force on small piston (down arrow)
    { t: "segment", from: [-3.0, 2.6], to: [-3.0, 1.5], arrow: true },
    albl([-3.0, 3.0], "$F_1$"),
    // large piston (right, wide)
    {
      t: "polygon",
      points: [
        [2.1, 0.2],
        [3.9, 0.2],
        [3.9, 1.4],
        [2.1, 1.4],
      ],
      fill: "url(#g-slate)",
      label: "large piston $A_2$",
    },
    // load on large piston
    { t: "segment", from: [3.0, 2.6], to: [3.0, 1.5], arrow: true },
    albl([3.0, 3.0], "load"),
    // pressure arrows through fluid
    { t: "segment", from: [-3.0, -0.6], to: [-3.0, -1.2], arrow: true },
    { t: "segment", from: [3.0, -0.6], to: [3.0, -1.2], arrow: true },
    albl(
      [0, -1.7],
      "$P = F_1/A_1 = F_2/A_2$ — pressure transmitted equally (Pascal)",
    ),
  ];
  return geo({
    view: { x: [-5.2, 5.2], y: [-2.2, 3.6] },
    elements: els,
    caption:
      opts?.caption ??
      "Hydraulic system: equal pressure on both pistons means $F_2 = F_1 (A_2/A_1)$.",
  });
}

// ---------------------------------------------------------------------------
// Thermal physics (9702 topic 17)
// ---------------------------------------------------------------------------

/** Gas container: particles moving randomly, colliding elastically with walls. */
export function gasContainerFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // container walls
    {
      t: "polygon",
      points: [
        [-3.2, -2.2],
        [-3.2, 2.2],
        [3.2, 2.2],
        [3.2, -2.2],
      ],
      dashed: true,
    },
    albl([-2.6, 2.6], "container $V$"),
    // particles
    { t: "circle", center: [-1.8, 1.2], r: 0.22, fill: "url(#g-blue)" },
    { t: "circle", center: [0.4, -1.4], r: 0.22, fill: "url(#g-amber)" },
    { t: "circle", center: [2.0, 0.9], r: 0.22, fill: "url(#g-green)" },
    { t: "circle", center: [-0.6, 0.2], r: 0.22, fill: "url(#g-rose)" },
    { t: "circle", center: [1.2, -0.4], r: 0.22, fill: "url(#g-violet)" },
    // velocity arrows
    { t: "segment", from: [-1.8, 1.2], to: [-0.6, 1.9], arrow: true },
    { t: "segment", from: [0.4, -1.4], to: [1.5, -0.8], arrow: true },
    { t: "segment", from: [2.0, 0.9], to: [2.9, 0.2], arrow: true },
    // wall collision arrows (pressure)
    { t: "segment", from: [3.2, 1.6], to: [2.6, 1.9], arrow: true },
    { t: "segment", from: [-3.2, -0.4], to: [-2.6, -0.7], arrow: true },
    albl(
      [0, -3.0],
      "random motion, elastic collisions → pressure $P$; $T$ sets average KE",
    ),
  ];
  return geo({
    view: { x: [-4.2, 4.2], y: [-3.6, 3.4] },
    elements: els,
    caption:
      opts?.caption ??
      "Kinetic theory: gas particles move randomly and collide elastically; pressure comes from wall collisions.",
  });
}

/** Three-panel heat transfer: conduction, convection, radiation. */
export function heatTransferFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const els: GeoElement[] = [
    // --- conduction panel (left): hot block → rod → cold block
    {
      t: "polygon",
      points: [
        [-6.4, 1.4],
        [-5.2, 1.4],
        [-5.2, 2.6],
        [-6.4, 2.6],
      ],
      fill: "url(#g-rose)",
      label: "hot",
    },
    {
      t: "polygon",
      points: [
        [-3.6, 1.4],
        [-2.4, 1.4],
        [-2.4, 2.6],
        [-3.6, 2.6],
      ],
      fill: "url(#g-cyan)",
      label: "cold",
    },
    { t: "segment", from: [-5.2, 2.0], to: [-3.6, 2.0], arrow: true },
    albl([-4.4, 2.4], "conduction"),
    albl([-4.4, 1.1], "solids/metals"),
    // --- convection panel (middle): pot with rising arrows
    {
      t: "polygon",
      points: [
        [-1.0, -2.6],
        [-1.0, 0.4],
        [0.2, 0.4],
        [0.2, -2.6],
      ],
      fill: "#bfdbfe",
    },
    { t: "segment", from: [-0.4, -2.6], to: [0.0, -3.0], arrow: true },
    { t: "segment", from: [-0.4, -2.0], to: [-0.8, -1.2], arrow: true },
    { t: "segment", from: [0.0, -1.6], to: [0.0, -0.6], arrow: true },
    albl([-0.4, -3.4], "convection"),
    albl([-0.4, 0.9], "fluids only"),
    // --- radiation panel (right): source + waves
    {
      t: "polygon",
      points: [
        [2.6, 1.4],
        [3.4, 1.4],
        [3.4, 2.2],
        [2.6, 2.2],
      ],
      fill: "url(#g-amber)",
      label: "hot",
    },
    {
      t: "curve",
      points: [
        [4.0, 1.8],
        [4.8, 1.2],
        [5.6, 1.8],
        [6.4, 1.2],
      ],
      smooth: true,
      arrow: true,
    },
    albl([5.2, 2.4], "radiation"),
    albl([5.2, 1.0], "vacuum OK"),
    albl([-4.4, -3.6], "particle collisions (needs material)"),
    albl([5.2, -3.6], "EM waves (no medium)"),
  ];
  return geo({
    view: { x: [-7.4, 7.4], y: [-4.4, 3.4] },
    elements: els,
    caption:
      opts?.caption ??
      "Conduction (collisions in solids), convection (bulk fluid flow), radiation (electromagnetic waves).",
  });
}

/** Rectangular p–V cycle: clockwise = net work out (heat engine). */
export function pvCycleFigure(opts?: { caption?: string }): DiagramSpecInput {
  const els: GeoElement[] = [
    // axes
    { t: "segment", from: [0, 0], to: [10, 0], arrow: true },
    { t: "segment", from: [0, 0], to: [0, 8], arrow: true },
    albl([10, -0.6], "$V$"),
    albl([-0.7, 8], "$p$"),
    // Clockwise (math orientation, y up): up the left isochore, right along the
    // high-pressure isobar (expansion), down the right isochore, left along the
    // low-pressure isobar (compression). Net work = enclosed area > 0.
    { t: "segment", from: [2, 2], to: [2, 5], arrow: true },
    { t: "segment", from: [2, 5], to: [8, 5], arrow: true },
    { t: "segment", from: [8, 5], to: [8, 2], arrow: true },
    { t: "segment", from: [8, 2], to: [2, 2], arrow: true },
    albl([5, 4], "$W_{net} = $ area"),
    albl([5, 5.7], "expand at high $p$ ($W>0$)"),
    albl([5, 1.3], "compress at low $p$ ($W<0$)"),
    albl([8.6, 3.5], "isochoric"),
    albl([1.4, 3.5], "isochoric"),
    albl([5, -1.4], "clockwise ⇒ net work done BY gas"),
  ];
  return geo({
    view: { x: [-1.6, 11], y: [-2.6, 9] },
    elements: els,
    caption:
      opts?.caption ??
      "Clockwise p–V cycle: net work equals the enclosed area — a heat engine.",
  });
}

/** Thin-film interference: reflections from front/back surfaces interfere. */
export function thinFilmFigure(opts?: { caption?: string }): DiagramSpecInput {
  const els: GeoElement[] = [
    // film surfaces
    { t: "segment", from: [-4, 0], to: [4, 0] },
    { t: "segment", from: [-4, 1.2], to: [4, 1.2] },
    albl([3.7, 0.6], "soap film"),
    // incident ray
    { t: "segment", from: [-3.4, 3.4], to: [-1, 0], arrow: true },
    albl([-3.0, 3.0], "incident ray"),
    // first reflection (phase change pi)
    { t: "segment", from: [-1, 0], to: [-2.4, 2.6], arrow: true },
    albl([-2.7, 1.1], "reflection 1 ($\pi$ phase change)", [0.2, 0]),
    // refracted path down to back surface
    { t: "segment", from: [-1, 0], to: [0.4, 1.2] },
    // reflection at back surface, then emergence through top surface
    { t: "segment", from: [0.4, 1.2], to: [-0.4, 0] },
    { t: "segment", from: [-0.4, 0], to: [-1.8, 2.8], arrow: true },
    albl([-2.1, 1.6], "reflection 2 → emergent ray", [0.3, 0]),
    albl([1.4, 2.7], "two reflected rays interfere → coloured bands"),
  ];
  return geo({
    view: { x: [-5, 5], y: [-1.2, 4.2] },
    elements: els,
    caption:
      opts?.caption ??
      "Thin-film interference: reflections from the two surfaces interfere — soap films show colours.",
  });
}
