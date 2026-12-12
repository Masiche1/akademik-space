import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import {
  dataGraph,
  graphFigure,
  labeledFigure,
  processFigure,
} from "../cie-ls-science/figures.ts";

/**
 * Shared figure factories for Cambridge Lower Secondary Science (0893).
 * Younger-year (MYP 1-3) courses reuse this set unchanged.
 */
export * from "../cie-ls-science/figures.ts";

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type Shape = LabeledSpec["shapes"][number];
type FigureLabel = LabeledSpec["labels"][number];

// ---------------------------------------------------------------------------
// MYP Sciences helpers — younger-year friendly diagrams
// ---------------------------------------------------------------------------

/** Transverse wave: one sine-like curve with equilibrium line. */
export function mypSciWave(opts: {
  cycles?: number;
  amp?: number;
  wavelengthLabel?: string;
  caption?: string;
} = {}): DiagramSpecInput {
  const W = 340;
  const H = 170;
  const cycles = opts.cycles ?? 2;
  const amp = opts.amp ?? 42;
  const cy = 92;
  const x0 = 14;
  const x1 = W - 14;
  const n = 72;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const y = cy - amp * Math.sin((i / n) * cycles * 2 * Math.PI);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const shapes: Shape[] = [
    {
      t: "line",
      x1: x0,
      y1: cy,
      x2: x1,
      y2: cy,
      stroke: "#94a3b8",
      strokeWidth: 1,
      dashed: true,
    },
    { t: "path", d, stroke: "#2563eb", strokeWidth: 2.5, fill: "none" },
  ];
  const labels: FigureLabel[] = [
    {
      text: "equilibrium",
      at: [W - 16, cy - 10],
      target: [W - 60, cy],
      anchor: "end",
    },
    {
      text: "crest",
      at: [x0 + 34, cy - amp - 16],
      target: [x0 + 42, cy - amp + 4],
      anchor: "start",
    },
    {
      text: "trough",
      at: [x0 + 78, cy + amp + 18],
      target: [x0 + 85, cy + amp - 4],
      anchor: "start",
    },
  ];
  if (opts.wavelengthLabel) {
    labels.push({
      text: opts.wavelengthLabel,
      at: [x0 + (x1 - x0) / cycles / 2, cy + amp + 34],
      target: [x0 + (x1 - x0) / cycles / 2, cy + amp - 2],
      anchor: "middle",
    });
  }
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts.caption ??
      "A transverse wave — the particles vibrate at right angles to the direction of travel.",
  });
}

/** Two waves side by side for comparing pitch (frequency) or loudness (amplitude). */
export function mypSciWaveCompare(
  kind: "pitch" | "loudness",
  opts?: { caption?: string },
): DiagramSpecInput {
  const W = 340;
  const H = 220;
  const wave = (cy: number, cycles: number, amp: number): string => {
    const x0 = 14;
    const x1 = W - 14;
    const n = 72;
    let d = "";
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      const y = cy - amp * Math.sin((i / n) * cycles * 2 * Math.PI);
      d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  };
  const shapes: Shape[] = [
    { t: "path", d: wave(62, 2, 34), stroke: "#2563eb", strokeWidth: 2.5, fill: "none" },
    { t: "path", d: wave(168, kind === "pitch" ? 4 : 2, kind === "loudness" ? 12 : 34), stroke: "#dc2626", strokeWidth: 2.5, fill: "none" },
  ];
  const labels: FigureLabel[] =
    kind === "pitch"
      ? [
          { text: "low pitch", at: [30, 30], target: [60, 50], anchor: "start" },
          { text: "high pitch", at: [30, 140], target: [60, 150], anchor: "start" },
        ]
      : [
          { text: "quiet", at: [30, 30], target: [60, 50], anchor: "start" },
          { text: "loud", at: [30, 140], target: [60, 150], anchor: "start" },
        ];
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      (kind === "pitch"
        ? "Higher pitch = higher frequency = more waves per second."
        : "Louder sound = larger amplitude = bigger vibrations."),
  });
}

/** Echo: a person claps, sound travels to a wall and returns. */
export function mypSciEcho(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Ground.
    { t: "line", x1: 20, y1: 190, x2: 320, y2: 190, stroke: "#64748b", strokeWidth: 2 },
    // Person: head + body.
    { t: "circle", cx: 60, cy: 120, r: 14, fill: "url(#g-blue)", opacity: 0.8 },
    { t: "rect", x: 48, y: 136, w: 24, h: 46, rx: 8, fill: "url(#g-blue)", opacity: 0.8 },
    // Wall.
    { t: "rect", x: 290, y: 40, w: 18, h: 150, rx: 3, fill: "url(#g-slate)", stroke: "#475569" },
    // Outgoing and returning sound paths (arcs).
    {
      t: "path",
      d: "M84 118 Q 190 40 288 96",
      stroke: "#2563eb",
      strokeWidth: 2,
      fill: "none",
      opacity: 0.8,
    },
    {
      t: "path",
      d: "M288 112 Q 190 190 84 138",
      stroke: "#dc2626",
      strokeWidth: 2,
      fill: "none",
      opacity: 0.8,
    },
  ];
  const labels: FigureLabel[] = [
    { text: "clap", at: [40, 70], target: [62, 106], anchor: "start" },
    { text: "sound travels to wall", at: [160, 34], target: [185, 62], anchor: "middle" },
    { text: "echo returns", at: [180, 200], target: [200, 172], anchor: "middle" },
    { text: "wall", at: [326, 110], target: [306, 110], anchor: "start" },
    { text: "distance = 2d", at: [60, 215], target: [60, 192], anchor: "middle" },
  ];
  return labeledFigure({
    width: 340,
    height: 230,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "An echo is reflected sound — the sound travels to the wall and back, so the distance is twice the distance to the wall.",
  });
}

/** Solar system: sun at centre, labelled planet orbits. */
export function mypSciSolarSystem(
  planets: {
    name: string;
    orbit: number;
    r?: number;
    angleDeg?: number;
    color?: string;
  }[],
  opts?: { caption?: string },
): DiagramSpecInput {
  const cx = 170;
  const cy = 170;
  const shapes: Shape[] = [
    { t: "circle", cx, cy, r: 20, fill: "url(#g-amber)", stroke: "#d97706", strokeWidth: 2 },
  ];
  const labels: FigureLabel[] = [
    { text: "Sun", at: [cx + 30, cy - 6], target: [cx + 14, cy - 4], anchor: "start" },
  ];
  const n = planets.length;
  planets.forEach((p, i) => {
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: p.orbit,
      fill: "none",
      stroke: "#cbd5e1",
      strokeWidth: 1.5,
    });
    const ang = ((p.angleDeg ?? (360 / n) * i) * Math.PI) / 180;
    const px = cx + p.orbit * Math.cos(ang);
    const py = cy + p.orbit * Math.sin(ang);
    shapes.push({
      t: "circle",
      cx: px,
      cy: py,
      r: p.r ?? 9,
      fill: p.color ?? "url(#g-blue)",
      stroke: "#334155",
      strokeWidth: 1,
    });
    labels.push({
      text: p.name,
      at: [px + 14, py - 8],
      target: [px + p.r! - 2 || px + 7, py - 4],
      anchor: "start",
    });
  });
  return labeledFigure({
    width: 340,
    height: 340,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "The Sun is at the centre; planets orbit it. The planets do not all orbit at the same distance.",
  });
}

