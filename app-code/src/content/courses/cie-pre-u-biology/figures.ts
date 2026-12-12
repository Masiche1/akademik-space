import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import {
  labeledFigure,
  type ArtShape,
  type FigureLabel,
} from "../cie-igcse-biology/figures.ts";

/**
 * Shared figure factories for CIE Pre-U Biology (9769).
 *
 * Re-exports the full IGCSE Biology figure set (cells, leaf, heart, nephron,
 * transport, enzymes, DNA, ecology, reproduction) and adds Pre-U-specific
 * figures: membrane bilayer, mitochondrion, chloroplast, respiration stages,
 * cell cycle, DNA replication, translation, biomolecules, enzyme kinetics.
 */

export * from "../cie-igcse-biology/figures.ts";

// ---------------------------------------------------------------------------
// Pre-U specific figures
// ---------------------------------------------------------------------------

/** Fluid mosaic plasma membrane — bilayer, proteins, cholesterol, glycans. */
export function membraneFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: ArtShape[] = [];
  // Two phospholipid bilayer rows (heads circles, tails lines).
  for (const y of [110, 190]) {
    for (let i = 0; i < 14; i++) {
      const x = 50 + i * 42;
      shapes.push({
        t: "circle",
        cx: x,
        cy: y,
        r: 11,
        fill: "url(#g-cyan)",
        stroke: "#0e7490",
        strokeWidth: 1.5,
      });
      shapes.push({
        t: "line",
        x1: x - 4,
        y1: y + (y === 110 ? 10 : -10),
        x2: x - 7,
        y2: y + (y === 110 ? 34 : -34),
        stroke: "#f59e0b",
        strokeWidth: 2,
      });
      shapes.push({
        t: "line",
        x1: x + 4,
        y1: y + (y === 110 ? 10 : -10),
        x2: x + 7,
        y2: y + (y === 110 ? 34 : -34),
        stroke: "#f59e0b",
        strokeWidth: 2,
      });
    }
  }
  // Channel protein spanning the membrane.
  shapes.push({
    t: "path",
    d: "M 250 80 C 240 110 240 190 250 220 L 290 220 C 300 190 300 110 290 80 Z",
    fill: "url(#g-violet)",
    stroke: "#6d28d9",
    strokeWidth: 2.5,
  });
  shapes.push({
    t: "circle",
    cx: 270,
    cy: 150,
    r: 9,
    fill: "#ddd6fe",
    stroke: "#6d28d9",
    strokeWidth: 1.5,
  });
  // Carrier protein (partial).
  shapes.push({
    t: "path",
    d: "M 430 100 C 410 120 405 160 425 185 C 445 205 480 200 490 175 C 500 150 490 115 465 105 Z",
    fill: "url(#g-rose)",
    stroke: "#be123c",
    strokeWidth: 2,
  });
  // Cholesterol molecules (small rods between tails).
  for (const [x, y] of [
    [160, 152],
    [200, 148],
    [520, 152],
    [560, 148],
  ] as [number, number][]) {
    shapes.push({
      t: "rect",
      x: x - 4,
      y: y - 12,
      w: 8,
      h: 24,
      rx: 4,
      fill: "#fda4af",
      stroke: "#be123c",
      strokeWidth: 1,
      rotate: 90,
    });
  }
  // Glycoprotein on outer surface.
  shapes.push({
    t: "path",
    d: "M 120 110 C 115 90 125 75 140 70",
    fill: "none",
    stroke: "#4d7c0f",
    strokeWidth: 4,
  });
  shapes.push({
    t: "circle",
    cx: 140,
    cy: 68,
    r: 8,
    fill: "url(#g-lime)",
    stroke: "#4d7c0f",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "circle",
    cx: 152,
    cy: 78,
    r: 6,
    fill: "url(#g-lime)",
    stroke: "#4d7c0f",
    strokeWidth: 1.5,
  });
  const labels: FigureLabel[] = [
    { text: "Extracellular fluid", at: [30, 30], target: [120, 60] },
    {
      text: "Phospholipid heads (hydrophilic)",
      at: [330, 40],
      target: [300, 108],
    },
    { text: "Hydrophobic tails", at: [560, 90], target: [560, 150] },
    { text: "Channel protein", at: [30, 230], target: [270, 150] },
    { text: "Carrier protein", at: [520, 240], target: [460, 150] },
    { text: "Cholesterol", at: [160, 250], target: [200, 152] },
    { text: "Glycoprotein (recognition)", at: [330, 250], target: [145, 75] },
    { text: "Intracellular fluid", at: [30, 290], target: [150, 230] },
  ];
  return labeledFigure({ width: 620, height: 320 }, shapes, labels, {
    caption: opts?.caption ?? "The fluid mosaic model of the plasma membrane",
  });
}

