// Temporary script: adds figures + figure-based questions to us-math-g5 lessons.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src/content/courses");

// ---------------- figure helpers ----------------
const tbl = (title, columns, rows, strongRows, caption) => ({
  kind: "table",
  panels: [{ title, columns, rows, ...(strongRows ? { strongRows } : {}) }],
  ...(caption ? { caption } : {}),
});
const geo = (view, elements, caption) => ({
  kind: "geometry",
  view,
  elements,
  ...(caption ? { caption } : {}),
});
const gridFig = (view, elements, caption) => ({
  kind: "geometry",
  view,
  grid: true,
  axes: true,
  elements,
  ...(caption ? { caption } : {}),
});
const lab = (width, height, shapes, labels, caption) => ({
  kind: "labeled",
  view: { width, height },
  shapes,
  labels,
  ...(caption ? { caption } : {}),
});

function fracBarEls(x0, y0, w, h, n, k) {
  const els = [];
  if (k > 0) {
    els.push({
      t: "region",
      points: [
        [x0, y0],
        [x0 + (k * w) / n, y0],
        [x0 + (k * w) / n, y0 + h],
        [x0, y0 + h],
      ],
      fill: "url(#g-blue)",
    });
  }
  const corners = [
    [x0, y0],
    [x0 + w, y0],
    [x0 + w, y0 + h],
    [x0, y0 + h],
  ];
  els.push({ t: "polygon", points: corners, fill: "none" });
  for (let i = 1; i < n; i++) {
    const x = x0 + (i * w) / n;
    els.push({ t: "segment", from: [x, y0], to: [x, y0 + h], dashed: true });
  }
  return els;
}

function fracBars(specs, opts = {}) {
  const w = opts.w ?? 6;
  const h = opts.h ?? 1;
  const gap = opts.gap ?? 0.9;
  const x0 = opts.x0 ?? 0;
  const elements = [];
  const labels = [];
  specs.forEach((s, i) => {
    const y0 = i * (h + gap);
    elements.push(...fracBarEls(x0, y0, w, h, s.n, s.k));
    if (s.label) {
      elements.push({
        t: "label",
        at: [x0 + w + 0.4, y0 + h / 2],
        text: s.label,
        anchor: "start",
      });
    }
  });
  const top = specs.length * (h + gap);
  const view = { x: [x0 - 0.8, x0 + w + 4.5], y: [-0.8, top + 0.8] };
  return geo(view, elements, opts.caption);
}

function numLine(min, max, step, labels, marks, caption, yRange = [-2, 3]) {
  const elements = [{ t: "line", through: [[min, 0], [max, 0]] }];
  for (let v = min; v <= max + 1e-9; v += step) {
    elements.push({ t: "segment", from: [v, -0.18], to: [v, 0.18] });
  }
  for (const [x, text, above] of labels) {
    elements.push({
      t: "label",
      at: [x, above ? 0.55 : -0.65],
      text,
      anchor: "middle",
    });
  }
  for (const mk of marks ?? []) {
    elements.push({ t: "point", at: [mk.x, 0], label: mk.label, labelOffset: [0, mk.above ? 0.9 : -1.1] });
  }
  return geo({ x: [min - 0.8, max + 0.8], y: yRange }, elements, caption);
}

function barFig(data, opts = {}) {
  const unit = opts.unit ?? "";
  const maxV = Math.max(...data.map((d) => d.value), 1);
  const bw = 1.1;
  const gap = 0.9;
  const x0 = 1.4;
  const stepV = opts.stepV ?? Math.max(1, Math.ceil(maxV / 5));
  const top = Math.ceil(maxV / stepV) * stepV;
  const elements = [
    { t: "segment", from: [0, 0], to: [0, top + 0.5] },
    { t: "segment", from: [0, 0], to: [data.length * (bw + gap) + x0 + 0.6, 0] },
  ];
  for (let v = stepV; v <= top; v += stepV) {
    elements.push({ t: "segment", from: [-0.08, v], to: [0.08, v] });
    elements.push({ t: "label", at: [-0.25, v], text: String(v), anchor: "end" });
  }
  elements.push({ t: "label", at: [-0.25, 0], text: "0", anchor: "end" });
  data.forEach((d, i) => {
    const x = x0 + i * (bw + gap);
    elements.push({
      t: "polygon",
      points: [
        [x, 0],
        [x + bw, 0],
        [x + bw, d.value],
        [x, d.value],
      ],
      fill: "url(#g-blue)",
    });
    elements.push({
      t: "label",
      at: [x + bw / 2, d.value + 0.35],
      text: `${d.value}${unit}`,
      anchor: "middle",
    });
    elements.push({
      t: "label",
      at: [x + bw / 2, -0.55],
      text: d.label,
      anchor: "middle",
    });
  });
  const view = {
    x: [-1.2, data.length * (bw + gap) + x0 + 0.8],
    y: [-1.6, top + 1.6],
  };
  return geo(view, elements, opts.caption);
}

// ---- G5-specific helpers ----

// Area model: rectangle wDths wide x hDths tall; overlap of kW/wD and kH/hD shaded.
function fracMultFig(wD, kW, hD, kH, opts = {}) {
  const w = opts.w ?? wD;
  const h = opts.h ?? hD;
  const elements = [];
  elements.push({
    t: "region",
    points: [
      [0, 0],
      [(kW * w) / wD, 0],
      [(kW * w) / wD, (kH * h) / hD],
      [0, (kH * h) / hD],
    ],
    fill: "url(#g-blue)",
    label: "\\times",
    labelAt: [(kW * w) / (2 * wD), (kH * h) / (2 * hD)],
  });
  elements.push({
    t: "polygon",
    points: [
      [0, 0],
      [w, 0],
      [w, h],
      [0, h],
    ],
    fill: "none",
  });
  for (let i = 1; i < wD; i++) {
    elements.push({ t: "segment", from: [(i * w) / wD, 0], to: [(i * w) / wD, h], dashed: true });
  }
  for (let j = 1; j < hD; j++) {
    elements.push({ t: "segment", from: [0, (j * h) / hD], to: [w, (j * h) / hD], dashed: true });
  }
  elements.push({ t: "label", at: [w / 2, -0.5], text: `$\\frac{${kW}}{${wD}}$ of the width`, anchor: "middle" });
  elements.push({ t: "label", at: [-0.9, h / 2], text: `$\\frac{${kH}}{${hD}}$`, anchor: "middle" });
  return geo({ x: [-2.4, w + 1.5], y: [-1.6, h + 1.2] }, elements, opts.caption);
}

// Mixed numbers: whole squares followed by a fraction bar. specs: [{w,n,k,label}]
function mixedNumFig(specs, opts = {}) {
  const x0 = opts.x0 ?? 0;
  const bw = opts.bw ?? 3.6;
  const bh = opts.bh ?? 0.85;
  const yStep = opts.yStep ?? 1.7;
  const elements = [];
  let maxX = 0;
  let y = opts.y0 ?? 0;
  specs.forEach((s) => {
    let x = x0;
    for (let j = 0; j < s.w; j++) {
      elements.push({
        t: "polygon",
        points: [
          [x, y],
          [x + 0.85, y],
          [x + 0.85, y + 0.85],
          [x, y + 0.85],
        ],
        fill: "url(#g-blue)",
      });
      x += 1.0;
    }
    const bx = x + 0.35;
    elements.push(...fracBarEls(bx, y, bw, bh, s.n, s.k));
    maxX = Math.max(maxX, bx + bw);
    if (s.label) {
      elements.push({ t: "label", at: [bx + bw + 0.35, y + bh / 2], text: s.label, anchor: "start" });
      maxX = Math.max(maxX, bx + bw + s.label.length * 0.35 + 0.5);
    }
    y += yStep;
  });
  const rows = specs.length;
  return geo(
    { x: [x0 - 1, maxX + 1.2], y: [-0.9, rows * yStep + 0.7] },
    elements,
    opts.caption,
  );
}

// Row of `whole` identical fraction bars (whole number x fraction model).
function unitFracRow(whole, n, k, opts = {}) {
  const w = opts.w ?? 1.2;
  const h = opts.h ?? 0.8;
  const gap = opts.gap ?? 0.3;
  const x0 = opts.x0 ?? 0;
  const y0 = opts.y0 ?? 0;
  const elements = [];
  for (let i = 0; i < whole; i++) {
    elements.push(...fracBarEls(x0 + i * (w + gap), y0, w, h, n, k));
  }
  const totalW = whole * (w + gap) - gap;
  return geo(
    { x: [x0 - 0.9, x0 + totalW + 3.2], y: [y0 - 1.4, y0 + h + 1.8] },
    elements,
    opts.caption,
  );
}

// Line plot on a 0..1 fraction scale. fracs: [[num,den],...] one per data point.
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function fracLinePlot(fracs, opts = {}) {
  const step = opts.step ?? 0.25;
  const n = Math.round(1 / step);
  const elements = [{ t: "line", through: [[0, 0], [1, 0]] }];
  for (let i = 0; i <= n; i++) {
    const x = i * step;
    elements.push({ t: "segment", from: [x, -0.16], to: [x, 0.16] });
  }
  const labels =
    opts.labels ??
    Array.from({ length: n + 1 }, (_, i) => {
      if (i === 0) return [0, "0"];
      if (i === n) return [1, "1"];
      const g = gcd(i, n);
      const a = i / g;
      const b = n / g;
      return [i * step, b === 1 ? String(a) : `\\frac{${a}}{${b}}`];
    });
  for (const [x, text] of labels) {
    elements.push({ t: "label", at: [x, -0.62], text, anchor: "middle" });
  }
  const counts = {};
  for (const [a, b] of fracs) {
    const x = a / b;
    counts[x] = (counts[x] || 0) + 1;
  }
  let maxc = 0;
  for (const [xs, c] of Object.entries(counts)) {
    const x = +xs;
    maxc = Math.max(maxc, c);
    for (let j = 0; j < c; j++) {
      elements.push({ t: "segment", from: [x, 0.28 + 0.42 * j], to: [x, 0.52 + 0.42 * j] });
    }
  }
  const top = 0.6 + 0.42 * maxc;
  return geo(
    { x: [-0.9, 1.9], y: [-1.8, Math.max(2.6, top + 0.7)] },
    elements,
    opts.caption,
  );
}

// Coordinate plane with points, optional polygon and segments.
function planeFig(points, opts = {}) {
  const all = [...points.map((p) => p.at)];
  if (opts.poly) all.push(...opts.poly.points);
  if (opts.segments) for (const [a, b] of opts.segments) all.push(a, b);
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const elements = [];
  if (opts.poly) {
    elements.push({
      t: "polygon",
      points: opts.poly.points,
      fill: opts.poly.fill ?? "url(#g-blue)",
      ...(opts.poly.dashed ? { dashed: true } : {}),
    });
  }
  if (opts.segments) {
    for (const [a, b] of opts.segments) {
      elements.push({ t: "segment", from: a, to: b, ...(opts.segDashed ? { dashed: true } : {}) });
    }
  }
  for (const p of points) {
    elements.push({
      t: "point",
      at: p.at,
      label: p.label ?? `(${p.at[0]}, ${p.at[1]})`,
      labelOffset: p.offset ?? [0.4, 0.4],
    });
  }
  const minx = Math.min(-1, ...xs);
  const maxx = Math.max(1, ...xs);
  const miny = Math.min(-1, ...ys);
  const maxy = Math.max(1, ...ys);
  return {
    kind: "geometry",
    grid: true,
    axes: true,
    view: { x: [minx - 0.9, maxx + 0.9], y: [miny - 0.9, maxy + 0.9] },
    elements,
    ...(opts.caption ? { caption: opts.caption } : {}),
  };
}

// Flat polygon (quadrilateral/triangle) with optional right-angle marks, dashed lines, extra elements.
function shapeFig(points, opts = {}) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const elements = [{ t: "polygon", points, fill: "url(#g-blue)" }];
  for (const ra of opts.rightAngles ?? []) {
    elements.push({ t: "rightAngle", at: ra.at, from: ra.from, to: ra.to });
  }
  for (const [a, b] of opts.dashed ?? []) {
    elements.push({ t: "segment", from: a, to: b, dashed: true });
  }
  for (const e of opts.extra ?? []) elements.push(e);
  const pad = opts.pad ?? 1.6;
  return geo(
    {
      x: [Math.min(...xs) - pad, Math.max(...xs) + pad],
      y: [Math.min(...ys) - pad, Math.max(...ys) + pad],
    },
    elements,
    opts.caption,
  );
}

