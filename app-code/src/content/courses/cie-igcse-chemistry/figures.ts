import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE IGCSE Chemistry (0654).
 *
 * Built on the explainer diagram kinds:
 *  - `labeled`   — apparatus and particle diagrams (SVG primitives + labels)
 *  - `geometry`  - graphs and energy-level diagrams (math coords, y up)
 *  - `table` / `process` / `graph` — re-exported table/process factories plus
 *    a local `graphFigure` wrapper
 *
 * Labeled-kind label text is plain text — use unicode subscripts (H₂O, CO₂,
 * Al₂O₃) rather than $...$ LaTeX. Geometry label text may use $...$ LaTeX.
 */
export {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";
import { processFigure } from "../cie-igcse-accounting/figures.ts";
export { graphFigure } from "../cie-igcse-maths/figures.ts";

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type Shape = LabeledSpec["shapes"][number];
export type ChemLabel = LabeledSpec["labels"][number];
export type ChemShape = Shape;
type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];

// ---------------------------------------------------------------------------
// Palette + low-level shape builders (for custom labeled figures in lessons)
// ---------------------------------------------------------------------------

export const CHEM_FILL = {
  blue: "url(#g-blue)",
  green: "url(#g-green)",
  amber: "url(#g-amber)",
  rose: "url(#g-rose)",
  violet: "url(#g-violet)",
  slate: "url(#g-slate)",
  cyan: "url(#g-cyan)",
  lime: "url(#g-lime)",
} as const;

export const INK = "#334155";

export function sRect(
  x: number,
  y: number,
  w: number,
  h: number,
  opts: {
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    rx?: number;
    opacity?: number;
    rotate?: number;
  } = {},
): Shape {
  const s: Shape = { t: "rect", x, y, w, h };
  if (opts.fill !== undefined) (s as { fill?: string }).fill = opts.fill;
  if (opts.stroke !== undefined)
    (s as { stroke?: string }).stroke = opts.stroke;
  if (opts.strokeWidth !== undefined)
    (s as { strokeWidth?: number }).strokeWidth = opts.strokeWidth;
  if (opts.rx !== undefined) (s as { rx?: number }).rx = opts.rx;
  if (opts.opacity !== undefined)
    (s as { opacity?: number }).opacity = opts.opacity;
  if (opts.rotate !== undefined)
    (s as { rotate?: number }).rotate = opts.rotate;
  return s;
}

export function sCircle(
  cx: number,
  cy: number,
  r: number,
  opts: {
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    opacity?: number;
  } = {},
): Shape {
  const s: Shape = { t: "circle", cx, cy, r };
  if (opts.fill !== undefined) (s as { fill?: string }).fill = opts.fill;
  if (opts.stroke !== undefined)
    (s as { stroke?: string }).stroke = opts.stroke;
  if (opts.strokeWidth !== undefined)
    (s as { strokeWidth?: number }).strokeWidth = opts.strokeWidth;
  if (opts.opacity !== undefined)
    (s as { opacity?: number }).opacity = opts.opacity;
  return s;
}

export function sEllipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  opts: {
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    opacity?: number;
    rotate?: number;
  } = {},
): Shape {
  const s: Shape = { t: "ellipse", cx, cy, rx, ry };
  if (opts.fill !== undefined) (s as { fill?: string }).fill = opts.fill;
  if (opts.stroke !== undefined)
    (s as { stroke?: string }).stroke = opts.stroke;
  if (opts.strokeWidth !== undefined)
    (s as { strokeWidth?: number }).strokeWidth = opts.strokeWidth;
  if (opts.opacity !== undefined)
    (s as { opacity?: number }).opacity = opts.opacity;
  if (opts.rotate !== undefined)
    (s as { rotate?: number }).rotate = opts.rotate;
  return s;
}

export function sLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  opts: { stroke?: string; strokeWidth?: number; dashed?: boolean } = {},
): Shape {
  const s: Shape = { t: "line", x1, y1, x2, y2 };
  if (opts.stroke !== undefined)
    (s as { stroke?: string }).stroke = opts.stroke;
  if (opts.strokeWidth !== undefined)
    (s as { strokeWidth?: number }).strokeWidth = opts.strokeWidth;
  if (opts.dashed !== undefined)
    (s as { dashed?: boolean }).dashed = opts.dashed;
  return s;
}

export function sPath(
  d: string,
  opts: {
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    opacity?: number;
  } = {},
): Shape {
  const s: Shape = { t: "path", d };
  if (opts.fill !== undefined) (s as { fill?: string }).fill = opts.fill;
  if (opts.stroke !== undefined)
    (s as { stroke?: string }).stroke = opts.stroke;
  if (opts.strokeWidth !== undefined)
    (s as { strokeWidth?: number }).strokeWidth = opts.strokeWidth;
  if (opts.opacity !== undefined)
    (s as { opacity?: number }).opacity = opts.opacity;
  return s;
}

/** Generic labeled figure — the workhorse for custom chemistry diagrams. */
export function labeledFigure(opts: {
  width: number;
  height: number;
  shapes: Shape[];
  labels?: ChemLabel[];
  caption?: string;
}): DiagramSpecInput {
  return {
    kind: "labeled",
    view: { width: opts.width, height: opts.height },
    shapes: opts.shapes,
    labels: opts.labels ?? [],
    caption: opts.caption,
  };
}

// ---------------------------------------------------------------------------
// Particle-model figures
// ---------------------------------------------------------------------------

export type ChemParticle = { x: number; y: number; r?: number; fill?: string };

export function particleShape(p: ChemParticle): Shape {
  return sCircle(p.x, p.y, p.r ?? 9, {
    fill: p.fill ?? CHEM_FILL.blue,
    stroke: "#1d4ed8",
    strokeWidth: 1.5,
  });
}

/** Open container (beaker-like box) for particle diagrams. */
export function containerShape(
  x: number,
  y: number,
  w: number,
  h: number,
): Shape[] {
  return [
    sRect(x, y, w, h, { fill: "#f8fafc", stroke: INK, strokeWidth: 3 }),
    sLine(x, y, x, y - 12, { stroke: INK, strokeWidth: 3 }),
    sLine(x + w, y, x + w, y - 12, { stroke: INK, strokeWidth: 3 }),
  ];
}

/**
 * Generic particle box: container + particles + leader labels.
 * `particles` use absolute figure coordinates.
 */
export function particleFigure(opts: {
  width?: number;
  height?: number;
  container?: { x: number; y: number; w: number; h: number };
  particles: ChemParticle[];
  extraShapes?: Shape[];
  labels?: ChemLabel[];
  caption?: string;
}): DiagramSpecInput {
  const w = opts.width ?? 320;
  const h = opts.height ?? 220;
  const box = opts.container ?? { x: 30, y: 30, w: w - 60, h: h - 70 };
  const shapes: Shape[] = [...containerShape(box.x, box.y, box.w, box.h)];
  if (opts.extraShapes) shapes.push(...opts.extraShapes);
  for (const p of opts.particles) shapes.push(particleShape(p));
  return labeledFigure({
    width: w,
    height: h,
    shapes,
    labels: opts.labels ?? [],
    caption: opts.caption,
  });
}

/** Deterministic pseudo-random helper for particle layouts. */
function prand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Three containers side by side showing the particle arrangement in the
 * solid, liquid and gas states. The classic "states of matter" figure.
 */
export function particleStatesFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 620;
  const H = 240;
  const boxY = 30;
  const boxH = 150;
  const boxW = 170;
  const origins = [25, 225, 425];
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];

  origins.forEach((ox, si) => {
    shapes.push(...containerShape(ox, boxY, boxW, boxH));
    const innerX = ox + 14;
    const innerW = boxW - 28;
    const innerY = boxY + 14;
    const innerH = boxH - 28;
    if (si === 0) {
      // Solid: regular grid, vibrate in place.
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          shapes.push(
            sCircle(
              innerX + 12 + (c * (innerW - 24)) / 3,
              innerY + 12 + (r * (innerH - 24)) / 2,
              10,
              {
                fill: CHEM_FILL.blue,
                stroke: "#1d4ed8",
                strokeWidth: 1.5,
              },
            ),
          );
        }
      }
    } else if (si === 1) {
      // Liquid: close but disordered, settled at the bottom.
      const pts: [number, number][] = [
        [0.12, 0.62],
        [0.32, 0.55],
        [0.52, 0.66],
        [0.72, 0.58],
        [0.88, 0.66],
        [0.2, 0.78],
        [0.45, 0.8],
        [0.68, 0.78],
        [0.85, 0.82],
        [0.3, 0.92],
        [0.6, 0.93],
      ];
      for (const [fx, fy] of pts) {
        shapes.push(
          sCircle(innerX + fx * innerW, innerY + fy * innerH, 10, {
            fill: CHEM_FILL.blue,
            stroke: "#1d4ed8",
            strokeWidth: 1.5,
          }),
        );
      }
    } else {
      // Gas: far apart, random positions.
      for (let i = 0; i < 9; i++) {
        const fx = 0.1 + prand(i * 3 + 1) * 0.8;
        const fy = 0.08 + prand(i * 5 + 2) * 0.84;
        shapes.push(
          sCircle(innerX + fx * innerW, innerY + fy * innerH, 8, {
            fill: CHEM_FILL.blue,
            stroke: "#1d4ed8",
            strokeWidth: 1.5,
          }),
        );
      }
    }
    labels.push({
      text: ["Solid", "Liquid", "Gas"][si],
      at: [ox + boxW / 2, boxY + boxH + 18],
      anchor: "middle",
    });
  });

  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Particle arrangement: solid = regular and fixed, liquid = close but disordered, gas = far apart and random.",
  });
}