/** Mitochondrion — cristae, matrix, membranes for respiration lessons. */
export function mitochondrionFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "ellipse",
      cx: 300,
      cy: 220,
      rx: 190,
      ry: 130,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 4,
    },
    {
      t: "ellipse",
      cx: 300,
      cy: 220,
      rx: 168,
      ry: 110,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    // Cristae folds.
    ...[
      "M 160 170 q 40 -35 80 0 q 40 35 80 0",
      "M 160 250 q 40 -35 80 0 q 40 35 80 0",
      "M 220 140 q 35 -30 70 0",
      "M 210 300 q 35 -30 70 0",
    ].map((d): ArtShape => ({
      t: "path",
      d,
      fill: "none",
      stroke: "#be123c",
      strokeWidth: 5,
    })),
    // Matrix granules.
    { t: "circle", cx: 250, cy: 210, r: 10, fill: "#fda4af" },
    { t: "circle", cx: 360, cy: 240, r: 8, fill: "#fda4af" },
  ];
  const labels: FigureLabel[] = [
    { text: "Outer membrane", at: [40, 70], target: [160, 120] },
    { text: "Intermembrane space", at: [480, 90], target: [420, 140] },
    { text: "Inner membrane", at: [40, 300], target: [160, 280] },
    { text: "Cristae (folds)", at: [480, 300], target: [400, 260] },
    {
      text: "Matrix — Krebs cycle + glycolysis products",
      at: [300, 420],
      target: [300, 300],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 600, height: 460 }, shapes, labels, {
    caption: opts?.caption ?? "Mitochondrion structure",
  });
}

/** Chloroplast — grana/thylakoids and stroma for photosynthesis. */
export function chloroplastFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "ellipse",
      cx: 300,
      cy: 230,
      rx: 230,
      ry: 160,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 4,
    },
    // Grana stacks (thylakoid discs).
    ...[
      [180, 150],
      [230, 130],
      [280, 160],
      [330, 140],
      [380, 165],
    ].flatMap(([x, y]): ArtShape[] => [
      {
        t: "ellipse",
        cx: x,
        cy: y,
        rx: 34,
        ry: 20,
        fill: "url(#g-green)",
        stroke: "#166534",
        strokeWidth: 2,
      },
      {
        t: "ellipse",
        cx: x,
        cy: y + 26,
        rx: 34,
        ry: 20,
        fill: "url(#g-green)",
        stroke: "#166534",
        strokeWidth: 2,
      },
      {
        t: "ellipse",
        cx: x,
        cy: y + 52,
        rx: 34,
        ry: 20,
        fill: "url(#g-green)",
        stroke: "#166534",
        strokeWidth: 2,
      },
    ]),
    // Starch granule.
    {
      t: "circle",
      cx: 420,
      cy: 300,
      r: 16,
      fill: "#fef3c7",
      stroke: "#b45309",
      strokeWidth: 1.5,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Outer membrane", at: [40, 60], target: [140, 110] },
    { text: "Grana (thylakoid stacks)", at: [40, 180], target: [230, 145] },
    { text: "Stroma — Calvin cycle", at: [520, 340], target: [400, 300] },
    { text: "Starch granule", at: [520, 300], target: [420, 300] },
    {
      text: "Thylakoid — light-dependent reactions",
      at: [520, 100],
      target: [280, 160],
    },
  ];
  return labeledFigure({ width: 600, height: 440 }, shapes, labels, {
    caption: opts?.caption ?? "Chloroplast structure",
  });
}

