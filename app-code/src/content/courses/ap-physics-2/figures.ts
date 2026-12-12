import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import { geo, labeledFigure } from "../cie-igcse-physics/figures.ts";

/**
 * Shared figure factories for AP Physics 2.
 *
 * Reuses the full CIE IGCSE + A-Level physics figure library (fluids,
 * thermodynamics, electrostatics, RC circuits, optics, wave optics,
 * nuclear physics). The `apP*` factories below cover AP-specific diagrams:
 * continuity pipes, the photoelectric effect and EM wave geometry.
 */
export * from "../cie-igcse-physics/figures.ts";
export * from "../cie-a-level-physics/figures.ts";

// `buoyancyFigure` and `heatTransferFigure` exist in BOTH source modules, so
// `export *` makes them ambiguous. Re-export the IGCSE versions under
// AP-specific aliases so lessons can import them unambiguously.
export {
  buoyancyFigure as apBuoyancyFigure,
  heatTransferFigure as apHeatTransferFigure,
} from "../cie-igcse-physics/figures.ts";

export type { DiagramSpecInput };

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];

function apLbl(at: Vec, text: string, offset: Vec = [0, 0.4]): GeoElement {
  return { t: "label", at, text, offset };
}

/**
 * Horizontal pipe that narrows from left to right — the continuity-equation
 * ($A_1v_1 = A_2v_2$) and Bernoulli setup. Labels carry the data values.
 */