// Isometric-ish rectangular prism (labeled).
function boxFig(l, w, h, opts = {}) {
  const u = opts.unit ?? "cm";
  const fx = 55;
  const fy = 80;
  const fw = 150;
  const fh = 100;
  const dx = 55;
  const dy = -35;
  const shapes = [
    {
      t: "path",
      d: `M${fx} ${fy} L${fx + dx} ${fy + dy} L${fx + fw + dx} ${fy + dy} L${fx + fw} ${fy} Z`,
      fill: "url(#g-green)",
      stroke: "#14532d",
      strokeWidth: 1.5,
    },
    {
      t: "path",
      d: `M${fx + fw} ${fy} L${fx + fw + dx} ${fy + dy} L${fx + fw + dx} ${fy + dy + fh} L${fx + fw} ${fy + fh} Z`,
      fill: "url(#g-amber)",
      stroke: "#92400e",
      strokeWidth: 1.5,
    },
    { t: "rect", x: fx, y: fy, w: fw, h: fh, rx: 4, fill: "url(#g-blue)", stroke: "#1e3a8a", strokeWidth: 1.5 },
  ];
  const labels = [
    { text: `${l} ${u}`, at: [fx + fw / 2, fy + fh + 16], anchor: "middle" },
    { text: `${w} ${u}`, at: [fx + dx / 2 + 4, fy + dy / 2 - 8], anchor: "middle" },
    { text: `${h} ${u}`, at: [fx + fw + dx + 8, fy + dy + fh / 2], anchor: "start" },
  ];
  if (opts.extraLabels) labels.push(...opts.extraLabels);
  return lab(fx + fw + dx + 70, fy + fh - dy + 30, shapes, labels, opts.caption);
}

// ---------------- question helpers ----------------
const R = {
  mcq: (choices, correct) => ({
    type: "mcq",
    choices: choices.map(([id, text]) => ({ id, text })),
    correctChoiceId: correct,
  }),
  num: (parts) => ({
    type: "numeric",
    parts: parts.map((p) => ({ label: p[0], answer: p[1], ...(p[2] ? { unit: p[2] } : {}) })),
  }),
  open: () => ({ type: "open" }),
};
const pr = (kind, name, statement) => ({ kind, name, statement });
const st = (reasoning, marks, markCode, working) => ({
  reasoning,
  ...(working ? { working } : {}),
  marks,
  markCode,
});
const ms = (principles, steps, finalAnswer, commonErrors) => ({
  principles,
  steps,
  finalAnswer,
  ...(commonErrors ? { commonErrors } : {}),
});
const Q = (d, m, stem, fig, resp, markscheme) => ({ d, m, stem, fig, resp, markscheme });