/** Earth on its orbit with tilted axis at the four season positions. */
export function mypSciSeasons(opts?: { caption?: string }): DiagramSpecInput {
  const cx = 170;
  const cy = 150;
  const shapes: Shape[] = [
    // Orbit ellipse.
    { t: "ellipse", cx, cy, rx: 140, ry: 60, fill: "none", stroke: "#94a3b8", strokeWidth: 1.5 },
    // Sun at centre.
    { t: "circle", cx, cy, r: 16, fill: "url(#g-amber)", stroke: "#d97706" },
  ];
  const labels: FigureLabel[] = [
    { text: "Sun", at: [cx + 24, cy + 4], target: [cx + 12, cy], anchor: "start" },
  ];
  const spots: { x: number; y: number; name: string }[] = [
    { x: cx + 140, y: cy, name: "December solstice" },
    { x: cx, y: cy - 60, name: "March equinox" },
    { x: cx - 140, y: cy, name: "June solstice" },
    { x: cx, y: cy + 60, name: "September equinox" },
  ];
  for (const s of spots) {
    // Earth + tilted axis (axis tilted ~20 degrees, same direction at each position).
    shapes.push({ t: "circle", cx: s.x, cy: s.y, r: 8, fill: "url(#g-blue)", stroke: "#1d4ed8" });
    const tilt = 0.35;
    shapes.push({
      t: "line",
      x1: s.x - 7 * Math.cos(tilt),
      y1: s.y - 7 * Math.sin(tilt) - 4,
      x2: s.x + 7 * Math.cos(tilt),
      y2: s.y + 7 * Math.sin(tilt) + 4,
      stroke: "#475569",
      strokeWidth: 1.5,
    });
    labels.push({ text: s.name, at: [s.x, s.y + (s.y < cy ? -18 : 22)], target: [s.x, s.y + (s.y < cy ? -9 : 9)], anchor: "middle" });
  }
  labels.push({
    text: "Earth's axis stays tilted the same way all year",
    at: [30, 30],
    target: [cx - 140, cy - 30],
    anchor: "start",
  });
  return labeledFigure({
    width: 340,
    height: 320,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Seasons are caused by Earth's tilted axis — each hemisphere gets more direct sunlight at different times of year.",
  });
}

/** Moon phases row: new, first quarter, full, last quarter. */
export function mypSciMoonPhases(opts?: { caption?: string }): DiagramSpecInput {
  const cy = 80;
  const r = 30;
  const xs = [60, 160, 260, 360];
  const names = ["new moon", "first quarter", "full moon", "last quarter"];
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  xs.forEach((cx, i) => {
    // Dark base disc.
    shapes.push({
      t: "circle",
      cx,
      cy,
      r,
      fill: "#334155",
      stroke: "#1e293b",
      strokeWidth: 1.5,
    });
    // Lit portion (light comes from the left in this diagram).
    if (i === 1) {
      // Right half lit.
      shapes.push({
        t: "path",
        d: `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} Z`,
        fill: "#f1f5f9",
      });
    } else if (i === 2) {
      shapes.push({ t: "circle", cx, cy, r, fill: "#f1f5f9" });
    } else if (i === 3) {
      // Left half lit.
      shapes.push({
        t: "path",
        d: `M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} Z`,
        fill: "#f1f5f9",
      });
    }
    labels.push({ text: names[i], at: [cx, cy + r + 22], target: [cx, cy + r + 2], anchor: "middle" });
  });
  labels.push({ text: "sunlight", at: [14, 24], target: [14, 60], anchor: "start" });
  shapes.push({ t: "line", x1: 14, y1: 60, x2: 14, y2: 24, stroke: "#f59e0b", strokeWidth: 2 });
  return labeledFigure({
    width: 420,
    height: 150,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "We see different phases because we see different amounts of the Moon's sunlit half as it orbits Earth.",
  });
}

/** Eclipse diagram: solar (Moon between Sun and Earth) or lunar (Earth's shadow on Moon). */
export function mypSciEclipse(
  kind: "solar" | "lunar",
  opts?: { caption?: string },
): DiagramSpecInput {
  if (kind === "solar") {
    const shapes: Shape[] = [
      { t: "circle", cx: 55, cy: 110, r: 30, fill: "url(#g-amber)", stroke: "#d97706" },
      { t: "circle", cx: 175, cy: 110, r: 13, fill: "#475569", stroke: "#334155" },
      { t: "circle", cx: 290, cy: 110, r: 17, fill: "url(#g-blue)", stroke: "#1d4ed8" },
      { t: "line", x1: 20, y1: 110, x2: 325, y2: 110, stroke: "#94a3b8", strokeWidth: 1, dashed: true },
    ];
    const labels: FigureLabel[] = [
      { text: "Sun", at: [55, 30], target: [55, 78], anchor: "middle" },
      { text: "Moon", at: [175, 78], target: [175, 96], anchor: "middle" },
      { text: "Earth", at: [290, 30], target: [290, 90], anchor: "middle" },
      { text: "Moon blocks sunlight to part of Earth", at: [170, 175], target: [170, 130], anchor: "middle" },
    ];
    return labeledFigure({
      width: 340,
      height: 200,
      shapes,
      labels,
      caption: opts?.caption ?? "Solar eclipse: the Moon passes between the Sun and Earth.",
    });
  }
  const shapes: Shape[] = [
    { t: "circle", cx: 70, cy: 110, r: 26, fill: "url(#g-amber)", stroke: "#d97706" },
    { t: "circle", cx: 190, cy: 110, r: 24, fill: "url(#g-blue)", stroke: "#1d4ed8" },
    // Earth's shadow cone.
    {
      t: "path",
      d: "M210 92 L320 70 L320 150 L210 128 Z",
      fill: "#1e293b",
      opacity: 0.35,
    },
    { t: "circle", cx: 268, cy: 110, r: 12, fill: "#b91c1c", stroke: "#7f1d1d" },
    { t: "line", x1: 30, y1: 110, x2: 330, y2: 110, stroke: "#94a3b8", strokeWidth: 1, dashed: true },
  ];
  const labels: FigureLabel[] = [
    { text: "Sun", at: [40, 60], target: [52, 92], anchor: "start" },
    { text: "Earth", at: [150, 40], target: [178, 92], anchor: "middle" },
    { text: "Moon in Earth's shadow", at: [268, 160], target: [268, 124], anchor: "middle" },
    { text: "Earth's shadow", at: [310, 175], target: [300, 142], anchor: "end" },
  ];
  return labeledFigure({
    width: 340,
    height: 200,
    shapes,
    labels,
    caption: opts?.caption ?? "Lunar eclipse: Earth passes between the Sun and the Moon, and Earth's shadow falls on the Moon.",
  });
}

/** Gravity keeping the Moon in orbit around Earth. */
export function mypSciGravityOrbit(opts?: { caption?: string }): DiagramSpecInput {
  const cx = 170;
  const cy = 120;
  const shapes: Shape[] = [
    { t: "ellipse", cx, cy, rx: 130, ry: 80, fill: "none", stroke: "#94a3b8", strokeWidth: 1.5 },
    { t: "circle", cx, cy, r: 20, fill: "url(#g-blue)", stroke: "#1d4ed8" },
    { t: "circle", cx: cx + 130, cy, r: 9, fill: "#cbd5e1", stroke: "#64748b" },
    // Direction-of-motion tangent at the moon's position.
    { t: "line", x1: cx + 118, y1: cy - 14, x2: cx + 138, y2: cy - 20, stroke: "#2563eb", strokeWidth: 2 },
    // Gravity direction (towards Earth).
    { t: "line", x1: cx + 140, y1: cy, x2: cx + 26, y2: cy, stroke: "#dc2626", strokeWidth: 2, dashed: true },
  ];
  const labels: FigureLabel[] = [
    { text: "Earth", at: [cx, cy + 34], target: [cx, cy + 18], anchor: "middle" },
    { text: "Moon", at: [cx + 160, cy - 12], target: [cx + 138, cy - 4], anchor: "start" },
    { text: "gravity pulls Moon towards Earth", at: [cx + 60, cy + 105], target: [cx + 90, cy + 55], anchor: "middle" },
    { text: "Moon's forward motion keeps it in orbit", at: [cx - 20, cy - 105], target: [cx + 120, cy - 60], anchor: "middle" },
  ];
  return labeledFigure({
    width: 340,
    height: 250,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Gravity pulls the Moon towards Earth while the Moon's motion carries it forwards — together this keeps it in orbit.",
  });
}

