export * from "../cie-igcse-physics/figures.ts";

import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import {
  geo,
  labeledFigure,
  processFigure,
} from "../cie-igcse-physics/figures.ts";

/* ------------------------------------------------------------------ */
/* Edexcel GCSE Physics bespoke figures (edxPy11 prefix)              */
/* ------------------------------------------------------------------ */

/** Solenoid with uniform internal field lines and external return loops. */
export function edxPy11SolenoidFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const lines = [98, 112, 126].map((y) => ({
    t: "line" as const,
    x1: 122,
    y1: y,
    x2: 322,
    y2: y,
    stroke: "#1d4ed8",
    strokeWidth: 2,
  }));
  const arrows = [98, 112, 126].map((y) => ({
    t: "path" as const,
    d: `M 322 ${y} L 312 ${y - 5} L 312 ${y + 5} Z`,
    fill: "#1d4ed8",
  }));
  return labeledFigure({
    width: 460,
    height: 280,
    shapes: [
      {
        t: "rect",
        x: 110,
        y: 85,
        w: 220,
        h: 50,
        rx: 24,
        fill: "url(#g-blue)",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      ...lines,
      ...arrows,
      {
        t: "path",
        d: "M 110 85 Q 220 30 330 85",
        stroke: "#64748b",
        strokeWidth: 2,
        fill: "none",
      },
      {
        t: "path",
        d: "M 110 135 Q 220 190 330 135",
        stroke: "#64748b",
        strokeWidth: 2,
        fill: "none",
      },
    ],
    labels: [
      { text: "S pole", at: [350, 175], target: [322, 122] },
      { text: "N pole", at: [350, 45], target: [322, 98] },
      { text: "coil", at: [220, 215], target: [220, 138] },
      {
        text: "strong, uniform field inside",
        at: [220, 62],
        anchor: "middle",
      },
      {
        text: "field outside — like a bar magnet",
        at: [220, 240],
        anchor: "middle",
      },
    ],
    caption:
      opts?.caption ??
      "Field inside a solenoid is strong and uniform; outside it loops from N to S.",
  });
}

/** Satellite in circular orbit with labelled radius, velocity and gravity. */
export function edxPy11OrbitFigure(opts?: {
  rLabel?: string;
  vLabel?: string;
  gravityLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  return geo({
    view: { x: [-5, 5.5], y: [-4.5, 5] },
    elements: [
      { t: "circle", center: [0, 0], r: 0.85, label: "Sun / planet" },
      { t: "circle", center: [0, 0], r: 3.6, dashed: true },
      {
        t: "circle",
        center: [0, 3.6],
        r: 0.45,
        label: "satellite",
      },
      { t: "segment", from: [0, 0], to: [0, 3.6], dashed: true },
      {
        t: "label",
        at: [0.9, 1.8],
        text: opts?.rLabel ?? "$r$ — orbit radius",
        anchor: "middle",
      },
      { t: "segment", from: [0, 3.6], to: [1.9, 3.6], arrow: true },
      {
        t: "label",
        at: [1.0, 4.05],
        text: opts?.vLabel ?? "$v$ — orbital speed",
        anchor: "middle",
      },
      { t: "segment", from: [0, 3.75], to: [0, 1.3], arrow: true, dashed: true },
      {
        t: "label",
        at: [-1.0, 2.5],
        text: opts?.gravityLabel ?? "gravity pulls towards centre",
        anchor: "end",
      },
    ],
    caption:
      opts?.caption ??
      "Gravity supplies the centripetal force; $v = \\dfrac{2\\pi r}{T}$.",
  });
}

/** Emitted vs observed wavelength pair for red shift. */
export function edxPy11RedshiftFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 460,
    height: 260,
    shapes: [
      {
        t: "path",
        d: "M 30 55 q 15 -16 30 0 t 30 0 t 30 0 t 30 0 t 30 0",
        stroke: "#2563eb",
        strokeWidth: 2.5,
        fill: "none",
      },
      {
        t: "path",
        d: "M 30 150 q 30 -16 60 0 t 60 0 t 60 0",
        stroke: "#b45309",
        strokeWidth: 2.5,
        fill: "none",
      },
      {
        t: "line",
        x1: 380,
        y1: 40,
        x2: 430,
        y2: 40,
        stroke: "#64748b",
        strokeWidth: 2,
      },
      {
        t: "path",
        d: "M 430 40 L 418 34 L 418 46 Z",
        fill: "#64748b",
      },
    ],
    labels: [
      { text: "emitted light $\\lambda_0$ (from galaxy)", at: [40, 22], anchor: "start" },
      { text: "observed light — stretched to longer $\\lambda$", at: [40, 195], anchor: "start" },
      { text: "galaxy moving away $\\rightarrow$", at: [405, 18], anchor: "end" },
      { text: "$\\lambda_{\\text{obs}} > \\lambda_0$", at: [300, 225], anchor: "middle" },
    ],
    caption:
      opts?.caption ??
      "Spectral lines from a receding galaxy are shifted to longer (redder) wavelengths.",
  });
}