/** Enzyme rate vs substrate concentration — plateau at Vmax. */
export function enzymeSaturationFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "graph",
    x: [0, 10],
    y: [0, 10],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: [
          [0, 0],
          [1, 3],
          [2, 5],
          [3, 7],
          [4, 8.5],
          [5, 9.4],
          [6, 9.8],
          [8, 10],
          [10, 10],
        ],
        color: "#1d4ed8",
        label: "rate",
      },
    ],
    points: [
      {
        at: [8, 10],
        label: "Vmax — all active sites occupied",
        labelOffset: [-2.2, 0.8],
      },
    ],
    caption: caption ?? "Rate vs substrate concentration — saturation at Vmax",
  };
}

/** Enzyme activity vs temperature — optimum then denaturation fall. */
export function enzymeTemperatureFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "graph",
    x: [0, 100],
    y: [0, 10],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: [
          [0, 0.5],
          [20, 3],
          [37, 9.5],
          [50, 8],
          [70, 4],
          [90, 0.8],
          [100, 0.5],
        ],
        color: "#be123c",
        label: "rate",
      },
    ],
    points: [
      { at: [37, 9.5], label: "optimum ~37 °C", labelOffset: [0.5, 0.8] },
      { at: [80, 1.5], label: "denaturation", labelOffset: [-1.5, 0.8] },
    ],
    caption: caption ?? "Enzyme rate vs temperature",
  };
}

/** Aerobic respiration stages — process chain. */
export function respirationFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Glycolysis",
        detail: "cytoplasm — 2 ATP + 2 NADH",
        icon: "zap",
      },
      {
        title: "Link reaction",
        detail: "matrix — acetyl-CoA + CO₂",
        icon: "arrow-right",
      },
      { title: "Krebs cycle", detail: "matrix — NADH/FADH₂", icon: "repeat" },
      {
        title: "Oxidative phosphorylation",
        detail: "cristae — ~34 ATP",
        icon: "battery",
      },
    ],
    caption: caption ?? "Stages of aerobic respiration (~36 ATP per glucose)",
  };
}

/** Cell cycle — process cycle G1 → S → G2 → M → cytokinesis. */
export function cellCycleFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "cycle",
    loop: true,
    stages: [
      { title: "G1", detail: "growth", icon: "circle-dot" },
      { title: "S", detail: "DNA replication", icon: "dna" },
      { title: "G2", detail: "growth + checks", icon: "check-circle" },
      { title: "Mitosis (M)", detail: "nuclear division", icon: "git-branch" },
      {
        title: "Cytokinesis",
        detail: "cytoplasm divides",
        icon: "arrow-right",
      },
    ],
    caption: caption ?? "The cell cycle",
  };
}

/** Replicated chromosome — sister chromatids joined at centromere. */
export function replicatedChromosomeFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "path",
      d: "M 160 60 C 120 90 120 150 160 190 L 160 300 C 160 330 200 340 220 320 C 240 340 280 330 280 300 L 280 190 C 320 150 320 90 280 60 C 260 45 240 45 220 55 C 200 45 180 45 160 60 Z",
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 220,
      y1: 55,
      x2: 220,
      y2: 320,
      stroke: "#4c1d95",
      strokeWidth: 4,
    },
    {
      t: "circle",
      cx: 220,
      cy: 190,
      r: 16,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Sister chromatid", at: [60, 80], target: [190, 120] },
    { text: "Sister chromatid", at: [480, 80], target: [250, 120] },
    { text: "Centromere", at: [480, 210], target: [220, 190] },
    { text: "Spindle attachment", at: [480, 330], target: [220, 320] },
  ];
  return labeledFigure({ width: 540, height: 380 }, shapes, labels, {
    caption: caption ?? "A replicated chromosome (two sister chromatids)",
  });
}