/** pH scale strip 0-14. */
export function mypSciPH(opts?: { caption?: string }): DiagramSpecInput {
  const colors = [
    "#dc2626", "#ef4444", "#f87171", "#fb923c", "#fdba74",
    "#facc15", "#fde047", "#a3e635", "#4ade80", "#34d399",
    "#2dd4bf", "#38bdf8", "#60a5fa", "#818cf8", "#a78bfa",
  ];
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  for (let i = 0; i <= 14; i++) {
    shapes.push({
      t: "rect",
      x: 12 + i * 22,
      y: 60,
      w: 22,
      h: 56,
      fill: colors[i],
      stroke: "#ffffff",
      strokeWidth: 1,
    });
    if (i % 2 === 0 || i === 7 || i === 14) {
      labels.push({
        text: String(i),
        at: [12 + i * 22 + 11, 132],
        target: [12 + i * 22 + 11, 118],
        anchor: "middle",
      });
    }
  }
  labels.push(
    { text: "acidic", at: [40, 40], target: [40, 56], anchor: "start" },
    { text: "neutral", at: [163, 40], target: [163, 56], anchor: "middle" },
    { text: "alkaline", at: [286, 40], target: [286, 56], anchor: "end" },
  );
  return labeledFigure({
    width: 340,
    height: 150,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "The pH scale runs from 0 (strong acid) through 7 (neutral) to 14 (strong alkali). Each step is a tenfold change.",
  });
}

/** Heating curve: temperature vs time with melting and boiling plateaus. */
export function mypSciHeatingCurve(opts?: { caption?: string }): DiagramSpecInput {
  return graphFigure({
    x: [0, 16],
    y: [-10, 110],
    series: [
      {
        kind: "points",
        points: [
          [0, -5], [2, 0], [4, 0], [6, 0],
          [8, 55], [10, 100], [12, 100], [14, 100],
        ],
        label: "temperature ($^\\circ$C)",
      },
    ],
    points: [
      { at: [4, 0], label: "melting point" },
      { at: [12, 100], label: "boiling point" },
    ],
    caption:
      opts?.caption ??
      "Heating curve — flat sections are changes of state: energy goes into breaking bonds, not raising temperature.",
  });
}

/** Circuit diagram: series (one path) or parallel (two branches). */
export function mypSciCircuit(
  kind: "series" | "parallel",
  opts?: { caption?: string },
): DiagramSpecInput {
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    shapes.push({ t: "line", x1, y1, x2, y2, stroke: "#334155", strokeWidth: 3 });
  const resistor = (cx: number, cy: number, vertical = false) => {
    shapes.push(
      vertical
        ? { t: "rect", x: cx - 9, y: cy - 22, w: 18, h: 44, rx: 3, fill: "#fef3c7", stroke: "#b45309", strokeWidth: 2 }
        : { t: "rect", x: cx - 22, y: cy - 9, w: 44, h: 18, rx: 3, fill: "#fef3c7", stroke: "#b45309", strokeWidth: 2 },
    );
  };
  const battery = (x: number, yTop: number, yBot: number) => {
    // Long thin plate + short thick plate across a vertical wire at x.
    shapes.push({ t: "line", x1: x - 12, y1: yTop + 8, x2: x + 12, y2: yTop + 8, stroke: "#334155", strokeWidth: 2 });
    shapes.push({ t: "line", x1: x - 6, y1: yBot - 8, x2: x + 6, y2: yBot - 8, stroke: "#334155", strokeWidth: 5 });
    labels.push({ text: "battery", at: [x - 20, (yTop + yBot) / 2], target: [x - 8, (yTop + yBot) / 2], anchor: "end" });
  };

  if (kind === "series") {
    // Rectangle loop: top y=50, bottom y=160, left x=40, right x=280.
    wire(40, 50, 280, 50);
    wire(280, 50, 280, 160);
    wire(280, 160, 40, 160);
    wire(40, 50, 40, 118);
    battery(40, 120, 142);
    wire(40, 150, 40, 160);
    resistor(120, 50);
    resistor(220, 50);
    labels.push(
      { text: "R1", at: [120, 28], target: [120, 40], anchor: "middle" },
      { text: "R2", at: [220, 28], target: [220, 40], anchor: "middle" },
      { text: "same current everywhere", at: [280, 200], target: [280, 170], anchor: "end" },
    );
  } else {
    // Two rails + two branches.
    wire(40, 50, 40, 160);   // left rail
    wire(280, 50, 280, 160); // right rail
    wire(40, 50, 280, 50);   // top branch
    wire(40, 105, 280, 105); // middle branch
    resistor(160, 50);
    resistor(160, 105);
    wire(40, 160, 40, 118);
    battery(40, 120, 142);
    wire(40, 150, 40, 160);
    labels.push(
      { text: "R1", at: [160, 28], target: [160, 40], anchor: "middle" },
      { text: "R2", at: [160, 82], target: [160, 94], anchor: "middle" },
      { text: "each branch gets full pd", at: [290, 200], target: [285, 130], anchor: "start" },
    );
  }
  return labeledFigure({
    width: 320,
    height: 215,
    shapes,
    labels,
    caption:
      opts?.caption ??
      (kind === "series"
        ? "Series circuit — one path; the same current flows through every component."
        : "Parallel circuit — branches share the supply; each branch gets the full potential difference."),
  });
}

/** Light ray: reflection off a mirror or refraction into glass. */
export function mypSciLightRay(
  kind: "reflection" | "refraction",
  opts?: { caption?: string },
): DiagramSpecInput {
  if (kind === "reflection") {
    const shapes: Shape[] = [
      { t: "line", x1: 30, y1: 150, x2: 310, y2: 150, stroke: "#475569", strokeWidth: 4 },
      { t: "line", x1: 60, y1: 50, x2: 170, y2: 150, stroke: "#f59e0b", strokeWidth: 2.5 },
      { t: "line", x1: 170, y1: 150, x2: 280, y2: 50, stroke: "#f59e0b", strokeWidth: 2.5 },
      { t: "line", x1: 170, y1: 150, x2: 170, y2: 60, stroke: "#94a3b8", strokeWidth: 1.5, dashed: true },
      // angle arcs
      { t: "path", d: "M140 122 A42 42 0 0 0 118 150", stroke: "#2563eb", strokeWidth: 1.5, fill: "none" },
      { t: "path", d: "M200 122 A42 42 0 0 1 222 150", stroke: "#dc2626", strokeWidth: 1.5, fill: "none" },
    ];
    const labels: FigureLabel[] = [
      { text: "incident ray", at: [40, 40], target: [80, 62], anchor: "start" },
      { text: "reflected ray", at: [290, 40], target: [262, 62], anchor: "end" },
      { text: "normal", at: [182, 70], target: [170, 105], anchor: "start" },
      { text: "mirror", at: [310, 172], target: [290, 152], anchor: "end" },
      { text: "angle i", at: [96, 118], target: [126, 138], anchor: "start" },
      { text: "angle r", at: [252, 118], target: [216, 138], anchor: "end" },
    ];
    return labeledFigure({
      width: 340,
      height: 190,
      shapes,
      labels,
      caption: opts?.caption ?? "Reflection: angle of incidence equals angle of reflection, both measured from the normal.",
    });
  }
  const shapes: Shape[] = [
    // Air region label area and glass block.
    { t: "rect", x: 30, y: 110, w: 280, h: 80, fill: "url(#g-cyan)", opacity: 0.3, stroke: "#0891b2" },
    { t: "line", x1: 30, y1: 110, x2: 310, y2: 110, stroke: "#475569", strokeWidth: 2.5 },
    { t: "line", x1: 60, y1: 40, x2: 170, y2: 110, stroke: "#f59e0b", strokeWidth: 2.5 },
    { t: "line", x1: 170, y1: 110, x2: 235, y2: 175, stroke: "#f59e0b", strokeWidth: 2.5 },
    { t: "line", x1: 170, y1: 110, x2: 170, y2: 45, stroke: "#94a3b8", strokeWidth: 1.5, dashed: true },
  ];
  const labels: FigureLabel[] = [
    { text: "air", at: [44, 60], target: [90, 70], anchor: "start" },
    { text: "glass", at: [44, 180], target: [90, 165], anchor: "start" },
    { text: "normal", at: [182, 70], target: [170, 100], anchor: "start" },
    { text: "ray bends towards normal", at: [255, 160], target: [215, 148], anchor: "start" },
  ];
  return labeledFigure({
    width: 340,
    height: 200,
    shapes,
    labels,
    caption: opts?.caption ?? "Refraction: light slows down in glass and bends towards the normal.",
  });
}

