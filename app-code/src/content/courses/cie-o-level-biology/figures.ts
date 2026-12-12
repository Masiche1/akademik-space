/**
 * Shared figure factories for CIE O-Level Biology (5093/5090).
 *
 * O-Level Biology covers essentially the same syllabus content as IGCSE
 * Biology (0653), so all diagram factories are re-exported from the IGCSE
 * Biology figures module: `labeled` illustrations, `process` cycles,
 * `acctTable`/`compareTables` data tables and `graph` figures.
 */
export * from "../cie-igcse-biology/figures.ts";

import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import type { ArtShape, FigureLabel } from "../cie-igcse-biology/figures.ts";
import { labeledFigure } from "../cie-igcse-biology/figures.ts";

// ---------------------------------------------------------------------------
// O-Level (5090/5093) specific figures — appended below the re-exports.
// ---------------------------------------------------------------------------

/**
 * Endocrine system — major hormone-producing glands with target hormones.
 * view = 560 x 460.
 */
export function olbEndocrineFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Brain + pituitary.
    {
      t: "ellipse",
      cx: 280,
      cy: 80,
      rx: 90,
      ry: 55,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 280,
      cy: 120,
      r: 18,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    // Thyroid.
    {
      t: "path",
      d: "M 240 165 C 235 150 245 140 255 138 L 305 138 C 315 140 325 150 320 165 C 322 178 315 188 305 190 L 255 190 C 245 188 238 178 240 165 Z",
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    // Adrenal glands (on kidneys).
    {
      t: "ellipse",
      cx: 160,
      cy: 250,
      rx: 45,
      ry: 30,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 400,
      cy: 250,
      rx: 45,
      ry: 30,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    },
    {
      t: "circle",
      cx: 160,
      cy: 232,
      r: 12,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
    },
    {
      t: "circle",
      cx: 400,
      cy: 232,
      r: 12,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
    },
    // Pancreas.
    {
      t: "path",
      d: "M 180 320 C 220 305 340 305 380 320 C 370 340 220 340 180 320 Z",
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    },
    // Ovaries / testes.
    {
      t: "ellipse",
      cx: 200,
      cy: 400,
      rx: 30,
      ry: 18,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    {
      t: "ellipse",
      cx: 360,
      cy: 400,
      rx: 30,
      ry: 18,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    // Bloodstream hint.
    {
      t: "path",
      d: "M 40 240 C 90 220 140 260 190 240 C 240 220 300 260 350 240 C 400 220 460 260 520 240",
      fill: "none",
      stroke: "#dc2626",
      strokeWidth: 10,
      opacity: 0.4,
    },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Pituitary gland — growth hormone",
      at: [30, 60],
      target: [280, 110],
    },
    {
      text: "Thyroid — thyroxine (metabolic rate)",
      at: [430, 150],
      target: [300, 165],
    },
    { text: "Adrenal — adrenaline", at: [500, 235], target: [410, 235] },
    { text: "Kidney + adrenal", at: [500, 265], target: [400, 255] },
    {
      text: "Pancreas — insulin / glucagon",
      at: [30, 330],
      target: [230, 320],
    },
    {
      text: "Ovary / testis — sex hormones",
      at: [30, 430],
      target: [200, 400],
    },
    {
      text: "Hormones travel in the blood",
      at: [280, 220],
      target: [280, 240],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 560, height: 460 }, shapes, labels, {
    caption: caption ?? "Major endocrine glands and their hormones",
  });
}

/**
 * Shoot tropism — seedling bending toward a unilateral light source.
 * view = 520 x 340.
 */
export function olbTropismFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Pot.
    {
      t: "path",
      d: "M 180 260 L 340 260 L 320 330 L 200 330 Z",
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 3,
    },
    {
      t: "rect",
      x: 165,
      y: 240,
      w: 190,
      h: 24,
      rx: 6,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 3,
    },
    // Stem bending toward light (right side).
    {
      t: "path",
      d: "M 260 245 C 255 200 270 160 300 130 C 320 108 350 100 375 105",
      fill: "none",
      stroke: "#166534",
      strokeWidth: 12,
    },
    // Leaves.
    {
      t: "ellipse",
      cx: 285,
      cy: 175,
      rx: 34,
      ry: 14,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
      rotate: -30,
    },
    {
      t: "ellipse",
      cx: 330,
      cy: 128,
      rx: 36,
      ry: 15,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
      rotate: -15,
    },
    {
      t: "ellipse",
      cx: 372,
      cy: 108,
      rx: 34,
      ry: 14,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
      rotate: -10,
    },
    // Roots hint.
    {
      t: "path",
      d: "M 260 330 L 240 350 M 260 330 L 270 355 M 260 330 L 255 365",
      stroke: "#b45309",
      strokeWidth: 5,
    },
    // Light source + rays.
    {
      t: "circle",
      cx: 460,
      cy: 60,
      r: 34,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 430,
      y1: 80,
      x2: 390,
      y2: 105,
      stroke: "#f59e0b",
      strokeWidth: 3,
      dashed: true,
    },
    {
      t: "line",
      x1: 470,
      y1: 95,
      x2: 420,
      y2: 115,
      stroke: "#f59e0b",
      strokeWidth: 3,
      dashed: true,
    },
    {
      t: "line",
      x1: 445,
      y1: 100,
      x2: 400,
      y2: 120,
      stroke: "#f59e0b",
      strokeWidth: 3,
      dashed: true,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Light source (one side only)", at: [470, 20], target: [460, 55] },
    {
      text: "Shoot bends toward light — phototropism",
      at: [180, 80],
      target: [340, 120],
    },
    {
      text: "Auxin accumulates on shaded side → faster growth",
      at: [60, 200],
      target: [270, 150],
    },
    {
      text: "Roots grow downward — gravitropism",
      at: [60, 340],
      target: [255, 355],
    },
    { text: "Stem", at: [120, 260], target: [258, 220] },
  ];
  return labeledFigure({ width: 520, height: 380 }, shapes, labels, {
    caption: caption ?? "Positive phototropism in a shoot",
  });
}

