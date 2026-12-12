import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import { graphFigure } from "../cie-igcse-biology/figures.ts";

/**
 * Shared figure factories for CIE A-Level Biology (9700).
 *
 * Re-exports the full IGCSE Biology figure factory set (cells, leaf, heart,
 * nephron, enzymes, DNA, transport figures, process/graph/table factories).
 * A-Level-specific factories are appended below with the `cieAlb` prefix.
 */
export * from "../cie-igcse-biology/figures.ts";

// ---------------------------------------------------------------------------
// A-Level (9700) specific figures — prefixed `cieAlb` to avoid collisions.
// ---------------------------------------------------------------------------

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
export type CieAlbArtShape = LabeledSpec["shapes"][number];
export type CieAlbFigureLabel = LabeledSpec["labels"][number];

/** Generic labelled-illustration figure (A-Level wrapper). */
export function cieAlbLabeled(
  view: { width: number; height: number },
  shapes: CieAlbArtShape[],
  labels: CieAlbFigureLabel[],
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

/** Xylem vessel: lignified wall, wide lumen, bordered pits. view = 560 x 380. */
export function cieAlbXylemFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    // Vessel outline — thick lignified wall.
    {
      t: "rect",
      x: 60,
      y: 60,
      w: 440,
      h: 260,
      rx: 60,
      fill: "url(#g-amber)",
      stroke: "#92400e",
      strokeWidth: 4,
    },
    // Lumen (water column).
    {
      t: "rect",
      x: 100,
      y: 110,
      w: 360,
      h: 160,
      rx: 40,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
      opacity: 0.85,
    },
    // Lignin thickenings (spiral ridges on inner wall).
    ...[0, 1, 2, 3].map((i): CieAlbArtShape => ({
      t: "path",
      d: `M ${140 + i * 80} 115 q 20 80 0 150`,
      fill: "none",
      stroke: "#b45309",
      strokeWidth: 7,
      opacity: 0.8,
    })),
    // Bordered pits between two vessel elements.
    {
      t: "line",
      x1: 280,
      y1: 60,
      x2: 280,
      y2: 320,
      stroke: "#78350f",
      strokeWidth: 4,
      dashed: true,
    },
    {
      t: "ellipse",
      cx: 280,
      cy: 190,
      rx: 16,
      ry: 34,
      fill: "none",
      stroke: "#78350f",
      strokeWidth: 3,
    },
    // Water molecules hint.
    ...[0, 1, 2, 3, 4].map((i): CieAlbArtShape => ({
      t: "circle",
      cx: 160 + i * 60,
      cy: 150 + (i % 2) * 60,
      r: 7,
      fill: "#7dd3fc",
      stroke: "#0284c7",
      strokeWidth: 1,
    })),
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Lignified wall", at: [30, 60], target: [110, 80] },
    { text: "Lumen — water column", at: [520, 150], target: [420, 160] },
    { text: "Bordered pit", at: [520, 300], target: [300, 230] },
    { text: "End wall (perforated)", at: [30, 330], target: [280, 315] },
    { text: "Water molecules", at: [520, 60], target: [340, 150] },
  ];
  return cieAlbLabeled({ width: 560, height: 380 }, shapes, labels, {
    caption: caption ?? "Xylem vessel — dead, hollow, lignified tube",
  });
}

/** Phloem: sieve tube element + companion cell + sieve plate. view = 560 x 400. */
export function cieAlbPhloemFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    // Two sieve tube elements stacked.
    {
      t: "rect",
      x: 120,
      y: 60,
      w: 200,
      h: 130,
      rx: 18,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 3,
    },
    {
      t: "rect",
      x: 120,
      y: 210,
      w: 200,
      h: 130,
      rx: 18,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 3,
    },
    // Sieve plate between elements (dotted wall with pores).
    {
      t: "line",
      x1: 120,
      y1: 195,
      x2: 320,
      y2: 195,
      stroke: "#365314",
      strokeWidth: 4,
      dashed: true,
    },
    ...[0, 1, 2].map((i): CieAlbArtShape => ({
      t: "circle",
      cx: 180 + i * 60,
      cy: 195,
      r: 7,
      fill: "#fde68a",
      stroke: "#b45309",
      strokeWidth: 1.5,
    })),
    // Companion cells alongside.
    {
      t: "rect",
      x: 360,
      y: 60,
      w: 90,
      h: 130,
      rx: 14,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "rect",
      x: 360,
      y: 210,
      w: 90,
      h: 130,
      rx: 14,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    // Nucleus in companion cell + mitochondria.
    {
      t: "circle",
      cx: 405,
      cy: 110,
      r: 18,
      fill: "#ddd6fe",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 405,
      cy: 270,
      r: 18,
      fill: "#ddd6fe",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 385,
      cy: 150,
      rx: 14,
      ry: 8,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 425,
      cy: 150,
      rx: 14,
      ry: 8,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    },
    // Plasmodesmata links.
    {
      t: "line",
      x1: 320,
      y1: 110,
      x2: 360,
      y2: 110,
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 320,
      y1: 280,
      x2: 360,
      y2: 280,
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    // Sap flow arrow.
    {
      t: "path",
      d: "M 210 330 L 210 370 M 200 360 L 210 372 L 220 360",
      fill: "none",
      stroke: "#0e7490",
      strokeWidth: 4,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Sieve tube element (living, no nucleus)",
      at: [30, 40],
      target: [200, 100],
    },
    { text: "Sieve plate", at: [30, 190], target: [200, 195] },
    { text: "Companion cell (has nucleus)", at: [520, 60], target: [405, 100] },
    {
      text: "Mitochondria — ATP for loading",
      at: [520, 200],
      target: [400, 150],
    },
    { text: "Plasmodesmata", at: [520, 300], target: [340, 280] },
    { text: "Sap flow direction", at: [120, 380], target: [210, 370] },
  ];
  return cieAlbLabeled({ width: 560, height: 400 }, shapes, labels, {
    caption: caption ?? "Phloem — sieve tubes and companion cells",
  });
}

/** Artery vs vein vs capillary cross-sections. view = 560 x 300. */
export function cieAlbVesselsFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    // Artery — thick wall, narrow lumen.
    {
      t: "circle",
      cx: 100,
      cy: 110,
      r: 80,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 100,
      cy: 110,
      r: 42,
      fill: "#fecaca",
      stroke: "#9f1239",
      strokeWidth: 2,
    },
    // Vein — thin wall, wide lumen, valve.
    {
      t: "circle",
      cx: 280,
      cy: 110,
      r: 80,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 280,
      cy: 110,
      r: 60,
      fill: "#ede9fe",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 240 60 Q 300 110 240 160",
      fill: "none",
      stroke: "#6d28d9",
      strokeWidth: 5,
    },
    // Capillary — single-cell wall, RBC passing.
    {
      t: "rect",
      x: 400,
      y: 60,
      w: 130,
      h: 100,
      rx: 50,
      fill: "#fda4af",
      stroke: "#be123c",
      strokeWidth: 3,
    },
    {
      t: "ellipse",
      cx: 465,
      cy: 110,
      rx: 28,
      ry: 20,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 505,
      cy: 110,
      rx: 24,
      ry: 17,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 1.5,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Artery — thick muscular wall", at: [30, 30], target: [100, 60] },
    { text: "Narrow lumen", at: [30, 200], target: [100, 140] },
    { text: "Vein — thin wall", at: [220, 30], target: [240, 60] },
    { text: "Valve", at: [400, 40], target: [270, 90] },
    { text: "Capillary — one cell thick", at: [480, 200], target: [465, 150] },
    { text: "Red blood cell", at: [540, 200], target: [505, 110] },
  ];
  return cieAlbLabeled({ width: 560, height: 300 }, shapes, labels, {
    caption: caption ?? "Blood vessels — artery, vein and capillary",
  });
}

/** Intestinal villus: finger-like projection, lacteal, capillary network. view = 480 x 420. */
export function cieAlbVillusFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    // Intestinal wall base.
    {
      t: "rect",
      x: 20,
      y: 330,
      w: 440,
      h: 70,
      rx: 14,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 2,
    },
    // Villus finger.
    {
      t: "path",
      d: "M 200 330 C 185 260 175 190 190 130 C 200 90 280 90 290 130 C 305 190 295 260 280 330 Z",
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 3,
    },
    // Lacteal (central lymph vessel).
    {
      t: "path",
      d: "M 240 330 C 235 260 230 190 240 130",
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 14,
      opacity: 0.85,
    },
    // Blood capillary network around lacteal.
    {
      t: "path",
      d: "M 215 330 C 205 260 200 190 210 130",
      fill: "none",
      stroke: "#b91c1c",
      strokeWidth: 6,
    },
    {
      t: "path",
      d: "M 265 330 C 275 260 280 190 270 130",
      fill: "none",
      stroke: "#b91c1c",
      strokeWidth: 6,
    },
    // Microvilli border on villus surface.
    ...[-30, -15, 0, 15, 30].map((dx): CieAlbArtShape => ({
      t: "line",
      x1: 240 + dx,
      y1: 125,
      x2: 240 + dx * 0.8,
      y2: 105,
      stroke: "#b45309",
      strokeWidth: 3,
    })),
    // Crypt below.
    {
      t: "ellipse",
      cx: 120,
      cy: 350,
      rx: 26,
      ry: 18,
      fill: "none",
      stroke: "#9f1239",
      strokeWidth: 2,
      dashed: true,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Villus — finger-like projection",
      at: [30, 200],
      target: [190, 200],
    },
    { text: "Microvilli (brush border)", at: [30, 100], target: [230, 115] },
    {
      text: "Lacteal (lymph) — absorbs fatty acids",
      at: [440, 160],
      target: [240, 220],
    },
    {
      text: "Blood capillary — absorbs sugars/amino acids",
      at: [440, 250],
      target: [210, 240],
    },
    { text: "Intestinal wall", at: [420, 390], target: [300, 370] },
  ];
  return cieAlbLabeled({ width: 480, height: 420 }, shapes, labels, {
    caption: caption ?? "Villus in the small intestine",
  });
}