/** Sealed gas in a syringe — used for Boyle's-law style questions. */
export function edxPy11GasSyringeFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 460,
    height: 240,
    shapes: [
      {
        t: "rect",
        x: 60,
        y: 100,
        w: 300,
        h: 70,
        fill: "#eff6ff",
        stroke: "#334155",
        strokeWidth: 2.5,
      },
      {
        t: "rect",
        x: 250,
        y: 88,
        w: 16,
        h: 94,
        fill: "#cbd5e1",
        stroke: "#334155",
        strokeWidth: 2,
      },
      {
        t: "line",
        x1: 258,
        y1: 88,
        x2: 258,
        y2: 40,
        stroke: "#334155",
        strokeWidth: 4,
      },
      { t: "circle", cx: 258, cy: 30, r: 10, fill: "#fef3c7", stroke: "#334155", strokeWidth: 2 },
      { t: "line", x1: 360, y1: 135, x2: 410, y2: 135, stroke: "#334155", strokeWidth: 3 },
      { t: "line", x1: 360, y1: 135, x2: 360, y2: 150, stroke: "#334155", strokeWidth: 2 },
      ...[120, 150, 180, 210].map((x) => ({
        t: "circle" as const,
        cx: x + 20,
        cy: 122,
        r: 4,
        fill: "#93c5fd",
        stroke: "#1d4ed8",
        strokeWidth: 1,
      })),
      ...[120, 160, 200].map((x) => ({
        t: "circle" as const,
        cx: x + 20,
        cy: 148,
        r: 4,
        fill: "#93c5fd",
        stroke: "#1d4ed8",
        strokeWidth: 1,
      })),
    ],
    labels: [
      { text: "sealed gas (fixed mass)", at: [160, 110], anchor: "middle" },
      { text: "plunger — push to change $V$", at: [250, 205], anchor: "middle" },
      { text: "pressure gauge", at: [258, 8], anchor: "middle" },
      { text: "sealed end", at: [360, 175], anchor: "middle" },
    ],
    caption:
      opts?.caption ??
      "A fixed mass of gas trapped in a syringe — compress it to change pressure and volume.",
  });
}

/** Apparatus for measuring specific heat capacity. */
export function edxPy11ShcApparatusFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 300,
    shapes: [
      { t: "rect", x: 150, y: 200, w: 140, h: 14, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2 },
      { t: "rect", x: 150, y: 214, w: 140, h: 46, fill: "#eff6ff", stroke: "#334155", strokeWidth: 2 },
      { t: "rect", x: 170, y: 236, w: 100, h: 18, fill: "#bae6fd", stroke: "#0284c7", strokeWidth: 1.5 },
      { t: "rect", x: 185, y: 254, w: 70, h: 16, fill: "#fca5a5", stroke: "#b91c1c", strokeWidth: 1.5 },
      { t: "line", x1: 195, y1: 254, x2: 195, y2: 236, stroke: "#b91c1c", strokeWidth: 2 },
      { t: "line", x1: 240, y1: 254, x2: 240, y2: 236, stroke: "#b91c1c", strokeWidth: 2 },
      { t: "rect", x: 236, y: 40, w: 12, h: 180, fill: "#f8fafc", stroke: "#334155", strokeWidth: 2 },
      { t: "circle", cx: 242, cy: 236, r: 9, fill: "#f97316", stroke: "#334155", strokeWidth: 2 },
      { t: "rect", x: 140, y: 120, w: 160, h: 18, rx: 6, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2 },
      { t: "line", x1: 220, y1: 120, x2: 220, y2: 100, stroke: "#334155", strokeWidth: 2 },
    ],
    labels: [
      { text: "insulation / lid", at: [220, 105], anchor: "middle" },
      { text: "thermometer", at: [290, 120], target: [248, 130] },
      { text: "immersion heater $P = VI$", at: [110, 262], target: [200, 258] },
      { text: "water / block", at: [330, 240], target: [230, 246] },
    ],
    caption:
      opts?.caption ??
      "Heat the sample with a known power for a measured time, then use $c = \\dfrac{Pt}{m\\Delta T}$.",
  });
}

