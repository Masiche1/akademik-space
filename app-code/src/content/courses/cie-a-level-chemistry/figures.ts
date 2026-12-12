import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE A-Level Chemistry (9701).
 *
 * Re-exports the CIE IGCSE Chemistry (0654) figure factories — the same
 * apparatus, particle, titration-curve and energy-profile builders apply
 * directly to A-Level content — plus the underlying table/process factories
 * from cie-igcse-accounting.
 *
 * Labeled-kind label text is plain text — use unicode subscripts (H₂O, CO₂,
 * Al₂O₃) rather than $...$ LaTeX. Geometry label text may use $...$ LaTeX.
 *
 * Conventions:
 *  - `labeled` shapes only support t:"rect" | "circle" | "ellipse" | "path"
 *    | "line". For polygons use a path with d:"M x y L x y Z".
 *  - `acctTable` rows are arrays of arrays (header row first).
 *  - `processFigure`/`graphFigure` are for cycles and data plots.
 *  - KaTeX: never put ^ inside \text{} — write \text{K}^+ instead of
 *    \text{K^+}.
 */
export * from "../cie-igcse-chemistry/figures.ts";

export type { DiagramSpecInput };

// ---------------------------------------------------------------------------
// A-Level (9701) specific figures
// ---------------------------------------------------------------------------

import type { DiagramSpecInput as ALDiagramSpecInput } from "../../../explainer/schema.ts";
import {
  CHEM_FILL,
  INK,
  containerShape,
  labeledFigure,
  sCircle,
  sLine,
  sPath,
  sRect,
  xyFigure,
} from "../cie-igcse-chemistry/figures.ts";
import type { ChemLabel, ChemShape } from "../cie-igcse-chemistry/figures.ts";

/**
 * Standard electrode potential scale: vertical E° axis with labelled
 * half-cells. Higher (more positive) E° = stronger oxidising agent.
 */
export function electrodeScaleFigure(opts?: {
  entries?: { label: string; value: number }[];
  caption?: string;
}): ALDiagramSpecInput {
  const entries = opts?.entries ?? [
    { label: "Mg²⁺/Mg", value: -2.37 },
    { label: "Zn²⁺/Zn", value: -0.76 },
    { label: "SHE", value: 0 },
    { label: "Cu²⁺/Cu", value: 0.34 },
    { label: "Ag⁺/Ag", value: 0.8 },
  ];
  const W = 430;
  const H = 320;
  const axX = 180;
  const shapes: ChemShape[] = [
    sLine(axX, 24, axX, 292, { stroke: INK, strokeWidth: 3 }),
    // arrowhead at top
    sPath(`M ${axX} 24 l -7 14 h 14 z`, { fill: INK }),
  ];
  const labels: ChemLabel[] = [];
  for (const e of entries) {
    const y = 160 - e.value * 44;
    shapes.push(
      sLine(axX - 12, y, axX + 12, y, { stroke: INK, strokeWidth: 2 }),
    );
    labels.push({
      text: e.label,
      at: [axX - 18, y],
      anchor: "end",
    });
    labels.push({
      text: `${e.value > 0 ? "+" : ""}${e.value.toFixed(2)} V`,
      at: [axX + 18, y],
    });
    if (e.value === 0) {
      labels.push({ text: "(reference)", at: [axX + 18, y + 14] });
    }
  }
  labels.push({ text: "E°/V", at: [axX - 60, 16], anchor: "middle" });
  labels.push({
    text: "stronger oxidising agent ↑",
    at: [axX + 90, 40],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Standard electrode potentials vs SHE: the more positive E° couple is the stronger oxidising agent.",
  });
}

/**
 * Hess cycle: species "nodes" on an ellipse joined by arrows labelled with
 * enthalpy changes. `nodes` are short labels (≤ ~24 chars); `edges` carry
 * the ΔH labels shown beside each arrow.
 */
