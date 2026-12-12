import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";

/**
 * Shared figure factories for Cambridge Primary Science (0097).
 *
 * Primary-science figures are mostly labelled illustrations (cells, organs,
 * circuits, planets, life cycles) plus simple data tables and process
 * cycles. Everything is built from the explainer `labeled` / `graph` /
 * `table` / `process` diagram kinds — no image assets needed.
 */
export { acctTable, compareTables, processFigure };

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type Shape = LabeledSpec["shapes"][number];
type FigureLabel = LabeledSpec["labels"][number];

/** Generic labelled-illustration figure: SVG shapes + leader-line labels. */
export function labeledFigure(opts: {
  width?: number;
  height?: number;
  shapes: Shape[];
  labels?: FigureLabel[];
  caption?: string;
}): DiagramSpecInput {
  return {
    kind: "labeled",
    view: { width: opts.width ?? 340, height: opts.height ?? 240 },
    shapes: opts.shapes,
    labels: opts.labels ?? [],
    caption: opts.caption,
  };
}

type GraphSpec = Extract<DiagramSpecInput, { kind: "graph" }>;

/** Cartesian graph figure for data (not functions). */
export function graphFigure(spec: Omit<GraphSpec, "kind">): DiagramSpecInput {
  return { kind: "graph", ...spec };
}

/** Convenience: a single labelled-points data graph. */
export function dataGraph(
  points: [number, number][],
  opts: {
    x: [number, number];
    y: [number, number];
    label?: string;
    caption?: string;
  },
): DiagramSpecInput {
  return graphFigure({
    x: opts.x,
    y: opts.y,
    series: [{ kind: "points", points, label: opts.label }],
    caption: opts.caption,
  });
}

// ---------------------------------------------------------------------------
// Helpers for labelled figures
// ---------------------------------------------------------------------------

const INK = "#334155";
const BLUE = "#2563eb";
const GREEN = "#16a34a";
const AMBER = "#d97706";
const ROSE = "#e11d48";
const VIOLET = "#7c3aed";
const SLATE = "#64748b";

/** Arrow drawn as a shaft line plus a two-stroke head (labeled coords, y down). */
function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string = INK,
  width = 2.5,
): Shape[] {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 9;
  const spread = 0.45;
  return [
    { t: "line", x1, y1, x2, y2, stroke: color, strokeWidth: width },
    {
      t: "line",
      x1: x2,
      y1: y2,
      x2: x2 - hl * Math.cos(ang - spread),
      y2: y2 - hl * Math.sin(ang - spread),
      stroke: color,
      strokeWidth: width,
    },
    {
      t: "line",
      x1: x2,
      y1: y2,
      x2: x2 - hl * Math.cos(ang + spread),
      y2: y2 - hl * Math.sin(ang + spread),
      stroke: color,
      strokeWidth: width,
    },
  ];
}

// ---------------------------------------------------------------------------
// Particles, states and dissolving
// ---------------------------------------------------------------------------

/** Particle model of the three states of matter inside one box. */
export function particleFigure(
  state: "solid" | "liquid" | "gas",
  opts?: { caption?: string },
): DiagramSpecInput {
  const W = 320;
  const H = 190;
  const shapes: Shape[] = [
    {
      t: "rect",
      x: 20,
      y: 20,
      w: W - 40,
      h: H - 40,
      rx: 8,
      fill: "none",
      stroke: "#475569",
      strokeWidth: 2,
    },
  ];
  const dot = (x: number, y: number) =>
    shapes.push({
      t: "circle",
      cx: x,
      cy: y,
      r: 8,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 1,
    });

  if (state === "solid") {
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 6; col++) {
        dot(60 + col * 40, 55 + row * 28);
      }
    }
  } else if (state === "liquid") {
    const pts: [number, number][] = [
      [60, 60],
      [95, 52],
      [130, 62],
      [165, 55],
      [200, 65],
      [235, 58],
      [70, 90],
      [105, 95],
      [140, 88],
      [175, 98],
      [210, 90],
      [245, 95],
      [60, 125],
      [100, 130],
      [135, 122],
      [170, 132],
      [205, 125],
      [240, 130],
      [80, 158],
      [120, 152],
      [160, 160],
      [200, 155],
      [235, 160],
    ];
    for (const [x, y] of pts) dot(x, y);
  } else {
    const pts: [number, number][] = [
      [55, 45],
      [140, 35],
      [230, 50],
      [90, 80],
      [185, 70],
      [265, 95],
      [60, 140],
      [150, 150],
      [240, 135],
      [110, 170],
      [200, 175],
    ];
    for (const [x, y] of pts) dot(x, y);
    for (const [x, y] of pts.slice(0, 4)) {
      shapes.push(...arrow(x + 12, y - 8, x + 26, y - 18, BLUE, 2));
    }
  }

  const caption =
    opts?.caption ??
    (state === "solid"
      ? "Solid: particles packed in a fixed pattern, vibrating in place."
      : state === "liquid"
        ? "Liquid: particles close together but free to move."
        : "Gas: particles far apart, moving fast in all directions.");
  return labeledFigure({ width: W, height: H, shapes, caption });
}

/**
 * Three containers side by side showing solid, liquid and gas — used for
 * "the three states of matter" sections.
 */
