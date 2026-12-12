// Helpers for adding figure-based questions to us-math-g0 / us-math-g1.
// Figure builders return plain DiagramSpecInput objects (serialized to TS later).

export const C = {
  ink: "#334155",
  red: "#e05252",
  blue: "#3e7cb1",
  green: "#4c9a5f",
  yellow: "#e8b64c",
  purple: "#8a5fb0",
  orange: "#e07b39",
  gray: "#9aa5b1",
  pink: "#d96a9b",
  teal: "#3aa6a0",
  brown: "#a06a1f",
  white: "#ffffff",
};

const normGroup = (g) =>
  Array.isArray(g) ? { n: g[0], fill: g[1], label: g[2], opacity: g[3] } : g;

/** Countable object scene: rows of circles (or blocks) grouped left-to-right. */
export function objScene(groups, { caption, cols = 5 } = {}) {
  groups = groups.map(normGroup);
  const DX = 36,
    DY = 46,
    R = 14,
    X0 = 36,
    Y0 = 34,
    BW = 4 * DX + 2 * R,
    GAP = 64;
  const shapes = [],
    labels = [];
  let bx = X0,
    maxRows = 1;
  for (const g of groups) {
    const n = g.n,
      rows = Math.max(1, Math.ceil(n / cols));
    maxRows = Math.max(maxRows, rows);
    const outline = g.outline === true;
    const fill = outline ? C.white : g.fill || C.red;
    const stroke = outline ? C.ink : g.stroke || "none";
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols),
        c = i % cols;
      const cnt = Math.min(cols, n - r * cols);
      const rowW = (cnt - 1) * DX + 2 * R;
      const cx = bx + (BW - rowW) / 2 + c * DX + R;
      const cy = Y0 + R + r * DY;
      const op = g.take && i < g.take ? 0.3 : g.opacity;
      if (g.shape === "rect") {
        shapes.push({
          t: "rect",
          x: cx - R - 2,
          y: cy - R - 2,
          w: 2 * R + 4,
          h: 2 * R + 4,
          rx: 5,
          fill,
          stroke,
          strokeWidth: stroke !== "none" ? 2 : 1,
          opacity: op,
        });
      } else {
        shapes.push({
          t: "circle",
          cx,
          cy,
          r: R,
          fill,
          stroke,
          strokeWidth: stroke !== "none" ? 2 : 1,
          opacity: op,
        });
      }
    }
    if (g.label) {
      const bottom = Y0 + 2 * R + (rows - 1) * DY + R;
      labels.push({ text: g.label, at: [bx + BW / 2, bottom + 20], anchor: "middle" });
    }
    bx += BW + GAP;
  }
  const width = bx - GAP + 26;
  const height = Y0 + 2 * R + (maxRows - 1) * DY + R + 36;
  return {
    kind: "labeled",
    view: { width: Math.round(width), height: Math.round(height) },
    shapes,
    labels,
    caption,
  };
}

/** A 2x5 ten frame. spec: number | array of colors | array of {n,fill}. */
export function tenFig(spec, { caption } = {}) {
  const colors = new Array(10).fill(null);
  if (typeof spec === "number") {
    for (let i = 0; i < Math.min(10, spec); i++) colors[i] = C.blue;
  } else if (spec.every((x) => typeof x === "string")) {
    for (let i = 0; i < Math.min(10, spec.length); i++) colors[i] = spec[i];
  } else {
    let i = 0;
    for (const g of spec) {
      for (let k = 0; k < g.n && i < 10; k++, i++) colors[i] = g.fill || C.blue;
    }
  }
  const DX = 54,
    R = 17,
    X0 = 32,
    Y0 = 30,
    DY = 56;
  const shapes = [];
  for (let i = 0; i < 10; i++) {
    const r = Math.floor(i / 5),
      c = i % 5;
    const cx = X0 + R + c * DX,
      cy = Y0 + R + r * DY;
    const col = colors[i];
    shapes.push(
      col
        ? { t: "circle", cx, cy, r: R, fill: col, stroke: "rgba(0,0,0,0.15)", strokeWidth: 1 }
        : { t: "circle", cx, cy, r: R, fill: C.white, stroke: C.ink, strokeWidth: 2 },
    );
  }
  const width = X0 + 4 * DX + 2 * R + 30;
  const height = Y0 + 2 * R + DY + 36;
  return {
    kind: "labeled",
    view: { width, height },
    shapes,
    labels: [],
    caption,
  };
}

