import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE IGCSE Biology (0653).
 *
 * Biology figures are mostly `labeled` (pixel-space SVG with leader-line
 * labels) plus `process` cycles and `table`/`graph` data figures.
 * `acctTable`/`compareTables`/`processFigure` are re-exported from the
 * accounting factories; `graphFigure` from the maths factories.
 */

export {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";
export { graphFigure } from "../cie-igcse-maths/figures.ts";

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
export type ArtShape = LabeledSpec["shapes"][number];
export type FigureLabel = LabeledSpec["labels"][number];

/** Generic labelled-illustration figure. */
export function labeledFigure(
  view: { width: number; height: number },
  shapes: ArtShape[],
  labels: FigureLabel[],
  opts?: { caption?: string; steps?: { title: string; detail?: string }[] },
): DiagramSpecInput {
  return {
    kind: "labeled",
    view,
    shapes,
    labels,
    caption: opts?.caption,
    steps: opts?.steps,
  };
}

/** Data table figure (alias of the accounting table factory). */
export { acctTable as dataTable } from "../cie-igcse-accounting/figures.ts";

// ---------------------------------------------------------------------------
// Cells
// ---------------------------------------------------------------------------

/**
 * Stylised animal or plant cell with leader labels.
 * view = 640 x 480.
 */
export function cellFigure(opts?: {
  plant?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const plant = opts?.plant ?? true;
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];

  if (plant) {
    // Cell wall (outer, thick) and cell membrane just inside it.
    shapes.push({
      t: "rect",
      x: 55,
      y: 55,
      w: 530,
      h: 370,
      rx: 45,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 6,
    });
    shapes.push({
      t: "rect",
      x: 72,
      y: 72,
      w: 496,
      h: 336,
      rx: 32,
      fill: "none",
      stroke: "#15803d",
      strokeWidth: 3,
    });
  } else {
    shapes.push({
      t: "ellipse",
      cx: 320,
      cy: 240,
      rx: 260,
      ry: 190,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 4,
    });
    shapes.push({
      t: "ellipse",
      cx: 320,
      cy: 240,
      rx: 240,
      ry: 172,
      fill: "none",
      stroke: "#155e75",
      strokeWidth: 2,
      opacity: 0.5,
    });
  }

  if (plant) {
    // Large permanent vacuole.
    shapes.push({
      t: "ellipse",
      cx: 300,
      cy: 255,
      rx: 185,
      ry: 135,
      fill: "url(#g-cyan)",
      stroke: "#0891b2",
      strokeWidth: 2,
      opacity: 0.55,
    });
    shapes.push({
      t: "ellipse",
      cx: 300,
      cy: 255,
      rx: 175,
      ry: 125,
      fill: "none",
      stroke: "#0e7490",
      strokeWidth: 1.5,
      opacity: 0.4,
    });
    // Nucleus pushed to one side.
    shapes.push({
      t: "circle",
      cx: 470,
      cy: 140,
      r: 48,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    });
    shapes.push({
      t: "circle",
      cx: 470,
      cy: 140,
      r: 18,
      fill: "#ddd6fe",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    });
    // Chloroplasts (oval with inner stacks).
    const chloro: [number, number][] = [
      [150, 150],
      [150, 330],
      [440, 330],
      [180, 240],
    ];
    for (const [cx, cy] of chloro) {
      shapes.push({
        t: "ellipse",
        cx,
        cy,
        rx: 42,
        ry: 26,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "line",
        x1: cx - 30,
        y1: cy,
        x2: cx + 30,
        y2: cy,
        stroke: "#65a30d",
        strokeWidth: 1,
      });
      shapes.push({
        t: "line",
        x1: cx,
        y1: cy - 18,
        x2: cx,
        y2: cy + 18,
        stroke: "#65a30d",
        strokeWidth: 1,
      });
    }
    // Mitochondria (bean shapes).
    const mito: [number, number][] = [
      [240, 120],
      [520, 250],
      [330, 90],
    ];
    for (const [cx, cy] of mito) {
      shapes.push({
        t: "ellipse",
        cx,
        cy,
        rx: 30,
        ry: 16,
        fill: "url(#g-rose)",
        stroke: "#be123c",
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "path",
        d: `M ${cx - 12} ${cy} q 12 -10 24 0 q -12 10 -24 0`,
        fill: "none",
        stroke: "#e11d48",
        strokeWidth: 1,
      });
    }
    // Ribosomes scattered.
    const ribo: [number, number][] = [
      [210, 190],
      [390, 210],
      [250, 300],
      [480, 300],
      [360, 160],
      [140, 260],
    ];
    for (const [cx, cy] of ribo)
      shapes.push({ t: "circle", cx, cy, r: 4, fill: "#f59e0b" });

    labels.push(
      { text: "Cell wall", at: [30, 55], target: [80, 75] },
      { text: "Cell membrane", at: [30, 420], target: [110, 400] },
      { text: "Chloroplast", at: [40, 130], target: [150, 150] },
      { text: "Nucleus", at: [560, 80], target: [470, 140] },
      { text: "Nucleolus", at: [560, 170], target: [470, 140], anchor: "end" },
      { text: "Large vacuole", at: [150, 430], target: [300, 340] },
      { text: "Mitochondrion", at: [560, 260], target: [520, 250] },
      { text: "Ribosome", at: [420, 420], target: [390, 210] },
      { text: "Cytoplasm", at: [560, 430], target: [240, 160] },
    );
  } else {
    // Animal cell: nucleus centre, small vacuoles, mitochondria, ribosomes.
    shapes.push({
      t: "circle",
      cx: 320,
      cy: 230,
      r: 75,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    });
    shapes.push({
      t: "circle",
      cx: 320,
      cy: 230,
      r: 26,
      fill: "#ddd6fe",
      stroke: "#6d28d9",
      strokeWidth: 2,
    });
    shapes.push({ t: "circle", cx: 320, cy: 230, r: 8, fill: "#7c3aed" });
    const mito: [number, number][] = [
      [150, 130],
      [480, 140],
      [480, 330],
      [200, 350],
      [380, 90],
    ];
    for (const [cx, cy] of mito) {
      shapes.push({
        t: "ellipse",
        cx,
        cy,
        rx: 32,
        ry: 17,
        fill: "url(#g-rose)",
        stroke: "#be123c",
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "path",
        d: `M ${cx - 12} ${cy} q 12 -8 24 0 q -12 8 -24 0`,
        fill: "none",
        stroke: "#e11d48",
        strokeWidth: 1,
      });
    }
    const vac: [number, number][] = [
      [180, 240],
      [430, 260],
      [300, 380],
    ];
    for (const [cx, cy] of vac) {
      shapes.push({
        t: "circle",
        cx,
        cy,
        r: 22,
        fill: "url(#g-cyan)",
        stroke: "#0891b2",
        strokeWidth: 1.5,
        opacity: 0.8,
      });
    }
    const ribo: [number, number][] = [
      [230, 170],
      [410, 200],
      [270, 300],
      [430, 320],
      [330, 140],
      [180, 320],
      [470, 240],
      [360, 380],
    ];
    for (const [cx, cy] of ribo)
      shapes.push({ t: "circle", cx, cy, r: 4, fill: "#f59e0b" });
    shapes.push({
      t: "circle",
      cx: 300,
      cy: 190,
      r: 30,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
      opacity: 0.85,
    });
    shapes.push({
      t: "circle",
      cx: 350,
      cy: 320,
      r: 26,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
      opacity: 0.85,
    });

    labels.push(
      { text: "Cell membrane", at: [30, 60], target: [90, 90] },
      { text: "Nucleus", at: [560, 80], target: [320, 230] },
      { text: "Nucleolus", at: [560, 150], target: [320, 230], anchor: "end" },
      { text: "Mitochondrion", at: [560, 130], target: [480, 140] },
      { text: "Vacuole", at: [560, 380], target: [430, 260] },
      { text: "Ribosomes", at: [30, 430], target: [270, 300] },
      { text: "Cytoplasm", at: [560, 430], target: [230, 170] },
      { text: "Golgi apparatus", at: [30, 240], target: [300, 190] },
    );
  }

  return labeledFigure({ width: 640, height: 480 }, shapes, labels, {
    caption: opts?.caption ?? (plant ? "Plant cell" : "Animal cell"),
  });
}

/** Red blood cell (biconcave disc) — for transport-specialisation lessons. */
export function redBloodCellFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 400, height: 300 },
    [
      {
        t: "ellipse",
        cx: 200,
        cy: 150,
        rx: 140,
        ry: 95,
        fill: "url(#g-rose)",
        stroke: "#be123c",
        strokeWidth: 3,
      },
      {
        t: "ellipse",
        cx: 200,
        cy: 150,
        rx: 60,
        ry: 35,
        fill: "none",
        stroke: "#9f1239",
        strokeWidth: 2,
        opacity: 0.6,
      },
    ],
    [
      {
        text: "Biconcave disc — large surface area",
        at: [40, 40],
        target: [110, 90],
      },
      {
        text: "No nucleus — room for haemoglobin",
        at: [360, 260],
        target: [200, 150],
      },
    ],
    { caption: caption ?? "Red blood cell" },
  );
}

