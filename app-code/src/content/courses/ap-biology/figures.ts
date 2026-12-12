import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for AP Biology.
 *
 * Re-exports all CIE IGCSE Biology figure factories (cells, organelles,
 * transport, genetics, ecology, physiology) plus the shared
 * table/process/graph factories. AP-specific factories below use the
 * `apBio` prefix.
 */
export * from "../cie-igcse-biology/figures.ts";

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type ArtShape = LabeledSpec["shapes"][number];
type FigureLabel = LabeledSpec["labels"][number];

function apBioLabeled(
  view: { width: number; height: number },
  shapes: ArtShape[],
  labels: FigureLabel[],
  caption?: string,
): DiagramSpecInput {
  return { kind: "labeled", view, shapes, labels, caption };
}

// ---------------------------------------------------------------------------
// AP Biology custom figures
// ---------------------------------------------------------------------------

/**
 * Phospholipid bilayer with optional transport proteins.
 * Two rows of hydrophilic heads (circles) with hydrophobic tails (lines)
 * pointing inward. `proteins` adds labelled channel/carrier/pump shapes.
 */
export function apBioBilayerFigure(opts?: {
  caption?: string;
  proteins?: ("channel" | "carrier" | "pump")[];
}): DiagramSpecInput {
  const W = 640;
  const H = 300;
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];

  const headY1 = 70;
  const headY2 = 230;
  const tailIn = 120; // tails reach y=120 / y=180
  const xs = [80, 160, 240, 320, 400, 480, 560];

  // tails first (behind heads)
  for (const x of xs) {
    shapes.push({
      t: "line",
      x1: x - 8,
      y1: headY1 + 14,
      x2: x - 8,
      y2: tailIn,
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
    shapes.push({
      t: "line",
      x1: x + 8,
      y1: headY1 + 14,
      x2: x + 8,
      y2: tailIn,
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
    shapes.push({
      t: "line",
      x1: x - 8,
      y1: headY2 - 14,
      x2: x - 8,
      y2: H - tailIn + 60,
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
    shapes.push({
      t: "line",
      x1: x + 8,
      y1: headY2 - 14,
      x2: x + 8,
      y2: H - tailIn + 60,
      stroke: "#f59e0b",
      strokeWidth: 4,
    });
  }
  // heads
  for (const x of xs) {
    shapes.push({
      t: "circle",
      cx: x,
      cy: headY1,
      r: 16,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    });
    shapes.push({
      t: "circle",
      cx: x,
      cy: headY2,
      r: 16,
      fill: "url(#g-cyan)",
      stroke: "#0e7490",
      strokeWidth: 2,
    });
  }

  // optional transport proteins spanning the bilayer
  const proteins = opts?.proteins ?? [];
  const px: Record<string, number> = { channel: 200, carrier: 400, pump: 500 };
  let pi = 0;
  for (const kind of proteins) {
    const x = px[kind] ?? 120 + pi * 80;
    pi++;
    shapes.push({
      t: "rect",
      x: x - 14,
      y: 60,
      w: 28,
      h: 180,
      rx: 14,
      fill: "url(#g-violet)",
      stroke: "#6d28d9",
      strokeWidth: 2,
    });
    if (kind === "channel") {
      shapes.push({
        t: "circle",
        cx: x,
        cy: 150,
        r: 7,
        fill: "#f8fafc",
        stroke: "#6d28d9",
        strokeWidth: 2,
      });
    }
    labels.push({
      text:
        kind === "channel"
          ? "channel protein"
          : kind === "carrier"
            ? "carrier protein"
            : "Na+/K+ pump",
      at: [x + 30, 240],
      target: [x, 150],
      anchor: "start",
    });
  }

  labels.push(
    {
      text: "hydrophilic heads",
      at: [40, 30],
      target: [80, 70],
      anchor: "middle",
    },
    {
      text: "hydrophobic tails",
      at: [330, 150],
      target: [320, 150],
      anchor: "middle",
    },
    {
      text: "extracellular fluid",
      at: [560, 20],
      target: [560, 40],
      anchor: "middle",
    },
    {
      text: "cytoplasm",
      at: [560, 292],
      target: [560, 272],
      anchor: "middle",
    },
  );

  return apBioLabeled({ width: W, height: H }, shapes, labels, opts?.caption);
}

/**
 * Chloroplast cross-section: outer membrane, stacked thylakoid discs
 * (grana) and the surrounding stroma.
 */
export function apBioChloroplastFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 640;
  const H = 340;
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];

  // outer + inner membrane
  shapes.push({
    t: "ellipse",
    cx: 320,
    cy: 170,
    rx: 280,
    ry: 140,
    fill: "url(#g-green)",
    stroke: "#166534",
    strokeWidth: 4,
  });
  shapes.push({
    t: "ellipse",
    cx: 320,
    cy: 170,
    rx: 262,
    ry: 124,
    fill: "none",
    stroke: "#15803d",
    strokeWidth: 2,
  });
  // stroma fill
  shapes.push({
    t: "ellipse",
    cx: 320,
    cy: 170,
    rx: 250,
    ry: 112,
    fill: "url(#g-lime)",
    opacity: 0.35,
  });

  // grana stacks: columns of thylakoid discs
  const stacks = [150, 250, 350];
  for (const sx of stacks) {
    for (let i = 0; i < 5; i++) {
      const cy = 100 + i * 32;
      shapes.push({
        t: "ellipse",
        cx: sx,
        cy,
        rx: 55,
        ry: 12,
        fill: "url(#g-cyan)",
        stroke: "#0891b2",
        strokeWidth: 2,
      });
    }
  }
  // stroma lamella connecting discs
  shapes.push({
    t: "ellipse",
    cx: 200,
    cy: 260,
    rx: 200,
    ry: 30,
    fill: "none",
    stroke: "#4d7c0f",
    strokeWidth: 2,
    dashed: true,
  });

  labels.push(
    {
      text: "outer membrane",
      at: [80, 40],
      target: [150, 55],
      anchor: "middle",
    },
    {
      text: "stroma",
      at: [500, 250],
      target: [470, 230],
      anchor: "middle",
    },
    {
      text: "thylakoid discs (grana)",
      at: [80, 200],
      target: [120, 160],
      anchor: "middle",
    },
    {
      text: "Calvin cycle site",
      at: [520, 120],
      target: [450, 140],
      anchor: "middle",
    },
    {
      text: "light reactions site",
      at: [520, 300],
      target: [350, 260],
      anchor: "middle",
    },
  );

  return apBioLabeled({ width: W, height: H }, shapes, labels, opts?.caption);
}

/**
 * Y-shaped antibody (immunoglobulin) with labelled regions.
 */
export function apBioAntibodyFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 640;
  const H = 320;
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];

  // Y shape: two arms + stem built from thick lines (drawn as paths with
  // stroke for a clean antibody silhouette).
  const ink = "#6d28d9";
  shapes.push({
    t: "path",
    d: "M 250 120 L 250 240 L 390 240 L 390 120",
    fill: "none",
    stroke: ink,
    strokeWidth: 14,
  });
  shapes.push({
    t: "path",
    d: "M 250 120 L 190 40",
    fill: "none",
    stroke: ink,
    strokeWidth: 14,
  });
  shapes.push({
    t: "path",
    d: "M 390 120 L 450 40",
    fill: "none",
    stroke: ink,
    strokeWidth: 14,
  });
  // antigen-binding tips
  shapes.push({
    t: "circle",
    cx: 190,
    cy: 36,
    r: 16,
    fill: "url(#g-rose)",
    stroke: "#be123c",
    strokeWidth: 2,
  });
  shapes.push({
    t: "circle",
    cx: 450,
    cy: 36,
    r: 16,
    fill: "url(#g-rose)",
    stroke: "#be123c",
    strokeWidth: 2,
  });
  // antigen particle bound at one tip
  shapes.push({
    t: "circle",
    cx: 190,
    cy: 8,
    r: 10,
    fill: "url(#g-amber)",
    stroke: "#b45309",
    strokeWidth: 2,
  });
  // hinge region marker
  shapes.push({
    t: "line",
    x1: 238,
    y1: 132,
    x2: 402,
    y2: 132,
    stroke: "#be123c",
    strokeWidth: 2,
    dashed: true,
  });

  labels.push(
    {
      text: "antigen-binding sites (variable)",
      at: [80, 20],
      target: [190, 30],
      anchor: "middle",
    },
    {
      text: "heavy chain",
      at: [320, 90],
      target: [320, 120],
      anchor: "middle",
    },
    {
      text: "light chain",
      at: [210, 190],
      target: [240, 200],
      anchor: "middle",
    },
    {
      text: "constant region",
      at: [540, 240],
      target: [390, 240],
      anchor: "start",
    },
    {
      text: "hinge region",
      at: [420, 150],
      target: [400, 132],
      anchor: "start",
    },
    {
      text: "antigen",
      at: [90, 8],
      target: [190, 8],
      anchor: "middle",
    },
  );

  return apBioLabeled({ width: W, height: H }, shapes, labels, opts?.caption);
}

/**
 * Feedback loop diagram: stimulus → receptor → control centre → effector →
 * response opposes stimulus. Uses only labeled-kind primitives.
 */
export function apBioFeedbackFigure(opts?: {
  variable?: string;
  effector?: string;
  caption?: string;
}): DiagramSpecInput {
  const variable = opts?.variable ?? "temperature";
  const effector = opts?.effector ?? "sweat glands / vasodilation";
  const W = 640;
  const H = 360;
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];

  const nodes: [string, number, number, string][] = [
    ["Stimulus\n(" + variable + " rises)", 110, 90, "url(#g-rose)"],
    ["Receptor\n(hypothalamus)", 330, 90, "url(#g-blue)"],
    ["Control centre\n(set point)", 530, 180, "url(#g-violet)"],
    ["Effector\n(" + effector + ")", 330, 290, "url(#g-green)"],
    ["Response\n(heat loss)", 110, 290, "url(#g-amber)"],
  ];
  nodes.forEach(([title, x, y, fill], i) => {
    shapes.push({
      t: "rect",
      x: x - 95,
      y: y - 42,
      w: 190,
      h: 84,
      rx: 14,
      fill,
      stroke: "#334155",
      strokeWidth: 2,
    });
    labels.push({
      text: title,
      at: [x, y],
      target: [x, y],
      anchor: "middle",
    });
    void i;
  });

  // arrows: stimulus → receptor → control → effector → response → (back to stimulus, opposing)
  const arrows: [number, number, number, number][] = [
    [215, 90, 235, 90],
    [425, 90, 445, 140],
    [530, 222, 430, 280],
    [235, 290, 215, 290],
  ];
  for (const [x1, y1, x2, y2] of arrows) {
    shapes.push({
      t: "line",
      x1,
      y1,
      x2,
      y2,
      stroke: "#334155",
      strokeWidth: 3,
    });
    // arrowhead
    shapes.push({
      t: "path",
      d: `M ${x2} ${y2} l -12 -4 l 4 12 z`,
      fill: "#334155",
    });
  }
  // return arrow: response opposes stimulus (dashed, up the left side)
  shapes.push({
    t: "line",
    x1: 15,
    y1: 290,
    x2: 15,
    y2: 90,
    stroke: "#15803d",
    strokeWidth: 3,
    dashed: true,
  });
  shapes.push({
    t: "path",
    d: "M 15 90 l -5 12 l 10 0 z",
    fill: "#15803d",
  });
  labels.push({
    text: "restores set point (negative feedback)",
    at: [30, 190],
    target: [20, 190],
    anchor: "start",
  });

  return apBioLabeled({ width: W, height: H }, shapes, labels, opts?.caption);
}