/** Number line (geometry). y grows up; ticks are number labels below the line. */
export function numFig({
  min = 0,
  max = 10,
  step = 1,
  x,
  y,
  skip = [],
  points = [],
  jumps = [],
  ticks = true,
  extraLabels = [],
  caption,
} = {}) {
  const els = [{ t: "line", through: [[min - 0.8, 0], [max + 0.8, 0]] }];
  if (ticks) {
    for (let v = min; v <= max + 1e-9; v += step) {
      const rv = Math.round(v * 1e6) / 1e6;
      if (skip.includes(rv)) continue;
      els.push({
        t: "label",
        at: [rv, 0],
        text: String(rv),
        offset: [0, -0.55],
        anchor: "middle",
      });
    }
  }
  for (const p of points) {
    const v = p.v ?? p[0];
    const label = p.label ?? p[1] ?? "?";
    els.push({ t: "point", at: [v, 0], label, labelOffset: [0, 0.85] });
  }
  for (const j of jumps) {
    const from = j.from ?? j[0],
      to = j.to ?? j[1];
    els.push({ t: "segment", from: [from, 0.95], to: [to, 0.95], arrow: true, dashed: true });
  }
  for (const l of extraLabels) {
    els.push({
      t: "label",
      at: l.at ?? [l.v, 0],
      text: l.text,
      offset: l.offset ?? [0, l.dy ?? -0.55],
      anchor: l.anchor ?? "middle",
    });
  }
  const xv = x ?? [min - 1.5, max + 1.5];
  return {
    kind: "geometry",
    view: { x: xv, y: y ?? [-1.8, 1.8] },
    elements: els,
    caption,
  };
}

/** Segmented bar (part-part-whole / missing part). segs: [{n,label,fill,hideTicks}] */
export function barSeg(total, segs, { caption, unit, ticks = true } = {}) {
  const u = unit ?? (total <= 12 ? 30 : total <= 20 ? 24 : 18);
  const x0 = 40,
    y0 = 80,
    H = 30;
  const shapes = [],
    labels = [];
  let x = x0;
  for (const s of segs) {
    const w = s.n * u;
    shapes.push({
      t: "rect",
      x,
      y: y0,
      w,
      h: H,
      rx: 4,
      fill: s.fill || C.blue,
      stroke: C.ink,
      strokeWidth: 1.5,
    });
    if (ticks && !s.hideTicks) {
      for (let i = 1; i < s.n; i++) {
        shapes.push({
          t: "line",
          x1: x + i * u,
          y1: y0,
          x2: x + i * u,
          y2: y0 + H,
          stroke: "rgba(255,255,255,0.75)",
          strokeWidth: 1.5,
        });
      }
    }
    if (s.label) {
      labels.push({ text: s.label, at: [x + w / 2, y0 + H + 20], anchor: "middle" });
    }
    x += w;
  }
  labels.push({ text: String(total), at: [x0 + total * u + 16, y0 + H / 2 + 4], anchor: "start" });
  const width = x0 + total * u + 56;
  return {
    kind: "labeled",
    view: { width: Math.round(width), height: y0 + H + 64 },
    shapes,
    labels,
    caption,
  };
}