/** Mitochondrion with cristae. view = 480 x 380. */
export function cieAlbMitochondrionFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "ellipse",
      cx: 240,
      cy: 200,
      rx: 190,
      ry: 130,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 4,
    },
    {
      t: "ellipse",
      cx: 240,
      cy: 200,
      rx: 165,
      ry: 108,
      fill: "none",
      stroke: "#be123c",
      strokeWidth: 2,
      opacity: 0.5,
    },
    // Cristae — folded inner membrane.
    ...[-60, 0, 60].map((dx): CieAlbArtShape => ({
      t: "path",
      d: `M ${240 + dx - 40} 240 q 20 -50 40 0 q 20 50 40 0`,
      fill: "none",
      stroke: "#e11d48",
      strokeWidth: 5,
    })),
    {
      t: "path",
      d: "M 330 90 C 380 70 430 90 440 140",
      fill: "none",
      stroke: "#7f1d1d",
      strokeWidth: 10,
    },
    // Matrix granules.
    ...[
      [180, 160],
      [220, 180],
      [300, 170],
      [200, 250],
      [280, 250],
    ].map(([cx, cy]): CieAlbArtShape => ({
      t: "circle",
      cx,
      cy,
      r: 6,
      fill: "#fda4af",
      opacity: 0.9,
    })),
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Outer membrane", at: [30, 50], target: [140, 90] },
    {
      text: "Inner membrane folded into cristae",
      at: [420, 80],
      target: [280, 240],
    },
    {
      text: "Matrix — Krebs cycle enzymes",
      at: [420, 330],
      target: [200, 280],
    },
    {
      text: "Intermembrane space — H⁺ gradient",
      at: [30, 330],
      target: [380, 140],
    },
  ];
  return cieAlbLabeled({ width: 480, height: 380 }, shapes, labels, {
    caption: caption ?? "Mitochondrion — site of aerobic respiration",
  });
}

/** Chloroplast with grana (thylakoids) and stroma. view = 480 x 380. */
export function cieAlbChloroplastFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "ellipse",
      cx: 240,
      cy: 190,
      rx: 190,
      ry: 140,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 4,
    },
    // Stroma fill.
    {
      t: "ellipse",
      cx: 240,
      cy: 190,
      rx: 170,
      ry: 122,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
      opacity: 0.7,
    },
    // Grana — stacks of thylakoid discs.
    ...[-70, 0, 70]
      .map((gx): CieAlbArtShape[] =>
        [-30, 0, 30].map((dy): CieAlbArtShape => ({
          t: "ellipse",
          cx: 240 + gx,
          cy: 190 + dy,
          rx: 34,
          ry: 12,
          fill: "#166534",
          stroke: "#14532d",
          strokeWidth: 1.5,
        })),
      )
      .flat(),
    // Starch grain.
    {
      t: "circle",
      cx: 330,
      cy: 250,
      r: 12,
      fill: "#fef3c7",
      stroke: "#d97706",
      strokeWidth: 1.5,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Double membrane", at: [30, 50], target: [140, 80] },
    {
      text: "Grana — thylakoid stacks (light reactions)",
      at: [430, 100],
      target: [310, 160],
    },
    { text: "Stroma — Calvin cycle", at: [430, 300], target: [200, 280] },
    { text: "Starch grain", at: [380, 280], target: [330, 250] },
  ];
  return cieAlbLabeled({ width: 480, height: 380 }, shapes, labels, {
    caption: caption ?? "Chloroplast — thylakoids and stroma",
  });
}

/** Synapse: presynaptic terminal, synaptic cleft, postsynaptic membrane. view = 560 x 340. */
export function cieAlbSynapseFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    // Presynaptic knob (top).
    {
      t: "path",
      d: "M 60 300 L 60 120 C 60 60 140 30 210 30 L 340 30 C 420 30 470 70 470 120 L 470 300 Z",
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
    },
    // Synaptic vesicles.
    ...[
      [150, 90],
      [220, 70],
      [290, 85],
      [350, 65],
      [190, 140],
      [320, 140],
    ].map(([cx, cy]): CieAlbArtShape => ({
      t: "circle",
      cx,
      cy,
      r: 12,
      fill: "#fbbf24",
      stroke: "#b45309",
      strokeWidth: 1.5,
    })),
    // Synaptic cleft.
    {
      t: "rect",
      x: 60,
      y: 300,
      w: 410,
      h: 18,
      fill: "#e2e8f0",
      stroke: "#94a3b8",
      strokeWidth: 1,
    },
    // Postsynaptic membrane.
    {
      t: "rect",
      x: 40,
      y: 318,
      w: 450,
      h: 22,
      rx: 8,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    // Receptor proteins on postsynaptic membrane.
    ...[120, 200, 280, 360].map((x): CieAlbArtShape => ({
      t: "path",
      d: `M ${x} 318 l 10 -14 l 10 14`,
      fill: "none",
      stroke: "#6d28d9",
      strokeWidth: 3,
    })),
    // Neurotransmitter dots in cleft.
    ...[
      [170, 309],
      [240, 305],
      [310, 310],
      [380, 306],
    ].map(([cx, cy]): CieAlbArtShape => ({
      t: "circle",
      cx,
      cy,
      r: 5,
      fill: "#f97316",
    })),
  ];
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Presynaptic neurone (axon terminal)",
      at: [30, 60],
      target: [150, 80],
    },
    {
      text: "Synaptic vesicle with neurotransmitter",
      at: [500, 50],
      target: [350, 65],
    },
    { text: "Synaptic cleft", at: [500, 300], target: [250, 309] },
    {
      text: "Postsynaptic membrane (receptors)",
      at: [500, 330],
      target: [360, 328],
    },
  ];
  return cieAlbLabeled({ width: 560, height: 340 }, shapes, labels, {
    caption: caption ?? "Synapse — chemical transmission",
  });
}

// ---------------------------------------------------------------------------
// Units 1–3 factories (cell structure, membranes, molecules, cells/DNA)
// ---------------------------------------------------------------------------

/** Prokaryotic cell (bacterium): wall, membrane, nucleoid, plasmid, flagellum. */
export function prokaryoteFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "path",
      d: "M 90 180 C 90 110 160 70 250 70 C 360 70 440 110 440 180 C 440 250 360 290 250 290 C 160 290 90 250 90 180 Z",
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 5,
    },
    {
      t: "path",
      d: "M 105 180 C 105 122 168 86 250 86 C 352 86 425 122 425 180 C 425 238 352 274 250 274 C 168 274 105 238 105 180 Z",
      fill: "none",
      stroke: "#15803d",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 90 180 C 50 170 30 140 20 110",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 4,
    },
    {
      t: "path",
      d: "M 190 150 q 20 -25 40 0 q 20 25 40 0 q 20 -25 40 0 q 20 25 40 0 q 20 -25 40 0",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 4,
    },
    {
      t: "path",
      d: "M 210 200 q 15 -20 30 0 q 15 20 30 0 q 15 -20 30 0 q 15 20 30 0 q 15 -20 30 0",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 4,
    },
    {
      t: "ellipse",
      cx: 360,
      cy: 235,
      rx: 26,
      ry: 16,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    { t: "circle", cx: 150, cy: 140, r: 5, fill: "#f59e0b" },
    { t: "circle", cx: 200, cy: 250, r: 5, fill: "#f59e0b" },
    { t: "circle", cx: 280, cy: 110, r: 5, fill: "#f59e0b" },
    { t: "circle", cx: 390, cy: 150, r: 5, fill: "#f59e0b" },
    { t: "circle", cx: 320, cy: 250, r: 5, fill: "#f59e0b" },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Cell wall", at: [500, 60], target: [360, 80] },
    { text: "Plasma membrane", at: [500, 120], target: [400, 110] },
    { text: "Flagellum", at: [60, 60], target: [40, 110] },
    { text: "Nucleoid (DNA)", at: [60, 320], target: [240, 175] },
    { text: "Plasmid", at: [500, 260], target: [360, 235] },
    { text: "Ribosomes", at: [60, 200], target: [200, 250] },
    { text: "Cytoplasm", at: [500, 320], target: [300, 270] },
  ];
  return cieAlbLabeled({ width: 560, height: 340 }, shapes, labels, {
    caption: caption ?? "Prokaryotic cell (bacterium)",
  });
}

/**
 * Phospholipid bilayer (fluid mosaic base). Heads face water, tails inward.
 * opts.proteins adds integral/peripheral proteins; opts.cholesterol adds
 * cholesterol molecules between the tails.
 */