export function statesFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 360;
  const H = 240;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  const boxes: { x: number; name: string; kind: "solid" | "liquid" | "gas" }[] =
    [
      { x: 20, name: "solid", kind: "solid" },
      { x: 135, name: "liquid", kind: "liquid" },
      { x: 250, name: "gas", kind: "gas" },
    ];
  for (const b of boxes) {
    // Container.
    shapes.push({
      t: "rect",
      x: b.x,
      y: 40,
      w: 90,
      h: 140,
      rx: 6,
      fill: "none",
      stroke: "#475569",
      strokeWidth: 2,
    });
    if (b.kind === "solid") {
      // Fixed shape block inside.
      shapes.push({
        t: "rect",
        x: b.x + 22,
        y: 110,
        w: 46,
        h: 46,
        rx: 6,
        fill: "url(#g-slate)",
        opacity: 0.8,
      });
      shapes.push({
        t: "rect",
        x: b.x + 30,
        y: 86,
        w: 30,
        h: 24,
        rx: 5,
        fill: "url(#g-slate)",
        opacity: 0.6,
      });
    } else if (b.kind === "liquid") {
      // Liquid fills bottom of container.
      shapes.push({
        t: "rect",
        x: b.x + 4,
        y: 120,
        w: 82,
        h: 56,
        rx: 4,
        fill: "url(#g-cyan)",
        opacity: 0.6,
      });
      // Surface line.
      shapes.push({
        t: "line",
        x1: b.x + 4,
        y1: 120,
        x2: b.x + 86,
        y2: 120,
        stroke: BLUE,
        strokeWidth: 2,
      });
    } else {
      // Scattered dots.
      const pts: [number, number][] = [
        [b.x + 20, 70],
        [b.x + 55, 60],
        [b.x + 75, 85],
        [b.x + 30, 100],
        [b.x + 65, 105],
        [b.x + 45, 130],
        [b.x + 80, 140],
        [b.x + 25, 155],
      ];
      for (const [cx, cy] of pts) {
        shapes.push({
          t: "circle",
          cx,
          cy,
          r: 6,
          fill: "url(#g-slate)",
          opacity: 0.8,
        });
      }
    }
    labels.push({
      text: b.name,
      at: [b.x + 45, 205],
      target: [b.x + 45, 190],
      anchor: "middle",
    });
  }
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Solid keeps its shape, liquid takes the container's shape, gas fills all the space.",
  });
}

/**
 * Beaker of solution: solvent with dissolved solute particles spread through
 * and some undissolved solute settled at the bottom.
 */
export function dissolvingFigure(opts?: {
  solute?: string;
  caption?: string;
}): DiagramSpecInput {
  const W = 300;
  const H = 230;
  const shapes: Shape[] = [
    // Beaker outline.
    {
      t: "rect",
      x: 70,
      y: 30,
      w: 160,
      h: 170,
      rx: 6,
      fill: "none",
      stroke: "#475569",
      strokeWidth: 3,
    },
    // Liquid.
    {
      t: "rect",
      x: 76,
      y: 90,
      w: 148,
      h: 104,
      rx: 4,
      fill: "url(#g-cyan)",
      opacity: 0.45,
    },
    // Stirrer line.
    {
      t: "line",
      x1: 130,
      y1: 30,
      x2: 130,
      y2: 70,
      stroke: INK,
      strokeWidth: 4,
    },
  ];
  // Dissolved particles scattered in the liquid.
  const dissolved: [number, number][] = [
    [110, 130],
    [150, 115],
    [190, 140],
    [130, 165],
    [175, 175],
    [210, 120],
    [105, 180],
    [195, 160],
  ];
  for (const [cx, cy] of dissolved) {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: 5,
      fill: VIOLET,
      opacity: 0.85,
    });
  }
  // Undissolved solute settled at bottom.
  for (const [cx, cy] of [
    [100, 186],
    [125, 190],
    [150, 187],
    [180, 191],
    [205, 186],
    [160, 183],
  ] as const) {
    shapes.push({ t: "circle", cx, cy, r: 7, fill: SLATE });
  }
  const labels: FigureLabel[] = [
    {
      text: opts?.solute ? `solute (${opts.solute})` : "solute",
      at: [40, 195],
      target: [160, 188],
      anchor: "end",
    },
    {
      text: "solvent (water)",
      at: [40, 140],
      target: [95, 140],
      anchor: "end",
    },
    {
      text: "solution",
      at: [262, 130],
      target: [225, 140],
      anchor: "start",
    },
    {
      text: "dissolved particles",
      at: [262, 180],
      target: [200, 170],
      anchor: "start",
    },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Dissolving spreads the solute through the solvent as tiny particles.",
  });
}

// ---------------------------------------------------------------------------
// Biology figures
// ---------------------------------------------------------------------------

/**
 * Arrow chain for food chains and similar sequences: labelled boxes joined
 * by arrows. `items` are labels; optional `subs` add a second line of text
 * inside each box.
 */
export function chainFigure(
  items: string[],
  opts?: {
    subs?: string[];
    caption?: string;
    /** Arrow label shown above the first arrow (e "energy"). */
    arrowLabel?: string;
  },
): DiagramSpecInput {
  const n = items.length;
  const gap = 46;
  const bw = 78;
  const bh = opts?.subs ? 44 : 34;
  const W = n * bw + (n - 1) * gap + 30;
  const H = bh + 70;
  const y = 45;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  items.forEach((item, i) => {
    const x = 15 + i * (bw + gap);
    shapes.push({
      t: "rect",
      x,
      y,
      w: bw,
      h: bh,
      rx: 8,
      fill: "url(#g-green)",
      opacity: 0.35,
      stroke: GREEN,
      strokeWidth: 2,
    });
    labels.push({
      text: item,
      at: [x + bw / 2, y + (opts?.subs ? 20 : bh / 2 + 4)],
      target: [x + bw / 2, y + (opts?.subs ? 20 : bh / 2 + 4)],
      anchor: "middle",
    });
    if (opts?.subs?.[i]) {
      labels.push({
        text: opts.subs[i],
        at: [x + bw / 2, y + 34],
        target: [x + bw / 2, y + 34],
        anchor: "middle",
      });
    }
    if (i < n - 1) {
      shapes.push(
        ...arrow(x + bw + 4, y + bh / 2, x + bw + gap - 4, y + bh / 2, INK),
      );
    }
  });
  if (opts?.arrowLabel) {
    labels.push({
      text: opts.arrowLabel,
      at: [15 + bw + gap / 2 - 12, y - 10],
      anchor: "middle",
    });
  }
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Arrows point from the food to the eater — energy flows along them.",
  });
}