/**
 * Duplicated chromosome — two sister chromatids joined at the centromere.
 * view = 460 x 360.
 */
export function olbChromosomeFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Two sister chromatids (X shape arms).
    {
      t: "path",
      d: "M 230 60 C 170 110 160 190 200 250 C 225 285 235 300 230 320 L 250 320 C 245 300 255 285 280 250 C 320 190 310 110 250 60 Z",
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 3,
    },
    {
      t: "path",
      d: "M 230 60 C 170 110 160 190 200 250 C 225 285 235 300 230 320",
      fill: "none",
      stroke: "#ddd6fe",
      strokeWidth: 2,
      opacity: 0.7,
    },
    {
      t: "path",
      d: "M 250 60 C 310 110 320 190 280 250 C 255 285 245 300 250 320",
      fill: "none",
      stroke: "#ddd6fe",
      strokeWidth: 2,
      opacity: 0.7,
    },
    // Centromere.
    {
      t: "circle",
      cx: 240,
      cy: 200,
      r: 16,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    // Gene loci dots.
    { t: "circle", cx: 210, cy: 110, r: 7, fill: "#f59e0b" },
    { t: "circle", cx: 270, cy: 110, r: 7, fill: "#f59e0b" },
    { t: "circle", cx: 200, cy: 260, r: 7, fill: "#f59e0b" },
    { t: "circle", cx: 280, cy: 260, r: 7, fill: "#f59e0b" },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Sister chromatids (identical copies)",
      at: [60, 60],
      target: [190, 120],
    },
    {
      text: "Centromere — holds chromatids together",
      at: [400, 190],
      target: [250, 200],
    },
    { text: "Gene locus", at: [400, 90], target: [270, 110] },
    {
      text: "Duplicated before division",
      at: [230, 350],
      target: [240, 320],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 460, height: 370 }, shapes, labels, {
    caption: caption ?? "A duplicated chromosome (two sister chromatids)",
  });
}

