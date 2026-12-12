import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for IB Biology SL.
 *
 * Re-exports every CIE IGCSE Biology figure factory (cells, leaf, heart,
 * nephron, enzymes, DNA, transport, reproduction, ecology ...) plus the
 * accounting table/process helpers and the maths graph factory.
 * `ibBioSl*` factories below cover IB-only topics (fluid mosaic membrane,
 * microscope, mitosis/meiosis, DNA replication, phylogenetic trees,
 * pedigrees).
 */
export * from "../cie-igcse-biology/figures.ts";

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
export type ArtShape = LabeledSpec["shapes"][number];
export type FigureLabel = LabeledSpec["labels"][number];

/** Generic labelled-illustration figure (re-export for local use). */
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

// ---------------------------------------------------------------------------
// Cell membrane (fluid mosaic model)
// ---------------------------------------------------------------------------

/**
 * Fluid mosaic model: phospholipid bilayer with embedded proteins and
 * cholesterol. Heads = circles, tails = wavy paths. view = 640 x 360.
 */
export function ibBioSlMembraneFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [];
  const headY1 = 120;
  const headY2 = 240;
  // Two leaflets: heads along top and bottom rows, tails pointing inward.
  for (let i = 0; i < 8; i++) {
    const cx = 70 + i * 72;
    // Top leaflet heads (hydrophilic, facing outside water above).
    shapes.push({
      t: "circle",
      cx,
      cy: headY1,
      r: 18,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 1.5,
    });
    // Two hydrocarbon tails (paths) pointing down into the bilayer.
    shapes.push({
      t: "path",
      d: `M ${cx - 6} ${headY1 + 16} q -4 34 -2 58`,
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
    shapes.push({
      t: "path",
      d: `M ${cx + 6} ${headY1 + 16} q 4 34 2 58`,
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
    // Bottom leaflet heads.
    shapes.push({
      t: "circle",
      cx: cx + 36,
      cy: headY2,
      r: 18,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 1.5,
    });
    shapes.push({
      t: "path",
      d: `M ${cx + 30} ${headY2 - 16} q -4 -34 -2 -58`,
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
    shapes.push({
      t: "path",
      d: `M ${cx + 42} ${headY2 - 16} q 4 -34 2 -58`,
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
  }
  // Integral protein spanning the bilayer.
  shapes.push({
    t: "path",
    d: "M 240 60 C 230 110 250 160 245 210 L 275 210 C 270 160 290 110 280 60 Z",
    fill: "url(#g-violet)",
    stroke: "#6d28d9",
    strokeWidth: 2,
  });
  // Peripheral protein on the outer surface.
  shapes.push({
    t: "path",
    d: "M 470 80 C 460 60 480 50 490 70 C 495 85 485 95 475 90 Z",
    fill: "url(#g-rose)",
    stroke: "#be123c",
    strokeWidth: 1.5,
  });
  // Cholesterol molecules (small ovals between tails).
  for (const [cx, cy] of [
    [150, 180],
    [420, 185],
    [500, 178],
  ] as [number, number][]) {
    shapes.push({
      t: "ellipse",
      cx,
      cy,
      rx: 10,
      ry: 22,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1,
    });
  }
  const labels: FigureLabel[] = [
    { text: "Extracellular fluid", at: [40, 30], target: [200, 80] },
    {
      text: "Hydrophilic head",
      at: [560, 90],
      target: [430, 120],
      anchor: "end",
    },
    {
      text: "Hydrophobic tail",
      at: [560, 175],
      target: [480, 170],
      anchor: "end",
    },
    { text: "Integral protein", at: [60, 190], target: [260, 140] },
    { text: "Cholesterol", at: [60, 260], target: [150, 200] },
    { text: "Peripheral protein", at: [560, 55], target: [480, 75] },
    { text: "Cytoplasm", at: [40, 330], target: [200, 280] },
  ];
  return labeledFigure({ width: 640, height: 360 }, shapes, labels, {
    caption: caption ?? "Fluid mosaic model of the plasma membrane",
  });
}

// ---------------------------------------------------------------------------
// Light microscope
// ---------------------------------------------------------------------------

/** Simple labelled light microscope, side view. view = 480 x 560. */
export function ibBioSlMicroscopeFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Base and arm.
    { t: "rect", x: 40, y: 510, w: 400, h: 26, rx: 8, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2 },
    {
      t: "path",
      d: "M 90 510 L 120 300 C 125 250 140 210 160 180 L 210 180 C 190 230 180 280 175 340 L 185 510 Z",
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 2,
    },
    // Body tube.
    { t: "rect", x: 150, y: 120, w: 110, h: 80, rx: 10, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2 },
    // Eyepiece.
    { t: "rect", x: 175, y: 70, w: 60, h: 55, rx: 8, fill: "url(#g-violet)", stroke: "#6d28d9", strokeWidth: 2 },
    { t: "rect", x: 185, y: 55, w: 40, h: 18, rx: 6, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 1.5 },
    // Nosepiece + objectives.
    { t: "rect", x: 185, y: 200, w: 40, h: 30, rx: 6, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 1.5 },
    { t: "rect", x: 175, y: 228, w: 22, h: 34, rx: 5, fill: "url(#g-blue)", stroke: "#1d4ed8", strokeWidth: 1.5 },
    { t: "rect", x: 220, y: 228, w: 22, h: 42, rx: 5, fill: "url(#g-blue)", stroke: "#1d4ed8", strokeWidth: 1.5 },
    // Stage.
    { t: "rect", x: 90, y: 300, w: 300, h: 18, rx: 6, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2 },
    // Slide on stage.
    { t: "rect", x: 190, y: 284, w: 100, h: 14, rx: 3, fill: "#e2e8f0", stroke: "#64748b", strokeWidth: 1.5 },
    // Stage clips.
    { t: "rect", x: 215, y: 280, w: 8, h: 22, fill: "#b45309" },
    { t: "rect", x: 275, y: 280, w: 8, h: 22, fill: "#b45309" },
    // Mirror / light source under stage.
    { t: "circle", cx: 240, cy: 330, r: 26, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 2 },
    { t: "circle", cx: 240, cy: 330, r: 10, fill: "#fef3c7", stroke: "#b45309", strokeWidth: 1.5 },
    // Coarse and fine focus knobs.
    { t: "circle", cx: 120, cy: 380, r: 26, fill: "url(#g-green)", stroke: "#166534", strokeWidth: 2 },
    { t: "circle", cx: 120, cy: 380, r: 8, fill: "#dcfce7", stroke: "#166534", strokeWidth: 1.5 },
    { t: "circle", cx: 120, cy: 440, r: 18, fill: "url(#g-green)", stroke: "#166534", strokeWidth: 2 },
  ];
  const labels: FigureLabel[] = [
    { text: "Eyepiece (ocular)", at: [360, 70], target: [205, 85] },
    { text: "Body tube", at: [40, 150], target: [160, 150] },
    { text: "Objective lens", at: [360, 250], target: [240, 250] },
    { text: "Nosepiece", at: [40, 215], target: [205, 215] },
    { text: "Stage", at: [40, 310], target: [130, 310] },
    { text: "Slide", at: [360, 290], target: [240, 290] },
    { text: "Mirror / light source", at: [360, 330], target: [266, 330] },
    { text: "Coarse focus", at: [360, 385], target: [146, 380] },
    { text: "Fine focus", at: [360, 445], target: [138, 440] },
    { text: "Arm", at: [360, 160], target: [160, 300] },
  ];
  return labeledFigure({ width: 480, height: 560 }, shapes, labels, {
    caption: caption ?? "The light microscope",
  });
}

// ---------------------------------------------------------------------------
// Mitosis / meiosis
// ---------------------------------------------------------------------------

/**
 * Metaphase of mitosis: chromosomes aligned at the equator, spindle fibres
 * from the two poles. view = 480 x 480.
 */
export function ibBioSlMitosisFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Cell boundary.
    {
      t: "circle",
      cx: 240,
      cy: 250,
      r: 190,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.8,
    },
    // Spindle fibres from poles to chromosomes.
    ...([60, 120, 180, 240, 300, 360, 420] as number[]).flatMap((x) => [
      {
        t: "line" as const,
        x1: 240,
        y1: 70,
        x2: x,
        y2: 235,
        stroke: "#7c3aed",
        strokeWidth: 1.5,
        dashed: true,
      },
      {
        t: "line" as const,
        x1: 240,
        y1: 430,
        x2: x,
        y2: 265,
        stroke: "#7c3aed",
        strokeWidth: 1.5,
        dashed: true,
      },
    ]),
    // Centrioles at poles.
    { t: "circle", cx: 240, cy: 70, r: 12, fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 },
    { t: "circle", cx: 240, cy: 430, r: 12, fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 },
    // Chromosomes (X shapes made of two crossing paths) on the equator.
    ...([100, 170, 240, 310, 380] as number[]).flatMap((x) => [
      {
        t: "path" as const,
        d: `M ${x - 14} 232 L ${x + 14} 268 M ${x + 14} 232 L ${x - 14} 268`,
        fill: "none",
        stroke: "#1e3a8a",
        strokeWidth: 5,
      },
      {
        t: "path" as const,
        d: `M ${x - 8} 226 L ${x + 8} 242 M ${x - 8} 258 L ${x + 8} 274`,
        fill: "none",
        stroke: "#3b82f6",
        strokeWidth: 2,
      },
    ]),
    // Equator line (dashed).
    { t: "line", x1: 50, y1: 250, x2: 430, y2: 250, stroke: "#334155", strokeWidth: 1.5, dashed: true },
  ];
  const labels: FigureLabel[] = [
    { text: "Spindle fibre", at: [30, 150], target: [200, 140] },
    { text: "Centromere region", at: [60, 250], target: [240, 250] },
    { text: "Chromosome (two sister chromatids)", at: [390, 210], target: [310, 250] },
    { text: "Metaphase plate (equator)", at: [240, 480], target: [240, 262] },
    { text: "Centrosome", at: [360, 70], target: [252, 70] },
    { text: "Centrosome", at: [360, 430], target: [252, 430] },
    { text: "Cell membrane", at: [30, 460], target: [80, 400] },
  ];
  return labeledFigure({ width: 480, height: 480 }, shapes, labels, {
    caption: caption ?? "Mitosis — metaphase: chromosomes align at the equator",
  });
}

/**
 * Prophase I of meiosis: homologous chromosomes pairing with crossing over.
 * view = 480 x 420.
 */
export function ibBioSlMeiosisFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "circle",
      cx: 240,
      cy: 220,
      r: 170,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.8,
    },
    // Homologous pair 1 (maternal pink, paternal blue) side by side.
    ...([140, 200] as number[]).flatMap((x, i) => [
      {
        t: "path" as const,
        d: `M ${x - 18} 180 q 18 -24 36 0 q -18 24 -36 0`,
        fill: i === 0 ? "url(#g-rose)" : "url(#g-blue)",
        stroke: i === 0 ? "#be123c" : "#1d4ed8",
        strokeWidth: 2,
      },
      {
        t: "path" as const,
        d: `M ${x - 18} 260 q 18 -24 36 0 q -18 24 -36 0`,
        fill: i === 0 ? "url(#g-rose)" : "url(#g-blue)",
        stroke: i === 0 ? "#be123c" : "#1d4ed8",
        strokeWidth: 2,
      },
    ]),
    // Homologous pair 2 lower.
    ...([140, 200] as number[]).flatMap((x, i) => [
      {
        t: "path" as const,
        d: `M ${x - 18} 140 q 18 -20 36 0 q -18 20 -36 0`,
        fill: "none",
        stroke: i === 0 ? "#be123c" : "#1d4ed8",
        strokeWidth: 3,
        dashed: true,
      },
    ]),
    // Crossing-over point: small exchanged segment between the pair at x~170,y~215.
    {
      t: "path",
      d: "M 160 205 q 15 -12 30 0 q -15 12 -30 0",
      fill: "#fde68a",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    // Spindle beginning to form.
    { t: "line", x1: 240, y1: 60, x2: 240, y2: 120, stroke: "#7c3aed", strokeWidth: 2, dashed: true },
    { t: "line", x1: 240, y1: 380, x2: 240, y2: 330, stroke: "#7c3aed", strokeWidth: 2, dashed: true },
  ];
  const labels: FigureLabel[] = [
    { text: "Homologous chromosomes pairing (bivalent)", at: [400, 120], target: [200, 190] },
    { text: "Maternal chromosome", at: [30, 170], target: [140, 200] },
    { text: "Paternal chromosome", at: [30, 280], target: [200, 275] },
    { text: "Crossing over (chiasma)", at: [400, 205], target: [175, 210] },
    { text: "Nuclear envelope breaking down", at: [30, 60], target: [120, 80] },
    { text: "Spindle fibres forming", at: [400, 60], target: [250, 90] },
  ];
  return labeledFigure({ width: 480, height: 420 }, shapes, labels, {
    caption:
      caption ?? "Meiosis — prophase I: homologous chromosomes pair and crossing over occurs",
  });
}

// ---------------------------------------------------------------------------
// DNA replication
// ---------------------------------------------------------------------------

/**
 * Replication fork: parental duplex unwinding, new strands synthesised
 * continuously (leading) and in fragments (lagging). view = 640 x 420.
 */
export function ibBioSlDnaReplicationFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Parental strands (left, already replicated region).
    { t: "path", d: "M 40 200 C 120 190 160 210 220 205", fill: "none", stroke: "#1e3a8a", strokeWidth: 5 },
    { t: "path", d: "M 40 260 C 120 270 160 250 220 255", fill: "none", stroke: "#be123c", strokeWidth: 5 },
    // Base-pair rungs on parental duplex.
    ...([70, 110, 150, 190] as number[]).flatMap((x) => [
      { t: "line" as const, x1: x, y1: 204, x2: x, y2: 256, stroke: "#94a3b8", strokeWidth: 2 },
    ]),
    // Replication fork: strands diverge.
    { t: "path", d: "M 220 205 C 300 180 360 160 420 150", fill: "none", stroke: "#1e3a8a", strokeWidth: 5 },
    { t: "path", d: "M 220 255 C 300 285 360 300 420 305", fill: "none", stroke: "#be123c", strokeWidth: 5 },
    // Helicase at fork.
    {
      t: "circle",
      cx: 250,
      cy: 230,
      r: 26,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    },
    { t: "circle", cx: 250, cy: 230, r: 10, fill: "#ddd6fe", stroke: "#6d28d9", strokeWidth: 1.5 },
    // Leading strand (continuous, right side top).
    { t: "path", d: "M 250 150 C 340 145 420 140 500 138", fill: "none", stroke: "#22c55e", strokeWidth: 5 },
    // Lagging strand fragments (short green segments, right side bottom).
    ...([300, 360, 420] as number[]).flatMap((x) => [
      { t: "path" as const, d: `M ${x} 285 q 30 -8 60 0`, fill: "none", stroke: "#22c55e", strokeWidth: 5 },
    ]),
    // Primers (short amber ticks on lagging strand).
    ...([300, 360, 420] as number[]).flatMap((x) => [
      { t: "line" as const, x1: x - 4, y1: 280, x2: x + 4, y2: 290, stroke: "#f59e0b", strokeWidth: 3 },
    ]),
    // DNA polymerase blobs.
    { t: "circle", cx: 430, cy: 150, r: 18, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 2 },
    { t: "circle", cx: 470, cy: 295, r: 18, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 2 },
    // Direction arrows.
    { t: "path", d: "M 500 130 L 530 130 M 522 124 L 532 130 L 522 136", fill: "none", stroke: "#166534", strokeWidth: 3 },
    { t: "path", d: "M 40 330 L 10 330 M 18 324 L 8 330 L 18 336", fill: "none", stroke: "#7f1d1d", strokeWidth: 3 },
  ];
  const labels: FigureLabel[] = [
    { text: "Parental DNA (double helix, unwound)", at: [40, 150], target: [100, 200] },
    { text: "Replication fork", at: [300, 120], target: [330, 175] },
    { text: "Helicase", at: [360, 210], target: [255, 230] },
    { text: "Leading strand — synthesised continuously", at: [560, 120], target: [420, 145] },
    { text: "Lagging strand — Okazaki fragments", at: [560, 320], target: [420, 290] },
    { text: "DNA polymerase", at: [500, 60], target: [430, 150] },
    { text: "Primer", at: [360, 340], target: [360, 290] },
    { text: "5' → 3' direction", at: [560, 360], target: [520, 132] },
  ];
  return labeledFigure({ width: 640, height: 420 }, shapes, labels, {
    caption: caption ?? "Semi-conservative DNA replication at the replication fork",
  });
}