/** Root hair cell — elongated cell with hair extension. */
export function rootHairCellFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 480, height: 360 },
    [
      {
        t: "path",
        d: "M 140 340 L 140 90 q 0 -40 40 -40 L 300 50",
        fill: "none",
        stroke: "#166534",
        strokeWidth: 26,
        opacity: 0.9,
      },
      {
        t: "path",
        d: "M 140 340 L 140 90 q 0 -40 40 -40 L 300 50",
        fill: "none",
        stroke: "#4d7c0f",
        strokeWidth: 4,
      },
      {
        t: "circle",
        cx: 330,
        cy: 130,
        r: 34,
        fill: "url(#g-violet)",
        stroke: "#6d28d9",
        strokeWidth: 2,
      },
      {
        t: "circle",
        cx: 420,
        cy: 200,
        r: 26,
        fill: "url(#g-amber)",
        stroke: "#b45309",
        strokeWidth: 1.5,
      },
      {
        t: "ellipse",
        cx: 150,
        cy: 180,
        rx: 18,
        ry: 30,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 1.5,
      },
    ],
    [
      {
        text: "Root hair — huge surface area",
        at: [300, 300],
        target: [110, 120],
      },
      { text: "Nucleus", at: [430, 80], target: [330, 130] },
      { text: "Cytoplasm", at: [330, 300], target: [200, 200] },
      { text: "Vacuole", at: [420, 280], target: [420, 200] },
    ],
    { caption: caption ?? "Root hair cell" },
  );
}

// ---------------------------------------------------------------------------
// Leaf
// ---------------------------------------------------------------------------

/**
 * Leaf cross-section: upper/lower epidermis, palisade + spongy mesophyll,
 * stomata with guard cells, xylem/phloem vein. view = 640 x 460.
 */
export function leafSectionFigure(opts?: {
  caption?: string;
  palisade?: boolean;
}): DiagramSpecInput {
  const palisade = opts?.palisade ?? true;
  const shapes: ArtShape[] = [
    // Cuticle + upper epidermis.
    {
      t: "rect",
      x: 20,
      y: 24,
      w: 600,
      h: 12,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1,
    },
    {
      t: "rect",
      x: 20,
      y: 36,
      w: 600,
      h: 22,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 1,
    },
  ];
  if (palisade) {
    // Palisade mesophyll — column cells packed under upper epidermis.
    for (let i = 0; i < 8; i++) {
      const x = 50 + i * 70;
      shapes.push({
        t: "rect",
        x,
        y: 66,
        w: 52,
        h: 80,
        rx: 10,
        fill: "url(#g-lime)",
        stroke: "#65a30d",
        strokeWidth: 1.5,
      });
      shapes.push({ t: "circle", cx: x + 26, cy: 80, r: 6, fill: "#365314" });
      shapes.push({ t: "circle", cx: x + 26, cy: 116, r: 6, fill: "#365314" });
    }
  }
  // Spongy mesophyll — loose rounded cells with air spaces.
  const spongy: [number, number, number][] = [
    [80, 200, 34],
    [160, 210, 30],
    [240, 195, 36],
    [330, 210, 30],
    [420, 195, 36],
    [510, 210, 30],
    [580, 200, 26],
    [120, 270, 32],
    [210, 280, 28],
    [300, 268, 34],
    [390, 280, 28],
    [480, 268, 34],
    [570, 280, 26],
    [160, 340, 30],
    [280, 345, 32],
    [400, 340, 30],
    [520, 345, 28],
  ];
  for (const [cx, cy, r] of spongy) {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 1,
      opacity: 0.85,
    });
  }
  // Air spaces (small white ellipses between cells).
  const air: [number, number][] = [
    [140, 240],
    [270, 250],
    [360, 240],
    [450, 250],
    [240, 315],
    [350, 315],
    [460, 315],
  ];
  for (const [cx, cy] of air) {
    shapes.push({
      t: "ellipse",
      cx,
      cy,
      rx: 16,
      ry: 10,
      fill: "#f0fdf4",
      opacity: 0.9,
    });
  }
  // Vascular bundle (vein) in the middle.
  shapes.push({
    t: "ellipse",
    cx: 320,
    cy: 300,
    rx: 60,
    ry: 34,
    fill: "url(#g-amber)",
    stroke: "#b45309",
    strokeWidth: 2,
  });
  shapes.push({
    t: "circle",
    cx: 300,
    cy: 300,
    r: 16,
    fill: "#7dd3fc",
    stroke: "#0369a1",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "circle",
    cx: 345,
    cy: 300,
    r: 12,
    fill: "#fca5a5",
    stroke: "#b91c1c",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "circle",
    cx: 385,
    cy: 300,
    r: 12,
    fill: "#fca5a5",
    stroke: "#b91c1c",
    strokeWidth: 1.5,
  });
  // Lower epidermis with stomata.
  shapes.push({
    t: "rect",
    x: 20,
    y: 372,
    w: 600,
    h: 22,
    fill: "url(#g-green)",
    stroke: "#166534",
    strokeWidth: 1,
  });
  // Guard cells around two stomata.
  const stoma = (cx: number) => {
    shapes.push({
      t: "ellipse",
      cx: cx - 14,
      cy: 384,
      rx: 12,
      ry: 16,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
      rotate: -15,
    });
    shapes.push({
      t: "ellipse",
      cx: cx + 14,
      cy: 384,
      rx: 12,
      ry: 16,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
      rotate: 15,
    });
    shapes.push({
      t: "ellipse",
      cx,
      cy: 384,
      rx: 8,
      ry: 14,
      fill: "#0c4a6e",
      opacity: 0.85,
    });
  };
  stoma(160);
  stoma(480);

  const labels: FigureLabel[] = [
    { text: "Cuticle", at: [30, 14], target: [60, 30] },
    { text: "Upper epidermis", at: [560, 14], target: [580, 45] },
    { text: "Palisade mesophyll", at: [30, 105], target: [120, 105] },
    { text: "Spongy mesophyll", at: [560, 250], target: [540, 250] },
    { text: "Air space", at: [560, 315], target: [476, 315] },
    { text: "Xylem vessel", at: [120, 355], target: [300, 300] },
    { text: "Phloem", at: [30, 330], target: [385, 300] },
    { text: "Lower epidermis", at: [560, 415], target: [580, 385] },
    { text: "Guard cell", at: [60, 430], target: [146, 380] },
    { text: "Stoma", at: [400, 430], target: [480, 384] },
  ];
  return labeledFigure({ width: 640, height: 460 }, shapes, labels, {
    caption: opts?.caption ?? "Leaf cross-section",
  });
}

// ---------------------------------------------------------------------------
// Circulatory / excretory
// ---------------------------------------------------------------------------

/**
 * Simplified 4-chamber heart (front view). view = 480 x 520.
 * Left side of the patient on the right of the image is ignored — this is a
 * stylised frontal schematic, not anatomical.
 */
export function heartFigure(opts?: {
  caption?: string;
  labels?: boolean;
}): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Outer outline.
    {
      t: "path",
      d: "M 240 60 C 320 55 380 90 390 160 C 420 200 430 280 400 350 C 380 420 330 460 240 465 C 150 460 100 420 80 350 C 50 280 60 200 90 160 C 100 90 160 55 240 60 Z",
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 3,
    },
    // Septum.
    { t: "path", d: "M 240 90 L 240 440", stroke: "#7f1d1d", strokeWidth: 5 },
    // Atria (upper chambers).
    {
      t: "ellipse",
      cx: 165,
      cy: 175,
      rx: 62,
      ry: 55,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 315,
      cy: 175,
      rx: 62,
      ry: 55,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    // Ventricles (lower chambers).
    {
      t: "path",
      d: "M 120 250 C 130 330 160 410 200 440 L 236 440 C 210 400 195 330 195 250 Z",
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 360 250 C 350 330 320 410 280 440 L 244 440 C 270 400 285 330 285 250 Z",
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 2,
    },
    // Valves (dashed lines between atria and ventricles).
    {
      t: "line",
      x1: 130,
      y1: 235,
      x2: 200,
      y2: 245,
      stroke: "#be123c",
      strokeWidth: 2,
      dashed: true,
    },
    {
      t: "line",
      x1: 350,
      y1: 235,
      x2: 280,
      y2: 245,
      stroke: "#be123c",
      strokeWidth: 2,
      dashed: true,
    },
    // Vessels.
    { t: "path", d: "M 240 60 L 240 20", stroke: "#b91c1c", strokeWidth: 22 },
    { t: "path", d: "M 240 20 L 240 8", stroke: "#7f1d1d", strokeWidth: 26 },
    { t: "path", d: "M 130 120 L 60 60", stroke: "#b91c1c", strokeWidth: 18 },
    { t: "path", d: "M 350 120 L 420 60", stroke: "#b91c1c", strokeWidth: 18 },
    { t: "path", d: "M 130 120 L 96 150", stroke: "#9f1239", strokeWidth: 14 },
    { t: "path", d: "M 350 120 L 384 150", stroke: "#9f1239", strokeWidth: 14 },
  ];
  const labels: FigureLabel[] = [
    { text: "Right atrium", at: [40, 160], target: [165, 175] },
    { text: "Left atrium", at: [440, 160], target: [315, 175] },
    { text: "Right ventricle", at: [40, 380], target: [170, 400] },
    { text: "Left ventricle", at: [440, 380], target: [310, 400] },
    { text: "Aorta", at: [250, 8], target: [240, 30] },
    { text: "Pulmonary artery", at: [460, 70], target: [350, 90] },
    { text: "Pulmonary vein", at: [20, 150], target: [100, 140] },
    { text: "Vena cava", at: [20, 40], target: [60, 90] },
    { text: "Septum", at: [250, 300], target: [240, 300] },
    { text: "Valve", at: [300, 240], target: [260, 240] },
  ];
  return labeledFigure({ width: 480, height: 520 }, shapes, labels, {
    caption: opts?.caption ?? "The heart — four chambers and major vessels",
  });
}