export function apPContinuityPipe(opts?: {
  a1?: string;
  v1?: string;
  a2?: string;
  v2?: string;
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 520,
    height: 240,
    shapes: [
      // trapezoid pipe interior (narrower on the right)
      {
        t: "path",
        d: "M 40 60 L 480 92 L 480 148 L 40 180 Z",
        fill: "#dbeafe",
        opacity: 0.65,
        stroke: "#334155",
        strokeWidth: 3,
      },
      // flow arrows (rightward) at two stations
      { t: "line", x1: 80, y1: 122, x2: 180, y2: 122, stroke: "#2563eb", strokeWidth: 3 },
      {
        t: "path",
        d: "M 180 122 L 166 115 L 166 129 Z",
        fill: "#2563eb",
      },
      { t: "line", x1: 330, y1: 120, x2: 430, y2: 120, stroke: "#2563eb", strokeWidth: 3 },
      {
        t: "path",
        d: "M 430 120 L 416 113 L 416 127 Z",
        fill: "#2563eb",
      },
    ],
    labels: [
      { text: opts?.a1 ?? "$A_1$", at: [60, 40], target: [75, 62] },
      { text: opts?.v1 ?? "$v_1$", at: [130, 150], target: [130, 132] },
      { text: opts?.a2 ?? "$A_2$", at: [470, 175], target: [465, 155] },
      { text: opts?.v2 ?? "$v_2$", at: [380, 150], target: [380, 128] },
      {
        text: "steady flow — same volume per second everywhere",
        at: [260, 215],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Continuity: $A_1v_1 = A_2v_2$ — the narrow section has faster flow and (by Bernoulli) lower pressure.",
  });
}

/**
 * Photoelectric effect apparatus: metal surface struck by a photon; one
 * electron is ejected with $KE_{max} = hf - \phi$.
 */
export function apPPhotoelectric(opts?: {
  photon?: string;
  workFn?: string;
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 480,
    height: 260,
    shapes: [
      // metal block (right)
      {
        t: "rect",
        x: 310,
        y: 40,
        w: 30,
        h: 180,
        rx: 4,
        fill: "url(#g-slate)",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // surface hatching on the left face
      ...[0, 1, 2, 3, 4, 5].map((i) => ({
        t: "line" as const,
        x1: 310,
        y1: 62 + i * 28,
        x2: 296,
        y2: 76 + i * 28,
        stroke: "#334155",
        strokeWidth: 1.5,
      })),
      // incoming photon — wavy arrow
      {
        t: "path",
        d: "M 50 118 q 14 -12 28 0 q 14 12 28 0 q 14 -12 28 0 q 14 12 28 0 q 14 -12 28 0 q 14 12 28 0 q 14 -12 28 0 q 14 12 28 0 q 14 -12 28 0",
        stroke: "#f59e0b",
        strokeWidth: 3,
        fill: "none",
      },
      // ejected electron arrow leaving to the left
      {
        t: "line",
        x1: 292,
        y1: 150,
        x2: 170,
        y2: 205,
        stroke: "#2563eb",
        strokeWidth: 3,
      },
      {
        t: "path",
        d: "M 170 205 L 190 200 L 182 216 Z",
        fill: "#2563eb",
      },
    ],
    labels: [
      { text: opts?.photon ?? "photon $hf$", at: [60, 55], target: [160, 100] },
      {
        text: opts?.workFn ?? "metal — work function $\\phi$",
        at: [365, 235],
        target: [325, 218],
      },
      {
        text: "ejected electron: $KE_{max} = hf - \\phi$",
        at: [190, 235],
        target: [235, 198],
      },
    ],
    caption:
      opts?.caption ??
      "Photoelectric effect: one photon ejects at most one electron; frequency sets $KE_{max}$, intensity sets the electron count.",
  });
}

/**
 * Electromagnetic wave: $\vec{E}$ oscillates in the page plane while
 * $\vec{B}$ points perpendicular to it (into/out of page, shown as crosses
 * and dots) and both are perpendicular to the propagation direction.
 */
export function apPEmWave(opts?: { caption?: string }): DiagramSpecInput {
  const ePts: Vec[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -6 + (12 * i) / 80;
    ePts.push([x, 1.5 + 0.9 * Math.sin(x * 1.5)]);
  }
  const els: GeoElement[] = [
    // propagation axis
    {
      t: "segment",
      from: [-6.6, -1.9],
      to: [6.6, -1.9],
      arrow: true,
    },
    // E-field wave (in the plane of the page)
    { t: "curve", points: ePts, smooth: true },
    // B-field markers along the axis: alternating cross (into page) and dot
    ...[-4.8, -3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6, 4.8].map((x, i) => {
      if (i % 2 === 0) {
        return [
          {
            t: "circle" as const,
            center: [x, -1.9] as Vec,
            r: 0.16,
            dashed: true,
          },
          {
            t: "segment" as const,
            from: [x - 0.1, -1.9 - 0.1] as Vec,
            to: [x + 0.1, -1.9 + 0.1] as Vec,
          },
          {
            t: "segment" as const,
            from: [x - 0.1, -1.9 + 0.1] as Vec,
            to: [x + 0.1, -1.9 - 0.1] as Vec,
          },
        ];
      }
      return [
        { t: "circle" as const, center: [x, -1.9] as Vec, r: 0.16 },
      ];
    }).flat(),
    // labels
    apLbl([5.4, 2.7], "$\\vec{E}$ (in page plane)"),
    apLbl([5.4, -2.7], "$\\vec{B}$ (out of / into page)"),
    apLbl([0, -3.0], "propagation $\\vec{k}$ — $\\vec{E} \\perp \\vec{B} \\perp \\vec{k}$"),
  ];
  return geo({
    view: { x: [-7, 7], y: [-3.6, 3.2] },
    elements: els,
    caption:
      opts?.caption ??
      "EM wave: mutually perpendicular $\\vec{E}$, $\\vec{B}$ and propagation; all EM waves travel at $c \\approx 3 \\times 10^8$ m/s in vacuum.",
  });
}

/**
 * Buoyancy: object partly submerged in fluid — weight $W$ down, upthrust
 * $F_b = \rho_{fluid}V_{disp}g$ up. Floats when $F_b \ge W$.
 */
export function apPBuoyancy(opts?: { caption?: string }): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 260,
    shapes: [
      // fluid body
      {
        t: "rect",
        x: 30,
        y: 120,
        w: 380,
        h: 110,
        fill: "#93c5fd",
        opacity: 0.7,
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // submerged object (trapezoid widening downward)
      {
        t: "path",
        d: "M 175 55 L 265 55 L 285 200 L 155 200 Z",
        fill: "url(#g-amber)",
        opacity: 0.95,
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      // weight arrow downward through centre
      {
        t: "line",
        x1: 220,
        y1: 100,
        x2: 220,
        y2: 195,
        stroke: "#dc2626",
        strokeWidth: 3,
      },
      { t: "path", d: "M 220 195 L 212 181 L 228 181 Z", fill: "#dc2626" },
      // upthrust arrow upward
      {
        t: "line",
        x1: 220,
        y1: 100,
        x2: 220,
        y2: 35,
        stroke: "#2563eb",
        strokeWidth: 3,
      },
      { t: "path", d: "M 220 35 L 212 49 L 228 49 Z", fill: "#2563eb" },
    ],
    labels: [
      { text: "weight $W = mg$", at: [252, 150], target: [226, 185] },
      { text: "upthrust $F_b = \\rho V g$", at: [252, 30], target: [226, 55] },
      {
        text: "waterline — displaced volume $V_{disp}$",
        at: [60, 105],
        target: [175, 118],
      },
      {
        text: "floats when $F_b \\ge W$",
        at: [330, 235],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Archimedes' principle: upthrust equals the weight of displaced fluid — the object floats when $F_b \\ge mg$.",
  });
}
