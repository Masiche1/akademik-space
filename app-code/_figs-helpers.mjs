// Helper builders for figure/question data (plain objects -> emitted as TS).

// ---- graph ----
export const gf = (x, y, series, opts = {}) => ({
  kind: "graph",
  x,
  y,
  series,
  ...(opts.points ? { points: opts.points } : {}),
  ...(opts.asymptotes ? { asymptotes: opts.asymptotes } : {}),
  ...(opts.caption ? { caption: opts.caption } : {}),
  ...(opts.grid === false ? { grid: false } : {}),
  ...(opts.axes === false ? { axes: false } : {}),
});
export const fn = (name, a, b, c, label) => ({
  kind: "fn",
  fn: { name, a, b, c },
  ...(label ? { label } : {}),
});
export const pl = (points, label) => ({
  kind: "points",
  points,
  ...(label ? { label } : {}),
});
export const pts = (points, label) => ({
  kind: "points",
  points,
  ...(label ? { label } : {}),
});
export const gpt = (at, label, labelOffset) => ({
  at,
  ...(label ? { label } : {}),
  ...(labelOffset ? { labelOffset } : {}),
});

// ---- geometry ----
export const geo = (view, elements, opts = {}) => ({
  kind: "geometry",
  view,
  grid: opts.grid ?? false,
  axes: opts.axes ?? false,
  elements,
  ...(opts.caption ? { caption: opts.caption } : {}),
});
export const pt = (at, label, labelOffset) => ({
  t: "point",
  at,
  ...(label ? { label } : {}),
  ...(labelOffset ? { labelOffset } : {}),
});
export const seg = (from, to, extra = {}) => ({ t: "segment", from, to, ...extra });
export const ray = (from, through, extra = {}) => ({ t: "ray", from, through, ...extra });
export const lin = (a, b, extra = {}) => ({ t: "line", through: [a, b], ...extra });
export const circ = (center, r, extra = {}) => ({ t: "circle", center, r, ...extra });
export const poly = (points, extra = {}) => ({ t: "polygon", points, ...extra });
export const ang = (at, from, to, extra = {}) => ({ t: "angle", at, from, to, ...extra });
export const lbl = (at, text, extra = {}) => ({ t: "label", at, text, ...extra });
export const cur = (points, extra = {}) => ({ t: "curve", points, ...extra });
export const reg = (points, extra = {}) => ({ t: "region", points, ...extra });
export const tick = (on, count = 1) => ({ t: "ticks", on, count });
export const parr = (on, arrows = 1) => ({ t: "parallels", on, arrows });

// ---- table ----
export const tbl = (columns, rows, opts = {}) => ({
  kind: "table",
  panels: [
    {
      ...(opts.title ? { title: opts.title } : {}),
      columns,
      rows,
      ...(opts.strongRows ? { strongRows: opts.strongRows } : {}),
    },
  ],
});

// ---- responses ----
export const ch = (id, text) => ({ id, text });
export const mcq = (choices, correctChoiceId) => ({ type: "mcq", choices, correctChoiceId });
export const num = (parts, unordered) => ({
  type: "numeric",
  parts,
  ...(unordered ? { unordered: true } : {}),
});
export const np = (label, answer, extra = {}) => ({ label, answer, ...extra });
export const open = () => ({ type: "open" });

// ---- markscheme ----
export const pr = (kind, name, statement) => ({ kind, name, statement });
export const st = (reasoning, marks, markCode, working) => ({
  reasoning,
  ...(working !== undefined ? { working } : {}),
  marks,
  markCode,
});
export const ms = (principles, steps, finalAnswer, commonErrors) => ({
  principles,
  steps,
  finalAnswer,
  ...(commonErrors ? { commonErrors } : {}),
});
export const Q = (difficulty, totalMarks, stem, figure, response, markscheme) => ({
  difficulty,
  totalMarks,
  stem,
  ...(figure ? { figure } : {}),
  response,
  markscheme,
});