/** Labelled flower cross-section: sepals, petals, stamens, pistil, ovule. */
export function flowerFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 250;
  const cx = 170;
  const cy = 120;
  const shapes: Shape[] = [];
  // Stem.
  shapes.push({
    t: "rect",
    x: cx - 6,
    y: cy + 60,
    w: 12,
    h: 110,
    rx: 6,
    fill: "url(#g-green)",
    opacity: 0.7,
  });
  // Sepals (green, behind).
  for (const a of [-160, -120, -60, 0, 60, 120, 160]) {
    const rad = (a * Math.PI) / 180;
    const sx = cx + Math.cos(rad) * 95;
    const sy = cy - 20 + Math.sin(rad) * 55;
    shapes.push({
      t: "ellipse",
      cx: sx,
      cy: sy,
      rx: 16,
      ry: 7,
      rotate: (a * 180) / Math.PI,
      fill: "url(#g-lime)",
      opacity: 0.8,
    });
  }
  // Petals (pink, middle ring).
  for (const a of [-140, -95, -50, -5, 40, 85, 130]) {
    const rad = (a * Math.PI) / 180;
    const px = cx + Math.cos(rad) * 70;
    const py = cy - 15 + Math.sin(rad) * 42;
    shapes.push({
      t: "ellipse",
      cx: px,
      cy: py,
      rx: 20,
      ry: 9,
      rotate: (a * 180) / Math.PI,
      fill: "url(#g-rose)",
      opacity: 0.75,
    });
  }
  // Stamens: filament + anther.
  for (const a of [-70, -35, 0, 35, 70]) {
    const rad = (a * Math.PI) / 180;
    const fx = cx + Math.cos(rad) * 34;
    const fy = cy - 12 + Math.sin(rad) * 20;
    shapes.push({
      t: "line",
      x1: cx,
      y1: cy - 5,
      x2: fx,
      y2: fy,
      stroke: AMBER,
      strokeWidth: 2,
    });
    shapes.push({
      t: "circle",
      cx: fx,
      cy: fy,
      r: 5,
      fill: "url(#g-amber)",
    });
  }
  // Pistil (carpel) with ovary and ovule.
  shapes.push({
    t: "ellipse",
    cx,
    cy: cy - 2,
    rx: 13,
    ry: 20,
    fill: "url(#g-violet)",
    opacity: 0.55,
    stroke: VIOLET,
    strokeWidth: 1.5,
  });
  shapes.push({ t: "circle", cx, cy: cy + 16, r: 6, fill: VIOLET });
  shapes.push({
    t: "circle",
    cx,
    cy: cy + 4,
    r: 4,
    fill: "#fbbf24",
    stroke: AMBER,
    strokeWidth: 1,
  });
  const labels: FigureLabel[] = [
    { text: "petal", at: [60, 60], target: [105, 88], anchor: "end" },
    { text: "sepal", at: [280, 200], target: [255, 160], anchor: "start" },
    { text: "stamen", at: [280, 70], target: [225, 105], anchor: "start" },
    { text: "pistil", at: [50, 130], target: [160, 120], anchor: "end" },
    { text: "ovule", at: [60, 195], target: [cx, cy + 14], anchor: "end" },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Flower parts: petals attract pollinators; stamens are male; the pistil is female.",
  });
}

/** Teeth: a jaw arc with incisor, canine and molar labelled. */
export function teethFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 150;
  const shapes: Shape[] = [];
  // Jaw line.
  shapes.push({
    t: "path",
    d: "M 40 120 Q 170 40 300 120",
    fill: "none",
    stroke: "#94a3b8",
    strokeWidth: 4,
  });
  // Teeth hanging from the arc.
  const teeth: { x: number; w: number; h: number; name: string }[] = [
    { x: 95, w: 18, h: 34, name: "incisor" },
    { x: 125, w: 16, h: 30, name: "incisor" },
    { x: 170, w: 14, h: 44, name: "canine" },
    { x: 215, w: 22, h: 36, name: "molar" },
    { x: 255, w: 22, h: 36, name: "molar" },
  ];
  for (const t of teeth) {
    shapes.push({
      t: "rect",
      x: t.x,
      y: 96,
      w: t.w,
      h: t.h,
      rx: 5,
      fill: "url(#g-amber)",
      opacity: 0.85,
      stroke: "#b45309",
      strokeWidth: 1.5,
    });
  }
  const labels: FigureLabel[] = [
    { text: "incisors — cut", at: [60, 60], target: [104, 110], anchor: "end" },
    {
      text: "canine — tear",
      at: [170, 45],
      target: [177, 96],
      anchor: "middle",
    },
    {
      text: "molars — grind",
      at: [300, 80],
      target: [270, 115],
      anchor: "start",
    },
  ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Different teeth do different jobs: cut, tear and grind.",
  });
}

// ---------------------------------------------------------------------------
// Physics & space figures
// ---------------------------------------------------------------------------

/**
 * Forces on a box: arrows pointing in compass directions from the box
 * centre. Directions are compass directions in figure coords (y down):
 * "down" gravity, "up", "left", "right".
 */
export function forcesFigure(opts: {
  forces: {
    name: string;
    direction: "up" | "down" | "left" | "right";
    length?: number;
    color?: string;
  }[];
  objectLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const W = 340;
  const H = 240;
  const cx = 170;
  const cy = 120;
  const shapes: Shape[] = [
    // Ground hint.
    {
      t: "line",
      x1: 40,
      y1: 200,
      x2: 300,
      y2: 200,
      stroke: "#94a3b8",
      strokeWidth: 2,
    },
    // Object.
    {
      t: "rect",
      x: cx - 45,
      y: cy - 30,
      w: 90,
      h: 60,
      rx: 8,
      fill: "url(#g-slate)",
      opacity: 0.7,
      stroke: "#475569",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [];
  const vec: Record<string, [number, number]> = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0],
  };
  for (const f of opts.forces) {
    const d = vec[f.direction];
    const len = (f.length ?? 1.6) * 45;
    const x1 = cx + d[0] * 50;
    const y1 = cy + d[1] * 34;
    const x2 = cx + d[0] * (50 + len);
    const y2 = cy + d[1] * (34 + len);
    shapes.push(...arrow(x1, y1, x2, y2, f.color ?? INK));
    const lx = (x1 + x2) / 2 + (d[1] !== 0 ? 30 : 0);
    const ly = (y1 + y2) / 2 + (d[0] !== 0 ? -12 : 0);
    labels.push({ text: f.name, at: [lx, ly], anchor: "start" });
  }
  if (opts.objectLabel) {
    labels.push({
      text: opts.objectLabel,
      at: [cx, cy + 78],
      target: [cx, cy + 30],
      anchor: "middle",
    });
  }
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts.caption ??
      "Forces are pushes and pulls shown as arrows — length suggests strength.",
  });
}

/**
 * Magnetism: two bar magnets with labelled poles. `arrangement` picks
 * "attract" (unlike poles facing) or "repel" (like poles facing).
 */