/** Horizontal length-comparison bars. items: [{label,len,fill,num}] */
export function barCompare(items, { caption, unit = 30, num = true } = {}) {
  const x0 = 110,
    y0 = 40,
    rowH = 46;
  const maxLen = Math.max(...items.map((i) => i.len));
  const shapes = [],
    labels = [];
  items.forEach((it, i) => {
    const y = y0 + i * rowH;
    shapes.push({
      t: "rect",
      x: x0,
      y,
      w: it.len * unit,
      h: 22,
      rx: 4,
      fill: it.fill || C.blue,
      stroke: C.ink,
      strokeWidth: 1.5,
    });
    for (let k = 1; k < it.len; k++) {
      shapes.push({
        t: "line",
        x1: x0 + k * unit,
        y1: y,
        x2: x0 + k * unit,
        y2: y + 22,
        stroke: "rgba(255,255,255,0.7)",
        strokeWidth: 1,
      });
    }
    labels.push({ text: it.label, at: [x0 - 12, y + 12], anchor: "end" });
    if (num) {
      labels.push({ text: `${it.len}`, at: [x0 + it.len * unit + 10, y + 12], anchor: "start" });
    }
  });
  const width = x0 + maxLen * unit + (num ? 44 : 26);
  return {
    kind: "labeled",
    view: { width: Math.round(width), height: y0 + items.length * rowH + 24 },
    shapes,
    labels,
    caption,
  };
}

/** Ruler marked in units. */
export function rulerFig(units, { caption, unitLabel = "cm" } = {}) {
  const x0 = 30,
    y0 = 70,
    cell = 36,
    H = 26;
  const shapes = [
    { t: "rect", x: x0, y: y0, w: units * cell, h: H, fill: "#fef9c3", stroke: C.ink, strokeWidth: 2 },
  ];
  const labels = [];
  for (let i = 0; i <= units; i++) {
    const tall = i % 5 === 0 || i === units;
    shapes.push({
      t: "line",
      x1: x0 + i * cell,
      y1: y0,
      x2: x0 + i * cell,
      y2: y0 + (tall ? H - 4 : 12),
      stroke: C.ink,
      strokeWidth: 1.5,
    });
    if (i % 1 === 0) labels.push({ text: String(i), at: [x0 + i * cell, y0 + H + 16], anchor: "middle" });
  }
  labels.push({ text: unitLabel, at: [x0 + units * cell + 20, y0 + H / 2 + 4] });
  return {
    kind: "labeled",
    view: { width: x0 + units * cell + 56, height: y0 + H + 52 },
    shapes,
    labels,
    caption,
  };
}

/** Analog clock (labeled). h = hour (can be fractional), m = minute. */
export function clockFig(h, m, { caption } = {}) {
  const cx = 110,
    cy = 110,
    R = 88;
  const shapes = [
    { t: "circle", cx, cy, r: R, fill: C.white, stroke: C.ink, strokeWidth: 3 },
    { t: "circle", cx, cy, r: 5, fill: C.ink },
  ];
  const labels = [
    { text: "12", at: [cx, cy - R + 18], anchor: "middle" },
    { text: "3", at: [cx + R - 16, cy + 5], anchor: "middle" },
    { text: "6", at: [cx, cy + R - 14], anchor: "middle" },
    { text: "9", at: [cx - R + 16, cy + 5], anchor: "middle" },
  ];
  const rad = (d) => (d * Math.PI) / 180;
  const hAng = rad((h % 12) * 30 + (m / 60) * 30);
  const mAng = rad(m * 6);
  shapes.push({
    t: "line",
    x1: cx,
    y1: cy,
    x2: cx + Math.sin(mAng) * 68,
    y2: cy - Math.cos(mAng) * 68,
    stroke: C.ink,
    strokeWidth: 4,
  });
  shapes.push({
    t: "line",
    x1: cx,
    y1: cy,
    x2: cx + Math.sin(hAng) * 46,
    y2: cy - Math.cos(hAng) * 46,
    stroke: C.red,
    strokeWidth: 5,
  });
  return { kind: "labeled", view: { width: 220, height: 220 }, shapes, labels, caption };
}