/**
 * Diffusion figure: dense particles on the left spreading into empty space
 * on the right, with a direction arrow.
 */
export function diffusionFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 520;
  const H = 210;
  const box = { x: 30, y: 30, w: W - 60, h: 130 };
  const shapes: Shape[] = [...containerShape(box.x, box.y, box.w, box.h)];
  // Dense cluster left, sparse right.
  for (let i = 0; i < 26; i++) {
    const fx = prand(i * 7 + 3);
    const fy = prand(i * 11 + 5);
    const x = box.x + 14 + fx * box.w * (i < 16 ? 0.34 : 0.9);
    const y = box.y + 14 + fy * (box.h - 28);
    shapes.push(particleShape({ x, y, r: 8 }));
  }
  // direction arrow (dashed line with arrowhead drawn as path)
  const ay = box.y + box.h / 2;
  shapes.push(
    sLine(box.x + box.w * 0.42, ay, box.x + box.w * 0.8, ay, {
      stroke: INK,
      strokeWidth: 2.5,
      dashed: true,
    }),
  );
  shapes.push(
    sPath(`M ${box.x + box.w * 0.8} ${ay} l -10 -5 v 10 z`, { fill: INK }),
  );
  const labels: ChemLabel[] = [
    {
      text: "high concentration",
      at: [box.x + box.w * 0.2, box.y - 10],
      anchor: "middle",
    },
    {
      text: "low concentration",
      at: [box.x + box.w * 0.85, box.y - 10],
      anchor: "middle",
    },
    {
      text: "net movement of particles",
      at: [box.x + box.w * 0.62, ay + 20],
      anchor: "middle",
    },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Diffusion: particles move from high to low concentration by random motion.",
  });
}

// ---------------------------------------------------------------------------
// Atomic structure
// ---------------------------------------------------------------------------

/**
 * Bohr-model atom: nucleus + electron shells with electrons placed evenly.
 * `symbol` is the element symbol shown in the nucleus.
 */
export function bohrFigure(opts: {
  symbol?: string;
  /** Electrons per shell, innermost first, e.g. [2, 8, 1] for Na. */
  shells: number[];
  caption?: string;
}): DiagramSpecInput {
  const W = 300;
  const H = 240;
  const cx = W / 2;
  const cy = H / 2 + 6;
  const maxShell = 34 + opts.shells.length * 26;
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];
  // shells (outermost first drawn first so inner labels stay on top)
  for (let i = opts.shells.length - 1; i >= 0; i--) {
    const r = 30 + i * 26;
    shapes.push(
      sCircle(cx, cy, r, { fill: "none", stroke: "#94a3b8", strokeWidth: 1.5 }),
    );
  }
  // electrons
  opts.shells.forEach((n, i) => {
    const r = 30 + i * 26;
    for (let e = 0; e < n; e++) {
      const ang = -Math.PI / 2 + (e / n) * 2 * Math.PI;
      shapes.push(
        sCircle(cx + r * Math.cos(ang), cy + r * Math.sin(ang), 5, {
          fill: CHEM_FILL.cyan,
          stroke: "#0e7490",
          strokeWidth: 1,
        }),
      );
    }
  });
  // nucleus
  shapes.push(
    sCircle(cx, cy, 20, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 2,
    }),
  );
  labels.push({ text: opts.symbol ?? "X", at: [cx, cy], anchor: "middle" });
  labels.push({
    text: "nucleus",
    at: [cx + maxShell * 0.7, cy - maxShell * 0.7],
    target: [cx + 20, cy - 14],
  });
  labels.push({
    text: "electron shells",
    at: [cx - maxShell - 30, cy - 20],
    target: [cx - 30 - 20, cy - 10],
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts.caption ??
      "Electrons occupy shells around the nucleus — 2 in the first shell, up to 8 in the rest.",
  });
}

// ---------------------------------------------------------------------------
// Bonding / structures
// ---------------------------------------------------------------------------

/**
 * Ionic lattice (NaCl-type): checkerboard of cations and anions.
 */
export function ionicLatticeFigure(opts?: {
  rows?: number;
  cols?: number;
  cation?: string;
  anion?: string;
  caption?: string;
}): DiagramSpecInput {
  const rows = opts?.rows ?? 3;
  const cols = opts?.cols ?? 4;
  const cell = 44;
  const ox = 50;
  const oy = 40;
  const W = ox * 2 + cols * cell;
  const H = oy * 2 + rows * cell + 30;
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = ox + c * cell + cell / 2;
      const cy = oy + r * cell + cell / 2;
      const isCation = (r + c) % 2 === 0;
      shapes.push(
        sCircle(cx, cy, 17, {
          fill: isCation ? CHEM_FILL.blue : CHEM_FILL.green,
          stroke: isCation ? "#1d4ed8" : "#15803d",
          strokeWidth: 1.5,
        }),
      );
    }
  }
  // legend labels pointing at corner ions
  labels.push({
    text: opts?.cation ?? "Na⁺ (cation)",
    at: [ox + cell / 2 + 30, oy + cell / 2 - 24],
    target: [ox + cell / 2, oy + cell / 2],
  });
  labels.push({
    text: opts?.anion ?? "Cl⁻ (anion)",
    at: [ox + cell * 1.5 + cell / 2 + 30, oy + cell / 2 + 30],
    target: [ox + cell * 1.5 + cell / 2, oy + cell / 2],
  });
  labels.push({
    text: "Ions in a giant lattice — strong electrostatic attraction in all directions.",
    at: [W / 2, H - 8],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Ionic compound: a giant lattice of oppositely charged ions.",
  });
}

/**
 * Ball-and-stick molecule: atoms as labelled circles joined by sticks.
 * `atoms[i]` may carry `label` (element symbol) and `fill`.
 */
export function ballStickFigure(opts: {
  atoms: { x: number; y: number; label?: string; fill?: string; r?: number }[];
  bonds?: [number, number][];
  labels?: ChemLabel[];
  width?: number;
  height?: number;
  caption?: string;
}): DiagramSpecInput {
  const W = opts.width ?? 320;
  const H = opts.height ?? 240;
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [...(opts.labels ?? [])];
  for (const [a, b] of opts.bonds ?? []) {
    const A = opts.atoms[a];
    const B = opts.atoms[b];
    shapes.push(
      sLine(A.x, A.y, B.x, B.y, { stroke: "#64748b", strokeWidth: 4 }),
    );
  }
  for (const a of opts.atoms) {
    const r = a.r ?? 17;
    shapes.push(
      sCircle(a.x, a.y, r, {
        fill: a.fill ?? CHEM_FILL.violet,
        stroke: "#6d28d9",
        strokeWidth: 1.5,
      }),
    );
    if (a.label)
      labels.push({ text: a.label, at: [a.x, a.y], anchor: "middle" });
  }
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption: opts.caption,
  });
}

/**
 * Metallic bonding: lattice of positive metal ions surrounded by a sea of
 * delocalised electrons.
 */
export function metallicFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 380;
  const H = 250;
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];
  // delocalised electrons scattered between ions
  const electrons: [number, number][] = [
    [60, 60],
    [120, 40],
    [200, 55],
    [280, 45],
    [330, 90],
    [50, 130],
    [150, 120],
    [240, 135],
    [320, 150],
    [80, 200],
    [170, 195],
    [260, 205],
    [340, 195],
    [110, 90],
    [220, 100],
    [300, 115],
  ];
  for (const [x, y] of electrons) {
    shapes.push(
      sCircle(x, y, 5, { fill: "#22d3ee", stroke: "#0e7490", strokeWidth: 1 }),
    );
  }
  // positive ion lattice (3×3 offset)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const x = 55 + c * 90 + (r % 2) * 45;
      const y = 55 + r * 75;
      shapes.push(
        sCircle(x, y, 19, {
          fill: CHEM_FILL.rose,
          stroke: "#be123c",
          strokeWidth: 1.5,
        }),
      );
      labels.push({ text: "+", at: [x, y], anchor: "middle" });
    }
  }
  labels.push({ text: "positive metal ions", at: [40, 40], target: [75, 60] });
  labels.push({
    text: "sea of delocalised electrons",
    at: [300, 225],
    target: [250, 200],
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Metallic bonding: ions in a lattice held by attraction to delocalised electrons — explains conductivity and malleability.",
  });
}