export function magnetFigure(
  arrangement: "attract" | "repel" = "attract",
  opts?: { caption?: string },
): DiagramSpecInput {
  const W = 340;
  const H = 150;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  const y = 45;
  const h = 34;
  // Left magnet.
  const leftN = arrangement === "attract" ? "S" : "N";
  const rightN = arrangement === "attract" ? "N" : "S";
  shapes.push({
    t: "rect",
    x: 40,
    y,
    w: 60,
    h,
    rx: 6,
    fill: leftN === "N" ? "url(#g-rose)" : "url(#g-slate)",
    stroke: INK,
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "rect",
    x: 100,
    y,
    w: 60,
    h,
    rx: 6,
    fill: leftN === "S" ? "url(#g-rose)" : "url(#g-slate)",
    stroke: INK,
    strokeWidth: 1.5,
  });
  // Right magnet.
  shapes.push({
    t: "rect",
    x: 240,
    y,
    w: 60,
    h,
    rx: 6,
    fill: rightN === "N" ? "url(#g-rose)" : "url(#g-slate)",
    stroke: INK,
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "rect",
    x: 180,
    y,
    w: 60,
    h,
    rx: 6,
    fill: rightN === "S" ? "url(#g-rose)" : "url(#g-slate)",
    stroke: INK,
    strokeWidth: 1.5,
  });
  // Pole letters inside halves.
  labels.push(
    { text: "N", at: [70, y + h / 2 + 4], anchor: "middle" },
    { text: "S", at: [130, y + h / 2 + 4], anchor: "middle" },
    { text: "S", at: [210, y + h / 2 + 4], anchor: "middle" },
    { text: "N", at: [270, y + h / 2 + 4], anchor: "middle" },
  );
  // Interaction arrows between facing poles.
  if (arrangement === "attract") {
    shapes.push(...arrow(168, y + h / 2, 192, y + h / 2, GREEN));
    shapes.push(...arrow(172, y + h / 2 - 14, 188, y + h / 2 - 14, GREEN));
  } else {
    shapes.push(...arrow(172, y + h / 2 - 12, 188, y + h / 2 - 12, ROSE));
    shapes.push(...arrow(188, y + h / 2 + 12, 172, y + h / 2 + 12, ROSE));
  }
  labels.push({
    text:
      arrangement === "attract" ? "unlike poles attract" : "like poles repel",
    at: [170, y - 18],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Magnets have north and south poles — like poles repel, unlike poles attract.",
  });
}

/**
 * Simple series circuit: cell, connecting wires, lamp (bulb), and an
 * optional open switch / break.
 */
export function circuitFigure(opts?: {
  /** Draw an open switch (break) in the bottom wire. */
  open?: boolean;
  /** Draw the lamp unlit (no complete loop). */
  broken?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const W = 340;
  const H = 240;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  const x0 = 70;
  const x1 = 270;
  const y0 = 50;
  const y1 = 190;
  const wire = "#475569";
  // Wires: top, right, bottom, left.
  shapes.push({
    t: "line",
    x1: x0,
    y1: y0,
    x2: x1,
    y2: y0,
    stroke: wire,
    strokeWidth: 3,
  });
  shapes.push({
    t: "line",
    x1: x1,
    y1: y0,
    x2: x1,
    y2: y1,
    stroke: wire,
    strokeWidth: 3,
  });
  // Bottom wire with optional switch gap.
  if (opts?.open || opts?.broken) {
    shapes.push({
      t: "line",
      x1: x0,
      y1: y1,
      x2: 155,
      y2: y1,
      stroke: wire,
      strokeWidth: 3,
    });
    shapes.push({
      t: "line",
      x1: 185,
      y1: y1,
      x2: x1,
      y2: y1,
      stroke: wire,
      strokeWidth: 3,
    });
    // Open switch lever.
    shapes.push({
      t: "line",
      x1: 155,
      y1: y1,
      x2: 178,
      y2: y1 - 26,
      stroke: INK,
      strokeWidth: 4,
    });
    shapes.push({ t: "circle", cx: 155, cy: y1, r: 4, fill: INK });
    shapes.push({ t: "circle", cx: 185, cy: y1, r: 4, fill: INK });
    labels.push({
      text: "open switch",
      at: [200, y1 + 20],
      target: [170, y1 - 10],
      anchor: "start",
    });
  } else {
    shapes.push({
      t: "line",
      x1: x0,
      y1: y1,
      x2: x1,
      y2: y1,
      stroke: wire,
      strokeWidth: 3,
    });
    // Closed switch lever.
    shapes.push({
      t: "line",
      x1: 155,
      y1: y1,
      x2: 185,
      y2: y1,
      stroke: INK,
      strokeWidth: 4,
    });
    shapes.push({ t: "circle", cx: 155, cy: y1, r: 4, fill: INK });
    shapes.push({ t: "circle", cx: 185, cy: y1, r: 4, fill: INK });
    labels.push({
      text: "switch (closed)",
      at: [200, y1 + 20],
      target: [170, y1],
      anchor: "start",
    });
  }
  shapes.push({
    t: "line",
    x1: x0,
    y1: y0,
    x2: x0,
    y2: y1,
    stroke: wire,
    strokeWidth: 3,
  });
  // Cell (battery) on left wire.
  shapes.push({
    t: "rect",
    x: x0 - 16,
    y: y0 + 55,
    w: 10,
    h: 60,
    fill: "url(#g-amber)",
    stroke: INK,
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "rect",
    x: x0 - 4,
    y: y0 + 70,
    w: 10,
    h: 30,
    fill: "url(#g-rose)",
    stroke: INK,
    strokeWidth: 1.5,
  });
  labels.push({
    text: "cell",
    at: [x0 - 40, y0 + 100],
    target: [x0 - 8, y0 + 90],
    anchor: "end",
  });
  // Lamp on top wire.
  const lx = (x0 + x1) / 2;
  shapes.push({
    t: "circle",
    cx: lx,
    cy: y0 - 16,
    r: 20,
    fill: opts?.broken || opts?.open ? "none" : "url(#g-amber)",
    opacity: 0.9,
    stroke: INK,
    strokeWidth: 2.5,
  });
  shapes.push({
    t: "line",
    x1: lx - 20,
    y1: y0 - 16,
    x2: lx - 8,
    y2: y0,
    stroke: wire,
    strokeWidth: 3,
  });
  shapes.push({
    t: "line",
    x1: lx + 20,
    y1: y0 - 16,
    x2: lx + 8,
    y2: y0,
    stroke: wire,
    strokeWidth: 3,
  });
  // Filament X inside bulb.
  shapes.push({
    t: "line",
    x1: lx - 6,
    y1: y0 - 24,
    x2: lx + 6,
    y2: y0 - 8,
    stroke: "#b45309",
    strokeWidth: 2,
  });
  shapes.push({
    t: "line",
    x1: lx - 6,
    y1: y0 - 8,
    x2: lx + 6,
    y2: y0 - 24,
    stroke: "#b45309",
    strokeWidth: 2,
  });
  labels.push({ text: "lamp", at: [lx, y0 - 52], anchor: "middle" });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "A complete loop lets current flow; any break (open switch, loose wire) stops it.",
  });
}