/** Balance scale. mode: "left" | "right" | "level". a/b = object names on pans. */
export function balanceFig(mode, { caption, a = "A", b = "B" } = {}) {
  const px = 120,
    py = 118,
    L = 82;
  const t = mode === "level" ? 0 : mode === "left" ? 0.3 : -0.3;
  const lx = px - L * Math.cos(t),
    ly = py + L * Math.sin(t);
  const rx = px + L * Math.cos(t),
    ry = py - L * Math.sin(t);
  const shapes = [
    { t: "line", x1: lx, y1: ly, x2: px, y2: py, stroke: C.ink, strokeWidth: 4 },
    { t: "line", x1: px, y1: py, x2: rx, y2: ry, stroke: C.ink, strokeWidth: 4 },
    {
      t: "path",
      d: `M${px} ${py + 4} L${px - 24} ${py + 66} L${px + 24} ${py + 66} Z`,
      fill: "#94a3b8",
      stroke: C.ink,
      strokeWidth: 1.5,
    },
    { t: "rect", x: px - 42, y: py + 66, w: 84, h: 9, rx: 3, fill: "#64748b" },
  ];
  const labels = [];
  for (const [ex, ey, name] of [
    [lx, ly, a],
    [rx, ry, b],
  ]) {
    shapes.push({ t: "line", x1: ex, y1: ey, x2: ex, y2: ey + 24, stroke: C.ink, strokeWidth: 2 });
    shapes.push({ t: "line", x1: ex - 19, y1: ey + 24, x2: ex + 19, y2: ey + 24, stroke: C.ink, strokeWidth: 2.5 });
    shapes.push({
      t: "ellipse",
      cx: ex,
      cy: ey + 28,
      rx: 19,
      ry: 6,
      fill: "#cbd5e1",
      stroke: C.ink,
      strokeWidth: 1.5,
    });
    // a small object sitting on each pan
    shapes.push({ t: "rect", x: ex - 11, y: ey + 2, w: 22, h: 14, rx: 3, fill: C.orange, stroke: C.ink, strokeWidth: 1 });
    labels.push({ text: name, at: [ex, ey + 50], anchor: "middle" });
  }
  return {
    kind: "labeled",
    view: { width: 240, height: 236 },
    shapes,
    labels,
    caption,
  };
}

/** Base-ten picture: tens bundles on top, ones below. tens/ones are counts. */
export function pvFig(tens, ones, { caption, tensLabel = "Tens", onesLabel = "Ones" } = {}) {
  const shapes = [],
    labels = [];
  const big = tens > 9;
  const bw = big ? 36 : 66,
    bh = 18,
    gap = big ? 9 : 13,
    x0 = 30,
    yT = 48;
  for (let i = 0; i < tens; i++) {
    shapes.push({
      t: "rect",
      x: x0 + i * (bw + gap),
      y: yT,
      w: bw,
      h: bh,
      rx: 4,
      fill: "#e8b04b",
      stroke: C.brown,
      strokeWidth: 1.5,
    });
  }
  if (tens > 0) {
    labels.push({
      text: tensLabel,
      at: [x0 + (tens * (bw + gap)) / 2 - gap / 2, yT - 14],
      anchor: "middle",
    });
  }
  const R = 13,
    cell = 30,
    ox = 30,
    oy = 108;
  const onesRows = Math.max(1, Math.ceil(ones / 10));
  for (let i = 0; i < ones; i++) {
    const r = Math.floor(i / 10),
      c = i % 10;
    shapes.push({
      t: "circle",
      cx: ox + R + c * cell,
      cy: oy + R + r * cell * 1.6,
      r: R,
      fill: C.green,
      stroke: "rgba(0,0,0,0.15)",
      strokeWidth: 1,
    });
  }
  if (ones > 0) {
    labels.push({ text: onesLabel, at: [ox + (Math.min(ones, 10) * cell) / 2, oy - 16], anchor: "middle" });
  }
  const width = Math.max(tens ? x0 + tens * (bw + gap) : 0, ones ? ox + Math.min(ones, 10) * cell : 0) + 56;
  const height = oy + R + (onesRows - 1) * cell * 1.6 + R + 34;
  return {
    kind: "labeled",
    view: { width: Math.max(Math.round(width), 230), height: Math.round(height) },
    shapes,
    labels,
    caption,
  };
}

