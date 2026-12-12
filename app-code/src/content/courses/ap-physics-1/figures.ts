import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import { geo, labeledFigure } from "../cie-igcse-physics/figures.ts";

/**
 * Shared figure factories for AP Physics 1.
 *
 * Reuses the full CIE IGCSE + A-Level physics figure library (mechanics,
 * circuits, waves, optics, electromagnetism, thermal, nuclear). The `apP*`
 * factories below cover AP-specific diagrams: projectile trajectories,
 * Doppler wavefronts and magnetic-flux loops.
 */
export * from "../cie-igcse-physics/figures.ts";
export * from "../cie-a-level-physics/figures.ts";

export type { DiagramSpecInput };

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];

function apLbl(at: Vec, text: string, offset: Vec = [0, 0.4]): GeoElement {
  return { t: "label", at, text, offset };
}

/**
 * Projectile trajectory: parabola from a launch point on the ground with
 * initial-velocity and weight arrows annotated.
 */
export function apPProjectile(opts?: {
  /** Launch angle above horizontal in degrees (default 45). */
  angleDeg?: number;
  /** Approximate horizontal range in view units (default 8). */
  range?: number;
  /** Apex height in view units (default 3). */
  height?: number;
  caption?: string;
}): DiagramSpecInput {
  const ang = ((opts?.angleDeg ?? 45) * Math.PI) / 180;
  const H = opts?.height ?? 3;
  const R = opts?.range ?? 8;
  const pts: Vec[] = [];
  for (let i = 0; i <= 48; i++) {
    const x = (R * i) / 48;
    pts.push([x, (4 * H * x * (R - x)) / (R * R)]);
  }
  const apex: Vec = [R / 2, H];
  const els: GeoElement[] = [
    {
      t: "segment",
      from: [-1.2, 0],
      to: [R + 1.2, 0],
    },
    apLbl([R + 1.0, -0.45], "ground"),
    { t: "curve", points: pts, smooth: true, arrow: true },
    // initial velocity along the launch angle
    {
      t: "segment",
      from: [0, 0],
      to: [2.4 * Math.cos(ang), 2.4 * Math.sin(ang)],
      arrow: true,
    },
    apLbl(
      [2.45 * Math.cos(ang), 2.45 * Math.sin(ang) + 0.35],
      "$v_0$",
    ),
    // weight acting at the apex
    {
      t: "segment",
      from: apex,
      to: [apex[0], apex[1] - 1.1],
      arrow: true,
      dashed: true,
    },
    apLbl([apex[0] + 0.35, apex[1] - 1.0], "$mg$"),
    apLbl([apex[0], H + 0.55], "max height"),
    apLbl([R, -0.5], "range"),
  ];
  return geo({
    view: { x: [-1.8, R + 1.8], y: [-1.5, H + 1.7] },
    elements: els,
    caption:
      opts?.caption ??
      "Projectile: horizontal velocity stays constant; only gravity acts vertically.",
  });
}

/**
 * Doppler effect: wavefront circles emitted by a moving source — fronts are
 * compressed ahead of the motion and stretched behind it.
 */
export function apPDoppler(opts?: { caption?: string }): DiagramSpecInput {
  const els: GeoElement[] = [
    {
      t: "segment",
      from: [-3.2, -0.15],
      to: [3.2, -0.15],
    },
    apLbl([0, -0.55], "direction of motion $v_s$"),
  ];
  // wavefronts: circles centred where the source was at each emission
  for (let i = 4; i >= 0; i--) {
    els.push({
      t: "circle",
      center: [-0.55 * i, 0],
      r: 0.9 + 0.62 * i,
      dashed: true,
    });
  }
  els.push({
    t: "segment",
    from: [-1.4, -1.9],
    to: [-0.4, -1.9],
    arrow: true,
  });
  els.push(apLbl([-0.9, -2.35], "$v_s$"));
  els.push({
    t: "circle",
    center: [0, 0],
    r: 0.32,
    fill: "url(#g-amber)",
    label: "source",
  });
  els.push(apLbl([2.7, 1.7], "compressed ahead — higher $f$"));
  els.push(apLbl([-3.4, 1.7], "stretched behind — lower $f$"));
  return geo({
    view: { x: [-4.2, 4.2], y: [-3, 3] },
    elements: els,
    caption:
      opts?.caption ??
      "Doppler effect: relative motion compresses wavefronts ahead (higher observed frequency) and stretches them behind.",
  });
}

/**
 * Rectangular loop in a uniform magnetic field pointing INTO the page
 * (crosses). Labels carry $B$, area $A$ and (optionally) the tilt angle.
 */
export function apPFluxLoop(opts?: {
  B?: string;
  A?: string;
  theta?: string;
  caption?: string;
}): DiagramSpecInput {
  const crosses: [number, number][] = [
    [185, 105],
    [255, 105],
    [325, 105],
    [185, 140],
    [255, 140],
    [325, 140],
    [185, 175],
    [255, 175],
    [325, 175],
    [185, 210],
    [255, 210],
    [325, 210],
  ];
  const shapes = [
    {
      t: "rect" as const,
      x: 150,
      y: 70,
      w: 200,
      h: 180,
      rx: 6,
      fill: "#eff6ff",
      opacity: 0.7,
      stroke: "#334155",
      strokeWidth: 3,
    },
    ...crosses.flatMap(([x, y]) => [
      {
        t: "circle" as const,
        cx: x,
        cy: y,
        r: 9,
        fill: "none",
        stroke: "#64748b",
        strokeWidth: 1.5,
      },
      {
        t: "line" as const,
        x1: x - 4,
        y1: y - 4,
        x2: x + 4,
        y2: y + 4,
        stroke: "#64748b",
        strokeWidth: 1.5,
      },
      {
        t: "line" as const,
        x1: x - 4,
        y1: y + 4,
        x2: x + 4,
        y2: y - 4,
        stroke: "#64748b",
        strokeWidth: 1.5,
      },
    ]),
  ];
  const labels: {
    text: string;
    at: [number, number];
    target?: [number, number];
  }[] = [
    { text: opts?.B ?? "$B$", at: [70, 55], target: [148, 75] },
    { text: "$\\vec{B}$ into page", at: [70, 235], target: [160, 225] },
    { text: opts?.A ?? "area $A$", at: [380, 250], target: [345, 235] },
  ];
  if (opts?.theta) {
    labels.push({
      text: `$\\theta = ${opts.theta}$`,
      at: [380, 60],
      target: [330, 80],
    });
  }
  return labeledFigure({
    width: 440,
    height: 280,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Magnetic flux through a loop: $\\Phi_B = BA\\cos\\theta$ — crosses mean $B$ points into the page.",
  });
}