export function bilayerFigure(opts?: {
  proteins?: boolean;
  cholesterol?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [];
  const labels: CieAlbFigureLabel[] = [];
  const topY = 96;
  const botY = 264;
  const midY = (topY + botY) / 2;
  const xs: number[] = [];
  for (let x = 60; x <= 600; x += 54) xs.push(x);

  shapes.push({
    t: "rect",
    x: 0,
    y: 0,
    w: 640,
    h: topY - 34,
    fill: "url(#g-cyan)",
    opacity: 0.5,
  });
  shapes.push({
    t: "rect",
    x: 0,
    y: botY + 34,
    w: 640,
    h: 360 - botY - 34,
    fill: "url(#g-cyan)",
    opacity: 0.5,
  });

  for (const x of xs) {
    shapes.push({
      t: "circle",
      cx: x,
      cy: topY,
      r: 13,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
    });
    shapes.push({
      t: "line",
      x1: x - 5,
      y1: topY + 12,
      x2: x - 7,
      y2: midY - 6,
      stroke: "#f59e0b",
      strokeWidth: 3,
    });
    shapes.push({
      t: "line",
      x1: x + 5,
      y1: topY + 12,
      x2: x + 7,
      y2: midY - 6,
      stroke: "#f59e0b",
      strokeWidth: 3,
    });
    shapes.push({
      t: "circle",
      cx: x,
      cy: botY,
      r: 13,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
    });
    shapes.push({
      t: "line",
      x1: x - 5,
      y1: botY - 12,
      x2: x - 7,
      y2: midY + 6,
      stroke: "#f59e0b",
      strokeWidth: 3,
    });
    shapes.push({
      t: "line",
      x1: x + 5,
      y1: botY - 12,
      x2: x + 7,
      y2: midY + 6,
      stroke: "#f59e0b",
      strokeWidth: 3,
    });
  }

  if (opts?.cholesterol) {
    for (const x of [150, 300, 450]) {
      shapes.push({
        t: "ellipse",
        cx: x,
        cy: midY,
        rx: 9,
        ry: 20,
        fill: "url(#g-violet)",
        stroke: "#6d28d9",
        strokeWidth: 1.5,
      });
    }
    labels.push({
      text: "Cholesterol",
      at: [560, midY - 30],
      target: [450, midY],
    });
  }

  if (opts?.proteins) {
    shapes.push({
      t: "rect",
      x: 120,
      y: 40,
      w: 46,
      h: 280,
      rx: 20,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    });
    shapes.push({
      t: "circle",
      cx: 330,
      cy: topY - 30,
      r: 24,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    });
    shapes.push({
      t: "circle",
      cx: 520,
      cy: botY + 30,
      r: 20,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    });
    labels.push(
      { text: "Integral protein", at: [30, 190], target: [143, 180] },
      { text: "Peripheral protein", at: [240, 40], target: [330, 66] },
      { text: "Channel protein", at: [560, 190], target: [490, 200] },
    );
  }

  labels.push(
    { text: "Hydrophilic head", at: [30, topY - 22], target: [60, topY] },
    {
      text: "Hydrophobic tail",
      at: [560, midY - 26],
      target: [500, midY - 10],
      anchor: "end",
    },
    { text: "Extracellular fluid", at: [30, 20], target: [200, 60] },
    { text: "Cytoplasm", at: [560, 350], target: [400, 300] },
  );
  return cieAlbLabeled({ width: 640, height: 360 }, shapes, labels, {
    caption:
      opts?.caption ??
      "Phospholipid bilayer — heads face water, tails face inward",
  });
}

/** Transport across a membrane: diffusion, channel, carrier, vesicle. */
export function membraneTransportFigure(caption?: string): DiagramSpecInput {
  const inner: CieAlbArtShape[] = [];
  for (let x = 40; x <= 600; x += 56) {
    inner.push(
      {
        t: "circle",
        cx: x,
        cy: 110,
        r: 11,
        fill: "url(#g-amber)",
        stroke: "#b45309",
        strokeWidth: 1.5,
      },
      {
        t: "line",
        x1: x - 4,
        y1: 120,
        x2: x - 6,
        y2: 168,
        stroke: "#f59e0b",
        strokeWidth: 3,
      },
      {
        t: "line",
        x1: x + 4,
        y1: 120,
        x2: x + 6,
        y2: 168,
        stroke: "#f59e0b",
        strokeWidth: 3,
      },
      {
        t: "circle",
        cx: x,
        cy: 226,
        r: 11,
        fill: "url(#g-amber)",
        stroke: "#b45309",
        strokeWidth: 1.5,
      },
      {
        t: "line",
        x1: x - 4,
        y1: 216,
        x2: x - 6,
        y2: 158,
        stroke: "#f59e0b",
        strokeWidth: 3,
      },
      {
        t: "line",
        x1: x + 4,
        y1: 216,
        x2: x + 6,
        y2: 158,
        stroke: "#f59e0b",
        strokeWidth: 3,
      },
    );
  }
  const shapes: CieAlbArtShape[] = [
    ...inner,
    {
      t: "rect",
      x: 180,
      y: 70,
      w: 40,
      h: 196,
      rx: 18,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 420,
      y: 120,
      w: 44,
      h: 96,
      rx: 18,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 560,
      cy: 60,
      r: 30,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 530 90 C 535 110 555 118 565 105",
      fill: "none",
      stroke: "#0e7490",
      strokeWidth: 3,
    },
    { t: "circle", cx: 300, cy: 40, r: 8, fill: "#7dd3fc" },
    { t: "circle", cx: 300, cy: 180, r: 8, fill: "#7dd3fc" },
    { t: "circle", cx: 300, cy: 320, r: 8, fill: "#7dd3fc" },
    { t: "circle", cx: 200, cy: 40, r: 8, fill: "#f97316" },
    { t: "circle", cx: 200, cy: 180, r: 8, fill: "#f97316" },
    { t: "circle", cx: 200, cy: 320, r: 8, fill: "#f97316" },
    {
      t: "path",
      d: "M 548 30 q 12 -8 24 0 q -12 8 -24 0",
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Small non-polar molecules diffuse directly",
      at: [430, 30],
      target: [308, 40],
    },
    { text: "Channel protein", at: [60, 90], target: [200, 120] },
    {
      text: "Polar molecule via channel/carrier",
      at: [60, 300],
      target: [200, 300],
    },
    { text: "Carrier protein", at: [560, 150], target: [442, 170] },
    {
      text: "Vesicle (endocytosis/exocytosis)",
      at: [60, 60],
      target: [560, 60],
    },
    { text: "Phospholipid bilayer", at: [330, 200], target: [300, 190] },
  ];
  return cieAlbLabeled({ width: 640, height: 340 }, shapes, labels, {
    caption: caption ?? "Transport across the cell membrane",
  });
}

/** Isometric cube for surface-area : volume questions. */
export function cubeFigure(opts?: {
  side?: string;
  caption?: string;
}): DiagramSpecInput {
  const s = opts?.side ?? "s";
  const shapes: CieAlbArtShape[] = [
    {
      t: "path",
      d: "M 200 60 L 340 60 L 290 110 L 150 110 Z",
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 150 110 L 200 60 L 200 260 L 150 310 Z",
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 200 260 L 290 310 L 340 260 L 290 210 Z",
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 150,
      y1: 110,
      x2: 290,
      y2: 210,
      stroke: "#64748b",
      strokeWidth: 1.5,
      dashed: true,
    },
    {
      t: "line",
      x1: 150,
      y1: 310,
      x2: 290,
      y2: 210,
      stroke: "#64748b",
      strokeWidth: 1.5,
      dashed: true,
    },
    {
      t: "line",
      x1: 200,
      y1: 60,
      x2: 340,
      y2: 60,
      stroke: "#b45309",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 340,
      y1: 52,
      x2: 340,
      y2: 68,
      stroke: "#b45309",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 200,
      y1: 52,
      x2: 200,
      y2: 68,
      stroke: "#b45309",
      strokeWidth: 3,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: `side = ${s}`, at: [370, 55], target: [270, 60] },
    { text: "SA = 6s²", at: [60, 130], target: [165, 180] },
    { text: "V = s³", at: [60, 290], target: [215, 290] },
    { text: "SA : V = 6/s", at: [370, 320], target: [260, 300] },
  ];
  return cieAlbLabeled({ width: 420, height: 360 }, shapes, labels, {
    caption: opts?.caption ?? "Cube model for SA : V ratio",
  });
}

/** Nested squares showing SA:V falling as organism size increases. */
export function saVFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "rect",
      x: 30,
      y: 40,
      w: 80,
      h: 80,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 190,
      y: 30,
      w: 160,
      h: 160,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 410,
      y: 20,
      w: 210,
      h: 210,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Small — high SA : V", at: [30, 140], target: [70, 80] },
    { text: "Medium", at: [190, 220], target: [270, 110] },
    { text: "Large — low SA : V", at: [410, 260], target: [515, 125] },
    {
      text: "Diffusion distance grows faster than exchange surface",
      at: [30, 290],
      target: [400, 240],
    },
  ];
  return cieAlbLabeled({ width: 640, height: 320 }, shapes, labels, {
    caption: caption ?? "Surface area : volume falls as size increases",
  });
}