/** Diamond structure: each carbon bonded to four others (tetrahedral). */
export function diamondFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 250;
  const atoms = [
    { x: 170, y: 125, label: "C" },
    { x: 170, y: 45, label: "C" },
    { x: 85, y: 165, label: "C" },
    { x: 255, y: 165, label: "C" },
    { x: 170, y: 205, label: "C" },
  ];
  return ballStickFigure({
    atoms: atoms.map((a) => ({ ...a, fill: CHEM_FILL.slate })),
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
    width: W,
    height: H,
    labels: [
      {
        text: "each C bonded to 4 others — giant covalent lattice",
        at: [170, 232],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Diamond: strong covalent bonds in all directions → very hard, high melting point, does not conduct.",
  });
}

/** Graphite structure: hexagonal layers of carbon with weak forces between. */
export function graphiteFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 380;
  const H = 240;
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];
  const hex = (cx: number, cy: number, r: number, dashed = false) => {
    const pts: [number, number][] = [];
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 6 + (i * Math.PI) / 3;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i <= 6; i++) d += ` L ${pts[i % 6][0]} ${pts[i % 6][1]}`;
    shapes.push(
      sPath(d, {
        fill: "none",
        stroke: dashed ? "#94a3b8" : INK,
        strokeWidth: 2,
      }),
    );
    for (const [x, y] of pts) {
      shapes.push(
        sCircle(x, y, 8, {
          fill: CHEM_FILL.slate,
          stroke: "#475569",
          strokeWidth: 1,
        }),
      );
    }
  };
  hex(120, 90, 55);
  hex(260, 90, 55);
  hex(190, 165, 55, true);
  labels.push({
    text: "hexagonal layers of C atoms",
    at: [190, 225],
    anchor: "middle",
  });
  labels.push({
    text: "weak forces between layers → soft, slippery",
    at: [350, 60],
    target: [280, 80],
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Graphite: strong bonding within layers, weak forces between → conducts electricity along the layers.",
  });
}

// ---------------------------------------------------------------------------
// Graphs (geometry kind — math coords, y up)
// ---------------------------------------------------------------------------

/**
 * Generic axis plot on the geometry kind: x/y axes through origin, optional
 * grid, one or more polylines/smooth curves, plus free labels.
 */
export function xyFigure(opts: {
  view: { x: [number, number]; y: [number, number] };
  grid?: boolean;
  axes?: boolean;
  curves?: {
    points: Vec[];
    smooth?: boolean;
    dashed?: boolean;
    label?: string;
  }[];
  elements?: GeoElement[];
  caption?: string;
}): DiagramSpecInput {
  const elements: GeoElement[] = [];
  for (const c of opts.curves ?? []) {
    elements.push({
      t: "curve",
      points: c.points,
      smooth: c.smooth,
      dashed: c.dashed,
      label: c.label,
    });
  }
  if (opts.elements) elements.push(...opts.elements);
  return {
    kind: "geometry",
    view: opts.view,
    grid: opts.grid ?? true,
    axes: opts.axes ?? true,
    elements,
    caption: opts.caption,
  };
}

function axisLabel(at: Vec, text: string, offset: Vec = [0, 0.4]): GeoElement {
  return { t: "label", at, text, offset };
}

/** Boyle's law: P vs V hyperbola at constant temperature. */
export function boyleFigure(opts?: {
  pMax?: number;
  vMax?: number;
  caption?: string;
}): DiagramSpecInput {
  const pMax = opts?.pMax ?? 10;
  const vMax = opts?.vMax ?? 10;
  const pts: Vec[] = [];
  for (let v = 1; v <= vMax; v += 0.5) {
    pts.push([v, Math.min(pMax, (pMax * 2) / v)]);
  }
  return xyFigure({
    view: { x: [-0.5, vMax + 1.5], y: [-0.5, pMax + 1.5] },
    curves: [{ points: pts, smooth: true }],
    elements: [
      axisLabel([vMax / 2, -1.2], "volume / cm³"),
      axisLabel([-0.9, pMax + 0.8], "pressure / kPa"),
      axisLabel([vMax * 0.55, pMax * 0.9], "P ∝ 1/V"),
    ],
    caption:
      opts?.caption ??
      "Boyle's law: at constant temperature, pressure × volume = constant (P₁V₁ = P₂V₂).",
  });
}

/** Charles's law: V vs T(K) straight line through the origin. */
export function charlesFigure(opts?: {
  vMax?: number;
  tMax?: number;
  caption?: string;
}): DiagramSpecInput {
  const tMax = opts?.tMax ?? 600;
  const vMax = opts?.vMax ?? 12;
  return xyFigure({
    view: { x: [-30, tMax + 60], y: [-1, vMax + 2] },
    curves: [
      {
        points: [
          [0, 0],
          [tMax * 0.9, vMax * 0.9],
        ],
        label: "V ∝ T",
      },
    ],
    elements: [
      axisLabel([tMax / 2, -1.4], "temperature / K"),
      axisLabel([-20, vMax + 0.5], "volume / cm³"),
    ],
    caption:
      opts?.caption ??
      `Charles's law: at constant pressure, V/T is constant — V ∝ T (line extrapolates to 0 K at −273 °C).`,
  });
}

/** Pressure–temperature law: P vs T(K) straight line through the origin. */
export function pressureTempFigure(opts?: {
  pMax?: number;
  tMax?: number;
  caption?: string;
}): DiagramSpecInput {
  const tMax = opts?.tMax ?? 600;
  const pMax = opts?.pMax ?? 10;
  return xyFigure({
    view: { x: [-30, tMax + 60], y: [-1, pMax + 2] },
    curves: [
      {
        points: [
          [0, 0],
          [tMax * 0.9, pMax * 0.9],
        ],
        label: "P ∝ T",
      },
    ],
    elements: [
      axisLabel([tMax / 2, -1.4], "temperature / K"),
      axisLabel([-20, pMax + 0.5], "pressure / kPa"),
    ],
    caption:
      opts?.caption ??
      "Pressure–temperature law: at constant volume, P/T is constant — P ∝ T.",
  });
}

/**
 * Heating or cooling curve: temperature vs time with plateaus at the melting
 * and boiling points.
 */
export function tempCurveFigure(opts: {
  direction?: "heat" | "cool";
  /** Melting point °C; omit for sublimes or single transition. */
  mp?: number;
  /** Boiling point °C. */
  bp?: number;
  t0?: number;
  tMax?: number;
  /** State names for the three regions (defaults solid/liquid/gas). */
  states?: [string, string, string];
  caption?: string;
}): DiagramSpecInput {
  const dir = opts.direction ?? "heat";
  const t0 = opts.t0 ?? -10;
  const tMax = opts.tMax ?? 120;
  const mp = opts.mp ?? 0;
  const bp = opts.bp ?? 100;
  const pts: Vec[] =
    dir === "heat"
      ? [
          [0, t0],
          [2, mp],
          [4, mp],
          [6, bp],
          [8, bp],
          [10, tMax],
        ]
      : [
          [0, tMax],
          [2, bp],
          [4, bp],
          [6, mp],
          [8, mp],
          [10, t0],
        ];
  const lo = Math.min(t0, tMax, mp, bp);
  const hi = Math.max(t0, tMax, mp, bp);
  const st = opts.states ?? ["solid", "liquid", "gas"];
  // Region order along the curve: heating runs solid→liquid→gas, cooling reverses.
  const first = dir === "heat" ? st[0] : st[2];
  const mid = st[1];
  const last = dir === "heat" ? st[2] : st[0];
  const yFirst = dir === "heat" ? (t0 + mp) / 2 : (bp + tMax) / 2;
  const yMid = (mp + bp) / 2;
  const yLast = dir === "heat" ? (bp + tMax) / 2 : (t0 + mp) / 2;
  const mpX = dir === "heat" ? 3 : 7;
  const bpX = dir === "heat" ? 7 : 3;
  const labels: GeoElement[] = [
    axisLabel([5, lo - 6], "temperature / °C"),
    axisLabel([10.8, (t0 + tMax) / 2], "time", [0.9, 0]),
    axisLabel([1, yFirst], first),
    axisLabel([5, yMid], mid),
    axisLabel([9, yLast], last),
    axisLabel([mpX, mp + 5], `melting point ${mp}°C`),
    axisLabel([bpX, bp + 5], `boiling point ${bp}°C`),
  ];
  return xyFigure({
    view: { x: [-0.5, 12], y: [lo - 10, hi + 10] },
    curves: [{ points: pts }],
    elements: labels,
    caption:
      opts.caption ??
      (dir === "heat"
        ? "Heating curve: temperature stays constant during each change of state while energy separates the particles."
        : "Cooling curve: temperature stays constant during each change of state while particles lose energy."),
  });
}

/**
 * Titration pH curve. Piecewise-logistic through the equivalence point so
 * pH(xEq) = eqPH exactly; pH(0) ≈ startPH, pH(xMax) ≈ endPH.
 */