/** Nephron: Bowman's capsule, tubules, loop of Henle, collecting duct. */
export function nephronFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Bowman's capsule (cup) + glomerulus.
    {
      t: "path",
      d: "M 300 90 C 220 90 170 140 170 190 C 170 240 220 270 300 270 C 380 270 430 240 430 190 C 430 140 380 90 300 90 Z",
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 300,
      cy: 185,
      r: 34,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 290 60 L 310 60 L 310 95 L 290 95 Z",
      fill: "none",
      stroke: "#b91c1c",
      strokeWidth: 14,
    },
    {
      t: "path",
      d: "M 240 60 L 360 60 L 360 95 L 240 95 Z",
      fill: "none",
      stroke: "#9f1239",
      strokeWidth: 10,
    },
    // Proximal convoluted tubule (wavy path).
    {
      t: "path",
      d: "M 300 270 C 300 310 250 320 230 350 C 210 380 250 400 280 420 C 310 440 350 430 360 460",
      fill: "none",
      stroke: "#0e7490",
      strokeWidth: 16,
    },
    // Loop of Henle — down and up.
    {
      t: "path",
      d: "M 360 460 L 360 560 C 360 600 400 610 420 580 C 440 550 430 500 430 460",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 16,
    },
    // Distal convoluted tubule.
    {
      t: "path",
      d: "M 430 460 C 480 450 510 420 500 380 C 490 340 450 320 430 300 C 410 280 400 250 420 220",
      fill: "none",
      stroke: "#b45309",
      strokeWidth: 16,
    },
    // Collecting duct.
    {
      t: "rect",
      x: 395,
      y: 200,
      w: 30,
      h: 130,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 385,
      y: 320,
      w: 50,
      h: 40,
      fill: "none",
      stroke: "#334155",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Afferent arteriole", at: [260, 55], target: [270, 78] },
    { text: "Efferent arteriole", at: [360, 55], target: [330, 78] },
    { text: "Bowman's capsule", at: [40, 160], target: [190, 180] },
    { text: "Glomerulus", at: [40, 220], target: [300, 185] },
    { text: "Proximal convoluted tubule", at: [520, 380], target: [300, 360] },
    { text: "Loop of Henle", at: [520, 560], target: [400, 560] },
    { text: "Distal convoluted tubule", at: [520, 240], target: [460, 380] },
    { text: "Collecting duct", at: [80, 280], target: [410, 260] },
  ];
  return labeledFigure({ width: 560, height: 640 }, shapes, labels, {
    caption: opts?.caption ?? "The nephron",
  });
}

/** Flower — longitudinal section for reproduction lessons. */
export function flowerFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "path",
      d: "M 240 400 C 235 330 235 300 240 260 L 260 260 C 265 300 265 330 260 400 Z",
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
    },
    // Petals.
    {
      t: "ellipse",
      cx: 240,
      cy: 90,
      rx: 55,
      ry: 80,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
      rotate: -20,
    },
    {
      t: "ellipse",
      cx: 240,
      cy: 90,
      rx: 55,
      ry: 80,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
      rotate: 20,
    },
    {
      t: "ellipse",
      cx: 160,
      cy: 140,
      rx: 50,
      ry: 70,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
      rotate: -60,
    },
    {
      t: "ellipse",
      cx: 320,
      cy: 140,
      rx: 50,
      ry: 70,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
      rotate: 60,
    },
    // Sepals.
    {
      t: "path",
      d: "M 190 230 C 185 270 190 310 200 340 L 225 330 C 218 300 215 270 218 240 Z",
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
    {
      t: "path",
      d: "M 290 230 C 295 270 290 310 280 340 L 255 330 C 262 300 265 270 262 240 Z",
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
    // Reproductive parts.
    {
      t: "circle",
      cx: 240,
      cy: 210,
      r: 20,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 240 200 C 240 160 235 140 240 110",
      fill: "none",
      stroke: "#65a30d",
      strokeWidth: 4,
    },
    {
      t: "circle",
      cx: 240,
      cy: 105,
      r: 12,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 225,
      cy: 130,
      r: 10,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 255,
      cy: 130,
      r: 10,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    // Ovary at base of style.
    {
      t: "ellipse",
      cx: 240,
      cy: 245,
      rx: 30,
      ry: 22,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 240,
      cy: 245,
      r: 8,
      fill: "#fbbf24",
      stroke: "#b45309",
      strokeWidth: 1,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Petal", at: [40, 60], target: [200, 60] },
    { text: "Sepal", at: [420, 300], target: [215, 300] },
    { text: "Stigma", at: [420, 90], target: [240, 105] },
    { text: "Style", at: [420, 160], target: [240, 160] },
    { text: "Anther", at: [420, 120], target: [240, 130] },
    { text: "Filament", at: [60, 160], target: [240, 140] },
    { text: "Ovary", at: [60, 260], target: [240, 245] },
    { text: "Ovule", at: [60, 300], target: [240, 245] },
    { text: "Receptacle / stalk", at: [420, 420], target: [250, 380] },
  ];
  return labeledFigure({ width: 480, height: 460 }, shapes, labels, {
    caption: opts?.caption ?? "Flower structure",
  });
}

/** Simple leaf with stomata for transpiration/water-loss lessons. */
export function stomataFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure(
    { width: 520, height: 300 },
    [
      {
        t: "rect",
        x: 10,
        y: 30,
        w: 500,
        h: 240,
        rx: 40,
        fill: "url(#g-green)",
        stroke: "#166534",
        strokeWidth: 3,
      },
      {
        t: "rect",
        x: 10,
        y: 30,
        w: 500,
        h: 16,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 1,
      },
      {
        t: "ellipse",
        cx: 230,
        cy: 210,
        rx: 16,
        ry: 22,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 2,
        rotate: -18,
      },
      {
        t: "ellipse",
        cx: 290,
        cy: 210,
        rx: 16,
        ry: 22,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 2,
        rotate: 18,
      },
      {
        t: "ellipse",
        cx: 260,
        cy: 212,
        rx: 10,
        ry: 18,
        fill: "#0c4a6e",
        opacity: 0.9,
      },
      {
        t: "line",
        x1: 260,
        y1: 40,
        x2: 260,
        y2: 185,
        stroke: "#38bdf8",
        strokeWidth: 3,
        dashed: true,
      },
      {
        t: "line",
        x1: 260,
        y1: 240,
        x2: 260,
        y2: 272,
        stroke: "#f97316",
        strokeWidth: 3,
        dashed: true,
      },
    ],
    [
      { text: "Water vapour out", at: [420, 60], target: [260, 60] },
      { text: "Guard cells", at: [420, 190], target: [285, 205] },
      { text: "Stoma", at: [60, 270], target: [260, 212] },
      { text: "Leaf", at: [60, 60], target: [80, 60] },
    ],
    { caption: opts?.caption ?? "Stomata and transpiration" },
  );
}

// ---------------------------------------------------------------------------
// Molecules and enzymes (unit 2)
// ---------------------------------------------------------------------------

/** Enzyme + substrate → enzyme-substrate complex → products (lock and key). */
export function enzymeFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "path",
      d: "M 40 60 C 20 60 10 90 15 120 C 10 160 30 190 60 195 C 100 205 140 195 155 165 C 165 140 160 110 140 90 C 120 70 80 55 40 60 Z",
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 155 105 C 175 115 175 150 155 160 L 140 160 C 155 140 155 125 140 105 Z",
      fill: "#dbeafe",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 235,
      cy: 130,
      r: 28,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 300,
      cy: 115,
      r: 24,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 355,
      cy: 140,
      r: 30,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 480,
      cy: 90,
      r: 26,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 545,
      cy: 140,
      r: 22,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Enzyme", at: [30, 30], target: [90, 80] },
    { text: "Active site", at: [170, 60], target: [165, 130] },
    { text: "Substrate", at: [290, 200], target: [290, 140] },
    { text: "Enzyme–substrate complex", at: [40, 230], target: [150, 190] },
    { text: "Products", at: [560, 60], target: [510, 110] },
  ];
  return labeledFigure({ width: 580, height: 260 }, shapes, labels, {
    caption: opts?.caption ?? "Enzyme action (lock and key)",
  });
}

/** DNA double helix, simplified. */
export function dnaFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];
  const n = 8;
  const top: [number, number][] = [];
  const bot: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = 60 + i * 52;
    const y = 160 + 70 * Math.sin(i * 1.2);
    top.push([x, y - 26]);
    bot.push([x, y + 26]);
  }
  shapes.push({
    t: "path",
    d: `M ${top.map((p) => `${p[0]} ${p[1]}`).join(" L ")}`,
    fill: "none",
    stroke: "#1d4ed8",
    strokeWidth: 5,
  });
  shapes.push({
    t: "path",
    d: `M ${bot.map((p) => `${p[0]} ${p[1]}`).join(" L ")}`,
    fill: "none",
    stroke: "#be123c",
    strokeWidth: 5,
  });
  for (let i = 0; i <= n; i += 2) {
    const [x1, y1] = top[i];
    const [x2, y2] = bot[i];
    shapes.push({
      t: "line",
      x1,
      y1,
      x2,
      y2,
      stroke: "#94a3b8",
      strokeWidth: 4,
    });
  }
  for (const p of top)
    shapes.push({ t: "circle", cx: p[0], cy: p[1], r: 5, fill: "#1e40af" });
  for (const p of bot)
    shapes.push({ t: "circle", cx: p[0], cy: p[1], r: 5, fill: "#9f1239" });
  labels.push(
    { text: "Sugar–phosphate backbone", at: [30, 60], target: [110, 110] },
    { text: "Base pair (A–T, G–C)", at: [560, 300], target: [420, 200] },
  );
  return labeledFigure({ width: 560, height: 340 }, shapes, labels, {
    caption: opts?.caption ?? "DNA double helix",
  });
}

