import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";

/**
 * Shared figure factories for Cambridge Lower Secondary Science (0893).
 *
 * Lower-secondary science figures are mostly labelled illustrations
 * (cells, organs, particles, apparatus) plus simple data graphs and
 * classification tables. Everything is built from the explainer
 * `labeled` / `graph` / `table` / `process` diagram kinds — no image
 * assets needed.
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

/**
 * Cartesian graph figure for data (not functions): pass `series` with
 * `{ kind: "points", points: [[x,y],...], label }` entries, or `fn`
 * entries for simple relations. `x`/`y` are the axis windows.
 */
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
// Physics figures (unit 6) — force arrows and levers on a coordinate plane
// ---------------------------------------------------------------------------

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];

/**
 * Force diagram: a block on a surface with labelled force arrows
 * (gravity down, applied force, friction, normal reaction, etc.).
 * Directions are compass directions in math space (y up).
 */
export function forceFigure(opts: {
  /** Forces drawn as arrows from the block's centre. */
  forces: {
    name: string;
    direction: "up" | "down" | "left" | "right";
    /** Arrow length in coordinate units (default 2). */
    length?: number;
    color?: string;
  }[];
  /** Label under the block, e.g. "crate". */
  blockLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const cx = 5;
  const cy = 3.4;
  const elements: GeoElement[] = [
    // Ground line.
    {
      t: "line",
      through: [
        [0, 1.6],
        [10, 1.6],
      ],
    },
    // Block.
    {
      t: "polygon",
      points: [
        [3.6, 1.6],
        [6.4, 1.6],
        [6.4, 2.9],
        [3.6, 2.9],
      ],
      fill: "url(#g-slate)",
    },
  ];
  const dirVec: Record<string, Vec> = {
    up: [0, 1],
    down: [0, -1],
    left: [-1, 0],
    right: [1, 0],
  };
  const dirLabel: Record<string, Vec> = {
    up: [0, 0.45],
    down: [0, -0.45],
    left: [-0.45, 0],
    right: [0.45, 0],
  };
  opts.forces.forEach((f, i) => {
    const len = f.length ?? 2;
    const d = dirVec[f.direction];
    const from: Vec = [cx + d[0] * 0.4, cy + d[1] * 0.35];
    const to: Vec = [cx + d[0] * (0.4 + len), cy + d[1] * (0.35 + len)];
    const off = dirLabel[f.direction];
    const mid: Vec = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
    elements.push({
      t: "segment",
      from,
      to,
      arrow: true,
      label: f.name,
      labelOffset: [off[0] * len * 0.8, off[1] * len * 0.8],
    });
    void i;
  });
  if (opts.blockLabel) {
    elements.push({
      t: "label",
      at: [cx, cy - 0.1],
      text: opts.blockLabel,
      offset: [0, -0.35],
    });
  }
  return {
    kind: "geometry",
    view: { x: [0, 10], y: [0.5, 7] },
    grid: false,
    axes: false,
    elements,
    caption:
      opts.caption ?? "Forces are shown as arrows — length suggests magnitude.",
  };
}

/**
 * Lever / moment figure: a beam pivoted at `fulcrumAt`, with downward
 * weight arrows and an upward effort arrow.
 */
export function leverFigure(opts: {
  /** Beam extent on the x axis. */
  beam?: [number, number];
  /** Fulcrum (pivot) position. */
  fulcrumAt: number;
  /** Weights: position + label, drawn as downward arrows. */
  weights: { at: number; label: string }[];
  /** Effort arrow position (negative = left of fulcrum). Omit for no effort arrow. */
  effortAt?: number;
  effortLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const beam = opts.beam ?? [0, 10];
  const y = 4;
  const elements: GeoElement[] = [
    // Beam.
    { t: "segment", from: [beam[0], y], to: [beam[1], y] },
    // Fulcrum triangle.
    {
      t: "polygon",
      points: [
        [opts.fulcrumAt - 0.5, y],
        [opts.fulcrumAt + 0.5, y],
        [opts.fulcrumAt, y - 1.2],
      ],
      fill: "url(#g-slate)",
    },
  ];
  for (const w of opts.weights) {
    elements.push({
      t: "segment",
      from: [w.at, y + 0.15],
      to: [w.at, y + 1.8],
      arrow: true,
      label: w.label,
      labelOffset: [0.4, 0.3],
    });
  }
  // Effort: upward arrow (from below the beam to above).
  if (opts.effortAt !== undefined) {
    elements.push({
      t: "segment",
      from: [opts.effortAt, y - 1.9],
      to: [opts.effortAt, y - 0.15],
      arrow: true,
      label: opts.effortLabel ?? "effort",
      labelOffset: [-0.4, -0.3],
    });
  }
  return {
    kind: "geometry",
    view: { x: [beam[0] - 0.5, beam[1] + 0.5], y: [0.5, 7] },
    grid: false,
    axes: false,
    elements,
    caption:
      opts.caption ?? "Moment = force × perpendicular distance from the pivot.",
  };
}

// ---------------------------------------------------------------------------
// Cells
// ---------------------------------------------------------------------------

/**
 * Simple plant or animal cell. `extraLabels` adds topic-specific labels
 * (e.g. "chloroplasts — photosynthesis").
 */
export function cellFigure(
  kind: "plant" | "animal",
  opts?: { caption?: string; extraLabels?: FigureLabel[] },
): DiagramSpecInput {
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  const W = 340;
  const H = 240;

  if (kind === "plant") {
    // Cell wall (outer) and cell membrane (inner).
    shapes.push({
      t: "rect",
      x: 55,
      y: 30,
      w: 230,
      h: 180,
      rx: 14,
      fill: "none",
      stroke: "#7a9a3f",
      strokeWidth: 8,
    });
    shapes.push({
      t: "rect",
      x: 66,
      y: 41,
      w: 208,
      h: 158,
      rx: 10,
      fill: "url(#g-green)",
      opacity: 0.35,
      stroke: "#4d7c0f",
      strokeWidth: 2,
    });
    // Large vacuole.
    shapes.push({
      t: "rect",
      x: 130,
      y: 70,
      w: 90,
      h: 110,
      rx: 12,
      fill: "url(#g-cyan)",
      opacity: 0.4,
      stroke: "#0891b2",
      strokeWidth: 1.5,
    });
    // Nucleus.
    shapes.push({
      t: "circle",
      cx: 105,
      cy: 70,
      r: 22,
      fill: "url(#g-violet)",
      opacity: 0.7,
    });
    shapes.push({ t: "circle", cx: 105, cy: 70, r: 8, fill: "#7c3aed" });
    // Chloroplasts.
    for (const [cx, cy] of [
      [180, 175],
      [250, 140],
      [200, 205],
      [110, 185],
    ] as const) {
      shapes.push({
        t: "ellipse",
        cx,
        cy,
        rx: 13,
        ry: 7,
        fill: "url(#g-lime)",
        opacity: 0.8,
        rotate: -25,
      });
    }
    labels.push(
      { text: "cell wall", at: [80, 195], target: [62, 120], anchor: "end" },
      {
        text: "cell membrane",
        at: [80, 180],
        target: [70, 105],
        anchor: "end",
      },
      { text: "nucleus", at: [45, 40], target: [95, 62], anchor: "end" },
      {
        text: "large vacuole",
        at: [255, 60],
        target: [215, 90],
        anchor: "start",
      },
      {
        text: "chloroplasts",
        at: [300, 200],
        target: [245, 160],
        anchor: "start",
      },
      { text: "cytoplasm", at: [300, 45], target: [230, 60], anchor: "start" },
    );
  } else {
    // Irregular-ish animal cell: big rounded body.
    shapes.push({
      t: "ellipse",
      cx: 170,
      cy: 120,
      rx: 130,
      ry: 90,
      fill: "url(#g-rose)",
      opacity: 0.4,
      stroke: "#be185d",
      strokeWidth: 3,
    });
    // Nucleus with nuclear membrane hint.
    shapes.push({
      t: "circle",
      cx: 150,
      cy: 105,
      r: 26,
      fill: "url(#g-violet)",
      opacity: 0.7,
    });
    shapes.push({ t: "circle", cx: 150, cy: 105, r: 10, fill: "#7c3aed" });
    // Small organelles.
    for (const [cx, cy] of [
      [230, 150],
      [255, 95],
      [110, 160],
      [95, 80],
    ] as const) {
      shapes.push({
        t: "ellipse",
        cx,
        cy,
        rx: 10,
        ry: 6,
        fill: "url(#g-amber)",
        opacity: 0.8,
        rotate: 20,
      });
    }
    labels.push(
      {
        text: "cell membrane",
        at: [285, 55],
        target: [275, 90],
        anchor: "start",
      },
      {
        text: "cytoplasm",
        at: [290, 160],
        target: [250, 160],
        anchor: "start",
      },
      { text: "nucleus", at: [40, 40], target: [135, 88], anchor: "end" },
      {
        text: "mitochondrion",
        at: [300, 120],
        target: [262, 100],
        anchor: "start",
      },
    );
    labels.push(...(opts?.extraLabels ?? []));
  }

  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      (kind === "plant"
        ? "A plant cell — note the cell wall, large vacuole and chloroplasts."
        : "An animal cell — no cell wall, chloroplasts or large vacuole."),
  });
}