/** Semiconservative DNA replication — one old + one new strand each. */
export function dnaReplicationFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Original double helix (left).
    {
      t: "line",
      x1: 60,
      y1: 60,
      x2: 60,
      y2: 340,
      stroke: "#1d4ed8",
      strokeWidth: 8,
    },
    {
      t: "line",
      x1: 130,
      y1: 60,
      x2: 130,
      y2: 340,
      stroke: "#be123c",
      strokeWidth: 8,
    },
    ...[0, 1, 2, 3, 4].map((i): ArtShape => ({
      t: "line",
      x1: 60,
      y1: 80 + i * 60,
      x2: 130,
      y2: 80 + i * 60,
      stroke: "#94a3b8",
      strokeWidth: 4,
    })),
    // Helicase.
    {
      t: "circle",
      cx: 95,
      cy: 40,
      r: 18,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    // Two daughter helices (right) — old strand (solid) + new (dashed).
    {
      t: "line",
      x1: 230,
      y1: 60,
      x2: 230,
      y2: 340,
      stroke: "#1d4ed8",
      strokeWidth: 8,
    },
    {
      t: "line",
      x1: 300,
      y1: 60,
      x2: 300,
      y2: 340,
      stroke: "#94a3b8",
      strokeWidth: 8,
      dashed: true,
    },
    {
      t: "line",
      x1: 390,
      y1: 60,
      x2: 390,
      y2: 340,
      stroke: "#be123c",
      strokeWidth: 8,
    },
    {
      t: "line",
      x1: 460,
      y1: 60,
      x2: 460,
      y2: 340,
      stroke: "#94a3b8",
      strokeWidth: 8,
      dashed: true,
    },
    ...[0, 1, 2, 3, 4].flatMap((i): ArtShape[] => [
      {
        t: "line",
        x1: 230,
        y1: 80 + i * 60,
        x2: 300,
        y2: 80 + i * 60,
        stroke: "#cbd5e1",
        strokeWidth: 3,
      },
      {
        t: "line",
        x1: 390,
        y1: 80 + i * 60,
        x2: 460,
        y2: 80 + i * 60,
        stroke: "#cbd5e1",
        strokeWidth: 3,
      },
    ]),
  ];
  const labels: FigureLabel[] = [
    { text: "Original DNA", at: [30, 30], target: [95, 50], anchor: "start" },
    {
      text: "Helicase unwinds",
      at: [95, 10],
      target: [95, 40],
      anchor: "middle",
    },
    { text: "Daughter 1", at: [250, 30], target: [265, 60] },
    { text: "Daughter 2", at: [410, 30], target: [425, 60] },
    { text: "Old strand", at: [540, 120], target: [390, 150] },
    { text: "New strand (DNA polymerase)", at: [540, 300], target: [460, 260] },
  ];
  return labeledFigure({ width: 620, height: 380 }, shapes, labels, {
    caption:
      caption ??
      "Semi-conservative replication — each daughter keeps one old strand",
  });
}

/** Translation — ribosome, mRNA codons, tRNA anticodons, growing polypeptide. */
export function translationFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Ribosome (two subunits).
    {
      t: "path",
      d: "M 120 120 C 200 90 320 90 400 120 L 420 200 C 340 230 220 230 140 200 Z",
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 3,
    },
    {
      t: "ellipse",
      cx: 270,
      cy: 105,
      rx: 130,
      ry: 30,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    // mRNA thread.
    {
      t: "path",
      d: "M 60 160 C 150 140 350 140 520 160",
      fill: "none",
      stroke: "#be123c",
      strokeWidth: 5,
    },
    // Codon boxes on mRNA.
    ...[0, 1, 2, 3].map((i): ArtShape => ({
      t: "rect",
      x: 110 + i * 95,
      y: 132,
      w: 80,
      h: 52,
      rx: 8,
      fill: i === 3 ? "#fecaca" : "#fda4af",
      stroke: "#be123c",
      strokeWidth: 1.5,
    })),
    // tRNA molecules (L shapes) at first two codons.
    {
      t: "path",
      d: "M 150 132 L 150 60 L 230 60 L 230 132",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 5,
    },
    {
      t: "circle",
      cx: 190,
      cy: 60,
      r: 16,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 330 132 L 330 55 L 410 55 L 410 132",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 5,
    },
    {
      t: "circle",
      cx: 370,
      cy: 55,
      r: 16,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    // Amino acids + peptide chain.
    {
      t: "circle",
      cx: 150,
      cy: 250,
      r: 18,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 330,
      cy: 250,
      r: 18,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 470,
      cy: 250,
      r: 18,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 168,
      y1: 250,
      x2: 312,
      y2: 250,
      stroke: "#4d7c0f",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 348,
      y1: 250,
      x2: 452,
      y2: 250,
      stroke: "#4d7c0f",
      strokeWidth: 3,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "mRNA codons (5'→3')", at: [30, 130], target: [200, 160] },
    {
      text: "Ribosome (small + large subunits)",
      at: [520, 90],
      target: [270, 160],
    },
    {
      text: "tRNA — anticodon pairs with codon",
      at: [520, 40],
      target: [180, 75],
    },
    { text: "Amino acid carried by tRNA", at: [30, 250], target: [150, 250] },
    { text: "Polypeptide chain grows", at: [520, 270], target: [380, 250] },
    { text: "Stop codon", at: [430, 120], target: [425, 158] },
  ];
  return labeledFigure({ width: 600, height: 320 }, shapes, labels, {
    caption: caption ?? "Translation at the ribosome",
  });
}