/** pH scale 0–14 colour band. */
export function phScaleFigure(caption?: string): DiagramSpecInput {
  const labels: FigureLabel[] = [
    { text: "0", at: [30, 130], target: [50, 130] },
    { text: "7", at: [295, 130], target: [330, 130] },
    { text: "14", at: [570, 130], target: [590, 130] },
    { text: "Acidic", at: [150, 90], target: [170, 130] },
    { text: "Neutral", at: [330, 90], target: [330, 130] },
    { text: "Alkaline", at: [500, 90], target: [480, 130] },
  ];
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 30,
      y: 110,
      w: 230,
      h: 40,
      rx: 6,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 260,
      y: 110,
      w: 140,
      h: 40,
      rx: 6,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 400,
      y: 110,
      w: 190,
      h: 40,
      rx: 6,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
  ];
  return labeledFigure({ width: 620, height: 200 }, shapes, labels, {
    caption: caption ?? "The pH scale",
  });
}

// ---------------------------------------------------------------------------
// Transport across membranes (unit 1)
// ---------------------------------------------------------------------------

/** Diffusion: particles moving from high to low concentration. */
export function diffusionFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 280,
      y: 30,
      w: 60,
      h: 240,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 3,
    },
    ...Array.from({ length: 14 }, (_, i): ArtShape => ({
      t: "circle",
      cx: 40 + (i % 4) * 55 + (i > 7 ? 20 : 0),
      cy: 50 + Math.floor(i / 4) * 55,
      r: 12,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    })),
    ...[
      [380, 70],
      [440, 140],
      [400, 220],
    ].map((p): ArtShape => ({
      t: "circle",
      cx: p[0],
      cy: p[1],
      r: 12,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    })),
    {
      t: "line",
      x1: 240,
      y1: 150,
      x2: 380,
      y2: 150,
      stroke: "#b45309",
      strokeWidth: 3,
      dashed: true,
    },
    {
      t: "line",
      x1: 400,
      y1: 90,
      x2: 500,
      y2: 90,
      stroke: "#b45309",
      strokeWidth: 2,
      dashed: true,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "High concentration", at: [170, 20], target: [150, 60] },
    { text: "Low concentration", at: [460, 20], target: [440, 60] },
    { text: "Membrane", at: [310, 290], target: [310, 240] },
    { text: "Net movement down gradient", at: [450, 165], target: [380, 150] },
  ];
  return labeledFigure({ width: 560, height: 310 }, shapes, labels, {
    caption:
      caption ?? "Diffusion — net movement from high to low concentration",
  });
}

/** Osmosis: water moves across a partially permeable membrane. */
export function osmosisFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 265,
      y: 40,
      w: 14,
      h: 220,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 281,
      y: 40,
      w: 14,
      h: 220,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    ...Array.from({ length: 12 }, (_, i): ArtShape => ({
      t: "circle",
      cx: 50 + (i % 4) * 50,
      cy: 60 + Math.floor(i / 4) * 60,
      r: 10,
      fill: "#f59e0b",
      stroke: "#b45309",
      strokeWidth: 1.5,
    })),
    ...[
      [360, 90],
      [430, 170],
    ].map((p): ArtShape => ({
      t: "circle",
      cx: p[0],
      cy: p[1],
      r: 10,
      fill: "#f59e0b",
      stroke: "#b45309",
      strokeWidth: 1.5,
    })),
    ...Array.from({ length: 10 }, (_, i): ArtShape => ({
      t: "circle",
      cx: 30 + (i % 5) * 50,
      cy: 220 + (i % 2) * 25,
      r: 6,
      fill: "#7dd3fc",
      stroke: "#0284c7",
      strokeWidth: 1,
    })),
    ...Array.from({ length: 12 }, (_, i): ArtShape => ({
      t: "circle",
      cx: 320 + (i % 5) * 50,
      cy: 60 + Math.floor(i / 5) * 80,
      r: 6,
      fill: "#7dd3fc",
      stroke: "#0284c7",
      strokeWidth: 1,
    })),
    {
      t: "line",
      x1: 310,
      y1: 120,
      x2: 240,
      y2: 120,
      stroke: "#0284c7",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 310,
      y1: 200,
      x2: 240,
      y2: 200,
      stroke: "#0284c7",
      strokeWidth: 3,
    },
  ];
  const labels: FigureLabel[] = [
    {
      text: "High solute (low water potential)",
      at: [150, 15],
      target: [140, 50],
    },
    {
      text: "Low solute (high water potential)",
      at: [450, 15],
      target: [430, 50],
    },
    {
      text: "Partially permeable membrane",
      at: [292, 290],
      target: [290, 250],
    },
    { text: "Water molecules", at: [40, 290], target: [60, 240] },
    { text: "Solute — cannot cross", at: [480, 100], target: [430, 170] },
    {
      text: "Net water movement (osmosis)",
      at: [200, 235],
      target: [260, 200],
    },
  ];
  return labeledFigure({ width: 560, height: 320 }, shapes, labels, {
    caption:
      caption ?? "Osmosis — water moves from high to low water potential",
  });
}

/** Active transport: pump protein moving solute against gradient. */
export function activeTransportFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 270,
      y: 40,
      w: 60,
      h: 220,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 280 140 C 260 140 250 160 255 180 C 250 210 270 230 300 230 C 330 230 350 210 345 180 C 350 160 340 140 320 140 Z",
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 200,
      cy: 180,
      r: 16,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 390,
      cy: 120,
      r: 16,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 200 60 L 250 80 L 230 110 L 190 100 Z",
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 330,
      y1: 185,
      x2: 390,
      y2: 140,
      stroke: "#b45309",
      strokeWidth: 3,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Carrier/pump protein", at: [420, 140], target: [310, 180] },
    { text: "Solute against gradient", at: [200, 220], target: [200, 180] },
    { text: "ATP provides energy", at: [250, 40], target: [215, 75] },
    { text: "Membrane", at: [300, 290], target: [300, 260] },
    { text: "Low solute outside", at: [430, 90], target: [390, 120] },
  ];
  return labeledFigure({ width: 520, height: 330 }, shapes, labels, {
    caption:
      caption ??
      "Active transport — solute pumped against its concentration gradient using ATP",
  });
}

// ---------------------------------------------------------------------------
// Nervous system (unit 7)
// ---------------------------------------------------------------------------

/** Neuron with dendrites, cell body, axon, myelin sheath, synapse buttons. */
export function neuronFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "path",
      d: "M 90 150 C 120 140 140 130 160 125",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 90 190 C 120 185 145 175 165 160",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 80 120 C 115 125 145 130 170 140",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 200,
      cy: 155,
      r: 38,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 200,
      cy: 155,
      r: 14,
      fill: "#ddd6fe",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "line",
      x1: 238,
      y1: 155,
      x2: 480,
      y2: 155,
      stroke: "#7c3aed",
      strokeWidth: 5,
    },
    ...[280, 340, 400].map((x): ArtShape => ({
      t: "rect",
      x: x - 18,
      y: 138,
      w: 36,
      h: 34,
      rx: 14,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
    })),
    {
      t: "path",
      d: "M 480 155 C 510 140 525 120 540 105",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 4,
    },
    {
      t: "path",
      d: "M 480 155 C 510 170 525 190 540 205",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 4,
    },
    { t: "circle", cx: 545, cy: 100, r: 8, fill: "#f59e0b" },
    { t: "circle", cx: 545, cy: 210, r: 8, fill: "#f59e0b" },
  ];
  const labels: FigureLabel[] = [
    { text: "Dendrites", at: [30, 60], target: [120, 130] },
    { text: "Cell body", at: [30, 230], target: [200, 160] },
    { text: "Nucleus", at: [120, 110], target: [200, 155] },
    { text: "Axon", at: [400, 260], target: [380, 155] },
    { text: "Myelin sheath", at: [560, 120], target: [340, 155] },
    { text: "Node of Ranvier", at: [560, 200], target: [310, 155] },
    { text: "Axon terminals", at: [560, 260], target: [535, 150] },
  ];
  return labeledFigure({ width: 580, height: 290 }, shapes, labels, {
    caption: opts?.caption ?? "A motor neuron",
  });
}

/** Reflex arc pathway (process figure). */
export function reflexArcFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "cycle",
    loop: true,
    stages: [
      { title: "Stimulus", detail: "e.g. hot object", icon: "zap" },
      { title: "Receptor", detail: "detects stimulus", icon: "circle-dot" },
      { title: "Sensory neuron", detail: "impulse to CNS", icon: "git-branch" },
      { title: "Relay neuron", detail: "in spinal cord", icon: "brain" },
      {
        title: "Motor neuron",
        detail: "impulse to effector",
        icon: "git-branch",
      },
      {
        title: "Effector",
        detail: "muscle/gland responds",
        icon: "check-circle",
      },
    ],
    caption: caption ?? "The reflex arc",
  };
}