// ---------------------------------------------------------------------------
// Phylogenetic tree
// ---------------------------------------------------------------------------

/**
 * Simple rooted cladogram / phylogenetic tree.
 * `tips` = tip labels left-to-right at successive branch depths.
 * view = 640 x 360.
 */
export function ibBioSlPhyloTreeFigure(opts?: {
  tips?: string[];
  caption?: string;
}): DiagramSpecInput {
  const tips = opts?.tips ?? ["Species A", "Species B", "Species C", "Species D"];
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];
  // Backbone spine.
  shapes.push({
    t: "path",
    d: "M 80 300 L 200 300 L 200 200 L 300 200 L 300 100 L 420 100",
    fill: "none",
    stroke: "#334155",
    strokeWidth: 4,
  });
  const ys = [70, 140, 230, 300];
  const xs = [300, 380, 460, 540];
  tips.forEach((tip, i) => {
    const y = ys[i] ?? 70 + i * 80;
    const x = xs[i] ?? 300 + i * 80;
    // Branch from backbone to tip.
    const bx = x - 90;
    shapes.push({
      t: "path",
      d: `M ${bx} ${y < 200 ? (i === 0 ? 300 : i === 1 ? 200 : 100) : 100} L ${bx} ${y} L ${x - 20} ${y}`,
      fill: "none",
      stroke: "#334155",
      strokeWidth: 3,
    });
    // Tip dot.
    shapes.push({
      t: "circle",
      cx: x - 20,
      cy: y,
      r: 7,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 1.5,
    });
    labels.push({ text: tip, at: [x + 4, y + 5], target: [x - 16, y] });
  });
  // Node dots on backbone.
  for (const [cx, cy] of [
    [200, 300],
    [200, 200],
    [300, 100],
  ] as [number, number][]) {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: 6,
      fill: "#94a3b8",
      stroke: "#475569",
      strokeWidth: 1.5,
    });
  }
  labels.push({
    text: "Common ancestor",
    at: [40, 330],
    target: [80, 300],
  });
  labels.push({
    text: "Each node = most recent common ancestor",
    at: [300, 40],
    target: [300, 94],
  });
  return labeledFigure({ width: 640, height: 360 }, shapes, labels, {
    caption: opts?.caption ?? "Phylogenetic tree",
  });
}