/** Sperm and egg gametes side by side. view = 520 x 260. */
export function olbGametesFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Sperm — head + tail.
    {
      t: "ellipse",
      cx: 120,
      cy: 120,
      rx: 45,
      ry: 55,
      fill: "url(#g-blue)",
      stroke: "#1d4ed8",
      strokeWidth: 3,
    },
    {
      t: "ellipse",
      cx: 120,
      cy: 120,
      rx: 20,
      ry: 28,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 1.5,
    },
    {
      t: "path",
      d: "M 120 175 C 118 210 130 230 120 255",
      fill: "none",
      stroke: "#1d4ed8",
      strokeWidth: 6,
    },
    // Egg — large circle with zona.
    {
      t: "circle",
      cx: 380,
      cy: 130,
      r: 85,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 380,
      cy: 130,
      r: 60,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
      opacity: 0.85,
    },
    {
      t: "circle",
      cx: 380,
      cy: 130,
      r: 25,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 1.5,
    },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Sperm — small, motile, haploid (n)",
      at: [40, 60],
      target: [120, 80],
    },
    { text: "Tail for swimming", at: [40, 250], target: [125, 230] },
    {
      text: "Egg — large, non-motile, haploid (n)",
      at: [430, 60],
      target: [380, 80],
    },
    { text: "Nucleus", at: [460, 160], target: [380, 130] },
    {
      text: "Both fuse at fertilisation → diploid zygote",
      at: [260, 40],
      target: [260, 60],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 520, height: 280 }, shapes, labels, {
    caption: caption ?? "Male and female gametes",
  });
}

/** Petri dish showing antibiotic zone of inhibition. view = 480 x 340. */
export function olbAntibioticFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "circle",
      cx: 240,
      cy: 170,
      r: 140,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 4,
      opacity: 0.9,
    },
    {
      t: "circle",
      cx: 240,
      cy: 170,
      r: 118,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
      opacity: 0.85,
    },
    // Antibiotic disc.
    {
      t: "circle",
      cx: 240,
      cy: 170,
      r: 22,
      fill: "#f8fafc",
      stroke: "#334155",
      strokeWidth: 2,
    },
    // Bacterial colonies (dots) outside zone.
    ...[
      [110, 110],
      [130, 220],
      [90, 180],
      [360, 120],
      [370, 230],
      [330, 90],
      [300, 260],
      [160, 280],
      [350, 280],
      [100, 260],
    ].map((p): ArtShape => ({
      t: "circle",
      cx: p[0],
      cy: p[1],
      r: 6,
      fill: "#365314",
    })),
  ];
  const labels: FigureLabel[] = [
    { text: "Antibiotic disc", at: [240, 60], target: [240, 150] },
    {
      text: "Zone of inhibition — no bacterial growth",
      at: [60, 300],
      target: [200, 230],
    },
    { text: "Bacterial lawn / colonies", at: [440, 300], target: [370, 230] },
    {
      text: "Clear zone diameter measured for sensitivity",
      at: [240, 330],
      target: [240, 300],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 480, height: 360 }, shapes, labels, {
    caption: caption ?? "Antibiotic sensitivity test — zone of inhibition",
  });
}