export function titrationCurveFigure(opts?: {
  /** pH at start (before titrant). */
  startPH?: number;
  /** pH after excess titrant. */
  endPH?: number;
  /** pH at the equivalence point. */
  eqPH?: number;
  /** Volume at equivalence, cm³. */
  eqV?: number;
  /** Maximum volume on axis, cm³. */
  maxV?: number;
  /** Steepness of the jump (smaller = sharper). */
  steep?: number;
  /** X-axis label, e.g. "volume of NaOH / cm³". */
  xLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const startPH = opts?.startPH ?? 1;
  const endPH = opts?.endPH ?? 13;
  const eqPH = opts?.eqPH ?? 7;
  const eqV = opts?.eqV ?? 25;
  const maxV = opts?.maxV ?? 40;
  const s = opts?.steep ?? 4;
  const sig = (z: number) => 1 / (1 + Math.exp(-z));
  const pts: Vec[] = [];
  for (let v = 0; v <= maxV; v += 1) {
    let ph: number;
    if (v <= eqV) {
      ph = eqPH - (eqPH - startPH) * sig((eqV - v) / s);
    } else {
      ph = eqPH + (endPH - eqPH) * sig((v - eqV) / s);
    }
    pts.push([v, ph]);
  }
  const labels: GeoElement[] = [
    axisLabel([maxV / 2, -1.6], opts?.xLabel ?? "volume of titrant / cm³"),
    axisLabel([-3, 7.5], "pH", [-0.6, 0]),
    axisLabel([eqV, eqPH - 1.6], `equivalence point`),
  ];
  return xyFigure({
    view: { x: [-4, maxV + 4], y: [-2, 15] },
    grid: false,
    curves: [{ points: pts, smooth: true }],
    elements: [
      { t: "segment", from: [eqV, -2], to: [eqV, 15], dashed: true },
      { t: "segment", from: [-4, eqPH], to: [maxV + 4, eqPH], dashed: true },
      ...labels,
    ],
    caption:
      opts?.caption ??
      "Titration curve: pH changes slowly, then jumps steeply at the equivalence point.",
  });
}

// ---------------------------------------------------------------------------
// Energy changes
// ---------------------------------------------------------------------------

/**
 * Reaction energy-profile diagram (energy vs reaction progress).
 * Exothermic by default (products lower than reactants); pass exo:false for
 * endothermic. `catalyst:true` overlays a lower-activation-energy dashed curve.
 */
export function energyProfileFigure(opts?: {
  exo?: boolean;
  catalyst?: boolean;
  /** Labels for the two levels (default Reactants/Products). */
  reactantsLabel?: string;
  productsLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const exo = opts?.exo ?? true;
  const rY = 4;
  const pY = exo ? 1.6 : 6.4;
  const peak = exo ? 6.4 : 7.6;
  const peakCat = exo ? 5.2 : 6.2;
  const pts: Vec[] = [
    [0.4, rY],
    [2, rY + 0.2],
    [3.2, rY + 1.2],
    [4.4, peak - 0.4],
    [5.2, peak],
    [6.4, peak - 0.6],
    [7.6, (peak + pY) / 2],
    [8.8, pY + 0.2],
    [10, pY],
  ];
  const elements: GeoElement[] = [
    // energy level guides
    { t: "segment", from: [0.4, rY], to: [10, rY], dashed: true },
    { t: "segment", from: [0.4, pY], to: [10, pY], dashed: true },
    // activation energy arrow (reactants → peak)
    { t: "segment", from: [1.1, rY], to: [1.1, peak], arrow: true },
    // enthalpy arrow at right
    { t: "segment", from: [9.6, rY], to: [9.6, pY], arrow: true, dashed: true },
    axisLabel([-0.8, 8.2], "energy"),
    axisLabel([10.4, -0.9], "reaction progress", [0, -0.5]),
    axisLabel([0.4, rY + 0.55], opts?.reactantsLabel ?? "Reactants", [-0.3, 0]),
    axisLabel([10, pY - 0.55], opts?.productsLabel ?? "Products", [0.3, 0]),
    axisLabel([5.2, peak + 0.7], "activated complex"),
    axisLabel([1.1, (rY + peak) / 2], "Ea", [-0.5, 0]),
    axisLabel([9.6, (rY + pY) / 2], "ΔH", [0.5, 0]),
  ];
  const curves: {
    points: Vec[];
    smooth?: boolean;
    dashed?: boolean;
    label?: string;
  }[] = [{ points: pts, smooth: true }];
  if (opts?.catalyst) {
    const catPts: Vec[] = [
      [0.4, rY],
      [2, rY + 0.2],
      [3.4, rY + 1.0],
      [4.6, peakCat - 0.3],
      [5.4, peakCat],
      [6.4, peakCat - 0.5],
      [7.6, (peakCat + pY) / 2],
      [8.8, pY + 0.2],
      [10, pY],
    ];
    curves.push({
      points: catPts,
      smooth: true,
      dashed: true,
      label: "with catalyst",
    });
  }
  return {
    kind: "geometry",
    view: { x: [-1.6, 11.6], y: [0, 8.6] },
    grid: false,
    axes: true,
    elements: [
      ...curves.map((c) => ({
        t: "curve" as const,
        points: c.points,
        smooth: c.smooth,
        dashed: c.dashed,
        label: c.label,
      })),
      ...elements,
    ],
    caption:
      opts?.caption ??
      (exo
        ? "Exothermic profile: products are lower in energy than reactants — energy is released to the surroundings (ΔH negative)."
        : "Endothermic profile: products are higher in energy than reactants — energy is absorbed from the surroundings (ΔH positive)."),
  };
}

// ---------------------------------------------------------------------------
// Apparatus figures (labeled kind)
// ---------------------------------------------------------------------------

/** Coffee-cup calorimeter: beaker, lid, thermometer, stirrer. */
export function calorimeterFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 360;
  const H = 270;
  const shapes: Shape[] = [
    // beaker walls
    sRect(80, 70, 200, 160, { fill: "none", stroke: INK, strokeWidth: 3 }),
    // liquid
    sRect(86, 120, 188, 104, { fill: "#bae6fd", opacity: 0.7 }),
    // lid
    sRect(72, 60, 216, 10, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    // thermometer through lid
    sLine(280, 20, 280, 150, { stroke: INK, strokeWidth: 3 }),
    sCircle(280, 158, 9, {
      fill: "#ef4444",
      stroke: "#b91c1c",
      strokeWidth: 1.5,
    }),
    // scale ticks on thermometer
    sLine(274, 60, 280, 60, { stroke: INK, strokeWidth: 1.5 }),
    sLine(274, 90, 280, 90, { stroke: INK, strokeWidth: 1.5 }),
    sLine(274, 120, 280, 120, { stroke: INK, strokeWidth: 1.5 }),
    // stirrer
    sLine(105, 20, 105, 130, { stroke: INK, strokeWidth: 3 }),
    sPath("M 105 130 q 0 30 30 30 q 30 0 30 -30", {
      fill: "none",
      stroke: INK,
      strokeWidth: 3,
    }),
    // stirrer handle knob
    sCircle(105, 16, 7, {
      fill: CHEM_FILL.amber,
      stroke: "#b45309",
      strokeWidth: 1.5,
    }),
    // heat arrow
    sPath("M 180 250 l 0 -22 m -8 14 l 8 -14 l 8 14", {
      fill: "none",
      stroke: "#dc2626",
      strokeWidth: 2.5,
    }),
  ];
  const labels: ChemLabel[] = [
    { text: "thermometer", at: [330, 40], target: [280, 45] },
    { text: "stirrer", at: [60, 60], target: [105, 80] },
    { text: "lid", at: [180, 46], target: [180, 60] },
    { text: "solution", at: [290, 200], target: [270, 190] },
    { text: "heat", at: [180, 258], anchor: "middle" },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Simple calorimeter: measure temperature rise of the solution to find q = mcΔT.",
  });
}

/** Titration apparatus: burette in a clamp above a conical flask. */
export function titrationApparatusFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 380;
  const H = 320;
  const shapes: Shape[] = [
    // retort stand
    sRect(30, 290, 70, 12, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    sLine(65, 40, 65, 290, { stroke: INK, strokeWidth: 4 }),
    // clamp arm + boss gripping burette
    sLine(65, 66, 150, 66, { stroke: INK, strokeWidth: 4 }),
    sCircle(150, 66, 9, {
      fill: CHEM_FILL.amber,
      stroke: "#b45309",
      strokeWidth: 1.5,
    }),
    // burette: graduated tube
    sRect(138, 30, 24, 190, { fill: "#f8fafc", stroke: INK, strokeWidth: 2.5 }),
    // graduations
    sLine(138, 60, 148, 60, { stroke: INK, strokeWidth: 1 }),
    sLine(138, 90, 148, 90, { stroke: INK, strokeWidth: 1 }),
    sLine(138, 120, 148, 120, { stroke: INK, strokeWidth: 1 }),
    sLine(138, 150, 148, 150, { stroke: INK, strokeWidth: 1 }),
    sLine(138, 180, 148, 180, { stroke: INK, strokeWidth: 1 }),
    // stopcock
    sRect(144, 220, 12, 14, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1.5,
    }),
    // tip
    sPath("M 150 234 L 150 252", { stroke: INK, strokeWidth: 3, fill: "none" }),
    // conical flask
    sPath("M 132 252 L 168 252 L 190 300 L 110 300 Z", {
      fill: "#f8fafc",
      stroke: INK,
      strokeWidth: 2.5,
    }),
    // liquid in flask
    sPath("M 116 278 L 184 278 L 190 300 L 110 300 Z", {
      fill: "#fda4af",
      opacity: 0.75,
    }),
  ];
  const labels: ChemLabel[] = [
    { text: "burette", at: [185, 80], target: [162, 90] },
    { text: "stopcock", at: [200, 232], target: [156, 228] },
    { text: "conical flask", at: [210, 300], target: [185, 285] },
    { text: "indicator + analyte", at: [60, 290], target: [125, 275] },
    { text: "retort stand", at: [30, 282], target: [55, 288] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Titration: run titrant from the burette into the analyte until the indicator changes colour.",
  });
}