// ---------------------------------------------------------------------------
// Pedigree
// ---------------------------------------------------------------------------

/**
 * Three-generation pedigree for a recessive disorder.
 * Squares = males, circles = females; filled = affected, open = unaffected.
 * view = 640 x 420.
 */
export function ibBioSlPedigreeFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Generation I couple.
    { t: "rect", x: 100, y: 30, w: 40, h: 40, rx: 4, fill: "url(#g-blue)", stroke: "#1d4ed8", strokeWidth: 2 },
    { t: "circle", cx: 185, cy: 50, r: 20, fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 },
    // Marriage line I.
    { t: "line", x1: 140, y1: 50, x2: 165, y2: 50, stroke: "#334155", strokeWidth: 2.5 },
    // Descent to generation II.
    { t: "line", x1: 152, y1: 70, x2: 152, y2: 105, stroke: "#334155", strokeWidth: 2.5 },
    { t: "line", x1: 70, y1: 105, x2: 240, y2: 105, stroke: "#334155", strokeWidth: 2.5 },
    { t: "line", x1: 90, y1: 105, x2: 90, y2: 125, stroke: "#334155", strokeWidth: 2.5 },
    { t: "line", x1: 152, y1: 105, x2: 152, y2: 125, stroke: "#334155", strokeWidth: 2.5 },
    { t: "line", x1: 215, y1: 105, x2: 215, y2: 125, stroke: "#334155", strokeWidth: 2.5 },
    // Generation II symbols.
    { t: "rect", x: 70, y: 125, w: 40, h: 40, rx: 4, fill: "#1e3a8a", stroke: "#1e3a8a", strokeWidth: 2 },
    { t: "circle", cx: 152, cy: 145, r: 20, fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 },
    { t: "rect", x: 195, y: 125, w: 40, h: 40, rx: 4, fill: "url(#g-blue)", stroke: "#1d4ed8", strokeWidth: 2 },
    // II-2 mates II-4 (unaffected male).
    { t: "line", x1: 172, y1: 145, x2: 255, y2: 145, stroke: "#334155", strokeWidth: 2.5 },
    { t: "rect", x: 255, y: 125, w: 40, h: 40, rx: 4, fill: "url(#g-blue)", stroke: "#1d4ed8", strokeWidth: 2 },
    // Descent to generation III.
    { t: "line", x1: 275, y1: 165, x2: 275, y2: 200, stroke: "#334155", strokeWidth: 2.5 },
    { t: "line", x1: 275, y1: 200, x2: 275, y2: 220, stroke: "#334155", strokeWidth: 2.5 },
    { t: "circle", cx: 275, cy: 245, r: 20, fill: "#9f1239", stroke: "#9f1239", strokeWidth: 2 },
    // Generation labels.
    { t: "line", x1: 30, y1: 50, x2: 60, y2: 50, stroke: "#64748b", strokeWidth: 1.5 },
    { t: "line", x1: 30, y1: 145, x2: 60, y2: 145, stroke: "#64748b", strokeWidth: 1.5 },
    { t: "line", x1: 30, y1: 245, x2: 60, y2: 245, stroke: "#64748b", strokeWidth: 1.5 },
  ];
  const labels: FigureLabel[] = [
    { text: "I", at: [15, 55], target: [45, 50], anchor: "middle" },
    { text: "II", at: [15, 150], target: [45, 145], anchor: "middle" },
    { text: "III", at: [15, 250], target: [45, 245], anchor: "middle" },
    { text: "Unaffected male", at: [60, 20], target: [120, 45] },
    { text: "Carrier female", at: [230, 20], target: [185, 45] },
    { text: "Affected male", at: [30, 130], target: [90, 140] },
    { text: "Unaffected female", at: [60, 185], target: [152, 160] },
    { text: "Unaffected male", at: [240, 185], target: [215, 140] },
    { text: "Unaffected male", at: [330, 130], target: [275, 140] },
    { text: "Affected female", at: [360, 250], target: [275, 240] },
    { text: "Key: square = male, circle = female; filled = affected, open = unaffected", at: [320, 400], target: [320, 390] },
  ];
  return labeledFigure({ width: 640, height: 420 }, shapes, labels, {
    caption: caption ?? "Pedigree for an autosomal recessive disorder",
  });
}