/** Fish farm with cages in a pond. view = 560 x 360. */
export function olbFishFarmFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Pond water.
    {
      t: "rect",
      x: 20,
      y: 60,
      w: 520,
      h: 280,
      rx: 20,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.8,
    },
    // Pond bed.
    {
      t: "path",
      d: "M 20 330 C 150 310 400 350 540 320 L 540 340 L 20 340 Z",
      fill: "url(#g-slate)",
      opacity: 0.6,
    },
    // Three cages.
    ...[0, 1, 2].flatMap((i): ArtShape[] => {
      const x = 90 + i * 150;
      return [
        {
          t: "rect",
          x,
          y: 120,
          w: 110,
          h: 140,
          rx: 10,
          fill: "none",
          stroke: "#334155",
          strokeWidth: 4,
        },
        {
          t: "line",
          x1: x,
          y1: 160,
          x2: x + 110,
          y2: 160,
          stroke: "#334155",
          strokeWidth: 2,
        },
        {
          t: "line",
          x1: x,
          y1: 200,
          x2: x + 110,
          y2: 200,
          stroke: "#334155",
          strokeWidth: 2,
        },
        {
          t: "line",
          x1: x + 55,
          y1: 120,
          x2: x + 55,
          y2: 260,
          stroke: "#334155",
          strokeWidth: 2,
        },
      ];
    }),
    // Fish inside cages.
    {
      t: "ellipse",
      cx: 145,
      cy: 230,
      rx: 22,
      ry: 10,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 185,
      cy: 245,
      rx: 18,
      ry: 8,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 295,
      cy: 235,
      rx: 22,
      ry: 10,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 445,
      cy: 228,
      rx: 22,
      ry: 10,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    },
    {
      t: "ellipse",
      cx: 480,
      cy: 248,
      rx: 16,
      ry: 8,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 1.5,
    },
    // Feed pellets dropping.
    { t: "circle", cx: 145, cy: 100, r: 5, fill: "#b45309" },
    { t: "circle", cx: 295, cy: 100, r: 5, fill: "#b45309" },
    { t: "circle", cx: 445, cy: 100, r: 5, fill: "#b45309" },
  ];
  const labels: FigureLabel[] = [
    { text: "Fish cage / pen", at: [40, 140], target: [145, 160] },
    { text: "Farmed fish", at: [40, 250], target: [185, 245] },
    { text: "Pond water — needs aeration", at: [420, 90], target: [400, 140] },
    { text: "Artificial feeding", at: [500, 300], target: [445, 100] },
    { text: "Predator nets protect stock", at: [540, 330], target: [490, 260] },
  ];
  return labeledFigure({ width: 560, height: 380 }, shapes, labels, {
    caption: caption ?? "Intensive fish farming in cages",
  });
}

/** Hydroponics — plants growing in nutrient solution without soil. view = 520 x 360. */
export function olbHydroponicsFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Tank.
    {
      t: "rect",
      x: 80,
      y: 200,
      w: 360,
      h: 140,
      rx: 16,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.85,
    },
    // Nutrient solution line.
    {
      t: "line",
      x1: 80,
      y1: 230,
      x2: 440,
      y2: 230,
      stroke: "#0284c7",
      strokeWidth: 3,
      dashed: true,
    },
    // Plants on rafts.
    ...[0, 1, 2].flatMap((i): ArtShape[] => {
      const x = 140 + i * 110;
      return [
        {
          t: "rect",
          x: x - 30,
          y: 190,
          w: 60,
          h: 16,
          rx: 4,
          fill: "url(#g-amber)",
          stroke: "#b45309",
          strokeWidth: 2,
        },
        {
          t: "path",
          d: `M ${x} 190 C ${x - 15} 150 ${x - 20} 120 ${x - 25} 95`,
          fill: "none",
          stroke: "#166534",
          strokeWidth: 8,
        },
        {
          t: "ellipse",
          cx: x - 28,
          cy: 85,
          rx: 26,
          ry: 12,
          fill: "url(#g-lime)",
          stroke: "#4d7c0f",
          strokeWidth: 2,
          rotate: -25,
        },
        {
          t: "ellipse",
          cx: x + 10,
          cy: 110,
          rx: 24,
          ry: 11,
          fill: "url(#g-lime)",
          stroke: "#4d7c0f",
          strokeWidth: 2,
          rotate: 20,
        },
        // Roots dangling in solution.
        {
          t: "path",
          d: `M ${x} 200 C ${x - 10} 230 ${x + 10} 250 ${x - 5} 275`,
          fill: "none",
          stroke: "#e7e5e4",
          strokeWidth: 5,
        },
      ];
    }),
    // Air pump bubble line.
    {
      t: "line",
      x1: 460,
      y1: 120,
      x2: 460,
      y2: 330,
      stroke: "#334155",
      strokeWidth: 6,
    },
    {
      t: "circle",
      cx: 460,
      cy: 300,
      r: 8,
      fill: "#bae6fd",
      stroke: "#0284c7",
      strokeWidth: 1,
    },
    {
      t: "circle",
      cx: 460,
      cy: 270,
      r: 8,
      fill: "#bae6fd",
      stroke: "#0284c7",
      strokeWidth: 1,
    },
    {
      t: "circle",
      cx: 460,
      cy: 240,
      r: 8,
      fill: "#bae6fd",
      stroke: "#0284c7",
      strokeWidth: 1,
    },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Nutrient solution (no soil)",
      at: [300, 280],
      target: [300, 245],
      anchor: "middle",
    },
    {
      text: "Plant roots absorb mineral ions",
      at: [60, 130],
      target: [190, 230],
    },
    { text: "Floating raft / support", at: [430, 200], target: [170, 198] },
    {
      text: "Air pump — keeps O₂ up for roots",
      at: [520, 230],
      target: [462, 280],
    },
    {
      text: "Controlled conditions → faster growth",
      at: [260, 40],
      target: [260, 60],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 520, height: 360 }, shapes, labels, {
    caption: caption ?? "Hydroponics — soilless cultivation",
  });
}