/** Bar magnet with field lines, or a simple electromagnet. */
export function mypSciMagnet(
  kind: "bar" | "electromagnet",
  opts?: { caption?: string },
): DiagramSpecInput {
  if (kind === "bar") {
    const shapes: Shape[] = [
      // Field lines (ellipses around the magnet).
      { t: "ellipse", cx: 160, cy: 95, rx: 120, ry: 34, fill: "none", stroke: "#94a3b8", strokeWidth: 1.5 },
      { t: "ellipse", cx: 160, cy: 95, rx: 145, ry: 48, fill: "none", stroke: "#cbd5e1", strokeWidth: 1.5 },
      { t: "ellipse", cx: 160, cy: 95, rx: 168, ry: 62, fill: "none", stroke: "#e2e8f0", strokeWidth: 1.5 },
      // Magnet: S (blue) left, N (red) right.
      { t: "rect", x: 70, y: 75, w: 80, h: 40, rx: 4, fill: "#3b82f6", stroke: "#1d4ed8" },
      { t: "rect", x: 150, y: 75, w: 80, h: 40, rx: 4, fill: "#ef4444", stroke: "#b91c1c" },
      { t: "line", x1: 150, y1: 75, x2: 150, y2: 115, stroke: "#334155", strokeWidth: 2 },
    ];
    const labels: FigureLabel[] = [
      { text: "S pole", at: [110, 55], target: [110, 72], anchor: "middle" },
      { text: "N pole", at: [190, 55], target: [190, 72], anchor: "middle" },
      { text: "field lines", at: [320, 40], target: [290, 55], anchor: "end" },
    ];
    return labeledFigure({
      width: 340,
      height: 160,
      shapes,
      labels,
      caption: opts?.caption ?? "A bar magnet: field lines loop from the north pole to the south pole outside the magnet.",
    });
  }
  // Electromagnet: iron core with coil turns and a cell.
  const shapes: Shape[] = [
    // Core.
    { t: "rect", x: 80, y: 95, w: 160, h: 34, rx: 4, fill: "#94a3b8", stroke: "#475569" },
    // Coil turns (vertical ellipses along the core).
    ...[105, 125, 145, 165, 185, 205].map((x) => ({
      t: "ellipse" as const,
      cx: x,
      cy: 112,
      rx: 9,
      ry: 42,
      fill: "none",
      stroke: "#f59e0b",
      strokeWidth: 2.5,
    })),
    // Cell symbol + wires.
    { t: "rect", x: 30, y: 100, w: 26, h: 20, rx: 3, fill: "#fef9c3", stroke: "#a16207" },
    { t: "line", x1: 56, y1: 110, x2: 105, y2: 110, stroke: "#334155", strokeWidth: 2 },
    { t: "line", x1: 205, y1: 110, x2: 250, y2: 110, stroke: "#334155", strokeWidth: 2 },
    { t: "line", x1: 250, y1: 110, x2: 250, y2: 160, stroke: "#334155", strokeWidth: 2 },
    { t: "line", x1: 250, y1: 160, x2: 80, y2: 160, stroke: "#334155", strokeWidth: 2 },
    { t: "line", x1: 80, y1: 160, x2: 80, y2: 129, stroke: "#334155", strokeWidth: 2 },
    { t: "line", x1: 56, y1: 160, x2: 80, y2: 160, stroke: "#334155", strokeWidth: 2 },
    { t: "line", x1: 56, y1: 120, x2: 56, y2: 160, stroke: "#334155", strokeWidth: 2 },
  ];
  const labels: FigureLabel[] = [
    { text: "cell", at: [20, 95], target: [44, 104], anchor: "start" },
    { text: "coil of insulated wire", at: [290, 70], target: [195, 78], anchor: "start" },
    { text: "iron core", at: [290, 130], target: [225, 116], anchor: "start" },
    { text: "current", at: [120, 185], target: [140, 158], anchor: "middle" },
  ];
  return labeledFigure({
    width: 320,
    height: 210,
    shapes,
    labels,
    caption: opts?.caption ?? "An electromagnet: current in the coil magnetises the iron core — it is magnetic only while the current flows.",
  });
}

/** Enzyme activity vs temperature curve. */
export function mypSciEnzymeCurve(opts?: { caption?: string }): DiagramSpecInput {
  return dataGraph(
    [
      [5, 5], [15, 25], [25, 55], [35, 90], [40, 100],
      [45, 90], [50, 60], [55, 30], [60, 15], [70, 8],
    ],
    {
      x: [0, 75],
      y: [0, 115],
      label: "amylase activity",
      caption:
        opts?.caption ??
        "Enzyme activity rises to an optimum near body temperature, then falls as the enzyme denatures.",
    },
  );
}

/** Light microscope (simplified side view). */
export function mypSciMicroscope(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Eyepiece + body tube.
    { t: "rect", x: 135, y: 12, w: 30, h: 26, rx: 4, fill: "url(#g-slate)", stroke: "#334155" },
    { t: "rect", x: 118, y: 38, w: 64, h: 88, rx: 6, fill: "none", stroke: "#334155", strokeWidth: 2.5 },
    // Objective lens.
    { t: "rect", x: 138, y: 126, w: 24, h: 30, rx: 4, fill: "url(#g-cyan)", opacity: 0.6, stroke: "#0e7490" },
    // Stage + slide.
    { t: "rect", x: 92, y: 168, w: 116, h: 10, rx: 3, fill: "#475569" },
    { t: "rect", x: 140, y: 162, w: 40, h: 6, rx: 2, fill: "#fef9c3", stroke: "#a16207" },
    // Arm + base.
    { t: "rect", x: 196, y: 34, w: 16, h: 140, rx: 8, fill: "url(#g-slate)", stroke: "#334155" },
    { t: "rect", x: 70, y: 196, w: 170, h: 16, rx: 6, fill: "url(#g-slate)", stroke: "#334155" },
    // Mirror / light.
    { t: "circle", cx: 130, cy: 205, r: 9, fill: "#fde68a", stroke: "#d97706" },
  ];
  const labels: FigureLabel[] = [
    { text: "eyepiece", at: [60, 20], target: [138, 24], anchor: "end" },
    { text: "objective lens", at: [60, 120], target: [142, 140], anchor: "end" },
    { text: "slide", at: [60, 160], target: [150, 164], anchor: "end" },
    { text: "stage", at: [60, 172], target: [110, 172], anchor: "end" },
    { text: "arm", at: [290, 90], target: [206, 100], anchor: "start" },
    { text: "base", at: [290, 200], target: [230, 202], anchor: "start" },
  ];
  return labeledFigure({
    width: 310,
    height: 225,
    shapes,
    labels,
    caption: opts?.caption ?? "A light microscope magnifies a thin specimen on a slide using lenses.",
  });
}