// ---------------------------------------------------------------------------
// Respiration / gas exchange (unit 5)
// ---------------------------------------------------------------------------

/** Alveolus + capillary gas-exchange figure. */
export function alveolusFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "circle",
      cx: 200,
      cy: 160,
      r: 80,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 3,
      opacity: 0.9,
    },
    {
      t: "circle",
      cx: 150,
      cy: 110,
      r: 45,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
      opacity: 0.9,
    },
    {
      t: "circle",
      cx: 260,
      cy: 105,
      r: 48,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
      opacity: 0.9,
    },
    {
      t: "circle",
      cx: 285,
      cy: 190,
      r: 40,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
      opacity: 0.9,
    },
    {
      t: "circle",
      cx: 200,
      cy: 160,
      r: 92,
      fill: "none",
      stroke: "#fda4af",
      strokeWidth: 2,
      dashed: true,
    },
    {
      t: "path",
      d: "M 40 260 C 120 220 200 290 290 250 C 360 220 420 260 480 230",
      fill: "none",
      stroke: "#b91c1c",
      strokeWidth: 26,
    },
    {
      t: "path",
      d: "M 40 260 C 120 220 200 290 290 250 C 360 220 420 260 480 230",
      fill: "none",
      stroke: "#ef4444",
      strokeWidth: 3,
      opacity: 0.6,
    },
    {
      t: "ellipse",
      cx: 140,
      cy: 252,
      rx: 22,
      ry: 12,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 1.5,
      rotate: -10,
    },
    {
      t: "ellipse",
      cx: 230,
      cy: 270,
      rx: 22,
      ry: 12,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 1.5,
      rotate: 8,
    },
    {
      t: "ellipse",
      cx: 330,
      cy: 240,
      rx: 22,
      ry: 12,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 1.5,
      rotate: -6,
    },
    {
      t: "line",
      x1: 180,
      y1: 240,
      x2: 180,
      y2: 300,
      stroke: "#0284c7",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 280,
      y1: 300,
      x2: 280,
      y2: 240,
      stroke: "#b45309",
      strokeWidth: 4,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Alveolus", at: [30, 60], target: [150, 90] },
    { text: "Capillary", at: [520, 320], target: [420, 250] },
    { text: "Red blood cell", at: [520, 200], target: [330, 240] },
    { text: "O₂ into blood", at: [60, 320], target: [180, 300] },
    { text: "CO₂ out of blood", at: [360, 320], target: [280, 300] },
    { text: "Moist lining + surfactant", at: [520, 60], target: [270, 60] },
  ];
  return labeledFigure({ width: 560, height: 360 }, shapes, labels, {
    caption: opts?.caption ?? "Gas exchange at the alveolus",
  });
}

/** Thorax during inspiration/expiration — diaphragm and ribs. */
export function breathingFigure(opts?: {
  caption?: string;
  phase?: "in" | "out";
}): DiagramSpecInput {
  const insp = opts?.phase !== "out";
  const ribY = insp ? 90 : 130;
  const diaY = insp ? 300 : 240;
  const shapes: ArtShape[] = [
    {
      t: "path",
      d: "M 100 40 L 420 40 L 440 380 L 80 380 Z",
      fill: "none",
      stroke: "#334155",
      strokeWidth: 3,
    },
    {
      t: "ellipse",
      cx: 180,
      cy: 170,
      rx: 75,
      ry: 110,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.85,
    },
    {
      t: "ellipse",
      cx: 340,
      cy: 170,
      rx: 75,
      ry: 110,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.85,
    },
    {
      t: "path",
      d: `M 90 ${diaY} C 150 ${diaY + 45} 210 ${diaY + 45} 260 ${diaY} C 310 ${diaY - 25} 370 ${diaY - 25} 430 ${diaY} L 430 ${diaY + 50} L 90 ${diaY + 50} Z`,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 3,
    },
    ...[0, 1, 2].map((i): ArtShape => ({
      t: "path",
      d: `M ${95 - i * 5} ${ribY + i * 40} C 180 ${ribY + i * 40 - 30} 340 ${ribY + i * 40 - 30} 425 ${ribY + i * 40}`,
      fill: "none",
      stroke: "#64748b",
      strokeWidth: 4,
    })),
    {
      t: "rect",
      x: 248,
      y: 20,
      w: 24,
      h: 90,
      fill: "none",
      stroke: "#0e7490",
      strokeWidth: 6,
    },
    { t: "path", d: "M 260 110 L 200 150", stroke: "#0e7490", strokeWidth: 5 },
    { t: "path", d: "M 260 110 L 320 150", stroke: "#0e7490", strokeWidth: 5 },
  ];
  const labels: FigureLabel[] = [
    { text: "Lung", at: [40, 120], target: [180, 140] },
    { text: "Diaphragm", at: [450, diaY + 30], target: [330, diaY + 10] },
    { text: "Ribs", at: [450, ribY + 30], target: [380, ribY] },
    { text: "Trachea → bronchi", at: [40, 60], target: [255, 70] },
    {
      text: insp
        ? "Inspiration — diaphragm contracts & flattens"
        : "Expiration — diaphragm relaxes",
      at: [250, 430],
      target: [260, diaY + 45],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 520, height: 470 }, shapes, labels, {
    caption: opts?.caption ?? (insp ? "Inspiration" : "Expiration"),
  });
}

// ---------------------------------------------------------------------------
// Digestion (unit 3)
// ---------------------------------------------------------------------------

/** Tooth cross-section. */
export function toothFigure(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure(
    { width: 420, height: 380 },
    [
      {
        t: "path",
        d: "M 90 60 C 90 30 120 20 160 20 C 200 20 230 30 230 60 C 230 110 240 160 235 200 C 230 260 200 340 160 350 C 120 340 90 260 85 200 C 80 160 90 110 90 60 Z",
        fill: "url(#g-slate)",
        stroke: "#475569",
        strokeWidth: 3,
      },
      {
        t: "path",
        d: "M 90 60 C 90 30 120 20 160 20 C 200 20 230 30 230 60 C 220 75 210 80 200 82 C 180 86 140 86 120 82 C 110 80 100 75 90 60 Z",
        fill: "#e2e8f0",
        stroke: "#94a3b8",
        strokeWidth: 2,
      },
      {
        t: "path",
        d: "M 100 90 C 110 120 115 180 115 240 C 115 300 130 330 160 335 C 190 330 205 300 205 240 C 205 180 210 120 220 90 C 200 100 180 105 160 105 C 140 105 120 100 100 90 Z",
        fill: "url(#g-amber)",
        stroke: "#b45309",
        strokeWidth: 2,
      },
      {
        t: "path",
        d: "M 135 140 C 145 160 150 220 150 270 C 150 310 155 325 160 328 C 165 325 170 310 170 270 C 170 220 175 160 185 140 C 175 150 168 155 160 155 C 152 155 145 150 135 140 Z",
        fill: "#fecaca",
        stroke: "#b91c1c",
        strokeWidth: 2,
      },
    ],
    [
      { text: "Enamel", at: [40, 30], target: [160, 45] },
      { text: "Dentine", at: [40, 140], target: [125, 180] },
      { text: "Pulp (nerve + vessels)", at: [330, 200], target: [160, 250] },
      { text: "Crown", at: [330, 40], target: [200, 55] },
      { text: "Root", at: [330, 330], target: [160, 345] },
    ],
    { caption: opts?.caption ?? "Structure of a tooth" },
  );
}

/** Alimentary canal with enzyme sites (process figure). */
export function alimentaryCanalFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Mouth",
        detail: "amylase starts starch digestion",
        icon: "circle-dot",
      },
      { title: "Oesophagus", detail: "peristalsis", icon: "arrow-right" },
      { title: "Stomach", detail: "HCl + pepsin → protein", icon: "flask" },
      {
        title: "Small intestine",
        detail: "bile + enzymes; absorption",
        icon: "leaf",
      },
      {
        title: "Large intestine",
        detail: "water absorption",
        icon: "droplets",
      },
      { title: "Rectum → anus", detail: "egestion", icon: "check-circle" },
    ],
    caption: caption ?? "The alimentary canal",
  };
}

// ---------------------------------------------------------------------------
// Circulation / plant transport (unit 4)
// ---------------------------------------------------------------------------

/** Double circulation route. */
export function circulationFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "cycle",
    loop: true,
    stages: [
      { title: "Right atrium", detail: "deoxygenated blood", icon: "droplets" },
      { title: "Right ventricle", icon: "zap" },
      { title: "Pulmonary artery → lungs", detail: "O₂ loaded", icon: "leaf" },
      {
        title: "Pulmonary vein → left atrium",
        detail: "oxygenated",
        icon: "check-circle",
      },
      { title: "Left ventricle", icon: "zap" },
      {
        title: "Aorta → body → vena cava",
        detail: "O₂ delivered",
        icon: "globe",
      },
    ],
    caption: caption ?? "Double circulation",
  };
}