/** Glucose ring (simplified hexagon with OH groups). */
export function glucoseFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "path",
      d: "M 180 60 L 280 60 L 320 140 L 280 220 L 180 220 L 140 140 Z",
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
    },
    ...[
      [180, 60],
      [280, 60],
      [320, 140],
      [280, 220],
      [180, 220],
      [140, 140],
    ].map((p): ArtShape => ({
      t: "circle",
      cx: p[0],
      cy: p[1],
      r: 9,
      fill: "#bae6fd",
      stroke: "#0284c7",
      strokeWidth: 1.5,
    })),
    {
      t: "circle",
      cx: 230,
      cy: 140,
      r: 10,
      fill: "#f59e0b",
      stroke: "#b45309",
      strokeWidth: 1.5,
    },
    ...["O", "OH", "H", "OH", "H", "OH"].map((_, i): ArtShape => {
      const pts: [number, number][] = [
        [180, 30],
        [280, 30],
        [350, 140],
        [280, 250],
        [180, 250],
        [110, 140],
      ];
      return {
        t: "circle",
        cx: pts[i][0],
        cy: pts[i][1],
        r: 14,
        fill: "none",
        stroke: "#64748b",
        strokeWidth: 1.5,
        dashed: true,
      };
    }),
  ];
  const labels: FigureLabel[] = [
    {
      text: "Hexose ring (C₆H₁₂O₆)",
      at: [230, 10],
      target: [230, 55],
      anchor: "middle",
    },
    { text: "OH groups — polar, soluble", at: [380, 60], target: [305, 100] },
    { text: "O (ring oxygen)", at: [40, 140], target: [230, 140] },
    { text: "H atoms", at: [380, 230], target: [280, 220] },
  ];
  return labeledFigure({ width: 480, height: 300 }, shapes, labels, {
    caption: caption ?? "Glucose — the universal respiratory substrate",
  });
}

/** Triglyceride — glycerol backbone + three fatty acid tails. */
export function triglycerideFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Glycerol backbone.
    {
      t: "circle",
      cx: 240,
      cy: 90,
      r: 26,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 240,
      cy: 170,
      r: 26,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 240,
      cy: 250,
      r: 26,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    // Three fatty acid tails (zigzag paths).
    ...[
      "M 215 105 L 160 140 L 165 175 L 110 210 L 115 245 L 70 275",
      "M 265 105 L 320 140 L 315 175 L 370 210 L 365 245 L 410 275",
      "M 240 270 L 240 330 L 200 355 L 200 400",
    ].map((d): ArtShape => ({
      t: "path",
      d,
      fill: "none",
      stroke: "#b45309",
      strokeWidth: 6,
    })),
    // Ester bond oxygens.
    ...[
      [210, 115],
      [270, 115],
      [240, 262],
    ].map((p): ArtShape => ({
      t: "circle",
      cx: p[0],
      cy: p[1],
      r: 7,
      fill: "#7dd3fc",
      stroke: "#0284c7",
      strokeWidth: 1.5,
    })),
  ];
  const labels: FigureLabel[] = [
    { text: "Glycerol", at: [380, 70], target: [240, 90] },
    { text: "Fatty acid 1", at: [40, 130], target: [140, 165] },
    { text: "Fatty acid 2", at: [440, 130], target: [345, 165] },
    { text: "Fatty acid 3", at: [40, 360], target: [205, 370] },
    { text: "Ester bonds (×3)", at: [440, 240], target: [265, 200] },
  ];
  return labeledFigure({ width: 480, height: 440 }, shapes, labels, {
    caption: caption ?? "Triglyceride — glycerol + 3 fatty acids",
  });
}

