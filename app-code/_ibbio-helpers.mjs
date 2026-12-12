// Figure spec helpers for IB Bio HL enrichment.
// Each helper returns a plain spec object; the runner emits it as a TS literal
// (or a factory call when `call` is set).

// ---- raw object figures (emitted verbatim) ----
export const T = (columns, rows, caption) => ({
  kind: "table",
  panels: [{ columns, rows }],
  ...(caption ? { caption } : {}),
});

// two-panel comparison: l = [title, columns, rows]
export const TC = (l, r, caption) => ({
  kind: "table",
  panels: [
    { title: l[0], columns: l[1], rows: l[2] },
    { title: r[0], columns: r[1], rows: r[2] },
  ],
  ...(caption ? { caption } : {}),
});

// process figure: stages = [[title, detail?, icon?], ...]
export const P = (stages, layout, caption) => ({
  kind: "process",
  layout: layout || "row",
  stages: stages.map((s) => ({
    title: s[0],
    ...(s[1] !== undefined ? { detail: s[1] } : {}),
    ...(s[2] ? { icon: s[2] } : {}),
  })),
  ...(caption ? { caption } : {}),
});

// graph: series entries via fn()/pts(); points via gp()
export const G = (x, y, series, points, caption, opts = {}) => ({
  kind: "graph",
  x,
  y,
  grid: opts.grid !== false,
  axes: opts.axes !== false,
  series,
  points: points || [],
  ...(caption ? { caption } : {}),
});
export const fn = (name, a, b, c, label) => ({
  kind: "fn",
  fn: { name, a: a ?? 1, b: b ?? 0, c: c ?? 0 },
  ...(label ? { label } : {}),
});
export const pts = (points, label) => ({
  kind: "points",
  points,
  ...(label ? { label } : {}),
});
export const gp = (at, label) => ({ at, ...(label ? { label } : {}) });

// factory call: emits `name(arg1, arg2)` — args may be strings or objects
export const F = (name, ...args) => ({ call: name, args });

// labeled figure raw object
export const L = (view, shapes, labels, caption) => ({
  kind: "labeled",
  view,
  shapes,
  labels,
  ...(caption ? { caption } : {}),
});

// shorthand shape builders for labeled figures (pixel space)
export const R = (x, y, w, h, extra = {}) => ({ t: "rect", x, y, w, h, ...extra });
export const CIRC = (cx, cy, r, extra = {}) => ({ t: "circle", cx, cy, r, ...extra });
export const ELL = (cx, cy, rx, ry, extra = {}) => ({ t: "ellipse", cx, cy, rx, ry, ...extra });
export const PATH = (d, extra = {}) => ({ t: "path", d, ...extra });
export const LN = (x1, y1, x2, y2, extra = {}) => ({ t: "line", x1, y1, x2, y2, ...extra });
export const LB = (text, at, target, anchor) => ({
  text,
  at,
  ...(target ? { target } : {}),
  ...(anchor ? { anchor } : {}),
});