/** Transpiration stream in a plant. */
export function transpirationFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 20,
      y: 330,
      w: 520,
      h: 80,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 250 330 C 250 260 230 220 240 170 L 270 170 C 280 220 260 260 260 330 Z",
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 225,
      y: 60,
      w: 50,
      h: 180,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 235,
      y: 70,
      w: 12,
      h: 160,
      fill: "#7dd3fc",
      stroke: "#0284c7",
      strokeWidth: 1,
    },
    {
      t: "rect",
      x: 265,
      y: 70,
      w: 8,
      h: 160,
      fill: "#fca5a5",
      stroke: "#b91c1c",
      strokeWidth: 1,
    },
    {
      t: "path",
      d: "M 250 80 C 180 20 100 40 80 110 C 120 140 200 130 250 80 Z",
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 241,
      y1: 300,
      x2: 241,
      y2: 90,
      stroke: "#0284c7",
      strokeWidth: 3,
      dashed: true,
    },
    {
      t: "line",
      x1: 160,
      y1: 70,
      x2: 140,
      y2: 30,
      stroke: "#f97316",
      strokeWidth: 3,
      dashed: true,
    },
    {
      t: "line",
      x1: 200,
      y1: 60,
      x2: 190,
      y2: 20,
      stroke: "#f97316",
      strokeWidth: 3,
      dashed: true,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Root hair absorbs water", at: [60, 350], target: [250, 320] },
    { text: "Xylem (water column)", at: [420, 120], target: [245, 150] },
    { text: "Phloem (sugars)", at: [420, 170], target: [270, 150] },
    { text: "Leaf", at: [60, 60], target: [160, 80] },
    {
      text: "Water vapour lost (transpiration)",
      at: [330, 25],
      target: [180, 40],
    },
  ];
  return labeledFigure({ width: 560, height: 420 }, shapes, labels, {
    caption: caption ?? "The transpiration stream",
  });
}

// ---------------------------------------------------------------------------
// Reproduction / inheritance (units 8-9)
// ---------------------------------------------------------------------------

/** Punnett square grid (default 2×2 monohybrid). */
export function punnettFigure(
  opts: {
    caption?: string;
    rowHeader?: [string, string];
    colHeader?: [string, string];
    cells?: [string, string, string, string];
  } = {},
): DiagramSpecInput {
  const rh = opts.rowHeader ?? ["T", "t"];
  const ch = opts.colHeader ?? ["T", "t"];
  const cells = opts.cells ?? ["TT", "Tt", "Tt", "tt"];
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 130,
      y: 60,
      w: 120,
      h: 60,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 250,
      y: 60,
      w: 120,
      h: 60,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 130,
      y: 120,
      w: 120,
      h: 60,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 250,
      y: 120,
      w: 120,
      h: 60,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 60,
      y: 60,
      w: 70,
      h: 60,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 60,
      y: 120,
      w: 70,
      h: 60,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 130,
      y: 20,
      w: 120,
      h: 40,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 250,
      y: 20,
      w: 120,
      h: 40,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
    },
  ];
  const cx = (x: number) => x + 60;
  const cy = (y: number) => y + 30;
  const labels: FigureLabel[] = [
    {
      text: rh[0],
      at: [cx(60), cy(60)],
      target: [cx(60), cy(60)],
      anchor: "middle",
    },
    {
      text: rh[1],
      at: [cx(60), cy(120)],
      target: [cx(60), cy(120)],
      anchor: "middle",
    },
    {
      text: ch[0],
      at: [cx(130), cy(20)],
      target: [cx(130), cy(20)],
      anchor: "middle",
    },
    {
      text: ch[1],
      at: [cx(250), cy(20)],
      target: [cx(250), cy(20)],
      anchor: "middle",
    },
    {
      text: cells[0],
      at: [cx(130), cy(60)],
      target: [cx(130), cy(60)],
      anchor: "middle",
    },
    {
      text: cells[1],
      at: [cx(250), cy(60)],
      target: [cx(250), cy(60)],
      anchor: "middle",
    },
    {
      text: cells[2],
      at: [cx(130), cy(120)],
      target: [cx(130), cy(120)],
      anchor: "middle",
    },
    {
      text: cells[3],
      at: [cx(250), cy(120)],
      target: [cx(250), cy(120)],
      anchor: "middle",
    },
    {
      text: "egg gametes ↓ / sperm gametes →",
      at: [195, 215],
      target: [195, 180],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 370, height: 250 }, shapes, labels, {
    caption: opts?.caption ?? "Punnett square",
  });
}

/** Menstrual cycle hormone graph. */
export function menstrualCycleFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "graph",
    x: [0, 28],
    y: [0, 10],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: [
          [0, 3],
          [4, 8],
          [8, 7],
          [12, 3],
          [14, 1],
          [16, 1],
          [20, 2],
          [24, 5],
          [28, 3],
        ],
        color: "#be123c",
        label: "oestrogen",
      },
      {
        kind: "points",
        points: [
          [0, 1],
          [6, 1],
          [10, 7],
          [14, 9],
          [18, 7],
          [22, 3],
          [28, 1],
        ],
        color: "#7c3aed",
        label: "progesterone",
        dashed: true,
      },
      {
        kind: "points",
        points: [
          [0, 9],
          [4, 7],
          [8, 3],
          [12, 0.5],
          [14, 0.3],
          [16, 0.5],
          [20, 3],
          [24, 7],
          [28, 9],
        ],
        color: "#b45309",
        label: "FSH/LH",
        dashed: true,
      },
    ],
    points: [
      { at: [14, 9], label: "ovulation", labelOffset: [0, 0.8] },
      { at: [28, 9], label: "day 28", labelOffset: [0, 0.8] },
    ],
    caption: caption ?? "Hormone levels during the menstrual cycle",
  };
}

// ---------------------------------------------------------------------------
// Ecology (unit 10)
// ---------------------------------------------------------------------------

/** Food chain figure (boxes + arrows). */
export function foodChainFigure(opts: {
  caption?: string;
  chain?: string[];
}): DiagramSpecInput {
  const chain = opts.chain ?? ["Grass", "Rabbit", "Fox"];
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];
  const w = 130;
  const gap = 60;
  const totalW = chain.length * w + (chain.length - 1) * gap;
  const startX = Math.max(20, (700 - totalW) / 2);
  const fills = [
    "url(#g-lime)",
    "url(#g-amber)",
    "url(#g-rose)",
    "url(#g-violet)",
    "url(#g-cyan)",
  ];
  chain.forEach((name, i) => {
    const x = startX + i * (w + gap);
    shapes.push({
      t: "rect",
      x,
      y: 110,
      w,
      h: 70,
      rx: 12,
      fill: fills[i % fills.length],
      stroke: "#334155",
      strokeWidth: 2,
    });
    labels.push({
      text: name,
      at: [x + w / 2, 145],
      target: [x + w / 2, 145],
      anchor: "middle",
    });
    if (i < chain.length - 1) {
      shapes.push({
        t: "line",
        x1: x + w + 6,
        y1: 145,
        x2: x + w + gap - 6,
        y2: 145,
        stroke: "#334155",
        strokeWidth: 4,
      });
      shapes.push({
        t: "path",
        d: `M ${x + w + gap - 6} 145 L ${x + w + gap - 18} 138 L ${x + w + gap - 18} 152 Z`,
        fill: "#334155",
      });
      labels.push({
        text: "energy (≈10%)",
        at: [x + w + gap / 2, 190],
        target: [x + w + gap / 2, 148],
        anchor: "middle",
      });
    }
  });
  labels.push({
    text: "Producer",
    at: [startX + w / 2, 90],
    target: [startX + w / 2, 110],
    anchor: "middle",
  });
  labels.push({
    text: "Herbivore",
    at: [startX + w + gap + w / 2, 90],
    target: [startX + w + gap + w / 2, 110],
    anchor: "middle",
  });
  return labeledFigure({ width: 700, height: 240 }, shapes, labels, {
    caption: opts.caption ?? "A food chain",
  });
}

/** Quadrat sampling frame. */
export function quadratFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "rect",
      x: 60,
      y: 50,
      w: 400,
      h: 400,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 3,
    },
    ...Array.from({ length: 4 }, (_, i): ArtShape => ({
      t: "line",
      x1: 60 + (i + 1) * 100,
      y1: 50,
      x2: 60 + (i + 1) * 100,
      y2: 450,
      stroke: "#166534",
      strokeWidth: 1.5,
      dashed: true,
    })),
    ...Array.from({ length: 4 }, (_, i): ArtShape => ({
      t: "line",
      x1: 60,
      y1: 50 + (i + 1) * 100,
      x2: 460,
      y2: 50 + (i + 1) * 100,
      stroke: "#166534",
      strokeWidth: 1.5,
      dashed: true,
    })),
    {
      t: "circle",
      cx: 130,
      cy: 120,
      r: 18,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 300,
      cy: 200,
      r: 22,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 390,
      cy: 340,
      r: 16,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 180,
      cy: 380,
      r: 20,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 350,
      cy: 110,
      r: 14,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Quadrat (e.g. 0.5 m × 0.5 m)",
      at: [260, 20],
      target: [260, 50],
      anchor: "middle",
    },
    {
      text: "Count individuals in each square",
      at: [520, 250],
      target: [450, 250],
    },
  ];
  return labeledFigure({ width: 540, height: 480 }, shapes, labels, {
    caption: caption ?? "Quadrat sampling frame",
  });
}

/** Population growth curve (sigmoid). */
export function populationCurveFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "graph",
    x: [0, 20],
    y: [0, 1200],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: [
          [0, 40],
          [2, 80],
          [4, 200],
          [6, 420],
          [8, 700],
          [10, 950],
          [12, 1080],
          [14, 1140],
          [16, 1170],
          [18, 1190],
          [20, 1200],
        ],
        color: "#1d4ed8",
        label: "population size",
      },
    ],
    points: [
      { at: [8, 700], label: "exponential phase", labelOffset: [-1, 0.6] },
      { at: [14, 1140], label: "carrying capacity", labelOffset: [-1, 0.6] },
    ],
    caption: caption ?? "Population growth curve (S-shaped)",
  };
}