// ---------------------------------------------------------------------------
// Atoms & particles
// ---------------------------------------------------------------------------

/**
 * Simple atom: nucleus (protons + neutrons) with electron shells.
 * `electrons`/`protons`/`neutrons` default to a carbon atom.
 */
export function atomFigure(
  opts: {
    protons?: number;
    neutrons?: number;
    electrons?: number;
    symbol?: string;
    caption?: string;
  } = {},
): DiagramSpecInput {
  const p = opts.protons ?? 6;
  const n = opts.neutrons ?? 6;
  const e = opts.electrons ?? p;
  const cx = 110;
  const cy = 110;
  const shapes: Shape[] = [];
  // Electron shells (3 rings).
  const shells = [42, 72, 100];
  const perShell = [2, e > 2 ? Math.min(8, e - 2) : 0, Math.max(0, e - 10)];
  shells.forEach((r, si) => {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r,
      fill: "none",
      stroke: "#94a3b8",
      strokeWidth: 1.5,
    });
    const count = perShell[si] || (si === 0 ? Math.min(2, e) : 0);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 - Math.PI / 2;
      shapes.push({
        t: "circle",
        cx: cx + r * Math.cos(a),
        cy: cy + r * Math.sin(a),
        r: 5,
        fill: "#2563eb",
        stroke: "#1e40af",
        strokeWidth: 1,
      });
    }
  });
  // Nucleus: protons (red-ish) and neutrons (grey).
  const nucleons = p + n;
  for (let i = 0; i < nucleons; i++) {
    const a = (i / nucleons) * Math.PI * 2;
    const rr = i === 0 ? 0 : 11;
    shapes.push({
      t: "circle",
      cx: cx + rr * Math.cos(a),
      cy: cy + rr * Math.sin(a),
      r: 8,
      fill: i < p ? "url(#g-rose)" : "url(#g-slate)",
      stroke: i < p ? "#be185d" : "#475569",
      strokeWidth: 1,
    });
  }
  const labels: FigureLabel[] = [
    {
      text: `protons: ${p}`,
      at: [200, 60],
      target: [cx + 10, cy - 8],
      anchor: "start",
    },
    {
      text: `neutrons: ${n}`,
      at: [200, 80],
      target: [cx - 10, cy + 8],
      anchor: "start",
    },
    {
      text: `electrons: ${e}`,
      at: [200, 130],
      target: [cx + shells[1] * 0.7, cy - shells[1] * 0.7],
      anchor: "start",
    },
    {
      text: opts.symbol ?? `element ${p}`,
      at: [200, 160],
      target: [cx, cy],
      anchor: "start",
    },
  ];
  return labeledFigure({
    width: 260,
    height: 220,
    shapes,
    labels,
    caption:
      opts.caption ??
      "An atom: protons and neutrons in the nucleus, electrons in shells.",
  });
}

/**
 * Particle model of the three states of matter inside one box.
 * `state` picks solid / liquid / gas arrangement.
 */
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
    // Ordered grid, particles touching.
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 6; col++) {
        dot(60 + col * 40, 55 + row * 28);
      }
    }
  } else if (state === "liquid") {
    // Clustered but disordered.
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
    // Spread out, fast-moving.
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
    // Motion arrows.
    for (const [x, y] of pts.slice(0, 4)) {
      shapes.push({
        t: "line",
        x1: x + 12,
        y1: y - 8,
        x2: x + 26,
        y2: y - 18,
        stroke: "#2563eb",
        strokeWidth: 2,
      });
    }
  }

  const caption =
    opts?.caption ??
    (state === "solid"
      ? "Solid: particles packed in a fixed pattern, vibrating in place."
      : state === "liquid"
        ? "Liquid: particles close together but free to move past each other."
        : "Gas: particles far apart, moving fast in all directions.");
  return labeledFigure({ width: W, height: H, shapes, caption });
}