/** Filtration: funnel + filter paper over a beaker collecting filtrate. */
export function filtrationFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 340;
  const H = 280;
  const shapes: Shape[] = [
    // funnel cone (outer)
    sPath("M 80 40 L 260 40 L 190 140 L 150 140 Z", {
      fill: "#f8fafc",
      stroke: INK,
      strokeWidth: 2.5,
    }),
    // filter paper (inner cone)
    sPath("M 100 52 L 240 52 L 185 128 L 155 128 Z", {
      fill: "#fef9c3",
      stroke: "#a16207",
      strokeWidth: 1.5,
    }),
    // residue dots on paper
    sCircle(160, 80, 4, { fill: CHEM_FILL.slate }),
    sCircle(180, 95, 4, { fill: CHEM_FILL.slate }),
    sCircle(170, 110, 4, { fill: CHEM_FILL.slate }),
    // stem
    sLine(170, 140, 170, 168, { stroke: INK, strokeWidth: 3 }),
    // beaker
    sRect(105, 172, 130, 90, { fill: "none", stroke: INK, strokeWidth: 2.5 }),
    // filtrate
    sRect(110, 210, 120, 46, { fill: "#bae6fd", opacity: 0.8 }),
  ];
  const labels: ChemLabel[] = [
    { text: "funnel", at: [60, 60], target: [85, 70] },
    { text: "filter paper", at: [250, 90], target: [215, 85] },
    { text: "residue", at: [235, 60], target: [180, 95] },
    { text: "filtrate", at: [250, 235], target: [225, 225] },
    { text: "beaker", at: [250, 265], target: [232, 260] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Filtration separates an insoluble solid (residue) from the liquid (filtrate).",
  });
}

/** Simple distillation: flask, still head, condenser, receiver. */
export function distillationFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 520;
  const H = 300;
  const shapes: Shape[] = [
    // round-bottom flask
    sCircle(95, 195, 48, { fill: "#f8fafc", stroke: INK, strokeWidth: 2.5 }),
    // liquid in flask
    sPath("M 55 195 A 40 40 0 0 0 135 195 Z", {
      fill: "#bae6fd",
      opacity: 0.8,
    }),
    // neck
    sLine(95, 147, 95, 118, { stroke: INK, strokeWidth: 2.5 }),
    // still head (angled)
    sPath("M 95 118 L 150 88", { stroke: INK, strokeWidth: 3, fill: "none" }),
    // condenser: outer jacket + inner tube (two parallel slanted lines)
    sLine(150, 88, 400, 40, { stroke: INK, strokeWidth: 4 }),
    sLine(168, 104, 418, 56, { stroke: INK, strokeWidth: 4 }),
    sLine(150, 88, 168, 104, { stroke: INK, strokeWidth: 2 }),
    sLine(400, 40, 418, 56, { stroke: INK, strokeWidth: 2 }),
    // cooling water arrows
    sLine(170, 130, 180, 118, { stroke: "#0284c7", strokeWidth: 2 }),
    sLine(390, 80, 380, 92, { stroke: "#0284c7", strokeWidth: 2 }),
    // drip into receiver
    sLine(418, 56, 418, 130, { stroke: INK, strokeWidth: 3 }),
    // receiver flask
    sPath("M 395 130 L 441 130 L 460 175 L 376 175 Z", {
      fill: "#f8fafc",
      stroke: INK,
      strokeWidth: 2.5,
    }),
    sPath("M 385 158 L 451 158 L 460 175 L 376 175 Z", {
      fill: "#a5f3fc",
      opacity: 0.8,
    }),
    // heat source
    sPath("M 60 260 q 10 -14 20 0 q 10 14 20 0", {
      fill: "none",
      stroke: "#dc2626",
      strokeWidth: 3,
    }),
  ];
  const labels: ChemLabel[] = [
    { text: "mixture", at: [40, 190], target: [60, 195] },
    { text: "still head", at: [125, 100], target: [115, 112] },
    { text: "condenser", at: [275, 66], target: [275, 78] },
    { text: "cooling water in", at: [190, 140], target: [178, 122] },
    { text: "cooling water out", at: [400, 95], target: [395, 80] },
    { text: "distillate", at: [470, 160], target: [445, 160] },
    { text: "heat", at: [95, 272], anchor: "middle" },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Simple distillation: vapour condenses in the cooled condenser and collects as distillate.",
  });
}

/** Paper chromatography: solvent tank + paper strip with spots. */
export function chromatographyFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 360;
  const H = 290;
  const shapes: Shape[] = [
    // tank (open-top beaker)
    sRect(70, 60, 220, 200, { fill: "none", stroke: INK, strokeWidth: 2.5 }),
    // solvent
    sRect(75, 170, 210, 84, { fill: "#bae6fd", opacity: 0.7 }),
    // chromatography paper hanging from top
    sRect(158, 40, 44, 190, {
      fill: "#fffbeb",
      stroke: "#b45309",
      strokeWidth: 1.5,
    }),
    // baseline
    sLine(160, 200, 200, 200, { stroke: "#b45309", strokeWidth: 1.5 }),
    // spots below baseline (different colours)
    sCircle(178, 120, 6, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
    sCircle(178, 150, 6, {
      fill: CHEM_FILL.violet,
      stroke: "#6d28d9",
      strokeWidth: 1,
    }),
    sCircle(178, 178, 6, {
      fill: CHEM_FILL.lime,
      stroke: "#4d7c0f",
      strokeWidth: 1,
    }),
    // solvent level marker
    sLine(70, 170, 64, 170, { stroke: INK, strokeWidth: 2 }),
  ];
  const labels: ChemLabel[] = [
    { text: "solvent", at: [290, 220], target: [270, 215] },
    { text: "chromatography paper", at: [60, 90], target: [155, 110] },
    { text: "baseline", at: [240, 196], target: [205, 200] },
    { text: "spots", at: [240, 140], target: [190, 140] },
    { text: "beaker", at: [290, 268], target: [275, 258] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Paper chromatography: solvent carries components up the paper at different rates — Rf = distance moved by spot ÷ distance moved by solvent.",
  });
}