/** Water molecules with hydrogen bonds (polarity / H-bonding). */
export function waterFigure(caption?: string): DiagramSpecInput {
  const mol = (cx: number, cy: number, rot: number): CieAlbArtShape[] => {
    const hx = cx + 22 * Math.cos(rot);
    const hy = cy + 22 * Math.sin(rot);
    const hx2 = cx + 22 * Math.cos(rot + 2.1);
    const hy2 = cy + 22 * Math.sin(rot + 2.1);
    return [
      {
        t: "circle",
        cx,
        cy,
        r: 16,
        fill: "url(#g-blue)",
        stroke: "#1d4ed8",
        strokeWidth: 2,
      },
      { t: "circle", cx: hx, cy: hy, r: 8, fill: "#fca5a5" },
      { t: "circle", cx: hx2, cy: hy2, r: 8, fill: "#fca5a5" },
      {
        t: "line",
        x1: cx,
        y1: cy,
        x2: hx,
        y2: hy,
        stroke: "#94a3b8",
        strokeWidth: 2,
      },
      {
        t: "line",
        x1: cx,
        y1: cy,
        x2: hx2,
        y2: hy2,
        stroke: "#94a3b8",
        strokeWidth: 2,
      },
    ];
  };
  const shapes: CieAlbArtShape[] = [
    ...mol(160, 130, -0.6),
    ...mol(330, 100, 0.5),
    ...mol(480, 160, -0.4),
    ...mol(250, 260, 0.9),
    ...mol(430, 300, -1.2),
    {
      t: "line",
      x1: 190,
      y1: 118,
      x2: 305,
      y2: 112,
      stroke: "#0284c7",
      strokeWidth: 2,
      dashed: true,
    },
    {
      t: "line",
      x1: 360,
      y1: 122,
      x2: 462,
      y2: 148,
      stroke: "#0284c7",
      strokeWidth: 2,
      dashed: true,
    },
    {
      t: "line",
      x1: 268,
      y1: 246,
      x2: 340,
      y2: 130,
      stroke: "#0284c7",
      strokeWidth: 2,
      dashed: true,
    },
    {
      t: "line",
      x1: 275,
      y1: 278,
      x2: 412,
      y2: 292,
      stroke: "#0284c7",
      strokeWidth: 2,
      dashed: true,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Oxygen (δ−)", at: [40, 60], target: [160, 130] },
    { text: "Hydrogen (δ+)", at: [560, 90], target: [480, 140] },
    { text: "Hydrogen bond", at: [60, 220], target: [240, 195], anchor: "end" },
    { text: "Water molecule (polar)", at: [560, 340], target: [330, 100] },
  ];
  return cieAlbLabeled({ width: 640, height: 360 }, shapes, labels, {
    caption: caption ?? "Water molecules and hydrogen bonding",
  });
}

/** Regular hexagon helper for glucose/polysaccharide figures. */
function hexPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    pts.push(
      `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`,
    );
  }
  return `M ${pts.join(" L ")} Z`;
}

/** Glucose monomer (hexagon ring with –OH groups). */
export function glucoseFigure(caption?: string): DiagramSpecInput {
  const cx = 220;
  const cy = 190;
  const r = 95;
  const oh = [
    [cx, cy - r - 14],
    [cx + 82, cy - 47],
    [cx + 82, cy + 47],
    [cx, cy + r + 14],
    [cx - 82, cy + 47],
    [cx - 82, cy - 47],
  ];
  const shapes: CieAlbArtShape[] = [
    {
      t: "path",
      d: hexPath(cx, cy, r),
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 3,
    },
    ...oh.map(([x, y]): CieAlbArtShape => ({
      t: "circle",
      cx: x,
      cy: y,
      r: 12,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    })),
    {
      t: "path",
      d: `M ${cx} ${cy - r} L ${cx} ${cy - r - 40}`,
      stroke: "#4d7c0f",
      strokeWidth: 3,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Glucose — C₆H₁₂O₆", at: [400, 60], target: [cx, cy - 40] },
    { text: "–OH groups", at: [420, 200], target: [cx + 82, cy] },
    { text: "Ring of 6 carbons", at: [60, 320], target: [cx - 60, cy + 60] },
    { text: "CH₂OH", at: [420, 110], target: [cx, cy - r - 30] },
  ];
  return cieAlbLabeled({ width: 560, height: 360 }, shapes, labels, {
    caption: caption ?? "Glucose monomer",
  });
}

/** α- vs β-glucose: two hexagons differing at the C1 –OH orientation. */
export function alphaBetaGlucoseFigure(caption?: string): DiagramSpecInput {
  const draw = (cx: number, cy: number, beta: boolean): CieAlbArtShape[] => [
    {
      t: "path",
      d: hexPath(cx, cy, 85),
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: cx + 85,
      cy: cy - (beta ? 30 : -30),
      r: 11,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    },
    {
      t: "line",
      x1: cx + 70,
      y1: cy - 15,
      x2: cx + 74,
      y2: cy - (beta ? 20 : -20),
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: cx - 85,
      cy: cy - 45,
      r: 10,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: cx - 85,
      cy: cy + 45,
      r: 10,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: cx,
      cy: cy - 98,
      r: 10,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: cx,
      cy: cy + 98,
      r: 10,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    },
  ];
  const shapes: CieAlbArtShape[] = [
    ...draw(170, 180, false),
    ...draw(450, 180, true),
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "α-glucose — C1 –OH down", at: [40, 50], target: [240, 215] },
    { text: "β-glucose — C1 –OH up", at: [580, 50], target: [530, 150] },
    {
      text: "→ starch & glycogen (storage)",
      at: [40, 330],
      target: [170, 285],
    },
    { text: "→ cellulose (structure)", at: [580, 330], target: [450, 285] },
  ];
  return cieAlbLabeled({ width: 640, height: 340 }, shapes, labels, {
    caption: caption ?? "α- and β-glucose differ only at C1",
  });
}

/** Branched glucose polymer (glycogen / amylopectin). */
export function branchedPolymerFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [];
  const node = (cx: number, cy: number) => {
    shapes.push({
      t: "path",
      d: hexPath(cx, cy, 22),
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    });
  };
  const link = (x1: number, y1: number, x2: number, y2: number) => {
    shapes.push({
      t: "line",
      x1,
      y1,
      x2,
      y2,
      stroke: "#65a30d",
      strokeWidth: 3,
    });
  };
  const chain: [number, number][] = [
    [80, 180],
    [150, 160],
    [220, 180],
    [290, 160],
    [360, 180],
    [430, 160],
    [500, 180],
    [560, 160],
  ];
  chain.forEach(([x, y], i) => {
    node(x, y);
    if (i > 0) link(chain[i - 1][0] + 20, chain[i - 1][1], x - 20, y);
  });
  const branches: [number, number, number, number][] = [
    [150, 160, 120, 90],
    [290, 160, 310, 90],
    [430, 160, 410, 90],
    [500, 180, 540, 250],
  ];
  for (const [x1, y1, x2, y2] of branches) {
    link(x1, y1 - 15, x2, y2 + 15);
    node(x2, y2);
    link(x2 + 18, y2 - 8, x2 + 45, y2 - 25);
    node(x2 + 45, y2 - 25);
  }
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Glucose monomers (α-1,4 links)",
      at: [30, 300],
      target: [220, 180],
    },
    { text: "Branch points (α-1,6 links)", at: [560, 320], target: [540, 250] },
    {
      text: "Many free ends → fast hydrolysis",
      at: [30, 60],
      target: [120, 90],
    },
  ];
  return cieAlbLabeled({ width: 640, height: 340 }, shapes, labels, {
    caption: caption ?? "Branched polysaccharide (glycogen / amylopectin)",
  });
}

/** Triglyceride: glycerol backbone + three fatty acid chains. */
export function triglycerideFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "rect",
      x: 270,
      y: 140,
      w: 100,
      h: 80,
      rx: 12,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
  ];
  const chains = [
    { x: 320, y: 150, dir: -1 },
    { x: 320, y: 180, dir: 0 },
    { x: 320, y: 210, dir: 1 },
  ];
  for (const c of chains) {
    const ex = 560;
    const ey = c.y + c.dir * 40;
    shapes.push({
      t: "path",
      d: `M 370 ${c.y} L 420 ${c.y - 18} L 470 ${c.y + 18} L ${ex} ${ey} L ${ex + 40} ${ey}`,
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
    shapes.push({ t: "circle", cx: ex + 46, cy: ey, r: 9, fill: "#fca5a5" });
    shapes.push({
      t: "circle",
      cx: 372,
      cy: c.y,
      r: 7,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    });
  }
  const labels: CieAlbFigureLabel[] = [
    { text: "Glycerol", at: [60, 90], target: [300, 160] },
    { text: "Fatty acid chain", at: [420, 60], target: [470, 90] },
    { text: "Ester bond", at: [60, 260], target: [372, 180] },
    { text: "CH₃ (methyl end)", at: [560, 320], target: [606, 170] },
  ];
  return cieAlbLabeled({ width: 680, height: 340 }, shapes, labels, {
    caption: caption ?? "Triglyceride — glycerol + 3 fatty acids",
  });
}

/** Standard amino acid: central C with –NH₂, –COOH, –H and variable R. */
export function aminoAcidFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "circle",
      cx: 300,
      cy: 190,
      r: 34,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 300,
      y1: 156,
      x2: 300,
      y2: 100,
      stroke: "#6d28d9",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 300,
      y1: 224,
      x2: 300,
      y2: 280,
      stroke: "#6d28d9",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 266,
      y1: 190,
      x2: 210,
      y2: 190,
      stroke: "#6d28d9",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 334,
      y1: 190,
      x2: 390,
      y2: 190,
      stroke: "#6d28d9",
      strokeWidth: 4,
    },
    {
      t: "rect",
      x: 255,
      y: 60,
      w: 90,
      h: 36,
      rx: 8,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 255,
      y: 284,
      w: 90,
      h: 36,
      rx: 8,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 120,
      y: 172,
      w: 80,
      h: 36,
      rx: 8,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 400,
      y: 172,
      w: 110,
      h: 36,
      rx: 8,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Amino group –NH₂", at: [500, 70], target: [300, 78] },
    { text: "Carboxyl group –COOH", at: [500, 310], target: [300, 302] },
    { text: "Hydrogen –H", at: [40, 160], target: [200, 190] },
    { text: "R-group (variable)", at: [40, 330], target: [300, 302] },
    { text: "Central carbon", at: [40, 60], target: [300, 190] },
  ];
  return cieAlbLabeled({ width: 560, height: 340 }, shapes, labels, {
    caption: caption ?? "General amino acid structure",
  });
}