function shiftShape(s, dx) {
  const o = { ...s };
  for (const k of ["x", "cx", "x1", "x2"]) if (o[k] !== undefined) o[k] += dx;
  if (o.points) o.points = o.points.map((p) => [p[0] + dx, p[1]]);
  return o;
}

/** Two base-ten pictures side by side with a + between (for addition). */
export function pvPairFig(a, b, { caption } = {}) {
  const f1 = pvFig(a.t, a.o),
    f2 = pvFig(b.t, b.o);
  const off = f1.view.width + 66;
  const midY = Math.max(f1.view.height, f2.view.height) / 2;
  return {
    kind: "labeled",
    view: { width: off + f2.view.width, height: Math.max(f1.view.height, f2.view.height) + 8 },
    shapes: [...f1.shapes, ...f2.shapes.map((s) => shiftShape(s, off))],
    labels: [
      ...f1.labels,
      ...f2.labels.map((l) => ({ ...l, at: [l.at[0] + off, l.at[1]] })),
      { text: "+", at: [f1.view.width + 33, midY], anchor: "middle" },
    ],
    caption,
  };
}

const SHAPE_ELEMENTS = {
  tri: (cx, cy, s) => ({
    t: "polygon",
    points: [
      [cx - s, cy - 0.3 * s],
      [cx + s, cy - 0.3 * s],
      [cx, cy + 0.95 * s],
    ],
    fill: "#fde68a",
  }),
  sq: (cx, cy, s) => ({
    t: "polygon",
    points: [
      [cx - s, cy - s],
      [cx + s, cy - s],
      [cx + s, cy + s],
      [cx - s, cy + s],
    ],
    fill: "#bfdbfe",
  }),
  rect: (cx, cy, s) => ({
    t: "polygon",
    points: [
      [cx - 1.5 * s, cy - 0.7 * s],
      [cx + 1.5 * s, cy - 0.7 * s],
      [cx + 1.5 * s, cy + 0.7 * s],
      [cx - 1.5 * s, cy + 0.7 * s],
    ],
    fill: "#bbf7d0",
  }),
  circle: (cx, cy, s) => ({ t: "circle", center: [cx, cy], r: s }),
};

/** A row of mixed 2-D shapes (unlabeled types) for classify/count questions. */
export function shapeMix(list, { caption, tag = false } = {}) {
  const els = [];
  const n = list.length,
    gap = 4.6,
    s = 1.45;
  const start = -((n - 1) * gap) / 2;
  list.forEach((kind, i) => {
    const cx = start + i * gap;
    els.push(SHAPE_ELEMENTS[kind](cx, 0, s));
    if (tag) els.push({ t: "label", at: [cx, -2.4], text: String(i + 1), anchor: "middle" });
  });
  const half = (n * gap) / 2 + 1.5;
  return {
    kind: "geometry",
    view: { x: [-half, half], y: [-3.4, 3] },
    elements: els,
    caption,
  };
}

/** Single named polygon shape. kind: tri|sq|rect|circle */
export function polyFig(kind, { caption, label } = {}) {
  const els = [SHAPE_ELEMENTS[kind](0, 0.4, 1.9)];
  if (label) els.push({ t: "label", at: [0, -2.4], text: label, anchor: "middle" });
  return {
    kind: "geometry",
    view: { x: [-3.4, 3.4], y: [-3, 3.4] },
    elements: els,
    caption,
  };
}

/** Square split by a dashed diagonal into two triangles. */
export function splitSquareFig({ caption } = {}) {
  return {
    kind: "geometry",
    view: { x: [-3.4, 3.4], y: [-3.4, 3.4] },
    elements: [
      {
        t: "polygon",
        points: [
          [-2.4, -2.4],
          [2.4, -2.4],
          [2.4, 2.4],
          [-2.4, 2.4],
        ],
        fill: "#e0f2fe",
      },
      { t: "segment", from: [-2.4, -2.4], to: [2.4, 2.4], dashed: true },
    ],
    caption,
  };
}