/** Crystallisation: evaporating basin on a tripod over a Bunsen burner. */
export function crystallisationFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 340;
  const H = 280;
  const shapes: Shape[] = [
    // tripod
    sLine(90, 230, 70, 275, { stroke: INK, strokeWidth: 3 }),
    sLine(170, 230, 170, 278, { stroke: INK, strokeWidth: 3 }),
    sLine(250, 230, 290, 275, { stroke: INK, strokeWidth: 3 }),
    sLine(80, 255, 260, 255, { stroke: INK, strokeWidth: 3 }),
    // evaporating basin (shallow dish)
    sPath("M 95 190 Q 170 215 245 190 L 235 178 Q 170 196 105 178 Z", {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 2,
    }),
    sEllipse(170, 180, 72, 12, {
      fill: "#e2e8f0",
      stroke: INK,
      strokeWidth: 1.5,
    }),
    // solution + crystals forming
    sEllipse(170, 182, 60, 9, { fill: "#bae6fd", opacity: 0.8 }),
    sCircle(150, 178, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(185, 180, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(200, 177, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    // Bunsen burner
    sRect(150, 245, 40, 30, {
      fill: CHEM_FILL.blue,
      stroke: INK,
      strokeWidth: 2,
    }),
    sPath("M 158 245 q 0 -20 12 -20 q 12 0 12 20", {
      fill: "none",
      stroke: "#dc2626",
      strokeWidth: 3,
    }),
    sLine(170, 210, 170, 195, { stroke: "#dc2626", strokeWidth: 3 }),
    // gas inlet
    sLine(190, 258, 215, 258, { stroke: INK, strokeWidth: 3 }),
  ];
  const labels: ChemLabel[] = [
    { text: "evaporating basin", at: [60, 170], target: [105, 182] },
    { text: "crystals forming", at: [255, 165], target: [205, 178] },
    { text: "solution", at: [255, 195], target: [235, 190] },
    { text: "tripod", at: [50, 270], target: [75, 265] },
    { text: "Bunsen burner", at: [270, 250], target: [195, 262] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Crystallisation: evaporate some solvent, then cool — crystals form as the solution becomes saturated.",
  });
}

/** Electrolysis cell: beaker, two electrodes, power supply, bubbles. */
export function electrolysisCellFigure(opts?: {
  electrolyte?: string;
  caption?: string;
}): DiagramSpecInput {
  const W = 400;
  const H = 300;
  const shapes: Shape[] = [
    // beaker
    sRect(90, 80, 220, 170, { fill: "#f8fafc", stroke: INK, strokeWidth: 3 }),
    // electrolyte
    sRect(96, 140, 208, 104, { fill: "#bae6fd", opacity: 0.75 }),
    // electrodes (vertical plates)
    sRect(140, 60, 14, 200, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    sRect(246, 60, 14, 200, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    // wires up to power supply
    sLine(147, 60, 147, 30, { stroke: INK, strokeWidth: 2.5 }),
    sLine(253, 60, 253, 30, { stroke: INK, strokeWidth: 2.5 }),
    // power supply box
    sRect(120, 6, 160, 26, {
      fill: CHEM_FILL.amber,
      stroke: INK,
      strokeWidth: 2,
    }),
    // bubbles
    sCircle(160, 170, 5, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(180, 200, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(230, 180, 5, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(210, 220, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(160, 240, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
  ];
  const labels: ChemLabel[] = [
    { text: "anode (+)", at: [80, 60], target: [147, 80] },
    { text: "cathode (−)", at: [330, 60], target: [253, 80] },
    {
      text: opts?.electrolyte ?? "electrolyte",
      at: [320, 210],
      target: [295, 210],
    },
    { text: "power supply", at: [200, 20], anchor: "middle" },
    { text: "bubbles of gas", at: [80, 230], target: [165, 220] },
    { text: "beaker", at: [330, 260], target: [300, 250] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Electrolysis: d.c. drives ions to the electrodes — oxidation at the anode, reduction at the cathode.",
  });
}

/** Simple chemical cell (voltaic): two half-cells + salt bridge + voltmeter. */
export function simpleCellFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 480;
  const H = 300;
  const shapes: Shape[] = [
    // two beakers
    sRect(60, 90, 140, 160, { fill: "#f8fafc", stroke: INK, strokeWidth: 2.5 }),
    sRect(280, 90, 140, 160, {
      fill: "#f8fafc",
      stroke: INK,
      strokeWidth: 2.5,
    }),
    // electrolytes
    sRect(66, 150, 128, 94, { fill: "#bae6fd", opacity: 0.7 }),
    sRect(286, 150, 128, 94, { fill: "#bbf7d0", opacity: 0.7 }),
    // electrodes dipping in
    sRect(110, 60, 12, 180, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    sRect(120, 60, 12, 180, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1.5,
    }),
    sRect(350, 60, 12, 180, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    sRect(360, 60, 12, 180, {
      fill: CHEM_FILL.blue,
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    }),
    // salt bridge (U tube)
    sPath("M 150 130 L 235 130 L 235 100 L 150 100", {
      fill: "none",
      stroke: "#a16207",
      strokeWidth: 8,
    }),
    // wires to voltmeter
    sLine(116, 60, 116, 30, { stroke: INK, strokeWidth: 2.5 }),
    sLine(356, 60, 356, 30, { stroke: INK, strokeWidth: 2.5 }),
    sLine(116, 30, 210, 30, { stroke: INK, strokeWidth: 2.5 }),
    sLine(356, 30, 270, 30, { stroke: INK, strokeWidth: 2.5 }),
    // voltmeter circle
    sCircle(240, 30, 20, { fill: "#fff", stroke: INK, strokeWidth: 2.5 }),
    sCircle(240, 30, 3, { fill: INK }),
  ];
  const labels: ChemLabel[] = [
    { text: "electrode", at: [70, 120], target: [122, 120] },
    { text: "electrolyte", at: [250, 230], target: [220, 215] },
    { text: "salt bridge", at: [300, 95], target: [270, 105] },
    { text: "voltmeter", at: [240, 10], anchor: "middle" },
    { text: "electrode", at: [430, 120], target: [362, 120] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Simple cell: chemical energy → electrical energy; electrons flow through the external circuit from anode to cathode.",
  });
}

/** Gas collected over water: trough, gas jar, delivery tube. */
export function gasCollectionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 440;
  const H = 280;
  const shapes: Shape[] = [
    // trough
    sRect(40, 200, 360, 60, { fill: "none", stroke: INK, strokeWidth: 2.5 }),
    // water in trough
    sRect(45, 220, 350, 34, { fill: "#bae6fd", opacity: 0.8 }),
    // inverted measuring cylinder over water
    sRect(230, 60, 80, 160, { fill: "#f8fafc", stroke: INK, strokeWidth: 2.5 }),
    // gas inside cylinder
    sRect(236, 140, 68, 74, { fill: "#e2e8f0", opacity: 0.5 }),
    // water level inside cylinder
    sLine(236, 140, 304, 140, { stroke: "#0284c7", strokeWidth: 1.5 }),
    // delivery tube
    sPath("M 60 120 L 60 250 L 270 250 L 270 190 L 265 160", {
      stroke: INK,
      strokeWidth: 4,
      fill: "none",
    }),
    // gas jar (source) left
    sRect(40, 80, 40, 140, { fill: "#f8fafc", stroke: INK, strokeWidth: 2 }),
    // bubbles rising in tube
    sCircle(268, 230, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(266, 200, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
  ];
  const labels: ChemLabel[] = [
    { text: "gas jar", at: [60, 70], anchor: "middle" },
    { text: "delivery tube", at: [160, 240], target: [150, 252] },
    { text: "inverted measuring cylinder", at: [360, 110], target: [315, 120] },
    { text: "water", at: [400, 245], target: [380, 240] },
    { text: "gas collected", at: [270, 100], anchor: "middle" },
    { text: "bubbles", at: [230, 190], target: [266, 205] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Gas collected over water: gas pushes water down out of the inverted cylinder — volume measured directly.",
  });
}

// ---------------------------------------------------------------------------
// Metals / industry
// ---------------------------------------------------------------------------

/** pH scale 0–14 as coloured bands. */
export function phScaleFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 560;
  const H = 150;
  const colors = [
    "#ef4444",
    "#ef4444",
    "#f97316",
    "#f97316",
    "#eab308",
    "#eab308",
    "#22c55e",
    "#3b82f6",
    "#3b82f6",
    "#6366f1",
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#a855f7",
  ];
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];
  const bw = 36;
  const x0 = 40;
  const y0 = 50;
  for (let i = 0; i < 14; i++) {
    shapes.push(
      sRect(x0 + i * bw, y0, bw, 30, { fill: colors[i], opacity: 0.85 }),
    );
    if (i % 2 === 0) {
      labels.push({
        text: String(i),
        at: [x0 + i * bw + bw / 2, y0 + 44],
        anchor: "middle",
      });
    }
  }
  labels.push({
    text: "14",
    at: [x0 + 13 * bw + bw / 2, y0 + 44],
    anchor: "middle",
  });
  labels.push({ text: "acid", at: [x0 + 70, y0 - 14], anchor: "middle" });
  labels.push({
    text: "neutral",
    at: [x0 + 6.5 * bw, y0 - 14],
    anchor: "middle",
  });
  labels.push({
    text: "alkali",
    at: [x0 + 12.5 * bw, y0 - 14],
    anchor: "middle",
  });
  labels.push({ text: "litmus: red → purple", at: [x0, y0 + 70] });
  labels.push({
    text: "phenolphthalein: colourless → pink",
    at: [x0 + 220, y0 + 70],
  });
  labels.push({ text: "methyl orange: red → yellow", at: [x0 + 430, y0 + 70] });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "pH scale: below 7 acidic, 7 neutral, above 7 alkaline — indicators change colour at characteristic pH values.",
  });
}

/** Blast furnace for iron extraction. */
export function blastFurnaceFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 460;
  const H = 340;
  const shapes: Shape[] = [
    // furnace body
    sRect(120, 90, 200, 190, {
      fill: "url(#g-slate)",
      stroke: INK,
      strokeWidth: 3,
    }),
    // top charge opening
    sRect(160, 70, 120, 24, { fill: "#1e293b", stroke: INK, strokeWidth: 2 }),
    // charge layers hint
    sCircle(180, 82, 7, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
    sCircle(210, 84, 7, {
      fill: CHEM_FILL.slate,
      stroke: "#475569",
      strokeWidth: 1,
    }),
    sCircle(240, 82, 7, { fill: "#f8fafc", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(200, 88, 6, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
    // hot air tuyeres (left/right)
    sRect(80, 170, 40, 18, {
      fill: CHEM_FILL.amber,
      stroke: INK,
      strokeWidth: 2,
    }),
    sRect(300, 170, 40, 18, {
      fill: CHEM_FILL.amber,
      stroke: INK,
      strokeWidth: 2,
    }),
    // waste gas outlet top right
    sLine(320, 90, 320, 50, { stroke: INK, strokeWidth: 4 }),
    sLine(320, 50, 380, 50, { stroke: INK, strokeWidth: 4 }),
    // slag notch + tap
    sRect(250, 60, 40, 14, {
      fill: CHEM_FILL.violet,
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    }),
    sRect(160, 280, 60, 16, {
      fill: CHEM_FILL.amber,
      stroke: "#b45309",
      strokeWidth: 2,
    }),
    sRect(270, 272, 50, 14, {
      fill: CHEM_FILL.blue,
      stroke: "#1d4ed8",
      strokeWidth: 2,
    }),
    // flame hint inside
    sPath("M 190 250 q 10 -20 20 0 q 10 20 20 0", {
      fill: "none",
      stroke: "#dc2626",
      strokeWidth: 3,
    }),
  ];
  const labels: ChemLabel[] = [
    { text: "iron ore + coke + limestone", at: [340, 80], target: [230, 78] },
    { text: "hot air", at: [40, 160], target: [95, 178] },
    { text: "hot air", at: [400, 160], target: [325, 178] },
    { text: "waste gases (CO₂, CO)", at: [430, 45], target: [365, 50] },
    { text: "slag", at: [300, 55], target: [272, 66] },
    { text: "molten iron", at: [330, 290], target: [305, 282] },
    { text: "furnace", at: [120, 200], target: [118, 190] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Blast furnace: coke burns in hot air (C + O₂ → CO₂, CO₂ + C → 2CO); CO reduces iron oxide to iron; limestone removes impurities as slag.",
  });
}

/** Hall–Héroult cell for aluminium extraction (molten electrolysis). */
export function aluminiumCellFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 420;
  const H = 310;
  const shapes: Shape[] = [
    // tank / beaker
    sRect(80, 90, 260, 170, { fill: "#f8fafc", stroke: INK, strokeWidth: 3 }),
    // molten electrolyte (grey)
    sRect(86, 150, 248, 104, { fill: "#cbd5e1", opacity: 0.9 }),
    // carbon anodes (consumables) — thick black blocks
    sRect(150, 60, 22, 190, { fill: "#1e293b", stroke: INK, strokeWidth: 1.5 }),
    sRect(250, 60, 22, 190, { fill: "#1e293b", stroke: INK, strokeWidth: 1.5 }),
    // wires to power supply
    sLine(161, 60, 161, 30, { stroke: INK, strokeWidth: 2.5 }),
    sLine(261, 60, 261, 30, { stroke: INK, strokeWidth: 2.5 }),
    sRect(140, 6, 160, 26, {
      fill: CHEM_FILL.amber,
      stroke: INK,
      strokeWidth: 2,
    }),
    // aluminium collecting at cathode (bottom right pool)
    sEllipse(290, 240, 40, 12, { fill: CHEM_FILL.blue, opacity: 0.85 }),
    // gas bubbles at anode
    sCircle(175, 200, 5, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
    sCircle(200, 220, 4, { fill: "#fff", stroke: "#94a3b8", strokeWidth: 1 }),
  ];
  const labels: ChemLabel[] = [
    { text: "carbon anode (+)", at: [60, 70], target: [161, 90] },
    { text: "carbon anode (+)", at: [390, 70], target: [261, 90] },
    {
      text: "cathode (−) — Al collects here",
      at: [400, 250],
      target: [330, 240],
    },
    { text: "molten Al₂O₃ + cryolite", at: [340, 200], target: [300, 195] },
    { text: "power supply", at: [220, 20], anchor: "middle" },
    { text: "O₂ at anode", at: [80, 220], target: [170, 210] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Hall–Héroult process: electrolysis of molten Al₂O₃ in cryolite — Al³⁺ reduced to Al at the cathode, oxide oxidised to O₂ at the carbon anodes.",
  });
}

/** Rusting iron: two nails in damp, oxygenated conditions. */
export function rustingFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 420;
  const H = 250;
  const shapes: Shape[] = [
    // water tray
    sRect(50, 180, 320, 50, {
      fill: "#bae6fd",
      opacity: 0.8,
      stroke: INK,
      strokeWidth: 2,
    }),
    // connecting wire
    sPath("M 120 160 L 120 150 L 300 150 L 300 160", {
      fill: "none",
      stroke: "#64748b",
      strokeWidth: 3,
    }),
    // iron nail (left) — shiny
    sRect(105, 60, 14, 130, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    sEllipse(112, 190, 14, 10, {
      fill: CHEM_FILL.slate,
      stroke: INK,
      strokeWidth: 1.5,
    }),
    // rusted nail (right) — orange-brown coating
    sRect(295, 60, 14, 130, {
      fill: CHEM_FILL.amber,
      stroke: "#b45309",
      strokeWidth: 1.5,
    }),
    sEllipse(302, 190, 14, 10, {
      fill: CHEM_FILL.amber,
      stroke: "#b45309",
      strokeWidth: 1.5,
    }),
    // rust spots
    sCircle(302, 100, 5, { fill: "#92400e" }),
    sCircle(308, 140, 5, { fill: "#92400e" }),
    sCircle(300, 170, 5, { fill: "#92400e" }),
    // oxygen arrows
    sLine(60, 60, 80, 80, { stroke: "#0284c7", strokeWidth: 2, dashed: true }),
    sLine(370, 60, 350, 80, {
      stroke: "#0284c7",
      strokeWidth: 2,
      dashed: true,
    }),
  ];
  const labels: ChemLabel[] = [
    { text: "iron nail", at: [60, 110], target: [112, 120] },
    { text: "rusted nail", at: [370, 110], target: [302, 120] },
    { text: "water", at: [350, 225], target: [320, 215] },
    { text: "oxygen", at: [60, 55], target: [78, 75] },
    { text: "rust (Fe₂O₃·xH₂O)", at: [200, 30], anchor: "middle" },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Rusting needs both water and oxygen — an electrochemical process; barriers like paint or galvanising prevent it.",
  });
}

// ---------------------------------------------------------------------------
// Environment
// ---------------------------------------------------------------------------

/** Greenhouse effect: Earth, atmosphere, incoming/outgoing radiation. */
export function greenhouseFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 440;
  const H = 280;
  const shapes: Shape[] = [
    // atmosphere band
    sEllipse(220, 160, 95, 80, {
      fill: "none",
      stroke: "#38bdf8",
      strokeWidth: 2,
    }),
    // Earth
    sCircle(220, 165, 55, {
      fill: CHEM_FILL.blue,
      stroke: "#1d4ed8",
      strokeWidth: 2,
    }),
    sEllipse(220, 165, 55, 20, { fill: CHEM_FILL.green, opacity: 0.5 }),
    // incoming solar rays (top-left)
    sLine(60, 30, 140, 90, { stroke: "#f59e0b", strokeWidth: 3 }),
    sLine(100, 20, 160, 80, { stroke: "#f59e0b", strokeWidth: 3 }),
    sLine(140, 25, 190, 80, { stroke: "#f59e0b", strokeWidth: 3 }),
    // outgoing IR rays (top-right)
    sLine(290, 90, 360, 40, { stroke: "#ef4444", strokeWidth: 3 }),
    sLine(300, 110, 380, 80, {
      stroke: "#ef4444",
      strokeWidth: 3,
      dashed: true,
    }),
    // CO₂ molecules in atmosphere
    sCircle(180, 100, 6, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
    sCircle(260, 95, 6, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
    sCircle(230, 75, 6, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
    sCircle(150, 130, 6, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
    sCircle(300, 140, 6, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1,
    }),
  ];
  const labels: ChemLabel[] = [
    { text: "incoming solar radiation", at: [70, 25], anchor: "start" },
    { text: "outgoing infrared", at: [390, 35], anchor: "end" },
    {
      text: "absorbed/re-radiated (greenhouse gases)",
      at: [390, 95],
      anchor: "end",
    },
    { text: "Earth", at: [220, 168], anchor: "middle" },
    { text: "atmosphere", at: [330, 80], target: [290, 110] },
    {
      text: "CO₂ and other greenhouse gases",
      at: [120, 60],
      target: [165, 90],
    },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Greenhouse effect: greenhouse gases absorb outgoing infrared and re-radiate it back to Earth, warming the surface.",
  });
}

/** Collision theory: reactant particles colliding — successful vs not. */
export function collisionFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 440;
  const H = 230;
  const shapes: Shape[] = [
    // approaching particles (blue) with motion arrows
    sCircle(80, 60, 14, {
      fill: CHEM_FILL.blue,
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    }),
    sCircle(140, 60, 14, {
      fill: CHEM_FILL.blue,
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    }),
    sLine(95, 60, 125, 60, { stroke: INK, strokeWidth: 2, dashed: true }),
    sPath("M 128 60 l -8 -4 v 8 z", { fill: INK }),
    sCircle(80, 150, 14, {
      fill: CHEM_FILL.violet,
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    }),
    sCircle(140, 150, 14, {
      fill: CHEM_FILL.violet,
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    }),
    sLine(95, 150, 125, 150, { stroke: INK, strokeWidth: 2, dashed: true }),
    sPath("M 128 150 l -8 -4 v 8 z", { fill: INK }),
    // collision point (centre) — products highlighted
    sCircle(220, 105, 16, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 2,
    }),
    sCircle(235, 105, 16, {
      fill: CHEM_FILL.lime,
      stroke: "#4d7c0f",
      strokeWidth: 2,
    }),
    // energy annotation
    sPath("M 220 60 q 15 -25 45 -20", {
      fill: "none",
      stroke: "#dc2626",
      strokeWidth: 2,
    }),
    sPath("M 262 42 l -6 8 l 10 2 z", { fill: "#dc2626" }),
  ];
  const labels: ChemLabel[] = [
    { text: "reactant particles", at: [60, 40], target: [95, 58] },
    { text: "collision", at: [220, 145], anchor: "middle" },
    { text: "products", at: [228, 88], anchor: "middle" },
    { text: "must exceed activation energy", at: [330, 45], target: [265, 45] },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Collision theory: rate depends on collision frequency and the fraction of collisions with energy ≥ Ea.",
  });
}

/**
 * Limiting-reactant particle diagram: counts of two reactants before and
 * after reaction, showing the leftover excess.
 */
export function limitingReactantFigure(opts?: {
  a?: string;
  b?: string;
  product?: string;
  aCount?: number;
  bCount?: number;
  caption?: string;
}): DiagramSpecInput {
  const a = opts?.a ?? "A₂";
  const b = opts?.b ?? "B₂";
  const product = opts?.product ?? "2AB";
  const aCount = opts?.aCount ?? 6;
  const bCount = opts?.bCount ?? 4;
  const W = 560;
  const H = 300;
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];
  // Before box
  shapes.push(...containerShape(30, 40, 240, 130));
  for (let i = 0; i < aCount; i++) {
    const x = 55 + (i % 3) * 60;
    const y = 65 + Math.floor(i / 3) * 42;
    shapes.push(
      sCircle(x, y, 15, {
        fill: CHEM_FILL.blue,
        stroke: "#1d4ed8",
        strokeWidth: 1.5,
      }),
    );
    labels.push({ text: a, at: [x, y], anchor: "middle" });
  }
  for (let i = 0; i < bCount; i++) {
    const x = 205 + (i % 2) * 50;
    const y = 75 + Math.floor(i / 2) * 55;
    shapes.push(
      sCircle(x, y, 15, {
        fill: CHEM_FILL.green,
        stroke: "#15803d",
        strokeWidth: 1.5,
      }),
    );
    labels.push({ text: b, at: [x, y], anchor: "middle" });
  }
  labels.push({ text: "before", at: [150, 185], anchor: "middle" });
  // arrow
  shapes.push(sLine(285, 105, 345, 105, { stroke: INK, strokeWidth: 3 }));
  shapes.push(sPath("M 345 105 l -10 -5 v 10 z", { fill: INK }));
  // After box
  shapes.push(...containerShape(360, 40, 180, 130));
  const nProd = Math.min(aCount, bCount);
  for (let i = 0; i < nProd; i++) {
    const x = 390 + (i % 2) * 70;
    const y = 70 + Math.floor(i / 2) * 50;
    shapes.push(
      sCircle(x, y, 15, {
        fill: CHEM_FILL.violet,
        stroke: "#6d28d9",
        strokeWidth: 1.5,
      }),
    );
    labels.push({ text: product, at: [x, y], anchor: "middle" });
  }
  // leftover excess reactant particles
  const leftover = Math.abs(aCount - bCount);
  for (let i = 0; i < leftover; i++) {
    const x = 395 + i * 40;
    const y = 150;
    shapes.push(
      sCircle(x, y, 11, {
        fill: aCount > bCount ? CHEM_FILL.blue : CHEM_FILL.green,
        stroke: aCount > bCount ? "#1d4ed8" : "#15803d",
        strokeWidth: 1.5,
      }),
    );
    labels.push({
      text: aCount > bCount ? a : b,
      at: [x, y],
      anchor: "middle",
    });
  }
  if (leftover > 0) {
    labels.push({
      text: "leftover " + (aCount > bCount ? a : b) + " (excess)",
      at: [450, 178],
      anchor: "middle",
    });
  }
  labels.push({ text: "after", at: [450, 200], anchor: "middle" });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      `Limiting reactant: the reactant in shorter amount is completely used up; the excess remains.`,
  });
}

/** Two gas jars of equal volume — Avogadro's law illustration. */
export function gasJarsFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 420;
  const H = 240;
  const shapes: Shape[] = [
    sRect(50, 40, 120, 170, { fill: "#f8fafc", stroke: INK, strokeWidth: 2.5 }),
    sRect(250, 40, 120, 170, {
      fill: "#f8fafc",
      stroke: INK,
      strokeWidth: 2.5,
    }),
  ];
  const labels: ChemLabel[] = [];
  for (let i = 0; i < 8; i++) {
    const fx = 0.15 + prand(i * 13 + 1) * 0.7;
    const fy = 0.15 + prand(i * 17 + 4) * 0.7;
    shapes.push(particleShape({ x: 50 + fx * 120, y: 40 + fy * 170, r: 9 }));
    shapes.push(particleShape({ x: 250 + fx * 120, y: 40 + fy * 170, r: 9 }));
  }
  labels.push({ text: "gas A", at: [110, 225], anchor: "middle" });
  labels.push({ text: "gas B", at: [310, 225], anchor: "middle" });
  labels.push({
    text: "same T and P → same number of particles (Avogadro)",
    at: [210, 20],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Avogadro's law: equal volumes of gases at the same temperature and pressure contain equal numbers of particles.",
  });
}

/** Mole-concept triangle: moles ↔ mass ↔ Mr. */
export function moleConceptFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 400;
  const H = 260;
  const shapes: Shape[] = [
    sCircle(200, 60, 55, {
      fill: CHEM_FILL.blue,
      stroke: "#1d4ed8",
      strokeWidth: 2,
    }),
    sCircle(80, 190, 55, {
      fill: CHEM_FILL.green,
      stroke: "#15803d",
      strokeWidth: 2,
    }),
    sCircle(320, 190, 55, {
      fill: CHEM_FILL.violet,
      stroke: "#6d28d9",
      strokeWidth: 2,
    }),
    sLine(165, 100, 105, 155, { stroke: INK, strokeWidth: 2, dashed: true }),
    sLine(235, 100, 295, 155, { stroke: INK, strokeWidth: 2, dashed: true }),
    sLine(120, 210, 280, 210, { stroke: INK, strokeWidth: 2, dashed: true }),
  ];
  const labels: ChemLabel[] = [
    { text: "amount in moles (n)", at: [200, 60], anchor: "middle" },
    { text: "mass (g)", at: [80, 190], anchor: "middle" },
    { text: "Mr (g/mol)", at: [320, 190], anchor: "middle" },
    { text: "n = mass ÷ Mr", at: [200, 245], anchor: "middle" },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "The mole triangle: n = m/Mr; 1 mole of any substance contains 6.02 × 10²³ particles.",
  });
}