/** Heart: simplified shape with major vessels and side labels. */
export function mypSciHeart(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    {
      t: "path",
      d: "M160 205 C70 150 45 100 85 78 C115 62 148 78 160 102 C172 78 205 62 235 78 C275 100 250 150 160 205 Z",
      fill: "url(#g-rose)",
      opacity: 0.75,
      stroke: "#be185d",
      strokeWidth: 2,
    },
    // Vessels.
    { t: "line", x1: 160, y1: 78, x2: 160, y2: 30, stroke: "#b91c1c", strokeWidth: 7 },
    { t: "line", x1: 118, y1: 88, x2: 118, y2: 40, stroke: "#2563eb", strokeWidth: 5 },
    { t: "line", x1: 202, y1: 88, x2: 202, y2: 40, stroke: "#2563eb", strokeWidth: 5 },
  ];
  const labels: FigureLabel[] = [
    { text: "aorta (to body)", at: [185, 22], target: [160, 32], anchor: "start" },
    { text: "vena cava (to right atrium)", at: [60, 40], target: [118, 44], anchor: "end" },
    { text: "pulmonary vein/artery", at: [290, 45], target: [202, 50], anchor: "start" },
    { text: "right side (deoxygenated)", at: [70, 150], target: [95, 130], anchor: "end" },
    { text: "left side (oxygenated)", at: [255, 150], target: [228, 130], anchor: "start" },
  ];
  return labeledFigure({
    width: 320,
    height: 230,
    shapes,
    labels,
    caption: opts?.caption ?? "The heart is a double pump — the right side sends deoxygenated blood to the lungs, the left side sends oxygenated blood to the body.",
  });
}

/** Respiratory system: trachea, bronchi, lungs, diaphragm. */
export function mypSciLungs(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Trachea rings.
    { t: "line", x1: 160, y1: 25, x2: 160, y2: 100, stroke: "#94a3b8", strokeWidth: 8 },
    { t: "line", x1: 160, y1: 100, x2: 115, y2: 125, stroke: "#94a3b8", strokeWidth: 6 },
    { t: "line", x1: 160, y1: 100, x2: 205, y2: 125, stroke: "#94a3b8", strokeWidth: 6 },
    // Lungs.
    { t: "ellipse", cx: 95, cy: 160, rx: 52, ry: 62, fill: "url(#g-rose)", opacity: 0.55, stroke: "#be185d", strokeWidth: 2 },
    { t: "ellipse", cx: 225, cy: 160, rx: 52, ry: 62, fill: "url(#g-rose)", opacity: 0.55, stroke: "#be185d", strokeWidth: 2 },
    // Diaphragm.
    { t: "path", d: "M45 225 Q160 250 275 225", stroke: "#b45309", strokeWidth: 5, fill: "none" },
  ];
  const labels: FigureLabel[] = [
    { text: "trachea", at: [60, 30], target: [148, 45], anchor: "end" },
    { text: "bronchus", at: [255, 100], target: [195, 118], anchor: "start" },
    { text: "lung", at: [45, 160], target: [60, 150], anchor: "end" },
    { text: "diaphragm", at: [290, 235], target: [245, 232], anchor: "start" },
    { text: "air in", at: [160, 12], target: [160, 24], anchor: "middle" },
  ];
  return labeledFigure({
    width: 320,
    height: 260,
    shapes,
    labels,
    caption: opts?.caption ?? "Air travels down the trachea, through the bronchi and into the lungs, where gas exchange happens in the alveoli.",
  });
}

/** Alveolus + capillary gas exchange. */
export function mypSciAlveolus(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Capillary vessel: red outer wall, blue blood inside.
    {
      t: "path",
      d: "M20 120 C 90 70 130 170 200 120 C 250 85 270 105 320 95",
      stroke: "#ef4444",
      strokeWidth: 18,
      fill: "none",
    },
    {
      t: "path",
      d: "M20 120 C 90 70 130 170 200 120 C 250 85 270 105 320 95",
      stroke: "#3b82f6",
      strokeWidth: 10,
      fill: "none",
    },
    // Alveolus sacs.
    { t: "circle", cx: 110, cy: 120, r: 34, fill: "#fecaca", opacity: 0.7, stroke: "#ef4444", strokeWidth: 2 },
    { t: "circle", cx: 205, cy: 100, r: 30, fill: "#fecaca", opacity: 0.7, stroke: "#ef4444", strokeWidth: 2 },
    { t: "circle", cx: 265, cy: 140, r: 26, fill: "#fecaca", opacity: 0.7, stroke: "#ef4444", strokeWidth: 2 },
  ];
  const labels: FigureLabel[] = [
    { text: "alveolus", at: [110, 30], target: [110, 84], anchor: "middle" },
    { text: "capillary", at: [300, 60], target: [285, 100], anchor: "end" },
    { text: "O2 into blood", at: [60, 180], target: [95, 145], anchor: "start" },
    { text: "CO2 into alveolus", at: [170, 190], target: [185, 130], anchor: "middle" },
    { text: "walls one cell thick", at: [330, 175], target: [290, 150], anchor: "end" },
  ];
  return labeledFigure({
    width: 340,
    height: 210,
    shapes,
    labels,
    caption: opts?.caption ?? "Gas exchange: oxygen diffuses into the blood and carbon dioxide diffuses out across the thin alveolus wall.",
  });
}

/** Digestive system schematic: mouth → gut → anus. */
export function mypSciGut(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Mouth.
    { t: "circle", cx: 80, cy: 30, r: 14, fill: "#fda4af", stroke: "#be123c" },
    // Oesophagus.
    { t: "line", x1: 80, y1: 46, x2: 80, y2: 80, stroke: "#b45309", strokeWidth: 10 },
    // Stomach (J shape via path).
    { t: "path", d: "M80 80 C 60 100 55 130 80 140 C 105 150 130 135 125 115 C 122 100 105 95 95 105", stroke: "#b45309", strokeWidth: 14, fill: "none" },
    // Small intestine coils.
    { t: "path", d: "M110 130 q14 -16 28 0 q14 16 28 0 q14 -16 28 0 q14 16 28 0 q14 -16 28 0", stroke: "#f97316", strokeWidth: 8, fill: "none" },
    { t: "path", d: "M118 148 q14 -16 28 0 q14 16 28 0 q14 -16 28 0 q14 16 28 0", stroke: "#fb923c", strokeWidth: 8, fill: "none" },
    // Large intestine frame.
    { t: "path", d: "M70 165 L250 165 L250 185 L70 185 Z", stroke: "#92400e", strokeWidth: 8, fill: "none" },
  ];
  const labels: FigureLabel[] = [
    { text: "mouth", at: [30, 20], target: [66, 28], anchor: "end" },
    { text: "oesophagus", at: [30, 60], target: [72, 62], anchor: "end" },
    { text: "stomach", at: [180, 80], target: [120, 115], anchor: "start" },
    { text: "small intestine", at: [180, 140], target: [170, 138], anchor: "start" },
    { text: "large intestine", at: [180, 200], target: [170, 176], anchor: "start" },
    { text: "rectum / anus", at: [270, 200], target: [250, 180], anchor: "start" },
  ];
  return labeledFigure({
    width: 300,
    height: 220,
    shapes,
    labels,
    caption: opts?.caption ?? "Food passes mouth → oesophagus → stomach → small intestine → large intestine → rectum.",
  });
}