/**
 * Bioaccumulation / biomagnification — food chain with toxin concentration
 * rising at each level. Data carried in labels.
 * view = 640 x 260.
 */
export function olbBioaccumulationFigure(caption?: string): DiagramSpecInput {
  const chain = [
    "Water flea 10 ppm",
    "Small fish 50 ppm",
    "Large fish 250 ppm",
    "Heron 1250 ppm",
  ];
  const w = 130;
  const gap = 40;
  const totalW = chain.length * w + (chain.length - 1) * gap;
  const startX = Math.max(20, (640 - totalW) / 2);
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];
  const fills = [
    "url(#g-lime)",
    "url(#g-amber)",
    "url(#g-rose)",
    "url(#g-violet)",
  ];
  chain.forEach((name, i) => {
    const x = startX + i * (w + gap);
    shapes.push({
      t: "rect",
      x,
      y: 90,
      w,
      h: 70,
      rx: 12,
      fill: fills[i],
      stroke: "#334155",
      strokeWidth: 2,
    });
    labels.push({
      text: name,
      at: [x + w / 2, 125],
      target: [x + w / 2, 125],
      anchor: "middle",
    });
    if (i < chain.length - 1) {
      shapes.push({
        t: "line",
        x1: x + w + 4,
        y1: 125,
        x2: x + w + gap - 4,
        y2: 125,
        stroke: "#334155",
        strokeWidth: 4,
      });
      shapes.push({
        t: "path",
        d: `M ${x + w + gap - 4} 125 L ${x + w + gap - 16} 118 L ${x + w + gap - 16} 132 Z`,
        fill: "#334155",
      });
      labels.push({
        text: "×5",
        at: [x + w + gap / 2, 160],
        target: [x + w + gap / 2, 128],
        anchor: "middle",
      });
    }
  });
  labels.push({
    text: "Toxin concentration rises at each trophic level",
    at: [320, 230],
    target: [320, 170],
    anchor: "middle",
  });
  labels.push({
    text: "Biomagnification",
    at: [320, 50],
    target: [320, 88],
    anchor: "middle",
  });
  return labeledFigure({ width: 640, height: 260 }, shapes, labels, {
    caption: caption ?? "Biomagnification up a food chain (toxin ppm)",
  });
}

/** DNA replication fork — process stages are built inline where needed. */
export function olbDNAReplicationFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Helicase unwinds DNA",
        detail: "H-bonds break",
        icon: "git-branch",
      },
      {
        title: "DNA polymerase",
        detail: "adds complementary bases",
        icon: "dna",
      },
      {
        title: "Two identical DNA molecules",
        detail: "each with one old + one new strand",
        icon: "repeat",
      },
    ],
    caption: caption ?? "DNA replication (semi-conservative)",
  };
}

/** Fertilisation sequence — sperm meets egg in oviduct. */
export function olbFertilisationFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Sperm reaches egg",
        detail: "in the oviduct",
        icon: "circle-dot",
      },
      {
        title: "Acrosome enzymes digest zona",
        detail: "sperm enters egg",
        icon: "flask",
      },
      {
        title: "Nuclei fuse",
        detail: "haploid gametes → diploid zygote",
        icon: "repeat",
      },
      {
        title: "Zygote divides",
        detail: "mitosis → embryo",
        icon: "check-circle",
      },
    ],
    caption: caption ?? "Fertilisation in the oviduct",
  };
}