/** Condensation: two amino acids → dipeptide + water (peptide bond). */
export function condensationFigure(caption?: string): DiagramSpecInput {
  const aa = (cx: number): CieAlbArtShape[] => [
    {
      t: "circle",
      cx,
      cy: 150,
      r: 30,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: cx - 45,
      cy: 110,
      r: 10,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: cx + 45,
      cy: 110,
      r: 10,
      fill: "#fca5a5",
      stroke: "#b91c1c",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: cx - 45,
      cy: 190,
      r: 10,
      fill: "#fca5a5",
      stroke: "#b91c1c",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: cx + 45,
      cy: 190,
      r: 10,
      fill: "#7dd3fc",
      stroke: "#0369a1",
      strokeWidth: 1.5,
    },
    {
      t: "line",
      x1: cx - 30,
      y1: 130,
      x2: cx - 38,
      y2: 118,
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: cx + 30,
      y1: 130,
      x2: cx + 38,
      y2: 118,
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: cx - 30,
      y1: 170,
      x2: cx - 38,
      y2: 182,
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: cx + 30,
      y1: 170,
      x2: cx + 38,
      y2: 182,
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
  ];
  const shapes: CieAlbArtShape[] = [
    ...aa(140),
    ...aa(330),
    {
      t: "line",
      x1: 430,
      y1: 150,
      x2: 490,
      y2: 150,
      stroke: "#334155",
      strokeWidth: 4,
    },
    { t: "path", d: "M 490 150 L 478 142 L 478 158 Z", fill: "#334155" },
    {
      t: "circle",
      cx: 560,
      cy: 130,
      r: 22,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 610,
      cy: 130,
      r: 22,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 582,
      y1: 130,
      x2: 588,
      y2: 130,
      stroke: "#be123c",
      strokeWidth: 4,
    },
    {
      t: "circle",
      cx: 585,
      cy: 165,
      r: 12,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    },
    { t: "circle", cx: 573, cy: 178, r: 6, fill: "#fca5a5" },
    { t: "circle", cx: 597, cy: 178, r: 6, fill: "#fca5a5" },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Amino acid 1", at: [40, 60], target: [140, 110] },
    { text: "Amino acid 2", at: [40, 280], target: [330, 190] },
    { text: "Peptide bond", at: [300, 40], target: [585, 130] },
    { text: "Dipeptide + H₂O released", at: [560, 260], target: [585, 160] },
  ];
  return cieAlbLabeled({ width: 660, height: 320 }, shapes, labels, {
    caption: caption ?? "Condensation forms a peptide bond; water is released",
  });
}

/** Four levels of protein structure, schematic. */
export function proteinStructureFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "line",
      x1: 40,
      y1: 90,
      x2: 200,
      y2: 90,
      stroke: "#6d28d9",
      strokeWidth: 4,
    },
    {
      t: "circle",
      cx: 50,
      cy: 90,
      r: 10,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 85,
      cy: 90,
      r: 10,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 120,
      cy: 90,
      r: 10,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 155,
      cy: 90,
      r: 10,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 190,
      cy: 90,
      r: 10,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "path",
      d: "M 270 60 q 15 -30 30 0 q 15 30 30 0 q 15 -30 30 0 q 15 30 30 0 q 15 -30 30 0 q 15 30 30 0",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 4,
    },
    {
      t: "path",
      d: "M 430 60 C 460 40 520 50 530 80 C 545 115 510 140 480 130 C 450 120 420 100 430 60 Z",
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 455 95 q 20 -15 40 0",
      fill: "none",
      stroke: "#e11d48",
      strokeWidth: 2,
      dashed: true,
    },
    {
      t: "circle",
      cx: 610,
      cy: 75,
      r: 26,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 665,
      cy: 75,
      r: 26,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 610,
      cy: 125,
      r: 26,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 665,
      cy: 125,
      r: 26,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 0,
      y1: 170,
      x2: 720,
      y2: 170,
      stroke: "#cbd5e1",
      strokeWidth: 1,
      dashed: true,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Primary — amino acid sequence", at: [60, 30], target: [120, 90] },
    { text: "Secondary — α-helix / β-sheet", at: [280, 20], target: [350, 90] },
    {
      text: "Tertiary — 3D fold, R-group bonds",
      at: [400, 20],
      target: [480, 95],
    },
    {
      text: "Quaternary — several chains (haemoglobin)",
      at: [560, 30],
      target: [640, 100],
    },
    { text: "Peptide bonds", at: [60, 140], target: [120, 90] },
    { text: "H-bonds along backbone", at: [280, 140], target: [350, 100] },
    {
      text: "Disulfide / ionic / hydrophobic bonds",
      at: [400, 160],
      target: [480, 125],
    },
  ];
  return cieAlbLabeled({ width: 720, height: 180 }, shapes, labels, {
    caption: caption ?? "Levels of protein structure",
  });
}

/** DNA base-pairing ladder with a short sequence. */
export function basePairingFigure(
  seq?: string,
  caption?: string,
): DiagramSpecInput {
  const bases = (seq ?? "ATGGC").split("");
  const comp: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
  const n = bases.length;
  const w = Math.min(640, 120 + n * 90);
  const shapes: CieAlbArtShape[] = [];
  const labels: CieAlbFigureLabel[] = [];
  const x0 = 80;
  const gap = Math.max(1, (w - 160) / Math.max(1, n - 1));
  shapes.push({
    t: "line",
    x1: x0 - 20,
    y1: 90,
    x2: x0 + (n - 1) * gap + 20,
    y2: 90,
    stroke: "#1d4ed8",
    strokeWidth: 5,
  });
  shapes.push({
    t: "line",
    x1: x0 - 20,
    y1: 230,
    x2: x0 + (n - 1) * gap + 20,
    y2: 230,
    stroke: "#be123c",
    strokeWidth: 5,
  });
  bases.forEach((b, i) => {
    const x = x0 + i * gap;
    shapes.push({
      t: "line",
      x1: x,
      y1: 100,
      x2: x,
      y2: 220,
      stroke: "#94a3b8",
      strokeWidth: 3,
    });
    shapes.push({
      t: "circle",
      cx: x,
      cy: 118,
      r: 15,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    });
    shapes.push({
      t: "circle",
      cx: x,
      cy: 202,
      r: 15,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    });
    labels.push({ text: b, at: [x, 40], target: [x, 105], anchor: "middle" });
    labels.push({
      text: comp[b] ?? "?",
      at: [x, 285],
      target: [x, 215],
      anchor: "middle",
    });
  });
  labels.push({
    text: "5′ deoxyribose–phosphate backbone",
    at: [x0 - 20, 70],
    target: [x0 + 40, 90],
  });
  labels.push({
    text: "3′ deoxyribose–phosphate backbone",
    at: [x0 - 20, 250],
    target: [x0 + 40, 230],
  });
  labels.push({
    text: "Hydrogen bonds (A–T ×2, G–C ×3)",
    at: [w - 20, 160],
    target: [x0 + (n - 1) * gap, 160],
    anchor: "end",
  });
  return cieAlbLabeled({ width: w, height: 320 }, shapes, labels, {
    caption: caption ?? `DNA base pairing — template 5′-${bases.join("")}-3′`,
  });
}

/** Replication fork: helicase, leading strand, Okazaki fragments, polymerase. */
export function replicationForkFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "line",
      x1: 60,
      y1: 70,
      x2: 300,
      y2: 70,
      stroke: "#1d4ed8",
      strokeWidth: 5,
    },
    {
      t: "line",
      x1: 60,
      y1: 110,
      x2: 300,
      y2: 110,
      stroke: "#be123c",
      strokeWidth: 5,
    },
    ...[0, 1, 2, 3, 4, 5].map((i): CieAlbArtShape => ({
      t: "line",
      x1: 80 + i * 40,
      y1: 80,
      x2: 80 + i * 40,
      y2: 100,
      stroke: "#94a3b8",
      strokeWidth: 2,
    })),
    {
      t: "line",
      x1: 300,
      y1: 70,
      x2: 480,
      y2: 40,
      stroke: "#1d4ed8",
      strokeWidth: 5,
    },
    {
      t: "line",
      x1: 300,
      y1: 110,
      x2: 480,
      y2: 140,
      stroke: "#be123c",
      strokeWidth: 5,
    },
    {
      t: "line",
      x1: 330,
      y1: 100,
      x2: 500,
      y2: 70,
      stroke: "#16a34a",
      strokeWidth: 4,
    },
    { t: "path", d: "M 500 70 L 516 66 L 512 78 Z", fill: "#16a34a" },
    {
      t: "line",
      x1: 340,
      y1: 135,
      x2: 390,
      y2: 128,
      stroke: "#f97316",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 420,
      y1: 122,
      x2: 470,
      y2: 114,
      stroke: "#f97316",
      strokeWidth: 4,
    },
    {
      t: "line",
      x1: 490,
      y1: 108,
      x2: 530,
      y2: 102,
      stroke: "#f97316",
      strokeWidth: 4,
    },
    {
      t: "circle",
      cx: 300,
      cy: 90,
      r: 26,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 430,
      cy: 78,
      r: 18,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Parental DNA (double helix)", at: [40, 40], target: [120, 70] },
    { text: "Helicase", at: [340, 30], target: [300, 80] },
    {
      text: "Leading strand (5′→3′ continuous)",
      at: [430, 170],
      target: [440, 100],
    },
    {
      text: "Lagging strand / Okazaki fragments",
      at: [560, 200],
      target: [480, 125],
    },
    { text: "DNA polymerase", at: [560, 60], target: [430, 78] },
  ];
  return cieAlbLabeled({ width: 620, height: 240 }, shapes, labels, {
    caption: caption ?? "Replication fork — leading and lagging strands",
  });
}