/**
 * Simplified periodic table: first 18 elements (periods 1–3) drawn as a grid.
 * `highlight` lists element symbols to mark (e.g. a group or period).
 */
export function periodicTableFigure(opts?: {
  highlight?: string[];
  caption?: string;
}): DiagramSpecInput {
  const cell = 36;
  const gx = 44;
  const gy = 46;
  const x0 = 48;
  const y0 = 40;
  const data: [string, number, number][] = [
    ["H", 1, 1],
    ["He", 1, 18],
    ["Li", 2, 1],
    ["Be", 2, 2],
    ["B", 2, 13],
    ["C", 2, 14],
    ["N", 2, 15],
    ["O", 2, 16],
    ["F", 2, 17],
    ["Ne", 2, 18],
    ["Na", 3, 1],
    ["Mg", 3, 2],
    ["Al", 3, 13],
    ["Si", 3, 14],
    ["P", 3, 15],
    ["S", 3, 16],
    ["Cl", 3, 17],
    ["Ar", 3, 18],
  ];
  const colOf = (g: number) => (g <= 2 ? g - 1 : g - 10);
  const hl = new Set(opts?.highlight ?? []);
  const shapes: Shape[] = [];
  const labels: ChemLabel[] = [];
  for (const [sym, p, g] of data) {
    const x = x0 + colOf(g) * gx;
    const y = y0 + (p - 1) * gy;
    shapes.push(
      sRect(x, y, cell, cell - 6, {
        fill: hl.has(sym) ? CHEM_FILL.rose : "#f1f5f9",
        stroke: hl.has(sym) ? "#be123c" : INK,
        strokeWidth: hl.has(sym) ? 2 : 1,
      }),
    );
    labels.push({
      text: sym,
      at: [x + cell / 2, y + (cell - 6) / 2],
      anchor: "middle",
    });
  }
  // group numbers along the top
  for (const g of [1, 2, 13, 14, 15, 16, 17, 18]) {
    labels.push({
      text: String(g),
      at: [x0 + colOf(g) * gx + cell / 2, y0 - 8],
      anchor: "middle",
    });
  }
  // period numbers down the left
  for (const p of [1, 2, 3]) {
    labels.push({
      text: String(p),
      at: [x0 - 12, y0 + (p - 1) * gy + (cell - 6) / 2],
      anchor: "middle",
    });
  }
  labels.push({
    text: "periods ↓   groups →",
    at: [x0 + 4 * gx, y0 + 3 * gy + 26],
    anchor: "middle",
  });
  return labeledFigure({
    width: x0 + 9 * gx + 30,
    height: y0 + 3 * gy + 50,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "First 18 elements: groups (columns) share outer-electron count; periods (rows) fill successive shells.",
  });
}

/** Salt-preparation method summary (process diagram). */
export function saltPrepFigure(opts?: { caption?: string }): DiagramSpecInput {
  return processFigure(
    [
      {
        title: "Acid + excess solid",
        subtitle: "filter → crystallise",
        icon: "flask",
      },
      {
        title: "Acid + alkali",
        subtitle: "titrate to endpoint",
        icon: "droplets",
      },
      {
        title: "Acid + carbonate",
        subtitle: "evaporate CO₂, crystallise",
        icon: "flask-conical",
      },
      { title: "Direct combination", subtitle: "e.g. Na + Cl₂", icon: "atom" },
    ],
    {
      layout: "row",
      caption:
        opts?.caption ??
        "Four routes to soluble salts — choose by reactant pair.",
    },
  );
}