/** Strata with fossils — evidence for evolution. view = 520 x 380. */
export function olbFossilFigure(caption?: string): DiagramSpecInput {
  const layers = [
    { y: 60, h: 60, fill: "url(#g-lime)", label: "Recent — simple fossils" },
    { y: 120, h: 70, fill: "url(#g-green)", label: "Middle — more complex" },
    { y: 190, h: 80, fill: "url(#g-amber)", label: "Old — early organisms" },
    { y: 270, h: 90, fill: "url(#g-slate)", label: "Oldest — few/no fossils" },
  ];
  const shapes: ArtShape[] = layers.map((l): ArtShape => ({
    t: "rect",
    x: 40,
    y: l.y,
    w: 440,
    h: l.h,
    fill: l.fill,
    stroke: "#334155",
    strokeWidth: 2,
    opacity: 0.85,
  }));
  // Ammonite-like fossil spiral.
  shapes.push({
    t: "path",
    d: "M 260 150 C 230 140 215 165 235 180 C 255 195 290 190 295 165 C 300 140 270 125 245 135",
    fill: "none",
    stroke: "#78350f",
    strokeWidth: 4,
  });
  shapes.push({
    t: "path",
    d: "M 245 135 C 260 145 270 155 275 168",
    fill: "none",
    stroke: "#78350f",
    strokeWidth: 4,
  });
  // Fish fossil in oldest layer.
  shapes.push({
    t: "ellipse",
    cx: 330,
    cy: 310,
    rx: 40,
    ry: 18,
    fill: "none",
    stroke: "#e7e5e4",
    strokeWidth: 3,
  });
  shapes.push({
    t: "path",
    d: "M 290 310 L 265 295 L 265 325 Z",
    fill: "none",
    stroke: "#e7e5e4",
    strokeWidth: 3,
  });
  const labels: FigureLabel[] = [
    {
      text: "Sedimentary rock layers (older = deeper)",
      at: [30, 30],
      target: [60, 60],
    },
    { text: "Ammonite fossil", at: [420, 160], target: [270, 160] },
    { text: "Fish fossil", at: [430, 315], target: [330, 310] },
    {
      text: "Fossils show organisms changed over time",
      at: [260, 370],
      target: [260, 350],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 520, height: 390 }, shapes, labels, {
    caption: caption ?? "Fossils in rock strata",
  });
}

/** Carbon cycle — cycle layout process figure. */
export function olbCarbonCycleFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "cycle",
    loop: true,
    stages: [
      { title: "Atmosphere CO₂", detail: "~0.04% of air", icon: "globe" },
      { title: "Photosynthesis", detail: "plants fix carbon", icon: "leaf" },
      {
        title: "Food chain",
        detail: "carbon passed to consumers",
        icon: "git-branch",
      },
      {
        title: "Respiration & decay",
        detail: "CO₂ returned to air",
        icon: "repeat",
      },
      {
        title: "Combustion & decomposition",
        detail: "fossil fuels + detritivores",
      },
    ],
    caption: caption ?? "The carbon cycle",
  };
}

/** Nitrogen cycle — cycle layout process figure. */
export function olbNitrogenCycleFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "cycle",
    loop: true,
    stages: [
      {
        title: "Atmosphere N₂",
        detail: "78% of air — unusable directly",
        icon: "globe",
      },
      {
        title: "Nitrogen fixation",
        detail: "bacteria / lightning → nitrates",
        icon: "zap",
      },
      {
        title: "Producers absorb nitrates",
        detail: "make amino acids / proteins",
        icon: "leaf",
      },
      {
        title: "Consumers eat producers",
        detail: "nitrogen up the food chain",
        icon: "git-branch",
      },
      {
        title: "Decomposers → ammonification",
        detail: "urea / ammonia released",
        icon: "repeat",
      },
      {
        title: "Nitrification & denitrification",
        detail: "nitrates → N₂ gas returns",
        icon: "droplets",
      },
    ],
    caption: caption ?? "The nitrogen cycle",
  };
}