/** Transcription: DNA → mRNA by RNA polymerase. */
export function transcriptionFigure(
  dnaSeq?: string,
  mrnaSeq?: string,
  caption?: string,
): DiagramSpecInput {
  const dna = (dnaSeq ?? "TACGGCATT").replace(/\s/g, "");
  const mrna = (mrnaSeq ?? "AUGCCGUAA").replace(/\s/g, "");
  const pair: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
  const coding = dna
    .split("")
    .map((b) => pair[b] ?? b)
    .join("");
  const shapes: CieAlbArtShape[] = [
    {
      t: "line",
      x1: 40,
      y1: 80,
      x2: 600,
      y2: 80,
      stroke: "#1d4ed8",
      strokeWidth: 5,
    },
    {
      t: "line",
      x1: 40,
      y1: 120,
      x2: 600,
      y2: 120,
      stroke: "#be123c",
      strokeWidth: 5,
    },
    {
      t: "circle",
      cx: 320,
      cy: 170,
      r: 34,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 320,
      y1: 200,
      x2: 520,
      y2: 280,
      stroke: "#16a34a",
      strokeWidth: 4,
    },
    { t: "path", d: "M 520 280 L 540 272 L 534 286 Z", fill: "#16a34a" },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: `DNA template 3′-${dna}-5′`, at: [40, 55], target: [200, 80] },
    { text: `DNA coding 5′-${coding}-3′`, at: [40, 145], target: [200, 120] },
    { text: "RNA polymerase", at: [200, 200], target: [320, 150] },
    { text: `mRNA 5′-${mrna}-3′`, at: [560, 320], target: [480, 260] },
    { text: "Nucleus", at: [60, 320], target: [320, 250] },
  ];
  return cieAlbLabeled({ width: 640, height: 340 }, shapes, labels, {
    caption: caption ?? "Transcription — DNA template to mRNA",
  });
}

/** Ribosome with mRNA codons and tRNA at A, P, E sites. */
export function ribosomeFigure(caption?: string): DiagramSpecInput {
  const codons: [number, string][] = [
    [110, "AUG"],
    [210, "UUU"],
    [310, "CUU"],
    [410, "UAA"],
  ];
  const shapes: CieAlbArtShape[] = [
    {
      t: "path",
      d: "M 120 150 C 120 90 220 70 320 75 C 430 80 500 110 500 160 C 500 210 420 235 320 235 C 220 235 120 210 120 150 Z",
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 160 165 C 160 125 240 112 320 115 C 400 118 460 135 460 165 C 460 195 400 210 320 210 C 240 210 160 195 160 165 Z",
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 60,
      y1: 168,
      x2: 580,
      y2: 168,
      stroke: "#16a34a",
      strokeWidth: 4,
    },
    ...codons.map(([x]): CieAlbArtShape => ({
      t: "rect",
      x: x - 22,
      y: 156,
      w: 44,
      h: 24,
      rx: 4,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 1.5,
    })),
    {
      t: "line",
      x1: 210,
      y1: 168,
      x2: 210,
      y2: 90,
      stroke: "#b45309",
      strokeWidth: 5,
    },
    {
      t: "circle",
      cx: 210,
      cy: 70,
      r: 22,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 310,
      y1: 168,
      x2: 310,
      y2: 95,
      stroke: "#b45309",
      strokeWidth: 5,
    },
    {
      t: "circle",
      cx: 310,
      cy: 75,
      r: 22,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 410,
      y1: 168,
      x2: 410,
      y2: 90,
      stroke: "#b45309",
      strokeWidth: 5,
    },
    {
      t: "circle",
      cx: 410,
      cy: 70,
      r: 22,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Ribosome (large + small subunit)",
      at: [40, 60],
      target: [300, 80],
    },
    { text: "mRNA codons", at: [60, 240], target: [210, 168] },
    { text: "tRNA with amino acid", at: [560, 60], target: [210, 70] },
    { text: "A site", at: [540, 140], target: [210, 120] },
    { text: "P site", at: [540, 190], target: [310, 130] },
    { text: "E site", at: [540, 240], target: [410, 120] },
    { text: "Stop codon UAA", at: [430, 240], target: [410, 168] },
  ];
  return cieAlbLabeled({ width: 640, height: 280 }, shapes, labels, {
    caption:
      caption ??
      "Translation at the ribosome — mRNA codons read by tRNA anticodons",
  });
}

/** Mitosis: four stages PMAT as small cells with chromosomes. */
export function mitosisFigure(caption?: string): DiagramSpecInput {
  const stages = ["Prophase", "Metaphase", "Anaphase", "Telophase"];
  const xs = [110, 290, 470, 620];
  const shapes: CieAlbArtShape[] = [];
  const labels: CieAlbFigureLabel[] = [];
  xs.forEach((cx, i) => {
    shapes.push({
      t: "circle",
      cx,
      cy: 140,
      r: 75,
      fill: i % 2 === 0 ? "url(#g-cyan)" : "url(#g-blue)",
      stroke: "#0e7490",
      strokeWidth: 2,
    });
    const chroms =
      i === 0
        ? [
            [cx - 20, 120],
            [cx + 25, 130],
            [cx, 160],
          ]
        : i === 1
          ? [
              [cx - 30, 140],
              [cx, 140],
              [cx + 30, 140],
            ]
          : i === 2
            ? [
                [cx - 40, 110],
                [cx - 40, 170],
                [cx + 40, 110],
                [cx + 40, 170],
              ]
            : [
                [cx - 15, 130],
                [cx + 15, 150],
              ];
    for (const [x, y] of chroms) {
      shapes.push({
        t: "path",
        d: `M ${x - 8} ${y - 12} L ${x + 8} ${y + 12} M ${x + 8} ${y - 12} L ${x - 8} ${y + 12}`,
        fill: "none",
        stroke: "#be123c",
        strokeWidth: 3,
      });
    }
    if (i === 1 || i === 2) {
      shapes.push({
        t: "line",
        x1: cx,
        y1: 20,
        x2: cx - 30,
        y2: 110,
        stroke: "#64748b",
        strokeWidth: 1.5,
        dashed: true,
      });
      shapes.push({
        t: "line",
        x1: cx,
        y1: 20,
        x2: cx + 30,
        y2: 110,
        stroke: "#64748b",
        strokeWidth: 1.5,
        dashed: true,
      });
    }
    labels.push({
      text: stages[i],
      at: [cx, 245],
      target: [cx, 215],
      anchor: "middle",
    });
  });
  labels.push({
    text: "Sister chromatids separate in anaphase",
    at: [60, 60],
    target: [470, 120],
  });
  return cieAlbLabeled({ width: 700, height: 270 }, shapes, labels, {
    caption: caption ?? "Stages of mitosis (PMAT)",
  });
}

/** Crossing over between non-sister chromatids of homologous chromosomes. */
export function crossingOverFigure(caption?: string): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [
    {
      t: "path",
      d: "M 120 60 C 160 90 160 150 130 190 C 120 210 110 230 100 250",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 7,
    },
    {
      t: "path",
      d: "M 140 60 C 180 90 180 150 150 190 C 140 210 130 230 120 250",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 7,
    },
    {
      t: "path",
      d: "M 300 60 C 260 90 260 150 290 190 C 300 210 310 230 320 250",
      fill: "none",
      stroke: "#be123c",
      strokeWidth: 7,
    },
    {
      t: "path",
      d: "M 280 60 C 240 90 240 150 270 190 C 280 210 290 230 300 250",
      fill: "none",
      stroke: "#be123c",
      strokeWidth: 7,
    },
    {
      t: "path",
      d: "M 138 120 C 160 135 165 155 155 175",
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 8,
    },
    {
      t: "path",
      d: "M 282 120 C 260 135 255 155 265 175",
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 8,
    },
    {
      t: "circle",
      cx: 200,
      cy: 145,
      r: 10,
      fill: "#f59e0b",
      stroke: "#b45309",
      strokeWidth: 2,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Homologous chromosome (maternal)",
      at: [30, 40],
      target: [130, 80],
    },
    {
      text: "Homologous chromosome (paternal)",
      at: [430, 40],
      target: [290, 80],
    },
    { text: "Non-sister chromatids", at: [430, 280], target: [140, 220] },
    { text: "Chiasma — crossing over", at: [60, 180], target: [200, 145] },
    {
      text: "Exchanged segments → recombinant chromatids",
      at: [430, 180],
      target: [250, 150],
    },
  ];
  return cieAlbLabeled({ width: 460, height: 300 }, shapes, labels, {
    caption: caption ?? "Crossing over in prophase I of meiosis",
  });
}