/** Protein structure levels — primary to quaternary. */
export function proteinStructureFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Primary: bead chain.
    ...Array.from({ length: 6 }, (_, i): ArtShape => ({
      t: "circle",
      cx: 60 + i * 55,
      cy: 60 + (i % 2) * 18,
      r: 14,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    })),
    // Secondary: alpha helix (zigzag).
    ...[0, 1, 2, 3, 4].map((i): ArtShape => ({
      t: "circle",
      cx: 90 + i * 45,
      cy: 170 + (i % 2 === 0 ? -22 : 22),
      r: 12,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    })),
    {
      t: "path",
      d: "M 90 148 L 135 192 L 180 148 L 225 192 L 270 148 L 315 192 L 360 148",
      fill: "none",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    // Tertiary: folded blob.
    {
      t: "path",
      d: "M 420 220 C 380 200 370 240 400 270 C 370 300 410 340 450 310 C 490 340 530 300 500 270 C 530 240 490 200 450 230 Z",
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 3,
    },
    // Quaternary: two blobs.
    {
      t: "ellipse",
      cx: 120,
      cy: 380,
      rx: 45,
      ry: 35,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 200,
      cy: 380,
      rx: 45,
      ry: 35,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Primary — amino acid sequence",
      at: [60, 10],
      target: [120, 60],
      anchor: "middle",
    },
    {
      text: "Secondary — α-helix / β-sheet",
      at: [60, 130],
      target: [200, 190],
    },
    { text: "Tertiary — 3D folding", at: [560, 230], target: [460, 270] },
    { text: "Quaternary — multiple chains", at: [60, 450], target: [160, 380] },
  ];
  return labeledFigure({ width: 620, height: 480 }, shapes, labels, {
    caption: caption ?? "Levels of protein structure",
  });
}

/** Calvin cycle — process cycle of carbon fixation. */
export function calvinCycleFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "cycle",
    loop: true,
    stages: [
      {
        title: "CO₂ fixation",
        detail: "RuBisCO joins CO₂ to RuBP",
        icon: "circle-dot",
      },
      { title: "Reduction", detail: "ATP + NADPH → G3P", icon: "zap" },
      { title: "RuBP regeneration", detail: "G3P → RuBP", icon: "repeat" },
      {
        title: "Glucose precursor",
        detail: "triose phosphate → glucose",
        icon: "check-circle",
      },
    ],
    caption: caption ?? "The Calvin cycle (light-independent reactions)",
  };
}

/** Succession — pioneer to climax community. */
export function successionFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Bare rock / pioneers",
        detail: "lichens, mosses",
        icon: "triangle",
      },
      { title: "Grasses & shrubs", detail: "soil builds up", icon: "leaf" },
      { title: "Young trees", detail: "shade increases", icon: "git-branch" },
      {
        title: "Climax community",
        detail: "stable mature ecosystem",
        icon: "check-circle",
      },
    ],
    caption: caption ?? "Primary succession — pioneer to climax community",
  };
}

/** Eutrophication chain — process figure. */
export function eutrophicationFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Nitrates/phosphates enter water",
        detail: "fertiliser runoff, sewage",
        icon: "droplets",
      },
      {
        title: "Algal bloom",
        detail: "rapid growth blocks light",
        icon: "leaf",
      },
      { title: "Algae die", detail: "decomposers multiply", icon: "x-circle" },
      {
        title: "Deoxygenation",
        detail: "bacteria consume O₂",
        icon: "droplets",
      },
      { title: "Fish kills", detail: "ecosystem collapses", icon: "x-circle" },
    ],
    caption: caption ?? "Eutrophication — nutrient enrichment to deoxygenation",
  };
}