// ---------------------------------------------------------------------------
// Earth & space figures
// ---------------------------------------------------------------------------

/** Solar system: Sun with eight planets on orbit paths. */
export function solarSystemFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 480;
  const H = 480;
  const cx = 240;
  const cy = 240;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  // Orbits (inner to outer).
  for (const r of [45, 72, 99, 126, 155, 184, 213, 242]) {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r,
      fill: "none",
      stroke: "#cbd5e1",
      strokeWidth: 1.5,
    });
  }
  // Sun.
  shapes.push({
    t: "circle",
    cx,
    cy,
    r: 26,
    fill: "url(#g-amber)",
    stroke: "#d97706",
    strokeWidth: 2,
  });
  labels.push({ text: "Sun", at: [cx, cy - 38], anchor: "middle" });
  // Planets: [name, orbit radius, angleDeg, radius, color]
  const planets: [string, number, number, number, string][] = [
    ["Mercury", 45, 200, 5, "#94a3b8"],
    ["Venus", 72, 320, 7, "#fbbf24"],
    ["Earth", 99, 90, 7, BLUE],
    ["Mars", 126, 250, 6, ROSE],
    ["Jupiter", 155, 30, 13, "#d97706"],
    ["Saturn", 184, 140, 12, "#eab308"],
    ["Uranus", 213, 300, 9, "#67e8f9"],
    ["Neptune", 242, 60, 9, VIOLET],
  ];
  planets.forEach(([name, r, deg, pr, color], i) => {
    const a = (deg * Math.PI) / 180;
    const px = cx + r * Math.cos(a);
    const py = cy + r * Math.sin(a);
    shapes.push({
      t: "circle",
      cx: px,
      cy: py,
      r: pr,
      fill: color,
      opacity: 0.9,
    });
    // Alternate label positions.
    const ly = py + (i % 2 === 0 ? -pr - 8 : pr + 14);
    labels.push({
      text: name,
      at: [px, Math.max(14, Math.min(H - 8, ly))],
      target: [px, py],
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
      "The Sun is at the centre; eight planets orbit it. Earth is the only known planet with life.",
  });
}

/** Earth with day/night halves and the Sun's rays. */
export function dayNightFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 230;
  const cx = 170;
  const cy = 115;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  // Sun rays from left.
  for (const dy of [-50, -25, 0, 25, 50]) {
    shapes.push({
      t: "line",
      x1: 15,
      y1: cy + dy - 30,
      x2: cx - 70,
      y2: cy + dy,
      stroke: "#fbbf24",
      strokeWidth: 2,
      dashed: true,
    });
  }
  shapes.push({
    t: "circle",
    cx: 28,
    cy: cy - 55,
    r: 18,
    fill: "url(#g-amber)",
    stroke: "#d97706",
    strokeWidth: 2,
  });
  // Earth.
  shapes.push({ t: "circle", cx, cy, r: 62, fill: "#1e3a8a", opacity: 0.9 });
  // Day half (left): light overlay.
  shapes.push({
    t: "path",
    d: `M ${cx} ${cy - 62} A 62 62 0 0 0 ${cx} ${cy + 62} Z`,
    fill: "#fef3c7",
    opacity: 0.85,
  });
  // Continents hint on day side.
  shapes.push({
    t: "ellipse",
    cx: cx - 30,
    cy: cy - 15,
    rx: 16,
    ry: 10,
    fill: GREEN,
    opacity: 0.8,
  });
  shapes.push({
    t: "ellipse",
    cx: cx - 25,
    cy: cy + 25,
    rx: 12,
    ry: 8,
    fill: GREEN,
    opacity: 0.8,
  });
  // Axis tilt line.
  shapes.push({
    t: "line",
    x1: cx - 15,
    y1: cy - 78,
    x2: cx + 15,
    y2: cy + 78,
    stroke: INK,
    strokeWidth: 3,
  });
  labels.push(
    { text: "Sun", at: [28, cy - 82], anchor: "middle" },
    { text: "day", at: [cx - 38, cy - 70], anchor: "middle" },
    { text: "night", at: [cx + 40, cy - 70], anchor: "middle" },
    {
      text: "axis of rotation",
      at: [cx + 60, cy + 60],
      target: [cx + 14, cy + 60],
      anchor: "start",
    },
  );
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Earth spins on its axis — the sunlit side has day, the dark side has night.",
  });
}

