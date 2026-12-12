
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