// ---------------- SPECS ----------------
const SPECS = {
  // ---------------- Unit 2: Fraction add/sub review lessons ----------------
  "us-math-g5/unit-2/lesson-2-2.ts": {
    sec: [0, fracBars(
      [
        { n: 12, k: 10, label: "$\\frac{5}{6}=\\frac{10}{12}$" },
        { n: 12, k: 3, label: "$\\frac{1}{4}=\\frac{3}{12}$" },
      ],
      { caption: "Subtraction uses the same common-denominator step as addition." },
    )],
    worked: fracBars(
      [
        { n: 12, k: 10, label: "$\\frac{10}{12}$" },
        { n: 12, k: 3, label: "$-\\frac{3}{12}$" },
        { n: 12, k: 7, label: "$=\\frac{7}{12}$" },
      ],
      { caption: "$\\frac{5}{6}-\\frac{1}{4}=\\frac{10}{12}-\\frac{3}{12}=\\frac{7}{12}$." },
    ),
    qs: [
      Q("foundation", 1,
        "The bars show $\\frac{3}{4}$ and $\\frac{1}{4}$. What is $\\frac{3}{4}-\\frac{1}{4}$?",
        fracBars([{ n: 4, k: 3, label: "$\\frac{3}{4}$" }, { n: 4, k: 1, label: "$\\frac{1}{4}$" }], { caption: "Same denominator — subtract the shaded parts." }),
        R.mcq([["a", "$\\frac{1}{4}$"], ["b", "$\\frac{1}{2}$"], ["c", "$\\frac{2}{3}$"], ["d", "$\\frac{3}{4}$"]], "b"),
        ms([pr("principle", "Subtract like fractions", "Same denominator: subtract numerators, keep the denominator.")],
          [st("$3-1=2$ fourths shaded, which is $\\frac{2}{4}=\\frac{1}{2}$.", 1, "B")],
          "**(b)** $\\frac{1}{2}$",
          ["Subtracting denominators as well as numerators."])),
      Q("core", 1,
        "The bars show $\\frac{5}{6}$ and $\\frac{1}{4}$ rewritten with denominator 12. What is $\\frac{5}{6}-\\frac{1}{4}$?",
        fracBars(
          [
            { n: 12, k: 10, label: "$\\frac{5}{6}=\\frac{10}{12}$" },
            { n: 12, k: 3, label: "$\\frac{1}{4}=\\frac{3}{12}$" },
          ],
          { caption: "$\\frac{10}{12}-\\frac{3}{12}$ leaves 7 twelfths shaded." },
        ),
        R.mcq([["a", "$\\frac{7}{12}$"], ["b", "$\\frac{4}{12}$"], ["c", "$\\frac{9}{12}$"], ["d", "$\\frac{2}{12}$"]], "a"),
        ms([pr("method", "Common denominator", "Rewrite both fractions with denominator 12, then subtract numerators.")],
          [st("$\\frac{10}{12}-\\frac{3}{12}=\\frac{7}{12}$.", 1, "B")],
          "**(a)** $\\frac{7}{12}$",
          ["Subtracting before finding a common denominator."])),
    ],
  },
  "us-math-g5/unit-2/lesson-2-3.ts": {
    sec: [0, mixedNumFig(
      [
        { w: 2, n: 2, k: 1, label: "$2\\frac{1}{2}$" },
        { w: 1, n: 4, k: 3, label: "$1\\frac{3}{4}$" },
      ],
      { caption: "Mixed numbers: whole squares plus a fraction bar." },
    )],
    worked: mixedNumFig(
      [
        { w: 3, n: 2, k: 1, label: "$3\\frac{1}{2}$" },
        { w: 1, n: 4, k: 3, label: "$1\\frac{3}{4}$" },
      ],
      { caption: "$2\\frac{1}{2}+1\\frac{3}{4}$: wholes $2+1=3$, fractions $\\frac{1}{2}+\\frac{3}{4}=\\frac{5}{4}=1\\frac{1}{4}$, total $4\\frac{3}{4}$." },
    ),
    qs: [
      Q("foundation", 1,
        "The picture shows $2\\frac{1}{2}$ and $1\\frac{1}{4}$. What is their sum?",
        mixedNumFig(
          [
            { w: 2, n: 2, k: 1, label: "$2\\frac{1}{2}$" },
            { w: 1, n: 4, k: 1, label: "$1\\frac{1}{4}$" },
          ],
          { caption: "Add the whole squares, then add the fraction bars." },
        ),
        R.mcq([["a", "$3\\frac{3}{4}$"], ["b", "$3\\frac{1}{2}$"], ["c", "$4\\frac{1}{4}$"], ["d", "$3\\frac{2}{4}$"]], "a"),
        ms([pr("method", "Add mixed numbers", "Add wholes, then fractions; regroup if the fractions make a whole.")],
          [st("Wholes: $2+1=3$. Fractions: $\\frac{1}{2}+\\frac{1}{4}=\\frac{2}{4}+\\frac{1}{4}=\\frac{3}{4}$. Total $3\\frac{3}{4}$.", 1, "B")],
          "**(a)** $3\\frac{3}{4}$",
          ["Adding denominators: $\\frac{1}{2}+\\frac{1}{4}\\neq\\frac{2}{6}$."])),
      Q("core", 1,
        "The picture shows $4\\frac{1}{3}-2\\frac{1}{2}$. What is the difference?",
        mixedNumFig(
          [
            { w: 4, n: 3, k: 1, label: "$4\\frac{1}{3}$" },
            { w: 2, n: 2, k: 1, label: "$2\\frac{1}{2}$" },
          ],
          { caption: "Borrow 1 whole when the top fraction is smaller." },
        ),
        R.mcq([["a", "$1\\frac{5}{6}$"], ["b", "$2\\frac{5}{6}$"], ["c", "$1\\frac{2}{3}$"], ["d", "$2\\frac{1}{6}$"]], "a"),
        ms([pr("method", "Subtract mixed numbers", "Convert to sixths: $4\\frac{2}{6}-2\\frac{3}{6}$; borrow 1 whole.")],
          [st("$4\\frac{1}{3}=4\\frac{2}{6}$; borrow: $3\\frac{8}{6}-2\\frac{3}{6}=1\\frac{5}{6}$.", 1, "B")],
          "**(a)** $1\\frac{5}{6}$",
          ["Subtracting $\\frac{2}{6}-\\frac{3}{6}$ without borrowing a whole."])),
    ],
  },
  "us-math-g5/unit-2/lesson-2-4.ts": {
    sec: [0, fracBars(
      [
        { n: 2, k: 1, label: "$\\frac{1}{2}$" },
        { n: 4, k: 2, label: "$\\frac{2}{4}$" },
        { n: 8, k: 4, label: "$\\frac{4}{8}$" },
      ],
      { caption: "Equivalent fractions shade the same amount of the same-length bar." },
    )],
    worked: fracBars(
      [
        { n: 5, k: 2, label: "$\\frac{2}{5}$" },
        { n: 10, k: 4, label: "$\\frac{4}{10}$" },
        { n: 15, k: 6, label: "$\\frac{6}{15}$" },
        { n: 20, k: 8, label: "$\\frac{8}{20}$" },
      ],
      { caption: "$\\frac{2}{5}=\\frac{4}{10}=\\frac{6}{15}=\\frac{8}{20}$ — multiply top and bottom by the same number." },
    ),
    qs: [
      Q("foundation", 1,
        "The bars all show the same shaded amount. Which fraction is equivalent to $\\frac{1}{2}$?",
        fracBars([{ n: 2, k: 1, label: "$\\frac{1}{2}$" }, { n: 4, k: 2, label: "?" }, { n: 6, k: 3, label: "?" }], { caption: "Each bar is the same length with the same fraction shaded." }),
        R.mcq([["a", "$\\frac{2}{4}$"], ["b", "$\\frac{1}{3}$"], ["c", "$\\frac{3}{5}$"], ["d", "$\\frac{2}{3}$"]], "a"),
        ms([pr("definition", "Equivalent fractions", "Same shaded amount: $\\frac{1}{2}=\\frac{2}{4}=\\frac{3}{6}$.")],
          [st("The middle bar has 4 parts with 2 shaded: $\\frac{2}{4}=\\frac{1}{2}$.", 1, "B")],
          "**(a)** $\\frac{2}{4}$",
          ["Picking a fraction that looks similar but shades a different amount."])),
      Q("core", 1,
        "The bars show fractions equivalent to $\\frac{2}{3}$. Which fraction is NOT equivalent to $\\frac{2}{3}$?",
        fracBars(
          [
            { n: 3, k: 2, label: "$\\frac{2}{3}$" },
            { n: 6, k: 4, label: "$\\frac{4}{6}$" },
            { n: 9, k: 6, label: "$\\frac{6}{9}$" },
          ],
          { caption: "All three bars shade two thirds of their length." },
        ),
        R.mcq([["a", "$\\frac{4}{6}$"], ["b", "$\\frac{6}{9}$"], ["c", "$\\frac{3}{5}$"], ["d", "$\\frac{8}{12}$"]], "c"),
        ms([pr("method", "Check equivalence", "Equivalent fractions shade the same amount: $\\frac{2}{3}=\\frac{4}{6}=\\frac{6}{9}=\\frac{8}{12}$.")],
          [st("$\\frac{3}{5}$ shades three fifths, not two thirds — it is not equivalent.", 1, "B")],
          "**(c)** $\\frac{3}{5}$",
          ["Assuming any fraction with a 3 in it matches $\\frac{2}{3}$."])),
    ],
  },
  "us-math-g5/unit-2/lesson-2-5.ts": {
    sec: [0, fracBars(
      [
        { n: 4, k: 3, label: "$\\frac{3}{4}$" },
        { n: 2, k: 1, label: "$\\frac{1}{2}$" },
      ],
      { caption: "Unlike denominators: rewrite both bars with the same number of parts first." },
    )],
    worked: fracBars(
      [
        { n: 12, k: 9, label: "$\\frac{3}{4}=\\frac{9}{12}$" },
        { n: 12, k: 6, label: "$\\frac{1}{2}=\\frac{6}{12}$" },
        { n: 12, k: 12, label: "$=\\frac{15}{12}=1\\frac{3}{12}$" },
      ],
      { caption: "Every fraction skill: common denominators, then add or subtract — regroup mixed numbers when needed." },
    ),
    qs: [
      Q("foundation", 1,
        "The bars show $\\frac{3}{4}$ and $\\frac{1}{2}$ rewritten as twelfths. What is $\\frac{3}{4}+\\frac{1}{2}$?",
        fracBars(
          [
            { n: 12, k: 9, label: "$\\frac{9}{12}$" },
            { n: 12, k: 6, label: "$\\frac{6}{12}$" },
          ],
          { caption: "$9+6=15$ twelfths — more than one whole bar." },
        ),
        R.mcq([["a", "$1\\frac{1}{4}$"], ["b", "$\\frac{4}{6}$"], ["c", "$\\frac{7}{8}$"], ["d", "$1\\frac{1}{2}$"]], "a"),
        ms([pr("method", "Add unlike fractions", "Common denominator 12: $\\frac{9}{12}+\\frac{6}{12}=\\frac{15}{12}=1\\frac{3}{12}=1\\frac{1}{4}$.")],
          [st("$\\frac{15}{12}$ is one whole plus $\\frac{3}{12}=\\frac{1}{4}$.", 1, "B")],
          "**(a)** $1\\frac{1}{4}$",
          ["Writing $\\frac{15}{12}$ instead of regrouping to a mixed number."])),
      Q("core", 1,
        "The picture shows $5\\frac{1}{4}-2\\frac{1}{2}$. What is the difference?",
        mixedNumFig(
          [
            { w: 5, n: 4, k: 1, label: "$5\\frac{1}{4}$" },
            { w: 2, n: 2, k: 1, label: "$2\\frac{1}{2}$" },
          ],
          { caption: "Borrow a whole so the top fraction is bigger than the bottom." },
        ),
        R.mcq([["a", "$2\\frac{3}{4}$"], ["b", "$3\\frac{1}{4}$"], ["c", "$2\\frac{1}{4}$"], ["d", "$3\\frac{3}{4}$"]], "a"),
        ms([pr("method", "Subtract mixed numbers", "In fourths: $5\\frac{1}{4}-2\\frac{2}{4}$; borrow: $4\\frac{5}{4}-2\\frac{2}{4}=2\\frac{3}{4}$.")],
          [st("Wholes $5-2-1=2$ after borrowing; fractions $\\frac{5}{4}-\\frac{2}{4}=\\frac{3}{4}$.", 1, "B")],
          "**(a)** $2\\frac{3}{4}$",
          ["Forgetting to borrow before subtracting the fractions."])),
    ],
  },

  // ---------------- Unit 3: Fraction mult/div ----------------
  "us-math-g5/unit-3/lesson-3-1.ts": {
    sec: [0, fracMultFig(2, 1, 4, 3, { caption: "$\\frac{1}{2}\\times\\frac{3}{4}$: take half of three fourths — the overlap is $\\frac{3}{8}$." })],
    worked: fracMultFig(3, 2, 4, 3, { caption: "$\\frac{2}{3}\\times\\frac{3}{4}=\\frac{6}{12}=\\frac{1}{2}$." }),
    qs: [
      Q("foundation", 1,
        "The grid shows $\\frac{1}{2}$ of the width and $\\frac{2}{3}$ of the height shaded. What is $\\frac{1}{2}\\times\\frac{2}{3}$?",
        fracMultFig(2, 1, 3, 2, { caption: "The darker overlap counts the parts of a part." }),
        R.mcq([["a", "$\\frac{1}{3}$"], ["b", "$\\frac{2}{5}$"], ["c", "$\\frac{1}{6}$"], ["d", "$\\frac{2}{3}$"]], "a"),
        ms([pr("rule", "Multiply fractions", "Multiply numerators and denominators: $\\frac{1}{2}\\times\\frac{2}{3}=\\frac{2}{6}=\\frac{1}{3}$.")],
          [st("$\\frac{2}{6}$ simplifies to $\\frac{1}{3}$ — also the shaded overlap.", 1, "B")],
          "**(a)** $\\frac{1}{3}$",
          ["Adding fractions instead of multiplying them."])),
      Q("core", 1,
        "The grid shows $\\frac{2}{5}\\times\\frac{1}{2}$. How many of the 10 equal parts are shaded?",
        fracMultFig(5, 2, 2, 1, { caption: "2 of 5 columns and 1 of 2 rows overlap — 2 of 10 parts." }),
        R.mcq([["a", "$\\frac{1}{5}$"], ["b", "$\\frac{2}{7}$"], ["c", "$\\frac{4}{5}$"], ["d", "$\\frac{1}{10}$"]], "a"),
        ms([pr("rule", "Multiply fractions", "$\\frac{2}{5}\\times\\frac{1}{2}=\\frac{2}{10}=\\frac{1}{5}$.")],
          [st("2 shaded parts out of 10 is $\\frac{2}{10}=\\frac{1}{5}$.", 1, "B")],
          "**(a)** $\\frac{1}{5}$",
          ["Counting all shaded-looking parts instead of only the overlap."])),
    ],
  },
  "us-math-g5/unit-3/lesson-3-2.ts": {
    sec: [0, unitFracRow(4, 2, 1, { caption: "$4\\times\\frac{1}{2}$: four halves make 2 wholes." })],
    worked: unitFracRow(6, 3, 2, { caption: "$6\\times\\frac{2}{3}=\\frac{12}{3}=4$ — six groups of two thirds." }),
    qs: [
      Q("foundation", 1,
        "Each of the 8 bars shows $\\frac{1}{2}$ shaded. What is $8\\times\\frac{1}{2}$?",
        unitFracRow(8, 2, 1, { w: 1.0, gap: 0.25, caption: "Eight groups of one half." }),
        R.num([["Answer", 4]]),
        ms([pr("principle", "Whole times fraction", "$8\\times\\frac{1}{2}$ is half of 8.")],
          [st("$8\\times\\frac{1}{2}=\\frac{8}{2}=4$.", 1, "B")],
          "4",
          ["Multiplying $8\\times2$ then forgetting to halve, or adding instead."])),
      Q("core", 1,
        "The bars show $10\\times\\frac{3}{5}$. What is the product?",
        unitFracRow(10, 5, 3, { w: 0.95, gap: 0.22, caption: "Ten groups of three fifths." }),
        R.mcq([["a", "6"], ["b", "5"], ["c", "10"], ["d", "8"]], "a"),
        ms([pr("method", "Whole times fraction", "$10\\times\\frac{3}{5}=\\frac{30}{5}=6$.")],
          [st("$\\frac{10}{5}=2$ wholes per group pattern: $10\\times\\frac{3}{5}=6$.", 1, "B")],
          "**(a)** 6",
          ["Multiplying $10\\times3$ and stopping at 30 without dividing by 5."])),
    ],
  },
  "us-math-g5/unit-3/lesson-3-3.ts": {
    sec: [0, fracBars(
      [
        { n: 6, k: 4, label: "$\\frac{2}{3}=\\frac{4}{6}$" },
        { n: 6, k: 1, label: "$\\frac{1}{6}$" },
      ],
      { caption: "How many $\\frac{1}{6}$ pieces fit inside $\\frac{2}{3}$? Count the sixths." },
    )],
    worked: fracBars(
      [
        { n: 6, k: 4, label: "$\\frac{2}{3}=\\frac{4}{6}$" },
        { n: 6, k: 1, label: "$\\frac{1}{6}$" },
        { n: 1, k: 1, label: "x 4" },
      ],
      { caption: "$\\frac{2}{3}\\div\\frac{1}{6}=\\frac{2}{3}\\times6=4$ — flip and multiply." },
    ),
    qs: [
      Q("foundation", 1,
        "The bars show $\\frac{3}{4}$ rewritten as $\\frac{6}{8}$ and one $\\frac{1}{8}$ bar. How many $\\frac{1}{8}$ pieces fit in $\\frac{3}{4}$?",
        fracBars(
          [
            { n: 8, k: 6, label: "$\\frac{3}{4}=\\frac{6}{8}$" },
            { n: 8, k: 1, label: "$\\frac{1}{8}$" },
          ],
          { caption: "Count how many single eighths make six eighths." },
        ),
        R.num([["Pieces", 6]]),
        ms([pr("rule", "Divide by unit fraction", "$\\frac{3}{4}\\div\\frac{1}{8}=\\frac{3}{4}\\times8=6$.")],
          [st("Six eighths divided by one eighth is 6 pieces.", 1, "B")],
          "6",
          ["Subtracting $\\frac{6}{8}-\\frac{1}{8}$ instead of counting how many fit."])),
      Q("core", 1,
        "The bars show $\\frac{3}{4}$ split into fourths and one $\\frac{1}{4}$ bar. What is $\\frac{3}{4}\\div\\frac{1}{4}$?",
        fracBars(
          [
            { n: 4, k: 3, label: "$\\frac{3}{4}$" },
            { n: 4, k: 1, label: "$\\frac{1}{4}$" },
          ],
          { caption: "How many $\\frac{1}{4}$ bars fit in $\\frac{3}{4}$?" },
        ),
        R.mcq([["a", "3"], ["b", "4"], ["c", "2"], ["d", "$\\frac{1}{2}$"]], "a"),
        ms([pr("rule", "Divide fractions", "$\\frac{3}{4}\\div\\frac{1}{4}=\\frac{3}{4}\\times4=3$.")],
          [st("Three fourth-pieces fit inside three fourths.", 1, "B")],
          "**(a)** 3",
          ["Dividing $3\\div4$ or multiplying $\\frac{3}{4}\\times\\frac{1}{4}$."])),
    ],
  },
  "us-math-g5/unit-3/lesson-3-4.ts": {
    sec: [0, fracMultFig(4, 3, 5, 2, { caption: "Practice both operations: multiply parts, divide by the reciprocal." })],
    worked: fracMultFig(4, 3, 5, 2, { caption: "$\\frac{3}{4}\\times\\frac{2}{5}=\\frac{6}{20}=\\frac{3}{10}$; $\\frac{5}{6}\\div\\frac{1}{3}=\\frac{5}{6}\\times3=\\frac{5}{2}=2\\frac{1}{2}$." }),
    qs: [
      Q("foundation", 1,
        "The grid shows $\\frac{2}{3}\\times\\frac{3}{4}$. What is the product in simplest form?",
        fracMultFig(3, 2, 4, 3, { caption: "2 of 3 columns and 3 of 4 rows overlap." }),
        R.mcq([["a", "$\\frac{1}{2}$"], ["b", "$\\frac{6}{12}$"], ["c", "$\\frac{2}{7}$"], ["d", "$\\frac{3}{8}$"]], "a"),
        ms([pr("rule", "Multiply and simplify", "$\\frac{2}{3}\\times\\frac{3}{4}=\\frac{6}{12}=\\frac{1}{2}$.")],
          [st("$\\frac{6}{12}$ reduces to $\\frac{1}{2}$ — simplest form.", 1, "B")],
          "**(a)** $\\frac{1}{2}$",
          ["Stopping at $\\frac{6}{12}$ when simplest form is asked."])),
      Q("core", 1,
        "The bars show $\\frac{3}{4}$ split into eighths and one $\\frac{1}{8}$ bar. What is $\\frac{3}{4}\\div\\frac{1}{8}$?",
        fracBars(
          [
            { n: 8, k: 6, label: "$\\frac{3}{4}=\\frac{6}{8}$" },
            { n: 8, k: 1, label: "$\\frac{1}{8}$" },
          ],
          { caption: "Dividing by $\\frac{1}{8}$ means counting how many eighths fit." },
        ),
        R.mcq([["a", "6"], ["b", "8"], ["c", "3"], ["d", "12"]], "a"),
        ms([pr("rule", "Divide by unit fraction", "$\\frac{3}{4}\\div\\frac{1}{8}=\\frac{3}{4}\\times8=6$.")],
          [st("Six eighths in $\\frac{3}{4}$, so 6 pieces of $\\frac{1}{8}$ fit.", 1, "B")],
          "**(a)** 6",
          ["Multiplying $\\frac{3}{4}\\times\\frac{1}{8}$ instead of by the reciprocal."])),
    ],
  },
  "us-math-g5/unit-3/lesson-3-5.ts": {
    sec: [0, fracMultFig(5, 3, 4, 2, { caption: "Review: multiply numerators and denominators; divide by the reciprocal." })],
    worked: fracBars(
      [
        { n: 4, k: 3, label: "$\\frac{3}{4}$" },
        { n: 4, k: 1, label: "$\\frac{1}{4}$" },
      ],
      { caption: "All fraction multiplication and division skills together." },
    ),
    qs: [
      Q("foundation", 1,
        "The grid shows $\\frac{1}{3}\\times\\frac{3}{5}$. What is the product in simplest form?",
        fracMultFig(3, 1, 5, 3, { caption: "1 of 3 columns and 3 of 5 rows overlap." }),
        R.mcq([["a", "$\\frac{1}{5}$"], ["b", "$\\frac{3}{8}$"], ["c", "$\\frac{1}{15}$"], ["d", "$\\frac{3}{5}$"]], "a"),
        ms([pr("rule", "Multiply fractions", "$\\frac{1}{3}\\times\\frac{3}{5}=\\frac{3}{15}=\\frac{1}{5}$.")],
          [st("$\\frac{3}{15}$ simplifies to $\\frac{1}{5}$.", 1, "B")],
          "**(a)** $\\frac{1}{5}$",
          ["Adding numerators and denominators instead of multiplying."])),
      Q("core", 1,
        "The bars show $\\frac{4}{5}$ split into tenths and $\\frac{1}{5}$ as two tenths. How many $\\frac{1}{5}$ pieces fit in $\\frac{4}{5}$?",
        fracBars(
          [
            { n: 10, k: 8, label: "$\\frac{4}{5}=\\frac{8}{10}$" },
            { n: 10, k: 2, label: "$\\frac{1}{5}=\\frac{2}{10}$" },
          ],
          { caption: "$\\frac{4}{5}\\div\\frac{1}{5}=4$ — four fifth-pieces." },
        ),
        R.mcq([["a", "4"], ["b", "2"], ["c", "5"], ["d", "8"]], "a"),
        ms([pr("rule", "Divide fractions", "$\\frac{4}{5}\\div\\frac{1}{5}=\\frac{4}{5}\\times5=4$.")],
          [st("Four pieces of $\\frac{1}{5}$ make $\\frac{4}{5}$.", 1, "B")],
          "**(a)** 4",
          ["Counting tenths (8) instead of fifths (4)."])),
    ],
  },

  // ---------------- Unit 4: Decimals ----------------
  "us-math-g5/unit-4/lesson-4-1.ts": {
    sec: [0, tbl("Decimal places", ["Digit", "Place", "Value"], [
      ["6", "tenths", "0.6"],
      ["2", "hundredths", "0.02"],
      ["5", "thousandths", "0.005"],
    ], null, "0.625 = 6 tenths + 2 hundredths + 5 thousandths.")],
    worked: numLine(0.55, 0.7, 0.05, [[0.6, "0.6"], [0.7, "0.7"]], [{ x: 0.625, label: "0.625" }], "0.625 is 625 thousandths — past 0.6, before 0.7."),
    qs: [
      Q("foundation", 1,
        "The chart shows the decimal 0.348. What is the value of the digit 4?",
        tbl("Place value of 0.348", ["Digit", "Place", "Value"], [
          ["3", "tenths", "0.3"],
          ["4", "hundredths", "?"],
          ["8", "thousandths", "0.008"],
        ]),
        R.mcq([["a", "$0.4$"], ["b", "$0.04$"], ["c", "$0.004$"], ["d", "$40$"]], "b"),
        ms([pr("definition", "Decimal place value", "The 4 is in the hundredths place: $4\\times0.01=0.04$.")],
          [st("Hundredths means $\\frac{1}{100}$, so the digit 4 is worth $0.04$.", 1, "B")],
          "**(b)** $0.04$",
          ["Reading the digit as tenths (0.4) because it is the second digit."])),
      Q("core", 1,
        "The number line shows 0.45 and 0.5. Which decimal is greater?",
        numLine(0.4, 0.55, 0.05, [[0.45, "0.45"], [0.5, "0.5"]], [{ x: 0.45, label: "0.45" }, { x: 0.5, label: "0.5" }], null),
        R.mcq([["a", "0.5"], ["b", "0.45"], ["c", "0.405"], ["d", "they are equal"]], "a"),
        ms([pr("method", "Compare decimals", "Compare digit by digit: 0.5 = 0.50 > 0.45 because 5 > 4 in tenths.")],
          [st("0.5 sits to the right of 0.45 on the number line, so 0.5 is greater.", 1, "B")],
          "**(a)** 0.5",
          ["Comparing 45 and 50 as whole numbers without aligning decimal places."])),
    ],
  },
  "us-math-g5/unit-4/lesson-4-2.ts": {
    sec: [0, tbl("Align the decimal points", ["Number", "Tenths", "Hundredths"], [
      ["3.45", "4", "5"],
      ["+ 2.70", "7", "0"],
      ["6.15", "1", "5"],
    ], null, "Line up the points, then add right to left like whole numbers.")],
    worked: tbl("Add decimals", ["Number", "Tenths", "Hundredths"], [
      ["3.45", "4", "5"],
      ["+ 2.70", "7", "0"],
      ["6.15", "1", "5"],
    ], null, "$3.45+2.7=3.45+2.70=6.15$."),
    qs: [
      Q("foundation", 1,
        "The table shows $4.56+3.70$ aligned by place value. What is the sum?",
        tbl("Add 4.56 + 3.70", ["Number", "Tenths", "Hundredths"], [
          ["4.56", "5", "6"],
          ["+ 3.70", "7", "0"],
          ["?", "?", "?"],
        ]),
        R.num([["Sum", 8.26]]),
        ms([pr("method", "Add decimals", "Align points: $4.56+3.70$; $6+0=6$, $5+7=12$ carry 1, $4+3+1=8$.")],
          [st("$4.56+3.70=8.26$.", 1, "B")],
          "8.26",
          ["Writing $12.66$ by forgetting the carry, or misplacing the point."])),
      Q("core", 1,
        "The table shows $9.8-4.56$ written as $9.80-4.56$. What is the difference?",
        tbl("Subtract 9.80 - 4.56", ["Number", "Tenths", "Hundredths"], [
          ["9.80", "8", "0"],
          ["- 4.56", "5", "6"],
          ["?", "?", "?"],
        ]),
        R.mcq([["a", "5.24"], ["b", "5.34"], ["c", "4.34"], ["d", "5.26"]], "a"),
        ms([pr("method", "Subtract decimals", "Align points: $9.80-4.56$; borrow for the hundredths: $10-6=4$, $7-5=2$, $9-4=5$.")],
          [st("$9.80-4.56=5.24$.", 1, "B")],
          "**(a)** 5.24",
          ["Subtracting $9.8-4.56$ without padding to $9.80$, getting place-value errors."])),
    ],
  },
  "us-math-g5/unit-4/lesson-4-3.ts": {
    sec: [0, tbl("Multiply by powers of 10", ["Expression", "Result"], [
      ["$1.5 \\times 10$", "$15$"],
      ["$1.5 \\times 100$", "$150$"],
      ["$45 \\div 10$", "$4.5$"],
      ["$45 \\div 100$", "$0.45$"],
    ], null, "Multiply: shift the point right; divide: shift it left.")],
    worked: tbl("Shift the decimal point", ["Expression", "Result"], [
      ["$2.4 \\times 5$", "$12.0=12$"],
      ["$45 \\div 10$", "$4.5$"],
      ["$2.4 \\times 10$", "$24$"],
      ["$45 \\div 100$", "$0.45$"],
    ], null, "$2.4\\times5=12$ and $45\\div10=4.5$."),
    qs: [
      Q("foundation", 1,
        "The table shows the pattern for multiplying by powers of 10. What is $3.6\\times100$?",
        tbl("Powers of 10", ["Expression", "Result"], [
          ["$3.6 \\times 10$", "$36$"],
          ["$3.6 \\times 100$", "?"],
          ["$36 \\div 10$", "$3.6$"],
          ["$36 \\div 100$", "$0.36$"],
        ]),
        R.mcq([["a", "360"], ["b", "36"], ["c", "3.6"], ["d", "3600"]], "a"),
        ms([pr("rule", "Powers of 10", "Each $\\times10$ shifts the point one place right: $3.6\\times100=360$.")],
          [st("Two places right: $3.6 \\to 36 \\to 360$.", 1, "B")],
          "**(a)** 360",
          ["Shifting only one place for $\\times100$."])),
      Q("core", 1,
        "The table shows dividing a decimal by whole numbers and powers of 10. What is $8.4\\div4$?",
        tbl("Divide decimals", ["Expression", "Result"], [
          ["$8.4 \\div 4$", "?"],
          ["$8.4 \\div 2$", "$4.2$"],
          ["$8.4 \\div 10$", "$0.84$"],
        ]),
        R.mcq([["a", "2.1"], ["b", "21"], ["c", "0.21"], ["d", "2.01"]], "a"),
        ms([pr("method", "Divide decimals", "Divide as whole numbers then place the point: $84\\div4=21$, so $8.4\\div4=2.1$.")],
          [st("$8.4\\div4=2.1$ — check: $2.1\\times4=8.4$.", 1, "B")],
          "**(a)** 2.1",
          ["Writing 21 and forgetting the decimal point."])),
    ],
  },
  "us-math-g5/unit-4/lesson-4-4.ts": {
    sec: [0, tbl("Shopping receipt", ["Item", "Price"], [
      ["Shirt", "$24.99$"],
      ["x 3", "$74.97$"],
      ["Paid", "$100.00$"],
      ["Change", "$25.03$"],
    ], null, "Word problems: identify the operation, solve with aligned decimals, then check.")],
    worked: tbl("Receipt", ["Item", "Price"], [
      ["Shirt", "$24.99$"],
      ["x 3 shirts", "$74.97$"],
      ["Paid", "$100.00$"],
      ["Change", "$25.03$"],
    ], null, "$24.99\\times3=74.97$; $100-74.97=25.03$ change."),
    qs: [
      Q("foundation", 1,
        "The table shows books costing $12.75 each. What is the total cost for 3 books?",
        tbl("Book order", ["Item", "Price"], [
          ["Book", "$12.75$"],
          ["x 3", "?"],
        ]),
        R.num([["Total", 38.25, "$"]]),
        ms([pr("method", "Multiply decimals", "$12.75\\times3=38.25$ — multiply as whole numbers, then place the point.")],
          [st("$12.75\\times3=38.25$.", 1, "B")],
          "$38.25",
          ["Multiplying $12.75\\times3$ as $36.15$ by misplacing the decimal point."])),
      Q("core", 1,
        "The table shows a restaurant bill split 4 ways after adding a $6.00$ tip. How much does each person pay?",
        tbl("Restaurant bill", ["Item", "Amount"], [
          ["Bill", "$56.40$"],
          ["Tip", "$6.00$"],
          ["Total", "$62.40$"],
          ["Each (divide by 4)", "?"],
        ]),
        R.mcq([["a", "$15.60$"], ["b", "$14.10$"], ["c", "$16.60$"], ["d", "$15.10$"]], "a"),
        ms([pr("method", "Multi-step word problem", "Add first: $56.40+6.00=62.40$; then divide: $62.40\\div4=15.60$.")],
          [st("$62.40\\div4=15.60$ per person.", 1, "B")],
          "**(a)** $15.60$",
          ["Dividing the bill before adding the tip, or dividing by the wrong number."])),
    ],
  },
  "us-math-g5/unit-4/lesson-4-5.ts": {
    sec: [0, numLine(0, 1, 0.1, [[0, "0"], [0.5, "0.5"], [1, "1"]], [{ x: 0.7, label: "0.7" }, { x: 0.07, label: "0.07", above: true }], "0.7 and 0.07 are very different — place value matters.")],
    worked: tbl("Decimal skills", ["Skill", "Example"], [
      ["Place value", "0.625 = 625 thousandths"],
      ["Add/subtract", "$3.45+2.70=6.15$"],
      ["Multiply/divide", "$2.4\\times5=12$; $45\\div10=4.5$"],
    ], null, "All decimal skills together."),
    qs: [
      Q("foundation", 1,
        "The number line shows 0.7 and 0.07. Which is greater?",
        numLine(0, 0.8, 0.1, [[0, "0"], [0.1, "0.1"], [0.7, "0.7"]], [{ x: 0.07, label: "0.07", above: true }, { x: 0.7, label: "0.7" }], "0.07 is near 0; 0.7 is near 1."),
        R.mcq([["a", "0.07"], ["b", "0.7"], ["c", "0.017"], ["d", "they are equal"]], "b"),
        ms([pr("definition", "Decimal place value", "0.7 is 7 tenths; 0.07 is 7 hundredths — tenths are bigger.")],
          [st("0.7 sits far to the right of 0.07 on the number line.", 1, "B")],
          "**(b)** 0.7",
          ["Thinking 7 hundredths equals 7 tenths because both have a 7."])),
      Q("core", 1,
        "The table shows decimal addition worked by aligning points. What is $1.25+2.5$?",
        tbl("Add 1.25 + 2.50", ["Number", "Tenths", "Hundredths"], [
          ["1.25", "2", "5"],
          ["+ 2.50", "5", "0"],
          ["?", "?", "?"],
        ]),
        R.num([["Sum", 3.75]]),
        ms([pr("method", "Add decimals", "Align points: $1.25+2.50=3.75$.")],
          [st("$1.25+2.50=3.75$.", 1, "B")],
          "3.75",
          ["Adding $1.25+2.5$ as $1.50$ by lining up digits instead of decimal points."])),
    ],
  },

  // ---------------- Unit 5: Measurement and Volume ----------------
  "us-math-g5/unit-5/lesson-5-1.ts": {
    sec: [0, boxFig(5, 3, 2, { caption: "Volume = the space inside: length x width x height cubic units." })],
    worked: boxFig(6, 4, 3, { caption: "One layer: $6\\times4=24$ cubes; $\\times3$ high gives $V=72$ cm³." }),
    qs: [
      Q("foundation", 1,
        "The box shows length 4 cm, width 3 cm, height 2 cm. What is its volume?",
        boxFig(4, 3, 2, { caption: "$V=l\\times w\\times h$." }),
        R.num([["Volume", 24, "cm³"]]),
        ms([pr("formula", "Volume of a rectangular prism", "$V=l\\times w\\times h=4\\times3\\times2=24$ cm³.")],
          [st("$4\\times3=12$ per layer, $\\times2=24$.", 1, "B")],
          "24 cm³",
          ["Adding the dimensions or forgetting to multiply all three."])),
      Q("core", 1,
        "The picture shows a cube with edge 5 cm. What is its volume?",
        boxFig(5, 5, 5, { caption: "A cube has equal length, width and height." }),
        R.num([["Volume", 125, "cm³"]]),
        ms([pr("formula", "Volume of a cube", "$V=s^3=5\\times5\\times5=125$ cm³.")],
          [st("$5\\times5=25$ per layer, $\\times5=125$.", 1, "B")],
          "125 cm³",
          ["Computing $5\\times5=25$ and stopping, or adding $5+5+5$."])),
    ],
  },
  "us-math-g5/unit-5/lesson-5-2.ts": {
    sec: [0, tbl("Cubic unit conversions", ["Unit", "Equals"], [
      ["1 cm³", "1 mL"],
      ["1 L", "1,000 cm³ = 1,000 mL"],
      ["1 m³", "1,000 L = 1,000,000 cm³"],
    ], null, "Each dimension is 10x bigger, so volume is 10 x 10 x 10 = 1,000x.")],
    worked: tbl("Convert volume", ["Start", "=", "End"], [
      ["$2{,}500$ cm³", "$2{,}500$ mL", "$2.5$ L"],
      ["$3$ m³", "$3{,}000{,}000$ cm³", "$3{,}000$ L"],
    ], null, "$2{,}500$ cm³ $=2.5$ L."),
    qs: [
      Q("foundation", 1,
        "The chart shows $1$ L $=1{,}000$ cm³. How many liters is $4{,}500$ cm³?",
        tbl("Liters to cubic centimeters", ["Liters", "cm³"], [
          ["$1$ L", "$1{,}000$ cm³"],
          ["$3$ L", "$3{,}000$ cm³"],
          ["$4.5$ L", "?"],
        ]),
        R.num([["cm³", 4500]]),
        ms([pr("conversion", "Volume units", "Divide cm³ by 1,000 to get liters: $4{,}500\\div1{,}000=4.5$ L.")],
          [st("$4.5$ L is $4.5\\times1{,}000=4{,}500$ cm³.", 1, "B")],
          "4,500 cm³",
          ["Multiplying by 1,000 instead of dividing when converting to liters."])),
      Q("core", 2,
        "The pool measures 10 m long, 5 m wide and 2 m deep. What is its volume in cubic metres and in liters?",
        boxFig(10, 5, 2, { unit: "m", caption: "Pool: $V=10\\times5\\times2=100$ m³. Then convert: $100$ m³ $=100{,}000$ L." }),
        R.num([["Cubic metres", 100, "m³"], ["Liters", 100000, "L"]]),
        ms([pr("formula", "Volume", "$V=10\\times5\\times2=100$ m³.")],
          [
            st("$10\\times5=50$ per layer, $\\times2=100$ m³.", 1, "M"),
            st("$1$ m³ $=1{,}000$ L, so $100$ m³ $=100\\times1{,}000=100{,}000$ L.", 1, "B"),
          ],
          "100 m³ = 100,000 L",
          ["Converting m³ to liters by multiplying by 100 instead of 1,000."])),
    ],
  },
  "us-math-g5/unit-5/lesson-5-3.ts": {
    sec: [0, planeFig([{ at: [3, 2], label: "A" }, { at: [-2, 1], label: "B" }, { at: [1, -3], label: "C" }], { caption: "The coordinate plane: x-axis horizontal, y-axis vertical, origin (0, 0)." })],
    worked: planeFig([{ at: [4, -2], label: "P" }], { caption: "Plot (4, -2): 4 right, 2 down — negative y goes below the x-axis." }),
    qs: [
      Q("foundation", 1,
        "The plane shows point P. What are its coordinates?",
        planeFig([{ at: [3, 4], label: "P", offset: [-1.4, 0.4] }], { caption: "Count right/left for x, up/down for y." }),
        R.mcq([["a", "(3, 4)"], ["b", "(4, 3)"], ["c", "(-3, 4)"], ["d", "(3, -4)"]], "a"),
        ms([pr("definition", "Ordered pair", "$(x, y)$: x first (horizontal), y second (vertical).")],
          [st("P is 3 right and 4 up from the origin: $(3, 4)$.", 1, "B")],
          "**(a)** $(3, 4)$",
          ["Swapping the coordinates and reading $(4, 3)$."])),
      Q("core", 1,
        "The plane shows a rectangle with vertices (1, 1), (4, 1), (4, 3) and (1, 3). What is its area?",
        planeFig([], {
          poly: { points: [[1, 1], [4, 1], [4, 3], [1, 3]], fill: "url(#g-blue)" },
          caption: "Count units along each side, then multiply.",
        }),
        R.num([["Area", 6, "square units"]]),
        ms([pr("method", "Area on the coordinate plane", "Length $=4-1=3$, width $=3-1=2$; area $=3\\times2=6$.")],
          [st("Length $=3$ units, width $=2$ units, area $=3\\times2=6$ square units.", 1, "B")],
          "6 square units",
          ["Multiplying $4\\times3$ using the coordinates instead of the side lengths."])),
    ],
  },
  "us-math-g5/unit-5/lesson-5-4.ts": {
    sec: [0, boxFig(8, 6, 4, { caption: "Volume practice: $V=l\\times w\\times h$; count how many small cubes fit." })],
    worked: boxFig(9, 7, 5, { caption: "$V=9\\times7\\times5=315$ cm³." }),
    qs: [
      Q("foundation", 1,
        "The box measures 7 cm by 5 cm by 3 cm. What is its volume?",
        boxFig(7, 5, 3, { caption: "$V=7\\times5\\times3$." }),
        R.num([["Volume", 105, "cm³"]]),
        ms([pr("formula", "Volume", "$V=7\\times5\\times3=105$ cm³.")],
          [st("$7\\times5=35$ per layer, $\\times3=105$.", 1, "B")],
          "105 cm³",
          ["Multiplying only two dimensions."])),
      Q("core", 2,
        "The cube has edge 6 cm. How many cubes of edge 3 cm fit inside it?",
        boxFig(6, 6, 6, { caption: "Big cube $V=216$ cm³; small cube $V=3\\times3\\times3=27$ cm³." }),
        R.mcq([["a", "8"], ["b", "6"], ["c", "36"], ["d", "12"]], "a"),
        ms([pr("method", "Volume division", "$216\\div27=8$ small cubes fit.")],
          [
            st("Big volume $=6\\times6\\times6=216$ cm³.", 1, "M"),
            st("Small cube $=27$ cm³; $216\\div27=8$.", 1, "B"),
          ],
          "**(a)** 8",
          ["Dividing edge lengths $6\\div3=2$ and cubing incorrectly, or forgetting the small cube's volume is 27."])),
    ],
  },
  "us-math-g5/unit-5/lesson-5-5.ts": {
    sec: [0, boxFig(4, 3, 2, { caption: "Measurement review: volume, unit conversion and the coordinate plane." })],
    worked: planeFig([{ at: [2, 3], label: "Q" }, { at: [-1, -2], label: "R" }], { caption: "Use all measurement skills: volume, conversions, coordinates." }),
    qs: [
      Q("foundation", 1,
        "The box measures 6 cm by 4 cm by 2 cm. What is its volume?",
        boxFig(6, 4, 2, { caption: "$V=l\\times w\\times h$." }),
        R.num([["Volume", 48, "cm³"]]),
        ms([pr("formula", "Volume", "$V=6\\times4\\times2=48$ cm³.")],
          [st("$6\\times4=24$ per layer, $\\times2=48$.", 1, "B")],
          "48 cm³",
          ["Adding the dimensions instead of multiplying."])),
      Q("core", 1,
        "The plane shows point Q at (-2, 3). In which quadrant is it?",
        planeFig([{ at: [-2, 3], label: "Q", offset: [-1.5, 0.4] }], { caption: "Quadrant II: left of the y-axis, above the x-axis." }),
        R.mcq([["a", "Quadrant II"], ["b", "Quadrant I"], ["c", "Quadrant III"], ["d", "Quadrant IV"]], "a"),
        ms([pr("definition", "Quadrants", "x negative + y positive = Quadrant II (upper left).")],
          [st("Q is 2 left and 3 up — upper-left quadrant.", 1, "B")],
          "**(a)** Quadrant II",
          ["Ignoring the signs and calling it Quadrant I."])),
    ],
  },

  // ---------------- Unit 6: Geometry ----------------
  "us-math-g5/unit-6/lesson-6-1.ts": {
    sec: [0, shapeFig([[0, 0], [5, 0], [5, 3], [0, 3]], {
      rightAngles: [
        { at: [0, 0], from: [5, 0], to: [0, 3] },
        { at: [5, 0], from: [0, 0], to: [5, 3] },
        { at: [5, 3], from: [5, 0], to: [0, 3] },
        { at: [0, 3], from: [0, 0], to: [5, 3] },
      ],
      caption: "A rectangle: 4 right angles, opposite sides equal — a special parallelogram.",
    })],
    worked: shapeFig([[0, 0], [4, 0], [4, 4], [0, 4]], {
      rightAngles: [
        { at: [0, 0], from: [4, 0], to: [0, 4] },
        { at: [4, 0], from: [0, 0], to: [4, 4] },
        { at: [4, 4], from: [4, 0], to: [0, 4] },
        { at: [0, 4], from: [0, 0], to: [4, 4] },
      ],
      caption: "A square is a rectangle AND a rhombus — it has both properties.",
    }),
    qs: [
      Q("foundation", 1,
        "The shape has 4 right angles but its sides are not all equal. What is it?",
        shapeFig([[0, 0], [5, 0], [5, 2], [0, 2]], {
          rightAngles: [{ at: [0, 0], from: [5, 0], to: [0, 2] }],
          caption: "Right angles marked; top and bottom are longer than the sides.",
        }),
        R.mcq([["a", "Rectangle"], ["b", "Square"], ["c", "Rhombus"], ["d", "Trapezoid"]], "a"),
        ms([pr("definition", "Rectangle", "4 right angles + opposite sides equal (not necessarily all equal).")],
          [st("Right angles rule out rhombus/trapezoid; unequal adjacent sides rule out square — it is a rectangle.", 1, "B")],
          "**(a)** Rectangle",
          ["Calling it a square because it has right angles."])),
      Q("core", 1,
        "The shape has 4 equal sides but its angles are not right angles. What is it?",
        shapeFig([[0, 0], [4, 1.5], [6, 3], [2, 1.5]], {
          caption: "All four sides equal (ticks), but the angles lean — no right angles.",
        }),
        R.mcq([["a", "Rhombus"], ["b", "Square"], ["c", "Rectangle"], ["d", "Trapezoid"]], "a"),
        ms([pr("definition", "Rhombus", "4 equal sides; angles need not be 90°.")],
          [st("Equal sides without right angles = rhombus.", 1, "B")],
          "**(a)** Rhombus",
          ["Calling it a square — a square also needs 4 right angles."])),
    ],
  },
  "us-math-g5/unit-6/lesson-6-2.ts": {
    sec: [0, planeFig([], { poly: { points: [[2, 1], [6, 1], [6, 4], [2, 4]] }, caption: "A rectangle on the coordinate plane — side lengths come from subtracting coordinates." })],
    worked: planeFig([], { poly: { points: [[1, 1], [5, 1], [5, 3], [1, 3]] }, caption: "Length $=5-1=4$, width $=3-1=2$, area $=8$ square units." }),
    qs: [
      Q("foundation", 1,
        "The rectangle has vertices (1, 2), (5, 2), (5, 5) and (1, 5). What is its area?",
        planeFig([], { poly: { points: [[1, 2], [5, 2], [5, 5], [1, 5]] }, caption: "Subtract coordinates to get side lengths." }),
        R.num([["Area", 12, "square units"]]),
        ms([pr("method", "Area from coordinates", "Length $=5-1=4$, width $=5-2=3$; area $=4\\times3=12$.")],
          [st("$4\\times3=12$ square units.", 1, "B")],
          "12 square units",
          ["Multiplying the coordinates $5\\times5$ instead of the side lengths."])),
      Q("core", 1,
        "The segment joins (2, 3) and (7, 3) on the plane. How long is it?",
        planeFig([{ at: [2, 3], label: "A", offset: [0, 0.5] }, { at: [7, 3], label: "B", offset: [0, 0.5] }], { segments: [[[2, 3], [7, 3]]], caption: "Same y-value — count the horizontal units." }),
        R.num([["Length", 5, "units"]]),
        ms([pr("method", "Distance on a horizontal line", "Distance $=7-2=5$ units.")],
          [st("$7-2=5$ units.", 1, "B")],
          "5 units",
          ["Counting grid squares including both endpoints and getting 6."])),
    ],
  },
  "us-math-g5/unit-6/lesson-6-3.ts": {
    sec: [0, shapeFig([[0, 0], [5, 0], [2.5, 4.3]], {
      dashed: [[[2.5, 0], [2.5, 4.3]]],
      caption: "A line of symmetry folds the shape onto itself — shown here for an equilateral triangle.",
    })],
    worked: shapeFig([[0, 0], [5, 0], [5, 3], [0, 3]], {
      dashed: [[[2.5, 0], [2.5, 3]], [[0, 1.5], [5, 1.5]]],
      caption: "A rectangle has 2 lines of symmetry: one vertical, one horizontal through the midpoints.",
    }),
    qs: [
      Q("foundation", 1,
        "The equilateral triangle shows one of its lines of symmetry. How many lines of symmetry does it have in total?",
        shapeFig([[0, 0], [5, 0], [2.5, 4.3]], {
          dashed: [[[2.5, 0], [2.5, 4.3]]],
          caption: "One line shown — an equilateral triangle has one from each vertex to the opposite side.",
        }),
        R.mcq([["a", "3"], ["b", "1"], ["c", "2"], ["d", "0"]], "a"),
        ms([pr("definition", "Line of symmetry", "A fold line where both halves match exactly.")],
          [st("An equilateral triangle has 3 lines — one from each vertex to the midpoint of the opposite side.", 1, "B")],
          "**(a)** 3",
          ["Counting only the line drawn in the figure."])),
      Q("core", 1,
        "Which shape has infinitely many lines of symmetry?",
        geo({ x: [-3.5, 3.5], y: [-3.5, 3.5] }, [
          { t: "circle", center: [0, 0], r: 3, fill: "url(#g-blue)" },
          { t: "segment", from: [-3, 0], to: [3, 0], dashed: true },
          { t: "segment", from: [0, -3], to: [0, 3], dashed: true },
          { t: "label", at: [0, -3.6], text: "every diameter is a line of symmetry", anchor: "middle" },
        ], "A circle folds onto itself along any diameter."),
        R.mcq([["a", "Circle"], ["b", "Square"], ["c", "Rectangle"], ["d", "Triangle"]], "a"),
        ms([pr("definition", "Symmetry", "A circle has infinite lines — every diameter works.")],
          [st("Polygons have a finite count; a circle has infinitely many.", 1, "B")],
          "**(a)** Circle",
          ["Picking the square, which has only 4 lines."])),
    ],
  },
  "us-math-g5/unit-6/lesson-6-4.ts": {
    sec: [0, tbl("Shape hierarchy", ["Shape", "Properties"], [
      ["Square", "Rectangle + rhombus: 4 right angles AND 4 equal sides"],
      ["Rectangle", "4 right angles, opposite sides equal"],
      ["Rhombus", "4 equal sides, angles not necessarily 90°"],
      ["Parallelogram", "Opposite sides parallel and equal"],
    ], null, "A square sits inside both the rectangle and rhombus families.")],
    worked: tbl("Properties", ["Question", "Answer"], [
      ["Is a rhombus always a square?", "No — it may lack right angles"],
      ["Is a square always a rhombus?", "Yes — it has 4 equal sides"],
      ["Is a square always a rectangle?", "Yes — it has 4 right angles"],
    ], null, "Check the defining properties, not just the name."),
    qs: [
      Q("foundation", 1,
        "The hierarchy table shows squares inside both families. Is every rhombus a square?",
        tbl("Hierarchy", ["Inside", "Contains"], [
          ["Rectangle family", "Square, rectangle"],
          ["Rhombus family", "Square, rhombus"],
          ["Parallelogram family", "All of the above"],
        ]),
        R.mcq([["a", "No — a rhombus may not have right angles"], ["b", "Yes — all rhombuses are squares"], ["c", "Yes — they are the same shape"], ["d", "Only if it is also a rectangle"]], "a"),
        ms([pr("definition", "Rhombus vs square", "Rhombus needs only 4 equal sides; square also needs 4 right angles.")],
          [st("A slanted rhombus has equal sides but no right angles, so not every rhombus is a square.", 1, "B")],
          "**(a)** No — a rhombus may not have right angles",
          ["Assuming equal sides automatically means right angles."])),
      Q("core", 1,
        "The shape has 4 equal sides AND 4 right angles. What is it?",
        shapeFig([[0, 0], [4, 0], [4, 4], [0, 4]], {
          caption: "Both rhombus and rectangle properties at once.",
        }),
        R.mcq([["a", "Square"], ["b", "Rhombus"], ["c", "Rectangle"], ["d", "Parallelogram"]], "a"),
        ms([pr("definition", "Square", "4 equal sides + 4 right angles — the most specific name.")],
          [st("It fits rhombus and rectangle too, but 'square' is the most specific classification.", 1, "B")],
          "**(a)** Square",
          ["Stopping at 'rectangle' and missing the more specific name."])),
    ],
  },
  "us-math-g5/unit-6/lesson-6-5.ts": {
    sec: [0, planeFig([{ at: [1, 1], label: "A" }, { at: [5, 1], label: "B" }, { at: [5, 4], label: "C" }, { at: [1, 4], label: "D" }], { poly: { points: [[1, 1], [5, 1], [5, 4], [1, 4]] }, caption: "Geometry review: coordinates, classification and symmetry together." })],
    worked: shapeFig([[0, 0], [5, 0], [2.5, 4.3]], {
      dashed: [[[2.5, 0], [2.5, 4.3]], [[0, 0], [5, 4.3]], [[5, 0], [0, 4.3]]],
      caption: "An equilateral triangle has 3 lines of symmetry — one from each vertex.",
    }),
    qs: [
      Q("foundation", 1,
        "The plane shows a rectangle from (2, 1) to (5, 4). What is its perimeter?",
        planeFig([], { poly: { points: [[2, 1], [5, 1], [5, 4], [2, 4]] }, caption: "Sides: $5-2=3$ and $4-1=3$." }),
        R.num([["Perimeter", 12, "units"]]),
        ms([pr("method", "Perimeter from coordinates", "Sides are 3 and 3 units; $P=2(3+3)=12$.")],
          [st("$3+3+3+3=12$ units.", 1, "B")],
          "12 units",
          ["Multiplying $3\\times3=9$ (that is the area, not the perimeter)."])),
      Q("core", 1,
        "The rectangle shows its lines of symmetry. How many does a rectangle have?",
        shapeFig([[0, 0], [5, 0], [5, 3], [0, 3]], {
          dashed: [[[2.5, 0], [2.5, 3]], [[0, 1.5], [5, 1.5]]],
          caption: "Two fold lines: vertical and horizontal through the midpoints.",
        }),
        R.num([["Lines", 2]]),
        ms([pr("definition", "Symmetry", "A rectangle folds onto itself vertically and horizontally — 2 lines.")],
          [st("The diagonals do not match, so only 2 lines of symmetry.", 1, "B")],
          "2",
          ["Counting the diagonals as symmetry lines."])),
    ],
  },

  // ---------------- Unit 7: Data Analysis ----------------
  "us-math-g5/unit-7/lesson-7-1.ts": {
    sec: [0, fracLinePlot([[1, 4], [1, 2], [1, 2], [3, 4], [1, 2], [1, 4]], { caption: "Each stacked mark is one data point at that fraction." })],
    worked: fracLinePlot([[1, 4], [1, 2], [1, 2], [3, 4], [1, 2], [1, 4]], { caption: "$\\frac{1}{2}$ has the most marks (3), so it is the most common value." }),
    qs: [
      Q("foundation", 1,
        "The line plot shows marks at $\\frac{1}{4}$, $\\frac{1}{2}$, $\\frac{1}{2}$ and $\\frac{3}{4}$. Which value is most common?",
        fracLinePlot([[1, 4], [1, 2], [1, 2], [3, 4]], { caption: "Count the marks at each fraction." }),
        R.mcq([["a", "$\\frac{1}{4}$"], ["b", "$\\frac{1}{2}$"], ["c", "$\\frac{3}{4}$"], ["d", "They are all equal"]], "b"),
        ms([pr("definition", "Frequency", "The value with the most marks has the highest frequency.")],
          [st("$\\frac{1}{2}$ has 2 marks — more than $\\frac{1}{4}$ or $\\frac{3}{4}$.", 1, "B")],
          "**(b)** $\\frac{1}{2}$",
          ["Picking the largest fraction instead of the most frequent."])),
      Q("core", 1,
        "The line plot shows the data $\\frac{1}{4}, \\frac{1}{2}, \\frac{1}{2}, \\frac{3}{4}, \\frac{1}{2}, \\frac{1}{4}$. How many data points are there?",
        fracLinePlot([[1, 4], [1, 2], [1, 2], [3, 4], [1, 2], [1, 4]], { caption: "Count every mark, including stacked ones." }),
        R.num([["Data points", 6]]),
        ms([pr("method", "Count marks", "2 marks at $\\frac{1}{4}$, 3 at $\\frac{1}{2}$, 1 at $\\frac{3}{4}$: $2+3+1=6$.")],
          [st("Total marks $=6$ data points.", 1, "B")],
          "6",
          ["Counting only the distinct values (3) instead of all marks."])),
    ],
  },
  "us-math-g5/unit-7/lesson-7-2.ts": {
    sec: [0, planeFig([{ at: [1, 2] }, { at: [2, 4] }, { at: [3, 6] }, { at: [4, 8] }], { caption: "Points on a coordinate graph — look for the trend they make.", poly: undefined, segments: undefined })],
    worked: planeFig([{ at: [1, 10] }, { at: [2, 15] }, { at: [3, 20] }, { at: [4, 25] }], { caption: "Each step right adds 5 on the y-axis — an increasing trend." }),
    qs: [
      Q("foundation", 1,
        "The graph plots (1, 2), (2, 4), (3, 6) and (4, 8). What pattern do the points show?",
        planeFig([{ at: [1, 2] }, { at: [2, 4] }, { at: [3, 6] }, { at: [4, 8] }], { caption: "y doubles as x increases by 1." }),
        R.mcq([["a", "y increases by 2 each step"], ["b", "y decreases each step"], ["c", "y stays constant"], ["d", "no pattern"]], "a"),
        ms([pr("method", "Identify a trend", "From (1,2) to (4,8): each +1 in x gives +2 in y.")],
          [st("The points rise steadily — increasing by 2 each step.", 1, "B")],
          "**(a)** y increases by 2 each step",
          ["Describing the graph as random because the points are not connected."])),
      Q("core", 1,
        "The graph shows points (2, 5), (4, 5) and (6, 5). What trend does it show?",
        planeFig([{ at: [2, 5] }, { at: [4, 5] }, { at: [6, 5] }], { caption: "All points have the same y-value." }),
        R.mcq([["a", "Constant — a horizontal line"], ["b", "Increasing"], ["c", "Decreasing"], ["d", "No trend"]], "a"),
        ms([pr("method", "Read a trend", "Same y for every x means the dependent variable does not change.")],
          [st("All y-values are 5 — the trend is constant.", 1, "B")],
          "**(a)** Constant",
          ["Calling it increasing because x grows."])),
    ],
  },
  "us-math-g5/unit-7/lesson-7-3.ts": {
    sec: [0, barFig([{ label: "Jan", value: 12 }, { label: "Feb", value: 15 }, { label: "Mar", value: 18 }, { label: "Apr", value: 21 }], { unit: "", caption: "Interpreting data: read values, find patterns, draw conclusions." })],
    worked: barFig([{ label: "Q1", value: 20 }, { label: "Q2", value: 25 }, { label: "Q3", value: 30 }, { label: "Q4", value: 35 }], { caption: "Sales grow every quarter — the business is improving." }),
    qs: [
      Q("foundation", 1,
        "The bar graph shows quiz scores for five students: 6, 8, 7, 9, 10. Which score is highest?",
        barFig([{ label: "A", value: 6 }, { label: "B", value: 8 }, { label: "C", value: 7 }, { label: "D", value: 9 }, { label: "E", value: 10 }], { caption: "The tallest bar is the highest value." }),
        R.mcq([["a", "6"], ["b", "8"], ["c", "9"], ["d", "10"]], "d"),
        ms([pr("method", "Read a bar graph", "Find the tallest bar and read its value label.")],
          [st("Student E's bar reaches 10 — the highest score.", 1, "B")],
          "**(d)** 10",
          ["Reading the last category label instead of the tallest bar."])),
      Q("core", 1,
        "The bar graph shows monthly sales: 12, 15, 18, 21. What is the total sales for the four months?",
        barFig([{ label: "Jan", value: 12 }, { label: "Feb", value: 15 }, { label: "Mar", value: 18 }, { label: "Apr", value: 21 }], { caption: "Add all bar values for a total." }),
        R.num([["Total", 66]]),
        ms([pr("method", "Total from a graph", "$12+15+18+21=66$.")],
          [st("$12+15=27$, $+18=45$, $+21=66$.", 1, "B")],
          "66",
          ["Reporting the highest month (21) instead of the total."])),
    ],
  },
  "us-math-g5/unit-7/lesson-7-4.ts": {
    sec: [0, barFig([{ label: "Apples", value: 8 }, { label: "Oranges", value: 5 }, { label: "Bananas", value: 12 }], { caption: "Bar graphs compare categories — the tallest bar wins." })],
    worked: barFig([{ label: "A", value: 3 }, { label: "B", value: 7 }, { label: "C", value: 4 }, { label: "D", value: 9 }, { label: "E", value: 6 }], { caption: "Category D is highest (9); total $=3+7+4+9+6=29$." }),
    qs: [
      Q("foundation", 1,
        "The bar graph shows rainfall in cm: Jan 4, Feb 7, Mar 2, Apr 9. Which month had the most rain?",
        barFig([{ label: "Jan", value: 4 }, { label: "Feb", value: 7 }, { label: "Mar", value: 2 }, { label: "Apr", value: 9 }], { caption: "Compare bar heights." }),
        R.mcq([["a", "January"], ["b", "February"], ["c", "March"], ["d", "April"]], "d"),
        ms([pr("method", "Compare bars", "April's bar reaches 9 — taller than all others.")],
          [st("April had the most rain: 9 cm.", 1, "B")],
          "**(d)** April",
          ["Choosing February because 7 'looks big' without checking April's 9."])),
      Q("core", 1,
        "Using the same rainfall graph (4, 7, 2, 9 cm), what is the total rainfall for the four months?",
        barFig([{ label: "Jan", value: 4 }, { label: "Feb", value: 7 }, { label: "Mar", value: 2 }, { label: "Apr", value: 9 }], { caption: "Add every bar." }),
        R.num([["Total", 22, "cm"]]),
        ms([pr("method", "Sum the data", "$4+7+2+9=22$ cm.")],
          [st("$4+7=11$, $+2=13$, $+9=22$.", 1, "B")],
          "22 cm",
          ["Adding only three months or reporting the maximum."])),
    ],
  },
  "us-math-g5/unit-7/lesson-7-5.ts": {
    sec: [0, fracLinePlot([[1, 2], [1, 2], [1, 2], [3, 4]], { caption: "Data review: line plots with fractions, coordinate graphs, interpretation." })],
    worked: planeFig([{ at: [1, 10] }, { at: [2, 20] }, { at: [3, 30] }], { caption: "All data skills: plot points, spot the trend, conclude." }),
    qs: [
      Q("foundation", 1,
        "The line plot shows $\\frac{1}{2}$ three times and $\\frac{3}{4}$ once. How many data points are shown?",
        fracLinePlot([[1, 2], [1, 2], [1, 2], [3, 4]], { caption: "Count all the marks." }),
        R.num([["Data points", 4]]),
        ms([pr("method", "Count marks", "3 marks at $\\frac{1}{2}$ plus 1 at $\\frac{3}{4}$ = 4.")],
          [st("$3+1=4$ data points.", 1, "B")],
          "4",
          ["Counting 2 distinct values instead of 4 marks."])),
      Q("core", 1,
        "The graph plots (1, 10), (2, 20) and (3, 30). What does the trend show?",
        planeFig([{ at: [1, 10] }, { at: [2, 20] }, { at: [3, 30] }], { caption: "Each step right adds 10 — steady increase." }),
        R.mcq([["a", "The values are increasing"], ["b", "The values are decreasing"], ["c", "The values are constant"], ["d", "There is no trend"]], "a"),
        ms([pr("method", "Interpret a trend", "y rises by 10 for each +1 in x — increasing.")],
          [st("The points climb steadily upward: increasing trend.", 1, "B")],
          "**(a)** The values are increasing",
          ["Describing only the x-values and missing the y-trend."])),
    ],
  },

  // ---------------- Unit 8: Grade 5 Review ----------------
  "us-math-g5/unit-8/lesson-8-1.ts": {
    sec: [0, tbl("Place value to billions", ["Billions", "Hundred-millions", "Ten-millions", "Millions"], [
      ["2", "3", "4", "5"],
    ], null, "Each place is 10 times the one to its right — all the way to billions.")],
    worked: tbl("Read and round", ["Task", "Answer"], [
      ["4,562,789,013 word form", "four billion, five hundred sixty-two million, ..."],
      ["Greater of 3,456,789,012 and 3,465,789,012", "3,465,789,012"],
      ["Rounded to nearest million", "4,563,000,000"],
    ], null, "Compare digit by digit from the left; round by the place to its right."),
    qs: [
      Q("foundation", 1,
        "The chart shows the number 4,562,789,013. What is the value of the digit 5?",
        tbl("Place value chart", ["Billions", "Hundred-millions", "Ten-millions", "Millions"], [
          ["4", "5", "6", "2"],
        ]),
        R.mcq([["a", "500,000,000"], ["b", "50,000,000"], ["c", "5,000,000"], ["d", "500,000"]], "a"),
        ms([pr("definition", "Place value", "The 5 is in the hundred-millions place: $5\\times100{,}000{,}000=500{,}000{,}000$.")],
          [st("Hundred-millions = $500{,}000{,}000$.", 1, "B")],
          "**(a)** 500,000,000",
          ["Counting places from the right incorrectly and landing on ten-millions."])),
      Q("core", 1,
        "The chart lists two numbers. Which is greater: 3,456,789,012 or 3,465,789,012?",
        tbl("Compare", ["Number A", "Number B"], [
          ["3,456,789,012", "3,465,789,012"],
        ]),
        R.mcq([["a", "3,456,789,012"], ["b", "3,465,789,012"], ["c", "They are equal"], ["d", "Cannot tell"]], "b"),
        ms([pr("method", "Compare numbers", "Same billions and hundred-millions; compare ten-millions: 6 > 5.")],
          [st("At the ten-millions place, B has 6 vs A's 5 — B is greater.", 1, "B")],
          "**(b)** 3,465,789,012",
          ["Comparing the last digits instead of working left to right."])),
    ],
  },
  "us-math-g5/unit-8/lesson-8-2.ts": {
    sec: [0, tbl("Multi-digit operations", ["Operation", "Example"], [
      ["Add", "$45{,}678+32{,}145$"],
      ["Subtract", "$9{,}876-5{,}432$"],
      ["Multiply", "$34\\times25$"],
      ["Divide", "$156\\div4$"],
    ], null, "Line up place values; for decimals, line up the decimal points.")],
    worked: tbl("Four operations", ["Problem", "Answer"], [
      ["$4{,}567+3{,}289$", "$7{,}856$"],
      ["$9{,}876-5{,}432$", "$4{,}444$"],
      ["$34\\times25$", "$850$"],
      ["$3.45+2.7$", "$6.15$"],
    ], null, "All four operations with multi-digit numbers and decimals."),
    qs: [
      Q("foundation", 1,
        "The table shows $45{,}678+32{,}145$ aligned by place value. What is the sum?",
        tbl("Add", ["", "Ten-thousands", "Thousands", "Hundreds", "Tens", "Ones"], [
          ["45,678", "4", "5", "6", "7", "8"],
          ["+32,145", "3", "2", "1", "4", "5"],
          ["?", "?", "?", "?", "?", "?"],
        ]),
        R.num([["Sum", 77823]]),
        ms([pr("method", "Multi-digit addition", "Add column by column with carrying: $8+5=13$, $7+4+1=12$, $6+1+1=8$, $5+2=7$, $4+3=7$.")],
          [st("$45{,}678+32{,}145=77{,}823$.", 1, "B")],
          "77,823",
          ["Forgetting carries or misaligning the columns."])),
      Q("core", 1,
        "The table shows $6{,}543-2{,}198$ aligned by place value. What is the difference?",
        tbl("Subtract", ["", "Thousands", "Hundreds", "Tens", "Ones"], [
          ["6,543", "6", "5", "4", "3"],
          ["-2,198", "2", "1", "9", "8"],
          ["?", "?", "?", "?", "?"],
        ]),
        R.num([["Difference", 4345]]),
        ms([pr("method", "Multi-digit subtraction", "Borrow as needed: $6{,}543-2{,}198=4{,}345$.")],
          [st("Check: $4{,}345+2{,}198=6{,}543$.", 1, "B")],
          "4,345",
          ["Subtracting each column without borrowing, e.g. $3-8$."])),
    ],
  },
  "us-math-g5/unit-8/lesson-8-3.ts": {
    sec: [0, fracBars(
      [
        { n: 12, k: 9, label: "$\\frac{3}{4}=\\frac{9}{12}$" },
        { n: 12, k: 6, label: "$\\frac{1}{2}=\\frac{6}{12}$" },
      ],
      { caption: "Fractions and decimals review — every skill together." },
    )],
    worked: tbl("Mixed operations", ["Problem", "Answer"], [
      ["$\\frac{1}{2}+\\frac{1}{4}$", "$\\frac{3}{4}$"],
      ["$\\frac{2}{3}\\times\\frac{3}{4}$", "$\\frac{1}{2}$"],
      ["$0.5+0.25$", "$0.75$"],
      ["$2.4\\times5$", "$12$"],
    ], null, "Fractions and decimals are two names for parts of a whole."),
    qs: [
      Q("foundation", 1,
        "The bars show $\\frac{2}{3}$ and $\\frac{1}{6}$ rewritten as sixths. What is $\\frac{2}{3}+\\frac{1}{6}$?",
        fracBars(
          [
            { n: 6, k: 4, label: "$\\frac{2}{3}=\\frac{4}{6}$" },
            { n: 6, k: 1, label: "$\\frac{1}{6}$" },
          ],
          { caption: "$4+1=5$ sixths." },
        ),
        R.mcq([["a", "$\\frac{5}{6}$"], ["b", "$\\frac{3}{9}$"], ["c", "$\\frac{1}{2}$"], ["d", "$\\frac{7}{6}$"]], "a"),
        ms([pr("method", "Add fractions", "Common denominator 6: $\\frac{4}{6}+\\frac{1}{6}=\\frac{5}{6}$.")],
          [st("$\\frac{5}{6}$.", 1, "B")],
          "**(a)** $\\frac{5}{6}$",
          ["Adding numerators and denominators: $\\frac{2+1}{3+6}$."])),
      Q("core", 1,
        "The table shows decimal addition by aligning points. What is $7.89+4.56$?",
        tbl("Add decimals", ["Number", "Tenths", "Hundredths"], [
          ["7.89", "8", "9"],
          ["+4.56", "5", "6"],
          ["?", "?", "?"],
        ]),
        R.num([["Sum", 12.45]]),
        ms([pr("method", "Add decimals", "$7.89+4.56=12.45$ — $9+6=15$ carry 1, $8+5+1=14$ carry 1, $7+4+1=12$.")],
          [st("$7.89+4.56=12.45$.", 1, "B")],
          "12.45",
          ["Forgetting carries or misplacing the decimal point."])),
    ],
  },
  "us-math-g5/unit-8/lesson-8-4.ts": {
    sec: [0, boxFig(5, 4, 3, { unit: "m", caption: "Measurement and geometry review: volume, conversions, coordinates, symmetry." })],
    worked: planeFig([{ at: [1, 1], label: "A" }, { at: [4, 1], label: "B" }, { at: [4, 3], label: "C" }, { at: [1, 3], label: "D" }], { poly: { points: [[1, 1], [4, 1], [4, 3], [1, 3]] }, caption: "All measurement and geometry skills together." }),
    qs: [
      Q("foundation", 1,
        "The box measures 5 m by 4 m by 3 m. What is its volume?",
        boxFig(5, 4, 3, { unit: "m", caption: "$V=5\\times4\\times3$." }),
        R.num([["Volume", 60, "m³"]]),
        ms([pr("formula", "Volume", "$V=5\\times4\\times3=60$ m³.")],
          [st("$5\\times4=20$ per layer, $\\times3=60$.", 1, "B")],
          "60 m³",
          ["Multiplying only two dimensions."])),
      Q("core", 1,
        "The plane shows a rectangle with vertices (1, 1), (4, 1), (4, 3) and (1, 3). What is its area?",
        planeFig([], { poly: { points: [[1, 1], [4, 1], [4, 3], [1, 3]] }, caption: "Side lengths: $4-1=3$ and $3-1=2$." }),
        R.num([["Area", 6, "square units"]]),
        ms([pr("method", "Area from coordinates", "Length $=3$, width $=2$; area $=3\\times2=6$.")],
          [st("$3\\times2=6$ square units.", 1, "B")],
          "6 square units",
          ["Multiplying the coordinate values instead of side lengths."])),
    ],
  },
  "us-math-g5/unit-8/lesson-8-5.ts": {
    sec: [0, barFig([{ label: "Class A", value: 14 }, { label: "Class B", value: 18 }, { label: "Class C", value: 16 }], { caption: "Data analysis review: line plots, coordinate graphs, interpretation." })],
    worked: fracLinePlot([[1, 4], [1, 2], [1, 2], [3, 4], [1, 2]], { caption: "All data skills: create plots, graph points, interpret." }),
    qs: [
      Q("foundation", 1,
        "The bar graph shows scores for three classes: A=14, B=18, C=16. Which class scored highest?",
        barFig([{ label: "Class A", value: 14 }, { label: "Class B", value: 18 }, { label: "Class C", value: 16 }], { caption: "Tallest bar = highest score." }),
        R.mcq([["a", "Class A"], ["b", "Class B"], ["c", "Class C"], ["d", "All equal"]], "b"),
        ms([pr("method", "Compare bars", "Class B's bar reaches 18 — the highest.")],
          [st("Class B scored highest with 18.", 1, "B")],
          "**(b)** Class B",
          ["Picking Class A because it is listed first."])),
      Q("core", 1,
        "The line plot shows data at $\\frac{1}{4}$ once, $\\frac{1}{2}$ three times and $\\frac{3}{4}$ once. How many data points are there?",
        fracLinePlot([[1, 4], [1, 2], [1, 2], [3, 4], [1, 2]], { caption: "Count every mark." }),
        R.num([["Data points", 5]]),
        ms([pr("method", "Count marks", "$1+3+1=5$ data points.")],
          [st("$1+3+1=5$ marks total.", 1, "B")],
          "5",
          ["Counting 3 distinct fractions instead of 5 marks."])),
    ],
  },
  "us-math-g5/unit-8/lesson-8-6.ts": {
    sec: [0, tbl("Grade 5 topics", ["Topic", "Key skill"], [
      ["Place value", "Numbers to billions"],
      ["Operations", "All four operations + decimals"],
      ["Fractions", "All four operations + mixed numbers"],
      ["Measurement", "Volume, conversions, coordinate plane"],
      ["Geometry", "Classify shapes, symmetry"],
      ["Data", "Line plots, graphs, interpretation"],
    ], null, "Final review: every Grade 5 skill together.")],
    worked: tbl("Final check", ["Problem", "Answer"], [
      ["$2.4\\times5$", "$12$"],
      ["$45\\div10$", "$4.5$"],
      ["Box $3\\times2\\times2$ volume", "$12$ cm³"],
      ["Point $(2,3)$ quadrant", "I"],
    ], null, "You are a Grade 5 mathematician!"),
    qs: [
      Q("foundation", 1,
        "The table lists Grade 5 topics. Which topic uses the coordinate plane?",
        tbl("Grade 5 topics", ["Topic", "Key skill"], [
          ["Place value", "Numbers to billions"],
          ["Fractions", "Multiply and divide"],
          ["Measurement", "Volume and coordinate plane"],
          ["Data", "Line plots and graphs"],
        ]),
        R.mcq([["a", "Measurement"], ["b", "Fractions"], ["c", "Place value"], ["d", "Decimals only"]], "a"),
        ms([pr("definition", "Coordinate plane", "Plotting ordered pairs is a measurement/geometry skill in Grade 5.")],
          [st("The coordinate plane appears under Measurement (and geometry review).", 1, "B")],
          "**(a)** Measurement",
          ["Picking Fractions because it is a major topic — but it does not use coordinates."])),
      Q("core", 2,
        "The table shows final-review answers. Which row is WRONG?",
        tbl("Check your work", ["Problem", "Shown answer"], [
          ["$\\frac{1}{2}+\\frac{1}{4}$", "$\\frac{3}{4}$"],
          ["$0.5+0.25$", "$0.75$"],
          ["Box $3\\times2\\times2$ volume", "$12$ cm³"],
          ["$2.4\\times5$", "$10.4$"],
        ]),
        R.mcq([["a", "Row 1"], ["b", "Row 2"], ["c", "Row 3"], ["d", "Row 4"]], "d"),
        ms([pr("method", "Verify each answer", "Check every row; find the one that fails.")],
          [
            st("Rows 1–3 are correct: $\\frac{3}{4}$, $0.75$, $12$ cm³.", 1, "M"),
            st("Row 4 is wrong: $2.4\\times5=12$, not $10.4$.", 1, "B"),
          ],
          "**(d)** Row 4",
          ["Stopping at the first row and assuming the rest are right."])),
    ],
  },
};