/** Villus: folded intestine wall for absorption. */
export function mypSciVillus(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Intestine wall.
    { t: "rect", x: 20, y: 150, w: 300, h: 60, rx: 6, fill: "url(#g-rose)", opacity: 0.6, stroke: "#be185d" },
    // Villi (finger-like projections).
    ...[60, 120, 180, 240].map((x) => ({
      t: "ellipse" as const,
      cx: x,
      cy: 140,
      rx: 16,
      ry: 34,
      fill: "url(#g-rose)",
      opacity: 0.85,
      stroke: "#be185d",
      strokeWidth: 1.5,
    })),
    // Capillary inside one villus.
    { t: "path", d: "M180 168 C 172 150 172 132 180 118", stroke: "#ef4444", strokeWidth: 5, fill: "none" },
    { t: "path", d: "M180 168 C 188 150 188 132 180 118", stroke: "#3b82f6", strokeWidth: 3, fill: "none" },
  ];
  const labels: FigureLabel[] = [
    { text: "villus", at: [60, 60], target: [60, 100], anchor: "middle" },
    { text: "blood capillary", at: [260, 60], target: [190, 118], anchor: "start" },
    { text: "intestine wall", at: [310, 190], target: [270, 185], anchor: "start" },
    { text: "digested food", at: [40, 60], target: [60, 80], anchor: "start" },
  ];
  return labeledFigure({
    width: 340,
    height: 220,
    shapes,
    labels,
    caption: opts?.caption ?? "Villi massively increase the surface area for absorbing digested food into the blood.",
  });
}

/** Paper chromatography set-up. */
export function mypSciChromatography(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Beaker.
    { t: "rect", x: 70, y: 40, w: 180, h: 170, rx: 6, fill: "none", stroke: "#475569", strokeWidth: 2.5 },
    // Solvent.
    { t: "rect", x: 74, y: 160, w: 172, h: 46, fill: "url(#g-cyan)", opacity: 0.35 },
    // Solvent front on paper.
    { t: "line", x1: 150, y1: 96, x2: 176, y2: 96, stroke: "#0891b2", strokeWidth: 2, dashed: true },
    // Paper strip.
    { t: "rect", x: 150, y: 20, w: 26, h: 190, fill: "#fefce8", stroke: "#a16207", strokeWidth: 1.5 },
    // Pencil start line.
    { t: "line", x1: 150, y1: 178, x2: 176, y2: 178, stroke: "#334155", strokeWidth: 2 },
    // Ink spots.
    { t: "ellipse", cx: 156, cy: 172, rx: 4, ry: 6, fill: "#7c3aed" },
    { t: "ellipse", cx: 163, cy: 170, rx: 4, ry: 6, fill: "#dc2626" },
    { t: "ellipse", cx: 170, cy: 174, rx: 4, ry: 6, fill: "#2563eb" },
    // Separated spots higher up.
    { t: "ellipse", cx: 153, cy: 130, rx: 4, ry: 6, fill: "#7c3aed" },
    { t: "ellipse", cx: 170, cy: 118, rx: 4, ry: 6, fill: "#2563eb" },
  ];
  const labels: FigureLabel[] = [
    { text: "solvent", at: [290, 190], target: [240, 182], anchor: "start" },
    { text: "solvent front", at: [290, 90], target: [180, 96], anchor: "start" },
    { text: "paper", at: [60, 30], target: [146, 40], anchor: "end" },
    { text: "ink spots", at: [60, 175], target: [146, 172], anchor: "end" },
    { text: "pencil line", at: [60, 195], target: [140, 178], anchor: "end" },
  ];
  return labeledFigure({
    width: 320,
    height: 230,
    shapes,
    labels,
    caption: opts?.caption ?? "Paper chromatography: solvent climbs the paper and carries different dyes different distances.",
  });
}

/** Particle arrangements: element / compound / mixture. */
export function mypSciParticles(
  kind: "element" | "compound" | "mixture",
  opts?: { caption?: string },
): DiagramSpecInput {
  const W = 320;
  const H = 190;
  const shapes: Shape[] = [
    { t: "rect", x: 15, y: 15, w: W - 30, h: H - 30, rx: 8, fill: "none", stroke: "#475569", strokeWidth: 2 },
  ];
  const dot = (cx: number, cy: number, color: string, r = 12) =>
    shapes.push({ t: "circle", cx, cy, r, fill: color, stroke: "#334155", strokeWidth: 1 });
  const labels: FigureLabel[] = [];

  if (kind === "element") {
    // Identical atoms only (e.g. O2 shown as separate O atoms).
    for (const [x, y] of [[90, 70], [150, 55], [210, 75], [110, 125], [170, 115], [230, 130]] as const) {
      dot(x, y, "url(#g-blue)");
    }
    labels.push({ text: "only one type of atom", at: [290, 170], target: [230, 140], anchor: "end" });
  } else if (kind === "compound") {
    // Fixed pairs: one big + two small (like H2O).
    const pairs: [number, number][] = [[80, 80], [170, 70], [250, 95]];
    for (const [px, py] of pairs) {
      dot(px, py, "url(#g-rose)", 14);
      dot(px - 22, py + 20, "url(#g-slate)", 8);
      dot(px + 22, py + 20, "url(#g-slate)", 8);
    }
    labels.push({ text: "atoms chemically joined in fixed ratio", at: [290, 170], target: [240, 140], anchor: "end" });
  } else {
    // Mixture: two separate groups, unevenly mixed.
    for (const [x, y] of [[60, 60], [95, 80], [60, 110], [100, 130], [70, 145]] as const) dot(x, y, "url(#g-blue)");
    for (const [x, y] of [[200, 70], [235, 95], [195, 125], [240, 140], [215, 150]] as const) dot(x, y, "url(#g-amber)");
    for (const [x, y] of [[140, 90], [160, 120]] as const) dot(x, y, "#94a3b8", 7);
    labels.push({ text: "different substances, not joined", at: [290, 170], target: [235, 145], anchor: "end" });
  }
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      (kind === "element"
        ? "An element: particles of only one type of atom."
        : kind === "compound"
          ? "A compound: different atoms joined together in a fixed ratio."
          : "A mixture: different substances mixed together but not joined."),
  });
}

/** Beaker of solution: solute dissolved in solvent. */
export function mypSciSolution(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    { t: "rect", x: 80, y: 40, w: 160, h: 150, rx: 8, fill: "none", stroke: "#475569", strokeWidth: 2.5 },
    { t: "rect", x: 84, y: 90, w: 152, h: 96, rx: 4, fill: "url(#g-cyan)", opacity: 0.3 },
    // Dissolved solute particles.
    ...[
      [110, 120], [140, 105], [170, 130], [200, 110], [125, 155],
      [155, 165], [185, 150], [215, 160], [145, 135], [200, 135],
    ].map(([x, y]) => ({
      t: "circle" as const,
      cx: x,
      cy: y,
      r: 6,
      fill: "#7c3aed",
    })),
  ];
  const labels: FigureLabel[] = [
    { text: "solute (dissolved solid)", at: [250, 100], target: [205, 115], anchor: "start" },
    { text: "solvent (liquid)", at: [250, 165], target: [225, 165], anchor: "start" },
    { text: "solution", at: [80, 210], target: [160, 195], anchor: "middle" },
    { text: "beaker", at: [30, 120], target: [78, 120], anchor: "end" },
  ];
  return labeledFigure({
    width: 280,
    height: 230,
    shapes,
    labels,
    caption: opts?.caption ?? "A solution = solvent + dissolved solute, evenly spread throughout.",
  });
}

/** Four GHS-style hazard diamonds. */
export function mypSciHazards(opts?: { caption?: string }): DiagramSpecInput {
  const items: { name: string; color: string }[] = [
    { name: "flammable", color: "#ef4444" },
    { name: "corrosive", color: "#facc15" },
    { name: "toxic", color: "#a855f7" },
    { name: "harmful / irritant", color: "#fb923c" },
  ];
  const shapes: Shape[] = [];
  const labels: FigureLabel[] = [];
  items.forEach((it, i) => {
    const cx = 48 + i * 82;
    const cy = 85;
    const r = 32;
    shapes.push({
      t: "path",
      d: `M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy} Z`,
      fill: it.color,
      opacity: 0.25,
      stroke: it.color,
      strokeWidth: 3,
    });
    labels.push({ text: it.name, at: [cx, cy + r + 20], target: [cx, cy + r - 2], anchor: "middle" });
  });
  return labeledFigure({
    width: 360,
    height: 160,
    shapes,
    labels,
    caption: opts?.caption ?? "Hazard symbols warn about dangers — always check them before using a substance.",
  });
}