export function hessCycleFigure(opts: {
  nodes: string[];
  edges: { from: number; to: number; label: string }[];
  width?: number;
  height?: number;
  caption?: string;
}): ALDiagramSpecInput {
  const n = opts.nodes.length;
  const W = opts.width ?? 460;
  const H = opts.height ?? 300;
  const cx = W / 2;
  const cy = H / 2;
  const rx = W / 2 - 100;
  const ry = H / 2 - 56;
  const centers: [number, number][] = opts.nodes.map((_, i) => {
    const a = -Math.PI / 2 + (i / n) * 2 * Math.PI;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
  const shapes: ChemShape[] = [];
  const labels: ChemLabel[] = [];
  const arrow = (a: [number, number], b: [number, number], label?: string) => {
    // shorten so the arrow stops at the box edge
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const x1 = a[0] + ux * 62;
    const y1 = a[1] + uy * 62;
    const x2 = b[0] - ux * 62;
    const y2 = b[1] - uy * 62;
    shapes.push(sLine(x1, y1, x2, y2, { stroke: INK, strokeWidth: 2.5 }));
    // arrowhead at (x2,y2) pointing along (ux,uy)
    const px = -uy;
    const py = ux;
    shapes.push(
      sPath(
        `M ${x2 + ux * 12} ${y2 + uy * 12} L ${x2 - ux * 2 + px * 6} ${y2 - uy * 2 + py * 6} L ${x2 - ux * 2 - px * 6} ${y2 - uy * 2 - py * 6} Z`,
        { fill: INK },
      ),
    );
    if (label) {
      labels.push({
        text: label,
        at: [(x1 + x2) / 2, (y1 + y2) / 2 - 12],
        anchor: "middle",
      });
    }
  };
  for (const e of opts.edges) arrow(centers[e.from], centers[e.to], e.label);
  opts.nodes.forEach((txt, i) => {
    const [x, y] = centers[i];
    shapes.push(
      sRect(x - 62, y - 20, 124, 40, {
        rx: 8,
        fill: "#f8fafc",
        stroke: INK,
        strokeWidth: 2,
      }),
    );
    labels.push({ text: txt, at: [x, y], anchor: "middle" });
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts.caption ??
      "Hess cycle: sum the enthalpy changes along any complete route — the total is independent of the path.",
  });
}

/**
 * Acidic buffer: a weak acid HA and its conjugate base A⁻ in solution.
 * Added H⁺ is consumed by A⁻ → HA; added OH⁻ is consumed by HA → A⁻.
 */
export function bufferFigure(opts?: { caption?: string }): ALDiagramSpecInput {
  const W = 480;
  const H = 250;
  const box = { x: 40, y: 55, w: 280, h: 160 };
  const shapes: ChemShape[] = [
    ...containerShape(box.x, box.y, box.w, box.h),
    sRect(box.x + 5, box.y + 20, box.w - 10, box.h - 25, {
      fill: "#dbeafe",
      opacity: 0.55,
    }),
  ];
  const labels: ChemLabel[] = [];
  // HA particles (violet) and A⁻ particles (green)
  const ha: [number, number][] = [
    [90, 120],
    [140, 150],
    [200, 115],
    [230, 160],
    [110, 185],
  ];
  const an: [number, number][] = [
    [120, 95],
    [175, 135],
    [215, 190],
    [80, 160],
  ];
  for (const [x, y] of ha) {
    shapes.push(
      sCircle(x, y, 13, {
        fill: CHEM_FILL.violet,
        stroke: "#6d28d9",
        strokeWidth: 1.5,
      }),
    );
    labels.push({ text: "HA", at: [x, y], anchor: "middle" });
  }
  for (const [x, y] of an) {
    shapes.push(
      sCircle(x, y, 13, {
        fill: CHEM_FILL.green,
        stroke: "#15803d",
        strokeWidth: 1.5,
      }),
    );
    labels.push({ text: "A⁻", at: [x, y], anchor: "middle" });
  }
  // incoming H+ (rose) with arrow to A⁻
  shapes.push(
    sCircle(350, 60, 11, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1.5,
    }),
  );
  shapes.push(
    sLine(344, 72, 225, 120, {
      stroke: "#be123c",
      strokeWidth: 2,
      dashed: true,
    }),
  );
  labels.push({ text: "added H⁺", at: [350, 45], anchor: "middle" });
  labels.push({
    text: "A⁻ + H⁺ → HA",
    at: [330, 100],
    anchor: "middle",
  });
  labels.push({
    text: "added OH⁻",
    at: [350, 190],
    anchor: "middle",
  });
  shapes.push(
    sCircle(350, 185, 11, {
      fill: CHEM_FILL.amber,
      stroke: "#b45309",
      strokeWidth: 1.5,
    }),
  );
  shapes.push(
    sLine(344, 172, 225, 160, {
      stroke: "#b45309",
      strokeWidth: 2,
      dashed: true,
    }),
  );
  labels.push({
    text: "HA + OH⁻ → A⁻ + H₂O",
    at: [350, 220],
    anchor: "middle",
  });
  labels.push({
    text: "weak acid + its salt — pH barely changes",
    at: [W / 2, H - 6],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Acidic buffer: the A⁻/HA pair consumes added acid or alkali, so pH stays almost constant.",
  });
}

/**
 * Nucleophilic substitution: Nu⁻ attacks the δ+ carbon of R–X; the C–X bond
 * breaks and X⁻ leaves. Generic labels — override via opts.
 */
export function nucleophilicSubstitutionFigure(opts?: {
  nu?: string;
  x?: string;
  caption?: string;
}): ALDiagramSpecInput {
  const W = 420;
  const H = 230;
  const shapes: ChemShape[] = [];
  const labels: ChemLabel[] = [];
  // central carbon
  shapes.push(
    sCircle(210, 120, 18, {
      fill: CHEM_FILL.blue,
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    }),
  );
  labels.push({ text: "C", at: [210, 120], anchor: "middle" });
  labels.push({ text: "δ+", at: [180, 95], anchor: "middle" });
  // leaving group X to the right
  shapes.push(
    sCircle(300, 120, 17, {
      fill: CHEM_FILL.green,
      stroke: "#15803d",
      strokeWidth: 1.5,
    }),
  );
  labels.push({ text: opts?.x ?? "X", at: [300, 120], anchor: "middle" });
  labels.push({ text: "δ−", at: [330, 95], anchor: "middle" });
  // C–X bond
  shapes.push(sLine(228, 120, 283, 120, { stroke: "#64748b", strokeWidth: 5 }));
  // nucleophile approaching from top-left
  shapes.push(
    sCircle(120, 60, 15, {
      fill: CHEM_FILL.rose,
      stroke: "#be123c",
      strokeWidth: 1.5,
    }),
  );
  labels.push({ text: opts?.nu ?? "Nu⁻", at: [120, 60], anchor: "middle" });
  // dashed partial bond Nu···C
  shapes.push(
    sLine(132, 68, 195, 108, {
      stroke: "#be123c",
      strokeWidth: 2,
      dashed: true,
    }),
  );
  // curved attack arrow Nu → C
  shapes.push(
    sPath("M 140 78 Q 165 95 190 110", {
      fill: "none",
      stroke: "#be123c",
      strokeWidth: 2.5,
    }),
  );
  shapes.push(sPath("M 190 110 l -10 -2 l 4 9 z", { fill: "#be123c" }));
  // X⁻ leaving arrow
  shapes.push(
    sPath("M 315 140 Q 320 175 300 195", {
      fill: "none",
      stroke: "#15803d",
      strokeWidth: 2.5,
    }),
  );
  shapes.push(sPath("M 300 195 l -9 -3 l 7 8 z", { fill: "#15803d" }));
  labels.push({
    text: "nucleophile attacks δ+ carbon",
    at: [150, 20],
    anchor: "middle",
  });
  labels.push({
    text: "X⁻ leaves",
    at: [345, 200],
    anchor: "middle",
  });
  labels.push({
    text: "R–X + Nu⁻ → R–Nu + X⁻",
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
      "Nucleophilic substitution: the nucleophile donates a lone pair to the δ+ carbon as the C–X bond breaks.",
  });
}

/**
 * Lump vs powder: same mass of solid, different surface area — the classic
 * rate-factor comparison.
 */
export function surfaceAreaFigure(opts?: {
  caption?: string;
}): ALDiagramSpecInput {
  const W = 480;
  const H = 240;
  const shapes: ChemShape[] = [];
  const labels: ChemLabel[] = [];
  const mkBox = (x: number, y: number, w: number, h: number) =>
    containerShape(x, y, w, h);
  shapes.push(...mkBox(30, 55, 190, 140));
  shapes.push(...mkBox(260, 55, 190, 140));
  // left: one large lump
  shapes.push(
    sCircle(125, 150, 38, {
      fill: CHEM_FILL.slate,
      stroke: "#475569",
      strokeWidth: 2,
    }),
  );
  // right: many small grains
  const grains: [number, number][] = [
    [300, 170],
    [330, 175],
    [360, 168],
    [390, 172],
    [420, 166],
    [315, 145],
    [345, 140],
    [375, 148],
    [405, 142],
    [435, 150],
    [305, 120],
    [335, 115],
    [365, 125],
    [395, 118],
    [425, 122],
  ];
  for (const [x, y] of grains) {
    shapes.push(
      sCircle(x, y, 8, {
        fill: CHEM_FILL.slate,
        stroke: "#475569",
        strokeWidth: 1.5,
      }),
    );
  }
  labels.push({
    text: "single lump — small surface area",
    at: [125, 30],
    anchor: "middle",
  });
  labels.push({
    text: "powder — large surface area, faster reaction",
    at: [355, 30],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Same mass of solid: the powder exposes far more surface to the reactant, so collisions per second increase.",
  });
}

/**
 * Equilibrium concentration–time graph: reactant falls and product rises to
 * a plateau as equilibrium is reached.
 */
export function equilibriumCurveFigure(opts?: {
  reactantLabel?: string;
  productLabel?: string;
  caption?: string;
}): ALDiagramSpecInput {
  return xyFigure({
    view: { x: [-0.5, 10.5], y: [-0.1, 1.15] },
    curves: [
      {
        points: [
          [0, 1.0],
          [1, 0.78],
          [2, 0.62],
          [3, 0.52],
          [4, 0.46],
          [5, 0.43],
          [6, 0.415],
          [8, 0.4],
          [10, 0.4],
        ],
        smooth: true,
        label: opts?.reactantLabel ?? "reactant",
      },
      {
        points: [
          [0, 0],
          [1, 0.22],
          [2, 0.38],
          [3, 0.48],
          [4, 0.54],
          [5, 0.57],
          [6, 0.585],
          [8, 0.6],
          [10, 0.6],
        ],
        smooth: true,
        label: opts?.productLabel ?? "product",
      },
    ],
    elements: [
      { t: "segment", from: [5.5, 0], to: [5.5, 1.1], dashed: true },
      {
        t: "label",
        at: [5.5, 1.15],
        text: "equilibrium reached",
        offset: [0, 0.3],
      },
      {
        t: "label",
        at: [5, -0.45],
        text: "time",
        offset: [0, 0],
      },
      {
        t: "label",
        at: [-0.6, 0.6],
        text: "concentration",
        offset: [-0.4, 0],
      },
    ],
    caption:
      opts?.caption ??
      "Concentrations level off at equilibrium: forward and reverse rates become equal.",
  });
}