/** Eutrophication sequence. */
export function olbEutrophicationFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Fertiliser runoff",
        detail: "nitrates/phosphates enter water",
        icon: "droplets",
      },
      { title: "Algal bloom", detail: "algae multiply rapidly", icon: "leaf" },
      {
        title: "Algae die & decompose",
        detail: "bacteria respire",
        icon: "repeat",
      },
      {
        title: "Oxygen depleted",
        detail: "fish & other organisms die",
        icon: "x-circle",
      },
    ],
    caption: caption ?? "Eutrophication of a water body",
  };
}

/** Genetic engineering — insulin production pipeline. */
export function olbGeneticEngineeringFigure(
  caption?: string,
): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Human insulin gene",
        detail: "DNA fragment cut out",
        icon: "dna",
      },
      {
        title: "Plasmid vector",
        detail: "bacterial DNA opened",
        icon: "git-branch",
      },
      {
        title: "Gene inserted",
        detail: "recombinant plasmid formed",
        icon: "repeat",
      },
      { title: "Bacteria cultured", detail: "in fermenter", icon: "flask" },
      {
        title: "Insulin harvested",
        detail: "purified for diabetics",
        icon: "check-circle",
      },
    ],
    caption: caption ?? "Producing human insulin by genetic engineering",
  };
}

/** Labour and birth stages. */
export function olbBirthFigure(caption?: string): DiagramSpecInput {
  return {
    kind: "process",
    layout: "row",
    stages: [
      {
        title: "Dilation of cervix",
        detail: "contractions widen the cervix",
        icon: "clock",
      },
      {
        title: "Rupture of membranes",
        detail: "amniotic sac bursts",
        icon: "droplets",
      },
      {
        title: "Birth of baby",
        detail: "head then body delivered",
        icon: "check-circle",
      },
      {
        title: "Delivery of placenta",
        detail: "afterbirth expelled",
        icon: "repeat",
      },
    ],
    caption: caption ?? "Stages of labour",
  };
}

/** Colostrum / breastfeeding benefits — labelled newborn feeding scene. */
export function olbColostrumFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    {
      t: "ellipse",
      cx: 160,
      cy: 180,
      rx: 110,
      ry: 140,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.7,
    },
    // Newborn head.
    {
      t: "circle",
      cx: 160,
      cy: 130,
      r: 55,
      fill: "#fde68a",
      stroke: "#b45309",
      strokeWidth: 3,
    },
    {
      t: "circle",
      cx: 142,
      cy: 128,
      r: 6,
      fill: "#334155",
    },
    {
      t: "circle",
      cx: 178,
      cy: 128,
      r: 6,
      fill: "#334155",
    },
    // Swaddled body.
    {
      t: "path",
      d: "M 90 230 C 90 300 130 340 160 340 C 190 340 230 300 230 230 Z",
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 3,
    },
    // Milk drops from breast.
    {
      t: "path",
      d: "M 300 190 C 300 205 310 215 300 230 C 290 215 300 205 300 190 Z",
      fill: "#fef3c7",
      stroke: "#b45309",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 330 220 C 330 232 338 240 330 252 C 322 240 330 232 330 220 Z",
      fill: "#fef3c7",
      stroke: "#b45309",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [
    {
      text: "Newborn — first feed within hours",
      at: [30, 50],
      target: [160, 90],
    },
    {
      text: "Colostrum — antibodies give passive immunity",
      at: [330, 120],
      target: [290, 170],
    },
    {
      text: "Rich in protein & antibodies",
      at: [380, 260],
      target: [200, 300],
    },
    {
      text: "Breastfeeding also releases oxytocin",
      at: [60, 360],
      target: [160, 330],
    },
  ];
  return labeledFigure({ width: 460, height: 380 }, shapes, labels, {
    caption: caption ?? "Colostrum — the first milk",
  });
}