/** Diffusion: particles spreading from crowded to empty region. */
export function mypSciDiffusion(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    { t: "rect", x: 15, y: 20, w: 310, h: 160, rx: 8, fill: "none", stroke: "#475569", strokeWidth: 2 },
    // Divider (membrane removed).
    { t: "line", x1: 170, y1: 20, x2: 170, y2: 180, stroke: "#94a3b8", strokeWidth: 1.5, dashed: true },
  ];
  const dots = [
    [50, 50], [80, 60], [50, 90], [90, 110], [60, 140], [100, 70], [70, 160], [110, 150],
    // A few particles already spread right.
    [230, 90], [260, 130], [210, 140],
  ];
  for (const [x, y] of dots) {
    shapes.push({ t: "circle", cx: x, cy: y, r: 8, fill: "url(#g-blue)", stroke: "#1d4ed8" });
  }
  // Movement hints.
  for (const [x1, y1, x2, y2] of [[115, 100, 160, 100], [120, 60, 175, 70]] as const) {
    shapes.push({ t: "line", x1, y1, x2, y2, stroke: "#2563eb", strokeWidth: 2, dashed: true });
  }
  const labels: FigureLabel[] = [
    { text: "high concentration", at: [90, 20], target: [90, 45], anchor: "middle" },
    { text: "low concentration", at: [250, 20], target: [250, 45], anchor: "middle" },
    { text: "particles spread out (diffusion)", at: [250, 195], target: [230, 160], anchor: "middle" },
  ];
  return labeledFigure({
    width: 340,
    height: 215,
    shapes,
    labels,
    caption: opts?.caption ?? "Diffusion: particles move from where they are crowded to where there are fewer, until evenly spread.",
  });
}

/** Exothermic / endothermic energy profile. */
export function mypSciEnergyProfile(
  kind: "exothermic" | "endothermic",
  opts?: { caption?: string },
): DiagramSpecInput {
  const exo = kind === "exothermic";
  const shapes: Shape[] = [
    // Axes.
    { t: "line", x1: 45, y1: 185, x2: 315, y2: 185, stroke: "#334155", strokeWidth: 2 },
    { t: "line", x1: 45, y1: 185, x2: 45, y2: 25, stroke: "#334155", strokeWidth: 2 },
    // Reactant / product levels.
    { t: "line", x1: 55, y1: exo ? 90 : 140, x2: 120, y2: exo ? 90 : 140, stroke: "#2563eb", strokeWidth: 3, dashed: true },
    { t: "line", x1: 220, y1: exo ? 145 : 90, x2: 305, y2: exo ? 145 : 90, stroke: "#16a34a", strokeWidth: 3, dashed: true },
    // Energy curve.
    {
      t: "path",
      d: exo
        ? "M55 90 C 100 35 140 40 175 105 C 205 160 240 150 305 145"
        : "M55 140 C 100 190 140 185 175 120 C 205 75 240 80 305 85",
      stroke: "#f59e0b",
      strokeWidth: 2.5,
      fill: "none",
    },
  ];
  const labels: FigureLabel[] = [
    { text: "energy", at: [15, 30], target: [48, 45], anchor: "start" },
    { text: "reaction progress", at: [315, 205], target: [300, 186], anchor: "end" },
    { text: "reactants", at: [87, exo ? 75 : 128], target: [87, exo ? 88 : 138], anchor: "middle" },
    { text: "products", at: [262, exo ? 132 : 75], target: [262, exo ? 143 : 88], anchor: "middle" },
    {
      text: exo ? "energy released to surroundings" : "energy taken in from surroundings",
      at: [170, 25],
      target: [170, exo ? 40 : 170],
      anchor: "middle",
    },
  ];
  return labeledFigure({
    width: 340,
    height: 220,
    shapes,
    labels,
    caption:
      opts?.caption ??
      (exo
        ? "Exothermic: products have less energy than reactants — energy is released (temperature rises)."
        : "Endothermic: products have more energy than reactants — energy is taken in (temperature falls)."),
  });
}

/** Measuring cylinder with meniscus read at eye level. */
export function mypSciCylinder(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Cylinder.
    { t: "rect", x: 60, y: 30, w: 120, h: 170, rx: 4, fill: "none", stroke: "#475569", strokeWidth: 2.5 },
    // Water.
    { t: "rect", x: 64, y: 95, w: 112, h: 100, rx: 2, fill: "url(#g-cyan)", opacity: 0.4 },
    // Meniscus (curved top of liquid).
    { t: "path", d: "M64 95 Q 120 106 176 95", stroke: "#0891b2", strokeWidth: 3, fill: "none" },
    // Scale ticks.
    ...[0, 1, 2, 3, 4].map((i) => ({
      t: "line" as const,
      x1: 176 - 14,
      y1: 180 - i * 20,
      x2: 176,
      y2: 180 - i * 20,
      stroke: "#334155",
      strokeWidth: 1.5,
    })),
    // Eye at correct level.
    { t: "circle", cx: 240, cy: 97, r: 10, fill: "url(#g-blue)", opacity: 0.8 },
    { t: "line", x1: 190, y1: 97, x2: 232, y2: 97, stroke: "#94a3b8", strokeWidth: 1, dashed: true },
    // Eye too high (wrong).
    { t: "circle", cx: 240, cy: 45, r: 10, fill: "#cbd5e1", opacity: 0.8 },
    { t: "line", x1: 190, y1: 45, x2: 232, y2: 45, stroke: "#cbd5e1", strokeWidth: 1, dashed: true },
  ];
  const labels: FigureLabel[] = [
    { text: "meniscus — read at eye level", at: [40, 90], target: [90, 98], anchor: "end" },
    { text: "eye level", at: [290, 97], target: [252, 97], anchor: "start" },
    { text: "too high (wrong)", at: [290, 45], target: [252, 45], anchor: "start" },
    { text: "scale", at: [30, 190], target: [120, 188], anchor: "end" },
  ];
  return labeledFigure({
    width: 320,
    height: 220,
    shapes,
    labels,
    caption: opts?.caption ?? "Read a measuring cylinder at eye level, bottom of the meniscus.",
  });
}

/** Actual size vs image size with magnification. */
export function mypSciMagnification(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Actual cell (small).
    { t: "circle", cx: 80, cy: 110, r: 12, fill: "url(#g-violet)", opacity: 0.7, stroke: "#7c3aed" },
    // Magnified image (large).
    { t: "circle", cx: 240, cy: 110, r: 60, fill: "url(#g-violet)", opacity: 0.5, stroke: "#7c3aed", strokeWidth: 2 },
    // Arrow between.
    { t: "line", x1: 105, y1: 110, x2: 175, y2: 110, stroke: "#334155", strokeWidth: 2 },
    { t: "path", d: "M175 110 L 165 104 M175 110 L 165 116", stroke: "#334155", strokeWidth: 2, fill: "none" },
  ];
  const labels: FigureLabel[] = [
    { text: "actual size", at: [80, 155], target: [80, 124], anchor: "middle" },
    { text: "image size", at: [240, 195], target: [240, 172], anchor: "middle" },
    { text: "magnification = image ÷ actual", at: [140, 70], target: [140, 100], anchor: "middle" },
  ];
  return labeledFigure({
    width: 320,
    height: 215,
    shapes,
    labels,
    caption: opts?.caption ?? "Magnification = image size ÷ actual size — both measurements must be in the same units.",
  });
}