/** Homologous pairs aligned at the equator in metaphase I. */
export function homologousPairsFigure(caption?: string): DiagramSpecInput {
  const pairs = [
    { x: 220, m: "#1d4ed8", p: "#be123c" },
    { x: 320, m: "#16a34a", p: "#f97316" },
    { x: 420, m: "#7c3aed", p: "#0891b2" },
  ];
  const shapes: CieAlbArtShape[] = [
    {
      t: "circle",
      cx: 320,
      cy: 30,
      r: 14,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 320,
      cy: 330,
      r: 14,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 60,
      y1: 180,
      x2: 580,
      y2: 180,
      stroke: "#64748b",
      strokeWidth: 1.5,
      dashed: true,
    },
    ...pairs.flatMap((pair): CieAlbArtShape[] => [
      {
        t: "line",
        x1: pair.x - 14,
        y1: 80,
        x2: pair.x - 14,
        y2: 160,
        stroke: pair.m,
        strokeWidth: 8,
      },
      {
        t: "line",
        x1: pair.x + 14,
        y1: 80,
        x2: pair.x + 14,
        y2: 160,
        stroke: pair.p,
        strokeWidth: 8,
      },
      {
        t: "line",
        x1: pair.x - 14,
        y1: 200,
        x2: pair.x - 14,
        y2: 280,
        stroke: pair.m,
        strokeWidth: 8,
      },
      {
        t: "line",
        x1: pair.x + 14,
        y1: 200,
        x2: pair.x + 14,
        y2: 280,
        stroke: pair.p,
        strokeWidth: 8,
      },
      {
        t: "line",
        x1: 320,
        y1: 30,
        x2: pair.x - 14,
        y2: 120,
        stroke: "#94a3b8",
        strokeWidth: 1.5,
        dashed: true,
      },
      {
        t: "line",
        x1: 320,
        y1: 30,
        x2: pair.x + 14,
        y2: 120,
        stroke: "#94a3b8",
        strokeWidth: 1.5,
        dashed: true,
      },
      {
        t: "line",
        x1: 320,
        y1: 330,
        x2: pair.x - 14,
        y2: 240,
        stroke: "#94a3b8",
        strokeWidth: 1.5,
        dashed: true,
      },
      {
        t: "line",
        x1: 320,
        y1: 330,
        x2: pair.x + 14,
        y2: 240,
        stroke: "#94a3b8",
        strokeWidth: 1.5,
        dashed: true,
      },
    ]),
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "Spindle poles", at: [40, 30], target: [320, 30] },
    { text: "Equator (metaphase I)", at: [60, 200], target: [150, 180] },
    {
      text: "Homologous pairs — one from each parent",
      at: [60, 120],
      target: [320, 110],
    },
    {
      text: "Independent assortment: pairs orient randomly",
      at: [400, 320],
      target: [420, 250],
    },
  ];
  return cieAlbLabeled({ width: 640, height: 360 }, shapes, labels, {
    caption: caption ?? "Metaphase I — homologous pairs align at the equator",
  });
}

/** Enzyme rate vs substrate concentration (saturation curve). */
export function enzymeRateFigure(caption?: string): DiagramSpecInput {
  return graphFigure({
    x: [0, 10],
    y: [0, 12],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: [
          [0, 0],
          [1, 4],
          [2, 6.5],
          [3, 8],
          [4, 9],
          [5, 9.6],
          [6, 10],
          [8, 10.2],
          [10, 10.3],
        ],
        color: "#1d4ed8",
        label: "rate",
      },
    ],
    points: [
      { at: [2, 6.5], label: "½ Vmax", labelOffset: [8, 10] },
      { at: [8, 10.2], label: "Vmax plateau", labelOffset: [8, -12] },
    ],
    caption: caption ?? "Rate vs substrate concentration — saturation at Vmax",
  });
}

/** Enzyme rate vs temperature with optimum and denaturation fall. */
export function enzymeTempFigure(caption?: string): DiagramSpecInput {
  return graphFigure({
    x: [0, 80],
    y: [0, 12],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points: [
          [0, 0],
          [10, 2],
          [20, 5],
          [30, 8],
          [37, 10],
          [40, 10.5],
          [45, 9],
          [50, 6],
          [55, 4],
          [60, 3],
          [70, 2.5],
          [80, 2.4],
        ],
        color: "#be123c",
        label: "rate",
      },
    ],
    points: [
      { at: [40, 10.5], label: "optimum", labelOffset: [6, -12] },
      { at: [70, 2.5], label: "denatured", labelOffset: [6, 8] },
    ],
    caption: caption ?? "Rate vs temperature — optimum then denaturation",
  });
}

// ---------------------------------------------------------------------------
// Units 7–9 factories (inheritance, ecology, biotechnology)
// ---------------------------------------------------------------------------

/**
 * Three-generation pedigree for an autosomal recessive trait.
 * Squares = males, circles = females; filled = affected, half-filled =
 * carrier, unfilled = unaffected. view = 560 x 360.
 */