/** Deforestation / habitat loss scene. */
export function olbHabitatLossFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // Left: forest.
    {
      t: "rect",
      x: 20,
      y: 40,
      w: 200,
      h: 300,
      fill: "url(#g-green)",
      stroke: "#166534",
      strokeWidth: 3,
      opacity: 0.9,
    },
    ...[0, 1, 2].map((i): ArtShape => ({
      t: "path",
      d: `M ${50 + i * 60} 300 L ${80 + i * 60} 220 L ${110 + i * 60} 300 Z`,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    })),
    ...[0, 1, 2].map((i): ArtShape => ({
      t: "circle",
      cx: 80 + i * 60,
      cy: 200,
      r: 30,
      fill: "url(#g-lime)",
      stroke: "#4d7c0f",
      strokeWidth: 2,
    })),
    // Right: cleared land.
    {
      t: "rect",
      x: 320,
      y: 40,
      w: 200,
      h: 300,
      fill: "url(#g-amber)",
      stroke: "#b45309",
      strokeWidth: 3,
      opacity: 0.9,
    },
    // Stumps.
    {
      t: "rect",
      x: 350,
      y: 260,
      w: 30,
      h: 60,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 430,
      y: 270,
      w: 30,
      h: 50,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    // Soil erosion lines.
    {
      t: "path",
      d: "M 340 330 C 380 300 420 310 460 290",
      fill: "none",
      stroke: "#92400e",
      strokeWidth: 4,
      dashed: true,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Forest — high biodiversity", at: [40, 20], target: [120, 120] },
    {
      text: "Cleared for farming / logging",
      at: [330, 20],
      target: [420, 120],
    },
    {
      text: "Habitat loss → extinction risk",
      at: [260, 370],
      target: [260, 340],
      anchor: "middle",
    },
  ];
  return labeledFigure({ width: 560, height: 380 }, shapes, labels, {
    caption: caption ?? "Deforestation and habitat loss",
  });
}

/** Water pollution — factory effluent entering a river. */
export function olbWaterPollutionFigure(caption?: string): DiagramSpecInput {
  const shapes: ArtShape[] = [
    // River.
    {
      t: "path",
      d: "M 20 300 C 140 280 200 320 300 300 C 400 280 460 320 540 300 L 540 360 L 20 360 Z",
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 3,
      opacity: 0.85,
    },
    // Factory.
    {
      t: "rect",
      x: 60,
      y: 120,
      w: 130,
      h: 130,
      fill: "url(#g-slate)",
      stroke: "#334155",
      strokeWidth: 3,
    },
    {
      t: "rect",
      x: 100,
      y: 70,
      w: 50,
      h: 60,
      fill: "url(#g-rose)",
      stroke: "#be123c",
      strokeWidth: 2,
    },
    // Smoke.
    {
      t: "circle",
      cx: 125,
      cy: 50,
      r: 18,
      fill: "#94a3b8",
      opacity: 0.7,
    },
    {
      t: "circle",
      cx: 145,
      cy: 30,
      r: 24,
      fill: "#cbd5e1",
      opacity: 0.6,
    },
    // Effluent pipe.
    {
      t: "path",
      d: "M 190 230 L 260 230 L 260 290",
      fill: "none",
      stroke: "#57534e",
      strokeWidth: 16,
    },
    // Dead fish.
    {
      t: "ellipse",
      cx: 420,
      cy: 330,
      rx: 30,
      ry: 12,
      fill: "#d6d3d1",
      stroke: "#78716c",
      strokeWidth: 2,
      rotate: 15,
    },
    {
      t: "path",
      d: "M 395 330 L 375 318 L 378 342 Z",
      fill: "#d6d3d1",
      stroke: "#78716c",
      strokeWidth: 2,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "Industrial effluent", at: [300, 220], target: [230, 230] },
    {
      text: "River — oxygen falls downstream",
      at: [480, 270],
      target: [450, 300],
    },
    {
      text: "Dead fish — pollution kills organisms",
      at: [430, 370],
      target: [420, 345],
    },
    { text: "Smoke → air pollution", at: [160, 30], target: [140, 60] },
  ];
  return labeledFigure({ width: 560, height: 380 }, shapes, labels, {
    caption: caption ?? "Industrial pollution of a river",
  });
}