/** Ecological pyramid — three stacked trapezia (geometry kind). */
export function pyramidFigure(opts?: { caption?: string }): DiagramSpecInput {
  return {
    kind: "geometry",
    view: { x: [-1, 11], y: [-1, 8] },
    grid: false,
    axes: false,
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [10, 0],
          [8.4, 2],
          [1.6, 2],
        ],
        fill: "url(#g-lime)",
        label: "Producers",
        labelAt: [5, 1],
      },
      {
        t: "polygon",
        points: [
          [1.6, 2.4],
          [8.4, 2.4],
          [6.8, 4.4],
          [3.2, 4.4],
        ],
        fill: "url(#g-amber)",
        label: "Primary consumers",
        labelAt: [5, 3.4],
      },
      {
        t: "polygon",
        points: [
          [3.2, 4.8],
          [6.8, 4.8],
          [5.2, 6.8],
          [4.8, 6.8],
        ],
        fill: "url(#g-rose)",
        label: "Secondary consumers",
        labelAt: [5, 5.8],
      },
    ],
    caption: opts?.caption ?? "Ecological pyramid of numbers/energy",
  };
}

// ---------------------------------------------------------------------------
// Biotechnology / ecology processes (units 10-11)
// ---------------------------------------------------------------------------

/** Fermenter vessel. */
export function fermenterFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 480, height: 420 },
    [
      {
        t: "rect",
        x: 140,
        y: 80,
        w: 200,
        h: 300,
        rx: 30,
        fill: "url(#g-cyan)",
        stroke: "#0e7490",
        strokeWidth: 4,
      },
      {
        t: "rect",
        x: 160,
        y: 300,
        w: 160,
        h: 70,
        rx: 10,
        fill: "url(#g-slate)",
        stroke: "#334155",
        strokeWidth: 3,
      },
      {
        t: "line",
        x1: 240,
        y1: 40,
        x2: 240,
        y2: 120,
        stroke: "#334155",
        strokeWidth: 5,
      },
      {
        t: "line",
        x1: 200,
        y1: 120,
        x2: 280,
        y2: 120,
        stroke: "#334155",
        strokeWidth: 5,
      },
      ...[
        [200, 250],
        [230, 220],
        [270, 260],
        [250, 190],
      ].map((p): ArtShape => ({
        t: "circle",
        cx: p[0],
        cy: p[1],
        r: 8,
        fill: "#bae6fd",
        stroke: "#0284c7",
        strokeWidth: 1,
        opacity: 0.9,
      })),
      ...[
        [190, 320],
        [240, 310],
        [290, 325],
      ].map((p): ArtShape => ({
        t: "circle",
        cx: p[0],
        cy: p[1],
        r: 10,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 1.5,
      })),
      {
        t: "rect",
        x: 60,
        y: 110,
        w: 80,
        h: 18,
        fill: "none",
        stroke: "#334155",
        strokeWidth: 4,
      },
      {
        t: "rect",
        x: 340,
        y: 110,
        w: 80,
        h: 18,
        fill: "none",
        stroke: "#334155",
        strokeWidth: 4,
      },
    ],
    [
      { text: "Sterile nutrient medium", at: [30, 300], target: [200, 320] },
      { text: "Agitator (aeration)", at: [430, 90], target: [240, 90] },
      { text: "Microorganisms", at: [430, 330], target: [270, 320] },
      {
        text: "Temperature & pH control",
        at: [240, 420],
        target: [240, 360],
        anchor: "middle",
      },
    ],
    { caption: caption ?? "A fermenter" },
  );
}

/** Natural selection figure — two moth morphs on light/dark bark. */
export function selectionFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    { t: "rect", x: 20, y: 20, w: 560, h: 130, fill: "#d6d3d1", opacity: 0.7 },
    {
      t: "rect",
      x: 20,
      y: 160,
      w: 560,
      h: 130,
      fill: "#292524",
      opacity: 0.85,
    },
    {
      t: "ellipse",
      cx: 200,
      cy: 90,
      rx: 55,
      ry: 30,
      fill: "#e7e5e4",
      stroke: "#57534e",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 200,
      cy: 60,
      rx: 16,
      ry: 12,
      fill: "#d6d3d1",
      stroke: "#57534e",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 400,
      cy: 230,
      rx: 55,
      ry: 30,
      fill: "#1c1917",
      stroke: "#44403c",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 400,
      cy: 200,
      rx: 16,
      ry: 12,
      fill: "#292524",
      stroke: "#44403c",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 520,
      cy: 120,
      rx: 20,
      ry: 16,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    { t: "path", d: "M 540 115 L 560 110 L 540 122 Z", fill: "#b45309" },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Light morph — camouflaged on light bark",
      at: [60, 60],
      target: [190, 85],
    },
    {
      text: "Dark morph — camouflaged on dark bark",
      at: [470, 270],
      target: [390, 225],
    },
    { text: "Predator", at: [500, 150], target: [520, 120] },
  ];
  return labeledFigure({ width: 580, height: 310 }, shapes, labels, {
    caption: caption ?? "Natural selection — better-camouflaged moths survive",
  });
}

// ---------------------------------------------------------------------------
// Organs (units 6-8)
// ---------------------------------------------------------------------------

/** Kidney bean shape with labelled parts. */
export function kidneyFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 480, height: 420 },
    [
      {
        t: "path",
        d: "M 250 30 C 350 30 420 90 420 180 C 420 290 340 390 250 390 C 160 390 80 290 80 180 C 80 90 150 30 250 30 Z",
        fill: "url(#g-rose)",
        stroke: "#9f1239",
        strokeWidth: 3,
      },
      {
        t: "path",
        d: "M 250 60 C 320 60 370 105 370 180 C 370 265 310 355 250 355 C 190 355 130 265 130 180 C 130 105 180 60 250 60 Z",
        fill: "none",
        stroke: "#9f1239",
        strokeWidth: 1.5,
        opacity: 0.5,
      },
      {
        t: "path",
        d: "M 300 30 C 320 60 330 100 330 150 L 350 150 C 350 90 320 45 290 20 Z",
        fill: "#fda4af",
        opacity: 0.7,
      },
      // Ureter + renal vessels at hilum.
      {
        t: "path",
        d: "M 330 240 L 330 400",
        stroke: "#0e7490",
        strokeWidth: 18,
      },
      {
        t: "path",
        d: "M 330 240 L 330 400",
        stroke: "#7dd3fc",
        strokeWidth: 4,
        opacity: 0.7,
      },
      {
        t: "path",
        d: "M 60 140 C 90 130 120 140 140 170",
        stroke: "#b91c1c",
        strokeWidth: 14,
      },
      {
        t: "path",
        d: "M 60 190 C 90 200 120 190 140 170",
        stroke: "#f87171",
        strokeWidth: 14,
      },
    ],
    [
      { text: "Cortex", at: [60, 60], target: [150, 120] },
      { text: "Medulla / renal pyramid", at: [430, 300], target: [340, 300] },
      { text: "Pelvis", at: [430, 120], target: [300, 180] },
      { text: "Ureter", at: [60, 380], target: [330, 380] },
      { text: "Renal artery", at: [40, 100], target: [110, 130] },
      { text: "Renal vein", at: [40, 230], target: [110, 185] },
    ],
    { caption: caption ?? "The kidney" },
  );
}

/** Simplified brain (side view) with regions. */
export function brainFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "path",
      d: "M 200 60 C 280 40 380 60 430 110 C 470 150 480 210 460 260 C 440 310 380 340 320 335 C 260 330 210 300 180 255 C 150 210 150 150 180 110 C 190 90 195 75 200 60 Z",
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 320 70 C 350 90 360 140 350 200 C 345 250 330 300 300 325",
      fill: "none",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 260 90 C 250 140 255 200 275 250",
      fill: "none",
      stroke: "#6d28d9",
      strokeWidth: 2,
      opacity: 0.6,
    },
    // Brain stem + cerebellum.
    {
      t: "path",
      d: "M 300 335 C 310 360 320 380 330 400 L 270 400 C 275 375 285 355 300 335 Z",
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 380,
      cy: 300,
      rx: 60,
      ry: 45,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
      opacity: 0.9,
    },
    // Spinal cord.
    {
      t: "rect",
      x: 285,
      y: 395,
      w: 30,
      h: 60,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Cerebrum (thinking, memory)", at: [80, 60], target: [280, 140] },
    {
      text: "Cerebellum (balance, coordination)",
      at: [500, 290],
      target: [390, 300],
    },
    {
      text: "Medulla (involuntary actions)",
      at: [500, 400],
      target: [340, 390],
    },
    { text: "Spinal cord", at: [80, 420], target: [300, 430] },
    { text: "Frontal lobe", at: [120, 160], target: [260, 160] },
  ];
  return labeledFigure({ width: 540, height: 480 }, shapes, labels, {
    caption: caption ?? "The brain",
  });
}