/** Earth's layers: crust, mantle, core as concentric circles. */
export function earthLayersFigure(opts?: {
  /** Show a volcano/earthquake break in the crust. */
  boundary?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const W = 340;
  const H = 250;
  const cx = 170;
  const cy = 125;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  // Core.
  shapes.push({
    t: "circle",
    cx,
    cy,
    r: 26,
    fill: "url(#g-rose)",
    stroke: "#be123c",
    strokeWidth: 2,
  });
  // Mantle.
  shapes.push({
    t: "circle",
    cx,
    cy,
    r: 58,
    fill: "url(#g-amber)",
    opacity: 0.7,
    stroke: "#d97706",
    strokeWidth: 2,
  });
  // Crust ring.
  shapes.push({
    t: "circle",
    cx,
    cy,
    r: 88,
    fill: "none",
    stroke: "#65a30d",
    strokeWidth: 10,
  });
  if (opts?.boundary) {
    // Crack in crust at top + magma plume.
    shapes.push({
      t: "path",
      d: `M ${cx - 12} ${cy - 88} L ${cx - 4} ${cy - 55} L ${cx - 14} ${cy - 40}`,
      fill: "none",
      stroke: ROSE,
      strokeWidth: 4,
    });
    shapes.push({
      t: "path",
      d: `M ${cx - 4} ${cy - 88} L ${cx + 8} ${cy - 60} L ${cx - 2} ${cy - 45}`,
      fill: "none",
      stroke: "#f97316",
      strokeWidth: 5,
    });
  }
  labels.push(
    {
      text: "crust",
      at: [cx + 100, cy - 60],
      target: [cx + 60, cy - 70],
      anchor: "start",
    },
    {
      text: "mantle",
      at: [cx + 100, cy + 20],
      target: [cx + 52, cy + 10],
      anchor: "start",
    },
    {
      text: "core",
      at: [cx + 70, cy + 95],
      target: [cx + 18, cy + 18],
      anchor: "start",
    },
  );
  if (opts?.boundary) {
    labels.push({
      text: "magma",
      at: [cx - 90, cy - 80],
      target: [cx - 8, cy - 60],
      anchor: "end",
    });
  }
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Earth's layers: thin crust, thick hot mantle, hot core at the centre.",
  });
}

/** Volcano cross-section: mountain, magma chamber, lava flow. */
export function volcanoFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 240;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  // Mountain (two slopes).
  shapes.push({
    t: "path",
    d: "M 40 210 L 150 60 L 260 210 Z",
    fill: "url(#g-slate)",
    opacity: 0.85,
    stroke: "#475569",
    strokeWidth: 2,
  });
  // Crater notch.
  shapes.push({
    t: "path",
    d: "M 138 66 L 162 66 L 156 82 L 144 82 Z",
    fill: "#1e293b",
  });
  // Magma chamber.
  shapes.push({
    t: "path",
    d: "M 120 210 Q 150 160 180 210 Z",
    fill: "url(#g-rose)",
    opacity: 0.9,
  });
  // Vent channel.
  shapes.push({
    t: "path",
    d: "M 146 82 L 150 150 L 154 82 Z",
    fill: "url(#g-rose)",
    opacity: 0.8,
  });
  // Lava flow down the slope.
  shapes.push({
    t: "path",
    d: "M 160 90 Q 190 140 230 205 L 205 210 Q 175 160 152 100 Z",
    fill: "#f97316",
    opacity: 0.85,
  });
  // Eruption particles.
  for (const [px, py] of [
    [150, 45],
    [165, 35],
    [140, 38],
    [158, 22],
  ] as const) {
    shapes.push({ t: "circle", cx: px, cy: py, r: 5, fill: "#f97316" });
  }
  labels.push(
    { text: "lava", at: [255, 190], target: [215, 190], anchor: "start" },
    { text: "vent", at: [95, 110], target: [150, 110], anchor: "end" },
    { text: "magma chamber", at: [60, 205], target: [150, 195], anchor: "end" },
    { text: "crust", at: [70, 40], target: [110, 90], anchor: "end" },
  );
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Magma rises through a vent and erupts as lava — a volcanic eruption.",
  });
}

/** Light source, opaque object and shadow on a screen. */
export function shadowFigure(opts?: {
  /** Low sun → longer, stretched shadow. */
  lowSun?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const W = 340;
  const H = 230;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  const sunY = opts?.lowSun ? 60 : 45;
  const objX = 150;
  const screenX = 275;
  // Sun.
  shapes.push({
    t: "circle",
    cx: 45,
    cy: sunY,
    r: 20,
    fill: "url(#g-amber)",
    stroke: "#d97706",
    strokeWidth: 2,
  });
  labels.push({ text: "light source", at: [45, sunY - 32], anchor: "middle" });
  // Light rays to object top and bottom.
  const objTop = 105;
  const objBot = 160;
  shapes.push({
    t: "line",
    x1: 65,
    y1: sunY + 12,
    x2: objX,
    y2: objTop,
    stroke: "#fbbf24",
    strokeWidth: 2,
  });
  shapes.push({
    t: "line",
    x1: 65,
    y1: sunY - 12,
    x2: objX,
    y2: objTop - 10,
    stroke: "#fbbf24",
    strokeWidth: 2,
  });
  shapes.push({
    t: "line",
    x1: 65,
    y1: sunY + 20,
    x2: objX,
    y2: objBot,
    stroke: "#fbbf24",
    strokeWidth: 2,
  });
  // Opaque object (vertical block).
  shapes.push({
    t: "rect",
    x: objX - 12,
    y: objTop,
    w: 24,
    h: objBot - objTop,
    rx: 4,
    fill: "url(#g-slate)",
    opacity: 0.9,
    stroke: "#334155",
    strokeWidth: 2,
  });
  labels.push({
    text: "opaque object",
    at: [objX - 30, 132],
    target: [objX - 12, 132],
    anchor: "end",
  });
  // Screen.
  shapes.push({
    t: "rect",
    x: screenX,
    y: 40,
    w: 14,
    h: 160,
    rx: 4,
    fill: "url(#g-slate)",
    opacity: 0.5,
    stroke: "#475569",
    strokeWidth: 2,
  });
  labels.push({ text: "screen", at: [screenX + 7, 215], anchor: "middle" });
  // Shadow on screen: rays continuing past object to screen.
  const spread = opts?.lowSun ? 60 : 30;
  shapes.push({
    t: "path",
    d: `M ${screenX} ${objTop - spread / 2} L ${screenX + 14} ${objTop - spread / 2} L ${screenX + 14} ${objBot + spread / 2} L ${screenX} ${objBot + spread / 2} Z`,
    fill: "#1e293b",
    opacity: 0.85,
  });
  labels.push({
    text: "shadow",
    at: [screenX + 7, Math.min(225, objBot + spread / 2 + 16)],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Light travels in straight lines — an opaque object blocks it and casts a shadow.",
  });
}

/** How we see: light reflects off an object into an eye. */
export function seeingFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 210;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  // Sun.
  shapes.push({
    t: "circle",
    cx: 45,
    cy: 60,
    r: 18,
    fill: "url(#g-amber)",
    stroke: "#d97706",
    strokeWidth: 2,
  });
  labels.push({ text: "light source", at: [45, 30], anchor: "middle" });
  // Object (tree/ball).
  shapes.push({
    t: "circle",
    cx: 170,
    cy: 120,
    r: 30,
    fill: "url(#g-green)",
    opacity: 0.8,
    stroke: GREEN,
    strokeWidth: 2,
  });
  labels.push({ text: "object", at: [170, 165], anchor: "middle" });
  // Incident rays.
  shapes.push({
    t: "line",
    x1: 63,
    y1: 66,
    x2: 145,
    y2: 105,
    stroke: "#fbbf24",
    strokeWidth: 2,
  });
  shapes.push({
    t: "line",
    x1: 63,
    y1: 80,
    x2: 148,
    y2: 118,
    stroke: "#fbbf24",
    strokeWidth: 2,
  });
  // Reflected ray to eye.
  shapes.push({
    t: "line",
    x1: 195,
    y1: 105,
    x2: 275,
    y2: 70,
    stroke: BLUE,
    strokeWidth: 2,
  });
  shapes.push({
    t: "line",
    x1: 198,
    y1: 122,
    x2: 278,
    y2: 95,
    stroke: BLUE,
    strokeWidth: 2,
  });
  // Eye.
  shapes.push({
    t: "path",
    d: "M 268 60 Q 292 75 268 92 Q 280 76 268 60 Z",
    fill: "url(#g-cyan)",
    opacity: 0.9,
    stroke: BLUE,
    strokeWidth: 1.5,
  });
  shapes.push({ t: "circle", cx: 279, cy: 76, r: 6, fill: "#0ea5e9" });
  labels.push({
    text: "eye",
    at: [310, 76],
    target: [285, 76],
    anchor: "start",
  });
  labels.push({
    text: "reflected light",
    at: [250, 45],
    target: [240, 75],
    anchor: "start",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "We see objects when light reflects off them into our eyes.",
  });
}