export function cieAlbPedigreeFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: CieAlbArtShape[] = [];
  const labels: CieAlbFigureLabel[] = [];

  const square = (
    cx: number,
    cy: number,
    state: "unaffected" | "affected" | "carrier",
  ) => {
    if (state === "affected") {
      shapes.push({
        t: "rect",
        x: cx - 22,
        y: cy - 22,
        w: 44,
        h: 44,
        rx: 6,
        fill: "url(#g-rose)",
        stroke: "#9f1239",
        strokeWidth: 2.5,
      });
    } else {
      shapes.push({
        t: "rect",
        x: cx - 22,
        y: cy - 22,
        w: 44,
        h: 44,
        rx: 6,
        fill: "none",
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      if (state === "carrier") {
        shapes.push({
          t: "rect",
          x: cx - 22,
          y: cy - 22,
          w: 22,
          h: 44,
          rx: 6,
          fill: "url(#g-amber)",
          opacity: 0.9,
        });
      }
    }
  };

  const circleSym = (
    cx: number,
    cy: number,
    state: "unaffected" | "affected" | "carrier",
  ) => {
    if (state === "affected") {
      shapes.push({
        t: "circle",
        cx,
        cy,
        r: 24,
        fill: "url(#g-rose)",
        stroke: "#9f1239",
        strokeWidth: 2.5,
      });
    } else {
      shapes.push({
        t: "circle",
        cx,
        cy,
        r: 24,
        fill: "none",
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      if (state === "carrier") {
        shapes.push({
          t: "path",
          d: `M ${cx - 24} ${cy} A 24 24 0 0 0 ${cx - 24} ${cy + 48} Z`,
          fill: "url(#g-amber)",
          opacity: 0.9,
        });
      }
    }
  };

  // Generation I: unaffected male × carrier female.
  square(140, 80, "unaffected");
  circleSym(220, 80, "carrier");
  shapes.push({
    t: "line",
    x1: 162,
    y1: 80,
    x2: 198,
    y2: 80,
    stroke: "#334155",
    strokeWidth: 2.5,
  });
  shapes.push({
    t: "line",
    x1: 190,
    y1: 80,
    x2: 190,
    y2: 140,
    stroke: "#334155",
    strokeWidth: 2.5,
  });
  shapes.push({
    t: "line",
    x1: 140,
    y1: 140,
    x2: 280,
    y2: 140,
    stroke: "#334155",
    strokeWidth: 2.5,
  });
  for (const x of [140, 210, 280]) {
    shapes.push({
      t: "line",
      x1: x,
      y1: 140,
      x2: x,
      y2: 170,
      stroke: "#334155",
      strokeWidth: 2.5,
    });
  }
  // Generation II: unaffected son, carrier daughter, affected son.
  square(140, 200, "unaffected");
  circleSym(210, 200, "carrier");
  square(280, 200, "affected");
  // Generation III: unaffected son × unaffected non-carrier female.
  circleSym(430, 130, "unaffected");
  shapes.push({
    t: "line",
    x1: 162,
    y1: 200,
    x2: 408,
    y2: 130,
    stroke: "#334155",
    strokeWidth: 2,
    dashed: true,
  });
  shapes.push({
    t: "line",
    x1: 140,
    y1: 200,
    x2: 140,
    y2: 250,
    stroke: "#334155",
    strokeWidth: 2,
  });
  shapes.push({
    t: "line",
    x1: 100,
    y1: 250,
    x2: 190,
    y2: 250,
    stroke: "#334155",
    strokeWidth: 2,
  });
  for (const x of [100, 140, 190]) {
    shapes.push({
      t: "line",
      x1: x,
      y1: 250,
      x2: x,
      y2: 280,
      stroke: "#334155",
      strokeWidth: 2,
    });
  }
  square(100, 310, "unaffected");
  circleSym(140, 310, "affected");
  square(190, 310, "unaffected");

  labels.push(
    { text: "Unaffected male (square)", at: [60, 40], target: [140, 60] },
    {
      text: "Carrier female (half-filled)",
      at: [330, 40],
      target: [220, 60],
    },
    {
      text: "Affected male — autosomal recessive",
      at: [470, 200],
      target: [280, 200],
      anchor: "end",
    },
    {
      text: "Unaffected son × unaffected non-carrier",
      at: [60, 130],
      target: [300, 165],
    },
    {
      text: "1 in 4 children affected (aa)",
      at: [60, 340],
      target: [140, 310],
    },
  );
  return cieAlbLabeled({ width: 560, height: 370 }, shapes, labels, {
    caption:
      opts?.caption ??
      "Pedigree for an autosomal recessive trait — filled = affected, half-filled = carrier",
  });
}

/**
 * 4×4 dihybrid Punnett square (e.g. AaBb × AaBb).
 * Gamete headers and cells are strings; cell text is the merged genotype
 * (dominant allele written first). view = 520 x 300.
 */
export function cieAlbDihybridPunnettFigure(opts: {
  rowHeader?: [string, string, string, string];
  colHeader?: [string, string, string, string];
  cells?: [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  caption?: string;
}): DiagramSpecInput {
  const rh = opts.rowHeader ?? ["AB", "Ab", "aB", "ab"];
  const ch = opts.colHeader ?? ["AB", "Ab", "aB", "ab"];
  const norm = (p: string) =>
    p
      .split("")
      .sort((x, y) => (x === y ? 0 : x < y ? -1 : 1))
      .join("");
  const merge = (g1: string, g2: string) =>
    norm(g1[0] + g2[0]) + norm(g1[1] + g2[1]);
  const cells =
    opts.cells ??
    (rh.flatMap((r) => ch.map((c) => merge(r, c))) as NonNullable<
      typeof opts.cells
    >);

  const cw = 100;
  const chh = 46;
  const ox = 90;
  const oy = 60;
  const shapes: CieAlbArtShape[] = [
    ...ch.map((_, i): CieAlbArtShape => ({
      t: "rect",
      x: ox + i * cw,
      y: oy - chh,
      w: cw,
      h: chh,
      rx: 6,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 1.5,
    })),
    ...rh.map((_, i): CieAlbArtShape => ({
      t: "rect",
      x: ox - 70,
      y: oy + i * chh,
      w: 60,
      h: chh,
      rx: 6,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    })),
    ...rh.flatMap((_, r) =>
      ch.map((_, c): CieAlbArtShape => ({
        t: "rect",
        x: ox + c * cw,
        y: oy + r * chh,
        w: cw,
        h: chh,
        fill: "url(#g-slate)",
        stroke: "#94a3b8",
        strokeWidth: 1,
      })),
    ),
  ];
  const labels: CieAlbFigureLabel[] = [
    ...ch.map((g, i) => ({
      text: `♂ ${g}`,
      at: [ox + i * cw + cw / 2, oy - chh / 2] as [number, number],
      target: [ox + i * cw + cw / 2, oy - chh / 2] as [number, number],
      anchor: "middle" as const,
    })),
    ...rh.map((g, i) => ({
      text: `♀ ${g}`,
      at: [ox - 40, oy + i * chh + chh / 2] as [number, number],
      target: [ox - 40, oy + i * chh + chh / 2] as [number, number],
      anchor: "middle" as const,
    })),
    ...cells.map((cell, i) => ({
      text: cell,
      at: [
        ox + (i % 4) * cw + cw / 2,
        oy + Math.floor(i / 4) * chh + chh / 2,
      ] as [number, number],
      target: [
        ox + (i % 4) * cw + cw / 2,
        oy + Math.floor(i / 4) * chh + chh / 2,
      ] as [number, number],
      anchor: "middle" as const,
    })),
  ];
  return cieAlbLabeled({ width: 520, height: 300 }, shapes, labels, {
    caption:
      opts.caption ??
      "Dihybrid Punnett square — AaBb × AaBb (phenotype ratio 9:3:3:1)",
  });
}

/**
 * Agarose gel electrophoresis: wells at the cathode (−) top, DNA bands
 * migrating toward the anode (+) bottom — smaller fragments travel further.
 * view = 480 x 430.
 */
export function cieAlbGelFigure(opts?: {
  lanes?: number[][];
  caption?: string;
}): DiagramSpecInput {
  const lanes = opts?.lanes ?? [
    [95, 150, 210, 285], // Lane 1: size marker
    [140, 260], // Lane 2
    [120], // Lane 3
    [175, 295], // Lane 4
  ];
  const shapes: CieAlbArtShape[] = [
    {
      t: "rect",
      x: 50,
      y: 60,
      w: 380,
      h: 320,
      rx: 8,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.9,
    },
    ...lanes.map((_, i): CieAlbArtShape => ({
      t: "rect",
      x: 70 + i * 85,
      y: 66,
      w: 40,
      h: 16,
      rx: 3,
      fill: "#082f49",
      opacity: 0.85,
    })),
    ...lanes.flatMap((bandYs, i) =>
      bandYs.map((y): CieAlbArtShape => ({
        t: "rect",
        x: 72 + i * 85,
        y,
        w: 36,
        h: 6,
        rx: 3,
        fill: "url(#g-blue)",
        stroke: "#1d4ed8",
        strokeWidth: 1,
      })),
    ),
    {
      t: "rect",
      x: 30,
      y: 40,
      w: 60,
      h: 14,
      rx: 4,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 390,
      y: 40,
      w: 60,
      h: 14,
      rx: 4,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 30,
      y: 386,
      w: 60,
      h: 14,
      rx: 4,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 390,
      y: 386,
      w: 60,
      h: 14,
      rx: 4,
      fill: "url(#g-rose)",
      stroke: "#9f1239",
      strokeWidth: 2,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    { text: "− cathode", at: [60, 30], target: [60, 46] },
    { text: "+ anode", at: [420, 30], target: [420, 46] },
    {
      text: "Sample wells",
      at: [470, 90],
      target: [330, 76],
      anchor: "end",
    },
    {
      text: "DNA bands — smaller fragments travel further",
      at: [470, 330],
      target: [330, 300],
      anchor: "end",
    },
    { text: "Lane 1: marker", at: [110, 410], target: [110, 380] },
  ];
  return cieAlbLabeled({ width: 480, height: 430 }, shapes, labels, {
    caption: opts?.caption ?? "Gel electrophoresis of DNA fragments",
  });
}

/**
 * Recombinant plasmid: circular vector with inserted foreign gene,
 * antibiotic-resistance marker, origin of replication and restriction
 * sites producing sticky ends. view = 560 x 400.
 */
export function cieAlbRecombinantPlasmidFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const cx = 250;
  const cy = 200;
  const r = 105;
  const shapes: CieAlbArtShape[] = [
    // Plasmid backbone ring.
    {
      t: "circle",
      cx,
      cy,
      r,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 5,
      opacity: 0.85,
    },
    // Foreign gene inserted at top (rose arc).
    {
      t: "path",
      d: `M ${cx - 99} ${cy - 36} A ${r} ${r} 0 0 1 ${cx + 99} ${cy - 36}`,
      fill: "none",
      stroke: "#be123c",
      strokeWidth: 12,
      opacity: 0.9,
    },
    // Antibiotic-resistance marker arc (lime, bottom-right).
    {
      t: "path",
      d: `M ${cx + 91} ${cy + 53} A ${r} ${r} 0 0 1 ${cx + 18} ${cy + 103}`,
      fill: "none",
      stroke: "#4d7c0f",
      strokeWidth: 12,
      opacity: 0.9,
    },
    // Origin of replication (small ellipse, bottom-left).
    {
      t: "ellipse",
      cx: cx - 62,
      cy: cy + 62,
      rx: 16,
      ry: 10,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    // Restriction cut sites at foreign-gene junctions (sticky ends).
    {
      t: "path",
      d: `M ${cx - 99} ${cy - 36} l -10 -8 M ${cx - 99} ${cy - 36} l -10 8`,
      fill: "none",
      stroke: "#7f1d1d",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: `M ${cx + 99} ${cy - 36} l 10 -8 M ${cx + 99} ${cy - 36} l 10 8`,
      fill: "none",
      stroke: "#7f1d1d",
      strokeWidth: 3,
    },
    // Ligase seal point hint at bottom of ring.
    {
      t: "circle",
      cx: cx + 30,
      cy: cy + 100,
      r: 5,
      fill: "#f59e0b",
      stroke: "#b45309",
      strokeWidth: 1.5,
    },
  ];
  const labels: CieAlbFigureLabel[] = [
    {
      text: "Foreign gene (e.g. human insulin)",
      at: [cx + 150, cy - 90],
      target: [cx + 40, cy - 70],
    },
    {
      text: "Plasmid vector backbone",
      at: [cx - 150, cy - 30],
      target: [cx - 80, cy - 60],
    },
    {
      text: "ori — origin of replication",
      at: [cx - 160, cy + 110],
      target: [cx - 62, cy + 62],
    },
    {
      text: "Antibiotic-resistance marker",
      at: [cx + 150, cy + 120],
      target: [cx + 55, cy + 78],
    },
    {
      text: "Restriction site — sticky ends",
      at: [cx + 150, cy - 60],
      target: [cx + 99, cy - 36],
    },
    {
      text: "Ligase seals the nicks",
      at: [cx + 150, cy + 40],
      target: [cx + 30, cy + 100],
    },
  ];
  return cieAlbLabeled({ width: 560, height: 400 }, shapes, labels, {
    caption:
      opts?.caption ??
      "Recombinant plasmid — foreign gene inserted into a bacterial vector",
  });
}