/** UK-style 3-pin plug with fuse. */
export function edxPy11DomesticPlugFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 360,
    height: 300,
    shapes: [
      { t: "rect", x: 110, y: 80, w: 140, h: 150, rx: 14, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 2.5 },
      { t: "rect", x: 150, y: 130, w: 60, h: 20, rx: 4, fill: "#fef3c7", stroke: "#b45309", strokeWidth: 2 },
      { t: "rect", x: 138, y: 230, w: 14, h: 44, fill: "#b45309", stroke: "#7c2d12", strokeWidth: 1.5 },
      { t: "rect", x: 180, y: 230, w: 14, h: 44, fill: "#1d4ed8", stroke: "#1e3a8a", strokeWidth: 1.5 },
      { t: "rect", x: 222, y: 230, w: 14, h: 44, fill: "#16a34a", stroke: "#14532d", strokeWidth: 1.5 },
      { t: "line", x1: 138, y1: 200, x2: 236, y2: 200, stroke: "#334155", strokeWidth: 1.5 },
    ],
    labels: [
      { text: "fuse", at: [250, 142], target: [212, 140] },
      { text: "live (brown)", at: [70, 268], target: [145, 262] },
      { text: "neutral (blue)", at: [145, 292], anchor: "middle" },
      { text: "earth (green/yellow)", at: [292, 268], target: [229, 262] },
      { text: "cable grip", at: [180, 215], target: [180, 205] },
    ],
    caption:
      opts?.caption ??
      "The fuse melts if the current exceeds its rating; the earth wire carries fault current safely to ground.",
  });
}

/** Motor lifting a mass via a pulley — efficiency experiment. */
export function edxPy11MotorLiftFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 420,
    height: 300,
    shapes: [
      { t: "rect", x: 40, y: 110, w: 100, h: 80, rx: 8, fill: "url(#g-blue)", stroke: "#334155", strokeWidth: 2.5 },
      { t: "circle", cx: 300, cy: 55, r: 24, fill: "#f8fafc", stroke: "#334155", strokeWidth: 2.5 },
      { t: "circle", cx: 300, cy: 55, r: 6, fill: "#334155" },
      { t: "line", x1: 300, y1: 79, x2: 300, y2: 215, stroke: "#334155", strokeWidth: 2 },
      { t: "rect", x: 272, y: 215, w: 56, h: 55, fill: "url(#g-amber)", stroke: "#334155", strokeWidth: 2.5 },
      { t: "line", x1: 60, y1: 150, x2: 300, y2: 55, stroke: "#64748b", strokeWidth: 2, dashed: true },
      { t: "line", x1: 72, y1: 160, x2: 288, y2: 65, stroke: "#64748b", strokeWidth: 2, dashed: true },
      { t: "line", x1: 335, y1: 215, x2: 335, y2: 120, stroke: "#16a34a", strokeWidth: 2.5 },
      { t: "path", d: "M 335 120 L 328 136 L 342 136 Z", fill: "#16a34a" },
    ],
    labels: [
      { text: "motor — input $VIt$", at: [90, 155], anchor: "middle" },
      { text: "pulley", at: [345, 55], target: [324, 55] },
      { text: "mass $m$ lifted through $h$", at: [310, 250], anchor: "start" },
      { text: "useful output $mgh$", at: [345, 95], anchor: "middle" },
    ],
    caption:
      opts?.caption ??
      "Efficiency $= \\dfrac{\\text{useful energy out } mgh}{\\text{electrical energy in } VIt} \\times 100\\%$.",
  });
}