// ---------------------------------------------------------------------------
// Bacterium (prokaryote)
// ---------------------------------------------------------------------------

/**
 * Typical rod-shaped bacterium with nucleoid, plasmids, ribosomes,
 * flagellum and pili. view = 640 x 360.
 */
export function ibBioSlBacteriumFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Cell wall (outer capsule) + membrane.
    {
      t: "path",
      d: "M 90 180 C 90 110 170 70 320 70 C 470 70 550 110 550 180 C 550 250 470 290 320 290 C 170 290 90 250 90 180 Z",
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 5,
    },
    {
      t: "path",
      d: "M 105 180 C 105 122 178 84 320 84 C 462 84 535 122 535 180 C 535 238 462 276 320 276 C 178 276 105 238 105 180 Z",
      fill: "none",
      stroke: "#15803d",
      strokeWidth: 2,
    },
    // Nucleoid: coiled DNA region (dashed loops).
    {
      t: "path",
      d: "M 210 160 q 30 -30 60 0 q 30 30 60 0 q 30 -30 60 0",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 4,
      opacity: 0.85,
    },
    {
      t: "path",
      d: "M 230 200 q 25 -22 50 0 q 25 22 50 0 q 25 -22 50 0",
      fill: "none",
      stroke: "#7c3aed",
      strokeWidth: 4,
      opacity: 0.7,
    },
    // Plasmids (small rings).
    { t: "circle", cx: 420, cy: 220, r: 16, fill: "none", stroke: "#b45309", strokeWidth: 3 },
    { t: "circle", cx: 460, cy: 130, r: 12, fill: "none", stroke: "#b45309", strokeWidth: 3 },
    // Ribosomes (small dots scattered).
    ...([
      [160, 140], [190, 230], [260, 120], [300, 240], [350, 130],
      [480, 200], [510, 160], [140, 210],
    ] as [number, number][]).map(([cx, cy]) => ({
      t: "circle" as const,
      cx,
      cy,
      r: 4,
      fill: "#f59e0b",
    })),
    // Flagellum (wavy tail).
    {
      t: "path",
      d: "M 550 180 C 590 175 610 195 630 185 C 645 178 655 190 640 200 C 620 212 595 200 575 205",
      fill: "none",
      stroke: "#0e7490",
      strokeWidth: 4,
    },
    // Pili (short hair-like lines on surface).
    ...([
      [140, 100, 120, 80], [180, 92, 165, 70], [480, 95, 500, 75],
      [520, 120, 545, 105], [120, 160, 100, 145],
    ] as [number, number, number, number][]).map(([x1, y1, x2, y2]) => ({
      t: "line" as const,
      x1,
      y1,
      x2,
      y2,
      stroke: "#475569",
      strokeWidth: 2,
    })),
  ];
  const labels: FigureLabel[] = [
    { text: "Cell wall (peptidoglycan)", at: [60, 60], target: [140, 85] },
    { text: "Cell membrane", at: [60, 300], target: [160, 280] },
    { text: "Nucleoid — circular chromosome", at: [300, 40], target: [270, 160] },
    { text: "Plasmid", at: [540, 230], target: [420, 220] },
    { text: "Ribosome", at: [60, 200], target: [160, 140] },
    { text: "Cytoplasm", at: [60, 120], target: [150, 110] },
    { text: "Flagellum", at: [620, 240], target: [620, 190] },
    { text: "Pilus", at: [580, 60], target: [510, 105] },
  ];
  return labeledFigure({ width: 640, height: 360 }, shapes, labels, {
    caption: caption ?? "A typical bacterium (prokaryote)",
  });
}