/** Lock and key: enzyme + substrate → products. */
export function mypSciEnzyme(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    // Enzyme (blob with active-site notch).
    { t: "ellipse", cx: 110, cy: 105, rx: 62, ry: 48, fill: "url(#g-amber)", opacity: 0.7, stroke: "#b45309", strokeWidth: 2 },
    { t: "circle", cx: 158, cy: 105, r: 16, fill: "#fef3c7", stroke: "#b45309", strokeWidth: 2 },
    // Substrate fitting the notch.
    { t: "rect", x: 140, y: 88, w: 34, h: 34, rx: 6, fill: "url(#g-cyan)", opacity: 0.8, stroke: "#0e7490" },
    // Products leaving.
    { t: "circle", cx: 240, cy: 80, r: 10, fill: "url(#g-green)", stroke: "#15803d" },
    { t: "circle", cx: 255, cy: 125, r: 8, fill: "url(#g-green)", stroke: "#15803d" },
    { t: "line", x1: 175, y1: 105, x2: 222, y2: 95, stroke: "#94a3b8", strokeWidth: 2, dashed: true },
  ];
  const labels: FigureLabel[] = [
    { text: "enzyme", at: [40, 45], target: [75, 75], anchor: "start" },
    { text: "active site", at: [170, 45], target: [158, 90], anchor: "middle" },
    { text: "substrate", at: [40, 130], target: [150, 122], anchor: "end" },
    { text: "products", at: [290, 100], target: [258, 105], anchor: "start" },
  ];
  return labeledFigure({
    width: 320,
    height: 200,
    shapes,
    labels,
    caption: opts?.caption ?? "Lock and key: the substrate fits the enzyme's active site and is changed into products.",
  });
}

/** Three states of matter side by side in one figure. */
export function mypSciStates(opts?: { caption?: string }): DiagramSpecInput {
  const panel = (x0: number, kind: "solid" | "liquid" | "gas") => {
    const shapes: Shape[] = [
      { t: "rect", x: x0, y: 30, w: 100, h: 110, rx: 6, fill: "none", stroke: "#475569", strokeWidth: 2 },
    ];
    const dot = (cx: number, cy: number) =>
      shapes.push({ t: "circle", cx, cy, r: 7, fill: "url(#g-blue)", stroke: "#1d4ed8", strokeWidth: 0.8 });
    if (kind === "solid") {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) dot(x0 + 22 + c * 28, 55 + r * 28);
    } else if (kind === "liquid") {
      for (const [dx, dy] of [[18, 30], [45, 22], [72, 32], [30, 55], [60, 60], [85, 78], [20, 85], [50, 95], [75, 105]] as const) dot(x0 + dx, 45 + dy);
    } else {
      for (const [dx, dy] of [[20, 30], [60, 20], [85, 60], [30, 80], [70, 95], [50, 115]] as const) dot(x0 + dx, 45 + dy);
      for (const [x1, y1, x2, y2] of [[x0 + 30, 60, x0 + 45, 52], [x0 + 70, 90, x0 + 88, 82]] as const) {
        shapes.push({ t: "line", x1, y1, x2, y2, stroke: "#2563eb", strokeWidth: 1.5 });
      }
    }
    return shapes;
  };
  const shapes: Shape[] = [...panel(15, "solid"), ...panel(125, "liquid"), ...panel(235, "gas")];
  const labels: FigureLabel[] = [
    { text: "solid", at: [65, 160], target: [65, 142], anchor: "middle" },
    { text: "liquid", at: [175, 160], target: [175, 142], anchor: "middle" },
    { text: "gas", at: [285, 160], target: [285, 142], anchor: "middle" },
    { text: "fixed shape", at: [65, 180], target: [65, 152], anchor: "middle" },
    { text: "flows", at: [175, 180], target: [175, 152], anchor: "middle" },
    { text: "fills container", at: [285, 180], target: [285, 152], anchor: "middle" },
  ];
  return labeledFigure({
    width: 350,
    height: 200,
    shapes,
    labels,
    caption: opts?.caption ?? "Particle model: solid particles vibrate in place, liquid particles slide past each other, gas particles move freely.",
  });
}

/** Cooling curve (mirror of the heating curve). */
export function mypSciCoolingCurve(opts?: { caption?: string }): DiagramSpecInput {
  return graphFigure({
    x: [0, 16],
    y: [-10, 110],
    series: [
      {
        kind: "points",
        points: [
          [0, 105], [2, 100], [4, 100], [6, 100],
          [8, 55], [10, 0], [12, 0], [14, -5],
        ],
        label: "temperature ($^\\circ$C)",
      },
    ],
    points: [
      { at: [4, 100], label: "condensing" },
      { at: [11, 0], label: "freezing" },
    ],
    caption:
      opts?.caption ??
      "Cooling curve — flat sections are condensation and freezing: energy leaves the substance without temperature falling.",
  });
}

/** Day and night: half of Earth lit by the Sun. */
export function mypSciDayNight(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: Shape[] = [
    { t: "circle", cx: 60, cy: 110, r: 24, fill: "url(#g-amber)", stroke: "#d97706" },
    ...[80, 100, 120].map((y) => ({
      t: "line" as const,
      x1: 88, y1: y, x2: 190, y2: 110 + (y - 100) * 0.4,
      stroke: "#f59e0b", strokeWidth: 1.5, dashed: true,
    })),
    { t: "circle", cx: 260, cy: 110, r: 42, fill: "url(#g-blue)", stroke: "#1d4ed8", strokeWidth: 2 },
    { t: "path", d: "M260 68 A42 42 0 0 1 260 152 Z", fill: "#1e293b", opacity: 0.75 },
    { t: "line", x1: 246, y1: 60, x2: 274, y2: 160, stroke: "#475569", strokeWidth: 2 },
    { t: "line", x1: 238, y1: 76, x2: 282, y2: 144, stroke: "#475569", strokeWidth: 1 },
  ];
  const labels: FigureLabel[] = [
    { text: "Sun", at: [30, 70], target: [52, 92], anchor: "start" },
    { text: "day side", at: [190, 60], target: [215, 82], anchor: "middle" },
    { text: "night side", at: [330, 60], target: [300, 90], anchor: "start" },
    { text: "Earth rotates once every 24 h", at: [165, 185], target: [230, 150], anchor: "middle" },
  ];
  return labeledFigure({
    width: 340,
    height: 210,
    shapes,
    labels,
    caption: opts?.caption ?? "Day and night: Earth spins on its axis, so each half is lit by the Sun in turn.",
  });
}

/** Simple food web: circles for organisms, lines for feeding links. */
export function mypSciFoodWeb(
  nodes: { name: string; x: number; y: number }[],
  edges: [number, number][],
  opts?: { caption?: string },
): DiagramSpecInput {
  const W = 340;
  const H = 240;
  const shapes: Shape[] = [];
  for (const [a, b] of edges) {
    const na = nodes[a];
    const nb = nodes[b];
    shapes.push({
      t: "line",
      x1: na.x,
      y1: na.y,
      x2: nb.x,
      y2: nb.y,
      stroke: "#94a3b8",
      strokeWidth: 1.5,
    });
  }
  nodes.forEach((n, i) => {
    shapes.push({
      t: "circle",
      cx: n.x,
      cy: n.y,
      r: 20,
      fill: i === 0 ? "url(#g-lime)" : "url(#g-green)",
      opacity: 0.85,
      stroke: "#166534",
      strokeWidth: 1.5,
    });
  });
  const labels: FigureLabel[] = nodes.map((n) => ({
    text: n.name,
    at: [n.x + (n.x < W / 2 ? 26 : -26), n.y - 16],
    target: [n.x + (n.x < W / 2 ? 15 : -15), n.y - 12],
    anchor: n.x < W / 2 ? ("start" as const) : ("end" as const),
  }));
  labels.push({ text: "lines show feeding links", at: [10, H - 8], target: [70, H - 34], anchor: "start" });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "A food web — each line links a food to the organism that eats it. Removing one species affects everything connected to it.",
  });
}