/** Eye cross-section. */
export function eyeFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 560, height: 340 },
    [
      // Eyeball.
      {
        t: "circle",
        cx: 280,
        cy: 170,
        r: 130,
        fill: "url(#g-cyan)",
        stroke: "#0e7490",
        strokeWidth: 4,
      },
      // Iris + pupil.
      {
        t: "circle",
        cx: 280,
        cy: 170,
        r: 55,
        fill: "url(#g-violet)",
        stroke: "#6d28d9",
        strokeWidth: 2,
      },
      { t: "circle", cx: 280, cy: 170, r: 24, fill: "#0f172a" },
      // Cornea bulge.
      {
        t: "path",
        d: "M 190 90 C 200 40 240 15 280 15 C 320 15 360 40 370 90",
        fill: "none",
        stroke: "#0e7490",
        strokeWidth: 3,
        opacity: 0.7,
      },
      // Lens.
      {
        t: "ellipse",
        cx: 280,
        cy: 170,
        rx: 30,
        ry: 55,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 2,
      },
      // Retina at back.
      {
        t: "path",
        d: "M 415 90 C 430 130 430 210 415 250",
        fill: "none",
        stroke: "#be123c",
        strokeWidth: 8,
      },
      // Optic nerve.
      {
        t: "path",
        d: "M 415 170 L 540 170",
        stroke: "#f59e0b",
        strokeWidth: 14,
      },
      // Suspensory ligaments hint.
      {
        t: "line",
        x1: 245,
        y1: 120,
        x2: 230,
        y2: 100,
        stroke: "#94a3b8",
        strokeWidth: 2,
      },
      {
        t: "line",
        x1: 315,
        y1: 120,
        x2: 330,
        y2: 100,
        stroke: "#94a3b8",
        strokeWidth: 2,
      },
    ],
    [
      { text: "Cornea", at: [120, 30], target: [250, 40] },
      { text: "Iris", at: [60, 120], target: [250, 130] },
      { text: "Pupil", at: [120, 190], target: [280, 170] },
      { text: "Lens", at: [60, 240], target: [270, 190] },
      { text: "Retina", at: [470, 90], target: [420, 140] },
      { text: "Optic nerve", at: [540, 220], target: [500, 170] },
    ],
    { caption: caption ?? "The eye" },
  );
}

/** Simplified male reproductive system. */
export function maleReproductiveFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 480, height: 420 },
    [
      {
        t: "ellipse",
        cx: 240,
        cy: 200,
        rx: 110,
        ry: 140,
        fill: "url(#g-cyan)",
        stroke: "#0e7490",
        strokeWidth: 3,
        opacity: 0.6,
      },
      // Testes.
      {
        t: "ellipse",
        cx: 200,
        cy: 340,
        rx: 35,
        ry: 45,
        fill: "url(#g-rose)",
        stroke: "#be123c",
        strokeWidth: 2,
      },
      {
        t: "ellipse",
        cx: 280,
        cy: 340,
        rx: 35,
        ry: 45,
        fill: "url(#g-rose)",
        stroke: "#be123c",
        strokeWidth: 2,
      },
      // Epididymis + vas deferens.
      {
        t: "path",
        d: "M 200 300 C 200 250 220 220 240 200 C 260 220 280 250 280 300",
        fill: "none",
        stroke: "#b45309",
        strokeWidth: 8,
      },
      {
        t: "path",
        d: "M 235 200 C 235 160 230 120 240 80 L 260 80 C 255 120 260 160 265 200",
        fill: "none",
        stroke: "#b45309",
        strokeWidth: 8,
      },
      // Prostate + urethra.
      {
        t: "circle",
        cx: 250,
        cy: 90,
        r: 25,
        fill: "url(#g-amber)",
        stroke: "#b45309",
        strokeWidth: 2,
      },
      {
        t: "line",
        x1: 250,
        y1: 40,
        x2: 250,
        y2: 15,
        stroke: "#0e7490",
        strokeWidth: 5,
      },
      // Seminal vesicles.
      {
        t: "ellipse",
        cx: 215,
        cy: 110,
        rx: 18,
        ry: 30,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 1.5,
        rotate: 20,
      },
      {
        t: "ellipse",
        cx: 285,
        cy: 110,
        rx: 18,
        ry: 30,
        fill: "url(#g-lime)",
        stroke: "#4d7c0f",
        strokeWidth: 1.5,
        rotate: -20,
      },
    ],
    [
      {
        text: "Testis (sperm + testosterone)",
        at: [60, 360],
        target: [200, 340],
      },
      { text: "Epididymis", at: [60, 280], target: [220, 260] },
      { text: "Vas deferens", at: [430, 140], target: [250, 130] },
      { text: "Seminal vesicle", at: [430, 80], target: [285, 110] },
      { text: "Prostate gland", at: [430, 200], target: [250, 90] },
      { text: "Urethra", at: [60, 20], target: [250, 25] },
    ],
    { caption: caption ?? "Male reproductive system" },
  );
}

/** Simplified female reproductive system. */
export function femaleReproductiveFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 480, height: 440 },
    [
      {
        t: "ellipse",
        cx: 240,
        cy: 210,
        rx: 110,
        ry: 150,
        fill: "url(#g-cyan)",
        stroke: "#0e7490",
        strokeWidth: 3,
        opacity: 0.6,
      },
      // Ovaries.
      {
        t: "ellipse",
        cx: 140,
        cy: 120,
        rx: 30,
        ry: 18,
        fill: "url(#g-amber)",
        stroke: "#b45309",
        strokeWidth: 2,
      },
      {
        t: "ellipse",
        cx: 340,
        cy: 120,
        rx: 30,
        ry: 18,
        fill: "url(#g-amber)",
        stroke: "#b45309",
        strokeWidth: 2,
      },
      // Fallopian tubes.
      {
        t: "path",
        d: "M 165 125 C 190 160 200 200 215 250",
        fill: "none",
        stroke: "#be123c",
        strokeWidth: 10,
      },
      {
        t: "path",
        d: "M 315 125 C 290 160 280 200 265 250",
        fill: "none",
        stroke: "#be123c",
        strokeWidth: 10,
      },
      // Uterus.
      {
        t: "path",
        d: "M 215 250 C 215 300 225 340 240 355 C 255 340 265 300 265 250 Z",
        fill: "url(#g-rose)",
        stroke: "#9f1239",
        strokeWidth: 3,
      },
      // Cervix + vagina.
      {
        t: "rect",
        x: 228,
        y: 355,
        w: 24,
        h: 30,
        fill: "url(#g-rose)",
        stroke: "#9f1239",
        strokeWidth: 2,
      },
      {
        t: "path",
        d: "M 240 385 C 235 405 235 415 240 430 C 245 415 245 405 240 385 Z",
        fill: "url(#g-rose)",
        stroke: "#9f1239",
        strokeWidth: 2,
      },
    ],
    [
      { text: "Ovary (eggs + hormones)", at: [60, 90], target: [140, 120] },
      { text: "Oviduct / Fallopian tube", at: [60, 190], target: [200, 200] },
      { text: "Uterus", at: [400, 300], target: [240, 300] },
      { text: "Cervix", at: [400, 370], target: [240, 370] },
      { text: "Vagina", at: [400, 420], target: [240, 410] },
    ],
    { caption: caption ?? "Female reproductive system" },
  );
}

/** Placenta during pregnancy. */
export function placentaFigure(caption?: string): DiagramSpecInput {
  return labeledFigure(
    { width: 560, height: 400 },
    [
      // Uterus wall.
      {
        t: "path",
        d: "M 60 200 C 60 80 160 30 280 30 C 400 30 500 80 500 200 C 500 320 400 370 280 370 C 160 370 60 320 60 200 Z",
        fill: "none",
        stroke: "#9f1239",
        strokeWidth: 4,
      },
      // Placenta disc.
      {
        t: "ellipse",
        cx: 280,
        cy: 200,
        rx: 120,
        ry: 80,
        fill: "url(#g-rose)",
        stroke: "#be123c",
        strokeWidth: 3,
      },
      // Umbilical cord.
      {
        t: "path",
        d: "M 280 280 C 270 320 290 350 280 390",
        fill: "none",
        stroke: "#b45309",
        strokeWidth: 16,
      },
      // Villi texture.
      ...Array.from({ length: 8 }, (_, i): ArtShape => ({
        t: "circle",
        cx: 220 + (i % 4) * 40,
        cy: 160 + Math.floor(i / 4) * 80,
        r: 10,
        fill: "#fda4af",
        stroke: "#be123c",
        strokeWidth: 1,
        opacity: 0.9,
      })),
    ],
    [
      {
        text: "Placenta — mother's blood bathes fetal villi",
        at: [60, 50],
        target: [220, 160],
      },
      { text: "Umbilical cord", at: [500, 380], target: [280, 360] },
      { text: "Uterus wall", at: [520, 120], target: [460, 140] },
      {
        text: "Exchange of O₂, nutrients, waste",
        at: [60, 370],
        target: [200, 200],
        anchor: "start",
      },
    ],
    {
      caption:
        caption ?? "The placenta — no mixing of maternal and fetal blood",
    },
  );
}

// ---------------------------------------------------------------------------
// Ecology / human impact helpers (units 10-11)
// ---------------------------------------------------------------------------

/** Acid rain formation — process chain. */
export function acidRainFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Fossil fuels burnt",
        detail: "SO₂ and NOₓ released",
        icon: "flask",
      },
      {
        title: "Oxides dissolve in water",
        detail: "H₂SO₃ / HNO₃ form",
        icon: "droplets",
      },
      { title: "Acid rain falls", detail: "pH < 5.6", icon: "droplets" },
      {
        title: "Effects",
        detail: "fish kill, tree death, corrosion",
        icon: "x-circle",
      },
    ],
    caption: caption ?? "Formation of acid rain",
  };
}