// ---------------------------------------------------------------------------
// Antibody
// ---------------------------------------------------------------------------

/**
 * Y-shaped antibody binding to an antigen. view = 480 x 360.
 */
export function ibBioSlAntibodyFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Antibody Y shape: two arms + stem (thick stroked paths).
    {
      t: "path",
      d: "M 190 90 L 190 190 L 240 260 L 290 190 L 290 90",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 14,
      opacity: 0.9,
    },
    {
      t: "path",
      d: "M 190 90 L 190 190 L 240 260 L 290 190 L 290 90",
      fill: "none",
      stroke: "#93c5fd",
      strokeWidth: 4,
    },
    // Constant regions (stem + lower arms) shaded differently.
    {
      t: "path",
      d: "M 240 180 L 240 260",
      stroke: "#7c3aed",
      strokeWidth: 14,
    },
    // Antigen (spiky blob) bound at the two tips.
    {
      t: "circle",
      cx: 240,
      cy: 60,
      r: 34,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    // Antigen spikes.
    ...([0, 60, 120, 180, 240, 300] as number[]).map((a) => ({
      t: "line" as const,
      x1: 240 + 30 * Math.cos((a * Math.PI) / 180),
      y1: 60 + 30 * Math.sin((a * Math.PI) / 180),
      x2: 240 + 44 * Math.cos((a * Math.PI) / 180),
      y2: 60 + 44 * Math.sin((a * Math.PI) / 180),
      stroke: "#be123c",
      strokeWidth: 3,
    })),
    // Second antibody (faint, background).
    {
      t: "path",
      d: "M 390 140 L 390 220 L 430 280 L 470 220 L 470 140",
      fill: "none",
      stroke: "#cbd5e1",
      strokeWidth: 10,
      opacity: 0.5,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Variable region (antigen-binding site)", at: [60, 80], target: [190, 90] },
    { text: "Variable region (antigen-binding site)", at: [420, 80], target: [290, 90] },
    { text: "Constant region", at: [340, 250], target: [240, 250] },
    { text: "Antigen", at: [240, 20], target: [240, 40] },
    { text: "Antibody (Y-shaped)", at: [60, 200], target: [170, 190] },
    { text: "Specific binding — lock and key", at: [380, 330], target: [250, 120] },
  ];
  return labeledFigure({ width: 480, height: 360 }, shapes, labels, {
    caption: caption ?? "Antibody structure — Y-shaped protein binding an antigen",
  });
}