/** Sound: a vibrating ruler/string sending waves to an ear. */
export function soundFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 200;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  // Vibrating ruler (clamped at left).
  shapes.push({
    t: "rect",
    x: 20,
    y: 90,
    w: 14,
    h: 90,
    fill: "url(#g-slate)",
    stroke: "#475569",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "path",
    d: "M 34 100 Q 60 70 90 100 Q 120 130 150 100",
    fill: "none",
    stroke: BLUE,
    strokeWidth: 4,
  });
  // Vibration arrows.
  shapes.push(...arrow(105, 78, 105, 60, BLUE));
  shapes.push(...arrow(135, 122, 135, 140, BLUE));
  labels.push({
    text: "vibrating object",
    at: [110, 40],
    target: [110, 85],
    anchor: "middle",
  });
  // Air particles between source and ear.
  for (const [px, py] of [
    [185, 100],
    [215, 100],
    [245, 100],
    [200, 130],
    [230, 130],
  ] as const) {
    shapes.push({
      t: "circle",
      cx: px,
      cy: py,
      r: 6,
      fill: "url(#g-cyan)",
      stroke: BLUE,
      strokeWidth: 1,
    });
  }
  // Sound wave arcs.
  for (const r of [30, 55, 80]) {
    shapes.push({
      t: "path",
      d: `M ${150 + r} 100 A ${r} ${r} 0 0 1 ${150 + r} ${100 - r * 0.2}`,
      fill: "none",
      stroke: "#7dd3fc",
      strokeWidth: 2,
      opacity: 0.7,
    });
  }
  labels.push({
    text: "air particles carry sound",
    at: [215, 160],
    target: [215, 130],
    anchor: "middle",
  });
  // Ear.
  shapes.push({
    t: "path",
    d: "M 305 75 Q 330 90 305 115 Q 318 95 305 75 Z",
    fill: "url(#g-rose)",
    opacity: 0.85,
    stroke: ROSE,
    strokeWidth: 1.5,
  });
  shapes.push({ t: "circle", cx: 315, cy: 95, r: 6, fill: "#f43f5e" });
  labels.push({
    text: "ear",
    at: [325, 125],
    target: [310, 100],
    anchor: "start",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Vibrations push air particles — the sound waves travel to your ears.",
  });
}

/** Seasons: Earth's tilted axis orbiting the Sun. */
export function seasonsFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 360;
  const H = 250;
  const cx = 180;
  const cy = 125;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  // Sun.
  shapes.push({
    t: "circle",
    cx,
    cy,
    r: 26,
    fill: "url(#g-amber)",
    stroke: "#d97706",
    strokeWidth: 2,
  });
  labels.push({ text: "Sun", at: [cx, cy - 38], anchor: "middle" });
  // Orbit ellipse.
  shapes.push({
    t: "ellipse",
    cx,
    cy,
    rx: 145,
    ry: 85,
    fill: "none",
    stroke: "#94a3b8",
    strokeWidth: 2,
    rotate: -15,
  });
  // Earth at two positions: June (left, N tilts to Sun) & December (right).
  const earthAt = (
    x: number,
    y: number,
    towards: boolean,
    name: string,
    sea: string,
  ) => {
    shapes.push({
      t: "circle",
      cx: x,
      cy: y,
      r: 16,
      fill: sea,
      stroke: INK,
      strokeWidth: 1.5,
    });
    // Axis tilt.
    shapes.push({
      t: "line",
      x1: x - 6,
      y1: y - 24,
      x2: x + 6,
      y2: y + 24,
      stroke: INK,
      strokeWidth: 2.5,
    });
    // Hemisphere highlight.
    const topY = towards ? y - 12 : y + 12;
    shapes.push({
      t: "ellipse",
      cx: x,
      cy: topY,
      rx: 12,
      ry: 6,
      fill: towards ? "#fef3c7" : "#1e3a8a",
      opacity: 0.7,
    });
    labels.push({ text: name, at: [x, y + 34], anchor: "middle" });
  };
  earthAt(cx - 140, cy - 25, true, "June", BLUE);
  earthAt(cx + 140, cy + 25, false, "December", BLUE);
  labels.push({
    text: "axis tilt ~23.5°",
    at: [cx - 140, cy - 70],
    target: [cx - 140, cy - 40],
    anchor: "middle",
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Earth's tilted axis means each hemisphere gets more or less sunlight during the year — that makes the seasons.",
  });
}