/** Simple data table. */
export function tableFig(title, columns, rows, { caption, strongRows } = {}) {
  return {
    kind: "table",
    panels: [
      {
        title,
        columns,
        rows,
        strongRows,
      },
    ],
    caption,
  };
}

/** Simple bar chart (vertical bars) for data lessons. data: [{label,value,color}] */
export function barChartFig(data, { caption, unit = "children" } = {}) {
  const max = Math.max(...data.map((d) => d.value));
  const shapes = [],
    labels = [];
  const baseY = 150,
    x0 = 40,
    slot = 70,
    maxH = 100;
  data.forEach((d, i) => {
    const h = (d.value / max) * maxH;
    const x = x0 + i * slot;
    shapes.push({
      t: "rect",
      x,
      y: baseY - h,
      w: 40,
      h,
      rx: 3,
      fill: d.color || [C.red, C.blue, C.green, C.purple, C.orange][i % 5],
      stroke: C.ink,
      strokeWidth: 1.5,
    });
    labels.push({ text: String(d.value), at: [x + 20, baseY - h - 10], anchor: "middle" });
    labels.push({ text: d.label, at: [x + 20, baseY + 18], anchor: "middle" });
  });
  shapes.push({ t: "line", x1: x0 - 10, y1: baseY, x2: x0 + data.length * slot - 20, y2: baseY, stroke: C.ink, strokeWidth: 2 });
  return {
    kind: "labeled",
    view: { width: x0 + data.length * slot + 10, height: baseY + 50 },
    shapes,
    labels,
    caption: caption ?? `Each bar shows how many ${unit}.`,
  };
}

/** Simple 3-D shape drawings (labeled kind). kind: cube|cylinder|sphere|cone */
export function solidFig(kind, { caption } = {}) {
  const shapes = [],
    labels = [];
  if (kind === "cube") {
    shapes.push(
      { t: "rect", x: 60, y: 60, w: 90, h: 90, fill: "#bfdbfe", stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 150, y1: 60, x2: 185, y2: 35, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 150, y1: 150, x2: 185, y2: 175, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 185, y1: 35, x2: 185, y2: 175, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 185, y1: 35, x2: 235, y2: 60, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 185, y1: 175, x2: 235, y2: 150, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 235, y1: 60, x2: 235, y2: 150, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 235, y1: 60, x2: 185, y2: 35, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 235, y1: 150, x2: 185, y2: 175, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 235, y1: 60, x2: 150, y2: 60, stroke: C.ink, strokeWidth: 2 },
      { t: "line", x1: 235, y1: 150, x2: 150, y2: 150, stroke: C.ink, strokeWidth: 2 },
    );
  } else if (kind === "cylinder") {
    shapes.push(
      { t: "rect", x: 75, y: 55, w: 90, h: 100, fill: "#fde68a", stroke: C.ink, strokeWidth: 2 },
      { t: "ellipse", cx: 120, cy: 55, rx: 45, ry: 14, fill: "#fef3c7", stroke: C.ink, strokeWidth: 2 },
      { t: "ellipse", cx: 120, cy: 155, rx: 45, ry: 14, fill: "#fef3c7", stroke: C.ink, strokeWidth: 2 },
    );
  } else if (kind === "sphere") {
    shapes.push(
      { t: "circle", cx: 120, cy: 105, r: 62, fill: "#fbcfe8", stroke: C.ink, strokeWidth: 2 },
      { t: "ellipse", cx: 105, cy: 88, rx: 18, ry: 10, fill: "rgba(255,255,255,0.5)", stroke: "none" },
    );
  } else if (kind === "cone") {
    shapes.push(
      { t: "path", d: "M120 35 L185 150 L55 150 Z", fill: "#bbf7d0", stroke: C.ink, strokeWidth: 2 },
      { t: "ellipse", cx: 120, cy: 150, rx: 65, ry: 18, fill: "#d1fae5", stroke: C.ink, strokeWidth: 2 },
    );
  }
  return { kind: "labeled", view: { width: 250, height: 200 }, shapes, labels, caption };
}