// ---------------- runner ----------------
function buildQ(cid, i, q) {
  return {
    id: `${cid}-qf${i + 1}`,
    difficulty: q.d,
    totalMarks: q.m,
    stem: q.stem,
    ...(q.fig ? { figure: q.fig } : {}),
    response: q.resp,
    markscheme: q.markscheme,
  };
}

let changed = 0;
for (const [rel, spec] of Object.entries(SPECS)) {
  const file = path.join(ROOT, rel);
  let src = fs.readFileSync(file, "utf8");
  const m = src.match(/concepts:\s*\[\s*\{\s*\n?\s*id:\s*"([^"]+)"/);
  if (!m) { console.log("NO CONCEPT ID", rel); continue; }
  const cid = m[1];

  // section figure — insert AFTER the nth `body:` line
  if (spec.sec) {
    const [idx, fig] = spec.sec;
    const lessonPos = src.indexOf("lesson: {");
    const secPos = src.indexOf("sections: [", lessonPos);
    const endPos = src.indexOf("keyFormulas:", secPos);
    const region = src.slice(secPos, endPos > secPos ? endPos : src.indexOf("workedExample:", secPos));
    const re = /\n            body: [^\n]*/g;
    let mm; let count = -1; let bodyEnd = -1;
    while ((mm = re.exec(region))) {
      count++;
      if (count === idx) {
        bodyEnd = secPos + mm.index + mm[0].length;
        break;
      }
    }
    if (bodyEnd < 0) { console.log("NO SECTION", rel); continue; }
    src = src.slice(0, bodyEnd) + `\n            figure: ${JSON.stringify(fig)},` + src.slice(bodyEnd);
  }

  // workedExample figure
  if (spec.worked) {
    const anchor = "\n        },\n      },\n      questions: [";
    const idx = src.indexOf(anchor);
    if (idx < 0) { console.log("NO WORKED ANCHOR", rel); continue; }
    src = src.slice(0, idx) + `\n          figure: ${JSON.stringify(spec.worked)},` + src.slice(idx);
  }

  // questions — append before the questions array close
  if (spec.qs?.length) {
    const qAnchor = "\n      ],\n    },\n  ],";
    const first = src.indexOf(qAnchor);
    const second = src.indexOf(qAnchor, first + 1);
    if (first < 0 || second >= 0) { console.log("BAD Q ANCHOR", rel, first, second); continue; }
    const text = spec.qs.map((q, i) => "        " + JSON.stringify(buildQ(cid, i, q))).join(",\n") + ",";
    src = src.slice(0, first) + "\n" + text + src.slice(first);
  }

  fs.writeFileSync(file, src);
  changed++;
  console.log("OK", rel);
}
console.log("changed", changed);