/** Moon phases row: new, crescent, half, gibbous, full. */
export function moonPhasesFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 360;
  const H = 110;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  const phases: [string, "new" | "crescent" | "half" | "gibbous" | "full"][] = [
    ["new", "new"],
    ["crescent", "crescent"],
    ["half", "half"],
    ["gibbous", "gibbous"],
    ["full", "full"],
  ];
  phases.forEach(([name, kind], i) => {
    const x = 40 + i * 70;
    const y = 45;
    const r = 20;
    if (kind === "full") {
      shapes.push({
        t: "circle",
        cx: x,
        cy: y,
        r,
        fill: "#e2e8f0",
        stroke: SLATE,
        strokeWidth: 1.5,
      });
    } else if (kind === "new") {
      shapes.push({
        t: "circle",
        cx: x,
        cy: y,
        r,
        fill: "#0f172a",
        stroke: SLATE,
        strokeWidth: 1.5,
      });
    } else if (kind === "half") {
      shapes.push({
        t: "circle",
        cx: x,
        cy: y,
        r,
        fill: "#0f172a",
        stroke: SLATE,
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "path",
        d: `M ${x} ${y - r} A ${r} ${r} 0 0 1 ${x} ${y + r} Z`,
        fill: "#e2e8f0",
      });
    } else if (kind === "crescent") {
      shapes.push({
        t: "circle",
        cx: x,
        cy: y,
        r,
        fill: "#0f172a",
        stroke: SLATE,
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "path",
        d: `M ${x - r * 0.4} ${y - r} A ${r * 1.15} ${r} 0 0 0 ${x - r * 0.4} ${y + r} A ${r * 0.55} ${r} 0 0 1 ${x - r * 0.4} ${y - r} Z`,
        fill: "#e2e8f0",
      });
    } else {
      // gibbous: mostly lit.
      shapes.push({
        t: "circle",
        cx: x,
        cy: y,
        r,
        fill: "#e2e8f0",
        stroke: SLATE,
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "path",
        d: `M ${x + r * 0.5} ${y - r} A ${r * 0.9} ${r} 0 0 0 ${x + r * 0.5} ${y + r} A ${r * 0.6} ${r} 0 0 1 ${x + r * 0.5} ${y - r} Z`,
        fill: "#0f172a",
        opacity: 0.85,
      });
    }
    labels.push({ text: name, at: [x, y + r + 14], anchor: "middle" });
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "The Moon's phases change as it orbits Earth — from new to full and back again.",
  });
}

/** Whole-plant diagram: roots, stem, leaves, flower, sun and water. */
export function plantFigure(opts?: { caption?: string }): DiagramSpecInput {
  const W = 340;
  const H = 270;
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];

  // Sun (top right) with rays.
  shapes.push({ t: "circle", cx: 292, cy: 38, r: 22, fill: "#fbbf24" });
  for (const [x1, y1, x2, y2] of [
    [292, 8, 292, 14],
    [292, 62, 292, 68],
    [262, 38, 268, 38],
    [316, 38, 322, 38],
    [271, 17, 275, 21],
    [309, 55, 313, 59],
    [313, 17, 309, 21],
    [275, 55, 271, 59],
  ] as const) {
    shapes.push({
      t: "line",
      x1,
      y1,
      x2,
      y2,
      stroke: "#f59e0b",
      strokeWidth: 3,
    });
  }

  // Soil.
  shapes.push({
    t: "rect",
    x: 0,
    y: 212,
    w: W,
    h: H - 212,
    fill: "#b45309",
  });
  shapes.push({
    t: "line",
    x1: 0,
    y1: 212,
    x2: W,
    y2: 212,
    stroke: "#78350f",
    strokeWidth: 3,
  });

  // Roots (below soil surface).
  for (const d of [
    "M 168 214 Q 150 236 128 252",
    "M 172 214 Q 178 240 196 254",
    "M 170 214 L 170 258",
    "M 170 214 Q 158 230 142 240",
    "M 170 214 Q 184 232 200 244",
  ]) {
    shapes.push({
      t: "path",
      d,
      fill: "none",
      stroke: "#92400e",
      strokeWidth: 4,
    });
  }

  // Stem.
  shapes.push({
    t: "rect",
    x: 164,
    y: 96,
    w: 12,
    h: 118,
    rx: 6,
    fill: "#16a34a",
  });

  // Leaves (left and right).
  shapes.push({
    t: "path",
    d: "M 168 130 Q 118 108 96 132 Q 128 148 168 142 Z",
    fill: "#22c55e",
  });
  shapes.push({
    t: "path",
    d: "M 176 150 Q 226 128 248 152 Q 216 168 176 160 Z",
    fill: "#22c55e",
  });

  // Flower.
  for (const [cx, cy] of [
    [156, 84],
    [184, 84],
    [170, 72],
    [170, 96],
  ] as const) {
    shapes.push({ t: "circle", cx, cy, r: 12, fill: "#f472b6" });
  }
  shapes.push({ t: "circle", cx: 170, cy: 84, r: 9, fill: "#facc15" });

  // Water drops in soil.
  for (const [cx, cy] of [
    [120, 230],
    [205, 236],
    [160, 246],
  ] as const) {
    shapes.push({ t: "circle", cx, cy, r: 5, fill: "#38bdf8" });
  }

  labels.push(
    { text: "sunlight", at: [250, 14], target: [285, 22], anchor: "end" },
    {
      text: "flower — makes seeds",
      at: [60, 60],
      target: [160, 78],
      anchor: "end",
    },
    {
      text: "leaves — make food",
      at: [40, 118],
      target: [110, 128],
      anchor: "end",
    },
    {
      text: "stem — carries water",
      at: [300, 150],
      target: [180, 150],
      anchor: "start",
    },
    {
      text: "roots — absorb water",
      at: [60, 258],
      target: [140, 246],
      anchor: "end",
    },
    { text: "water", at: [230, 220], target: [205, 234], anchor: "start" },
  );

  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "A healthy plant needs sunlight, water, air and nutrients — roots absorb water, the stem carries it, leaves make food and flowers make seeds.",
  });
}

/** Life-cycle / repeating-process diagram: process stages in a cycle layout. */
export function cycleFigure(
  stages: { title: string; detail?: string }[],
  opts?: { caption?: string },
): DiagramSpecInput {
  return processFigure(
    stages.map((s) => ({ title: s.title, subtitle: s.detail })),
    { layout: "cycle", caption: opts?.caption },
  );
}