/** Bohr-style atom with labelled nucleus, electrons and orbits. */
export function edxPy11AtomFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  return labeledFigure({
    width: 440,
    height: 300,
    shapes: [
      { t: "ellipse", cx: 220, cy: 150, rx: 105, ry: 42, fill: "none", stroke: "#64748b", strokeWidth: 1.5 },
      { t: "ellipse", cx: 220, cy: 150, rx: 105, ry: 42, rotate: 60, fill: "none", stroke: "#64748b", strokeWidth: 1.5 },
      { t: "ellipse", cx: 220, cy: 150, rx: 105, ry: 42, rotate: -60, fill: "none", stroke: "#64748b", strokeWidth: 1.5 },
      { t: "circle", cx: 220, cy: 150, r: 32, fill: "url(#g-rose)", stroke: "#334155", strokeWidth: 2.5 },
      { t: "circle", cx: 325, cy: 150, r: 8, fill: "url(#g-blue)", stroke: "#1e3a8a", strokeWidth: 2 },
      { t: "circle", cx: 184, cy: 92, r: 8, fill: "url(#g-blue)", stroke: "#1e3a8a", strokeWidth: 2 },
      { t: "circle", cx: 168, cy: 215, r: 8, fill: "url(#g-blue)", stroke: "#1e3a8a", strokeWidth: 2 },
    ],
    labels: [
      { text: "nucleus — protons $+$ neutrons", at: [220, 150], anchor: "middle" },
      { text: "electron $e^-$", at: [325, 172], target: [325, 158] },
      { text: "electron orbits", at: [350, 95], target: [300, 128] },
      { text: "protons $p^+$", at: [200, 190], target: [205, 168] },
      { text: "neutrons $n^0$", at: [245, 195], target: [238, 168] },
    ],
    caption:
      opts?.caption ??
      "An atom: a nucleus of protons and neutrons surrounded by electrons in shells.",
  });
}

/** Stage diagram of a star's life cycle. */
export function edxPy11StarLifeFigure(opts?: {
  massive?: boolean;
  caption?: string;
}): DiagramSpecInput {
  if (opts?.massive) {
    return processFigure(
      [
        { icon: "map", title: "Nebula", subtitle: "gas + dust cloud" },
        { icon: "zap", title: "Protostar", subtitle: "gravitational collapse" },
        { icon: "zap", title: "Main sequence", subtitle: "hydrogen fusion" },
        { icon: "thermometer", title: "Red supergiant", subtitle: "fuel exhausted" },
        { icon: "x-circle", title: "Supernova", subtitle: "catastrophic explosion" },
        { icon: "circle-dot", title: "Neutron star / black hole", subtitle: "tiny, extremely dense" },
      ],
      {
        caption:
          opts.caption ??
          "A massive star: nebula $\\rightarrow$ protostar $\\rightarrow$ main sequence $\\rightarrow$ red supergiant $\\rightarrow$ supernova $\\rightarrow$ neutron star / black hole.",
      },
    );
  }
  return processFigure(
    [
      { icon: "map", title: "Nebula", subtitle: "gas + dust cloud" },
      { icon: "zap", title: "Protostar", subtitle: "gravitational collapse" },
      { icon: "zap", title: "Main sequence", subtitle: "hydrogen fusion" },
      { icon: "thermometer", title: "Red giant", subtitle: "outer layers expand" },
      { icon: "clock", title: "White dwarf", subtitle: "hot, fading core" },
    ],
    {
      caption:
        opts.caption ??
        "A Sun-like star: nebula $\\rightarrow$ protostar $\\rightarrow$ main sequence $\\rightarrow$ red giant $\\rightarrow$ white dwarf.",
    },
  );
}
