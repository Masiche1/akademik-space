// Temporary script: adds figures + figure-based questions to us-math-g3 lessons.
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

// One fraction bar: n equal parts, first k shaded. x0,y0 = bottom-left, w wide, h tall.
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

// Stacked fraction bars. specs: [{n,k,label?,caption?}]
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
  const view = {
    x: [x0 - 0.8, x0 + w + 4.5],
    y: [-0.8, top + 0.8],
  };
  return geo(view, elements, opts.caption);
}

// Number line: ticks every `step` from min to max; labels at given positions.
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

// Multiplication array: rows x cols unit squares (labeled illustration).
function arrayFig(rows, cols, opts = {}) {
  const cw = opts.cw ?? 42;
  const ch = opts.ch ?? 36;
  const x0 = 30;
  const y0 = 30;
  const shapes = [];
  const fills = ["url(#g-blue)", "url(#g-green)", "url(#g-amber)", "url(#g-rose)", "url(#g-violet)", "url(#g-cyan)"];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      shapes.push({
        t: "rect",
        x: x0 + c * cw,
        y: y0 + r * ch,
        w: cw - 5,
        h: ch - 5,
        rx: 7,
        fill: fills[(r + c) % fills.length],
        stroke: "#334155",
        strokeWidth: 1,
      });
    }
  }
  const labels = [
    { text: `${rows} rows`, at: [8, y0 + (rows * ch) / 2], anchor: "middle" },
    { text: `${cols} columns`, at: [x0 + (cols * cw) / 2, y0 + rows * ch + 16], anchor: "middle" },
  ];
  if (opts.extraLabel) labels.push(opts.extraLabel);
  const width = x0 + cols * cw + 20;
  const height = y0 + rows * ch + 34;
  return lab(width, height, shapes, labels, opts.caption);
}

// Bar chart on a geometry canvas.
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

// Rectangle with side dimension labels.
function rectFig(l, w, opts = {}) {
  const u = opts.unit ?? "";
  const elements = [
    {
      t: "polygon",
      points: [
        [0, 0],
        [l, 0],
        [l, w],
        [0, w],
      ],
      fill: "url(#g-blue)",
    },
  ];
  if (opts.bottom !== false) {
    elements.push({ t: "label", at: [l / 2, -0.55], text: opts.bottomLabel ?? `$${l}${u}$`, anchor: "middle" });
  }
  if (opts.left !== false) {
    elements.push({ t: "label", at: [-0.55, w / 2], text: opts.leftLabel ?? `$${w}${u}$`, anchor: "middle" });
  }
  if (opts.extra) elements.push(...opts.extra);
  return geo({ x: [-1.6, l + 1.6], y: [-1.4, w + 1.4] }, elements, opts.caption);
}

// Unit-square grid rectangle (for area).
function gridRect(l, w, opts = {}) {
  const elements = [
    {
      t: "polygon",
      points: [
        [0, 0],
        [l, 0],
        [l, w],
        [0, w],
      ],
      fill: "url(#g-blue)",
    },
  ];
  for (let x = 1; x < l; x++) {
    elements.push({ t: "segment", from: [x, 0], to: [x, w], dashed: true });
  }
  for (let y = 1; y < w; y++) {
    elements.push({ t: "segment", from: [0, y], to: [l, y], dashed: true });
  }
  elements.push({ t: "label", at: [l / 2, -0.55], text: opts.bottomLabel ?? `${l} units`, anchor: "middle" });
  elements.push({ t: "label", at: [-0.7, w / 2], text: opts.leftLabel ?? `${w} units`, anchor: "middle" });
  if (opts.caption === false) return geo({ x: [-1.8, l + 1.8], y: [-1.5, w + 1.5] }, elements);
  return geo({ x: [-1.8, l + 1.8], y: [-1.5, w + 1.5] }, elements, opts.caption);
}

// Clock face (labeled). hour 1-12, minute 0-59.
function clockFig(hour, minute, opts = {}) {
  const cx = 100;
  const cy = 105;
  const r = 82;
  const pt = (deg, rad) => [cx + rad * Math.sin((deg * Math.PI) / 180), cy - rad * Math.cos((deg * Math.PI) / 180)];
  const mDeg = minute * 6;
  const hDeg = ((hour % 12) + minute / 60) * 30;
  const shapes = [
    { t: "circle", cx, cy, r, fill: "#fef9c3", stroke: "#334155", strokeWidth: 3 },
    { t: "line", x1: cx, y1: cy, x2: pt(hDeg, r * 0.55)[0], y2: pt(hDeg, r * 0.55)[1], stroke: "#1e3a8a", strokeWidth: 6 },
    { t: "line", x1: cx, y1: cy, x2: pt(mDeg, r * 0.8)[0], y2: pt(mDeg, r * 0.8)[1], stroke: "#b91c1c", strokeWidth: 4 },
    { t: "circle", cx, cy, r: 6, fill: "#1e3a8a" },
    { t: "circle", cx, cy: cy - r + 8, r: 4, fill: "#334155" },
    { t: "circle", cx: cx + r - 8, cy, r: 4, fill: "#334155" },
    { t: "circle", cx, cy: cy + r - 8, r: 4, fill: "#334155" },
    { t: "circle", cx: cx - r + 8, cy, r: 4, fill: "#334155" },
  ];
  const labels = [
    { text: "12", at: [cx, cy - r - 14], anchor: "middle" },
    { text: "3", at: [cx + r + 12, cy + 4], anchor: "middle" },
    { text: "6", at: [cx, cy + r + 16], anchor: "middle" },
    { text: "9", at: [cx - r - 12, cy + 4], anchor: "middle" },
  ];
  if (opts.extraLabels) labels.push(...opts.extraLabels);
  return lab(200, 215, shapes, labels, opts.caption ?? "Read the hour hand first, then the minute hand.");
}

// Coordinate grid with labelled points.
function coordFig(points, opts = {}) {
  const xs = points.map((p) => p.at[0]);
  const ys = points.map((p) => p.at[1]);
  const view = opts.view ?? {
    x: [Math.min(-2, ...xs) - 1.5, Math.max(2, ...xs) + 1.5],
    y: [Math.min(-2, ...ys) - 1.5, Math.max(2, ...ys) + 1.5],
  };
  const elements = [];
  if (opts.elements) elements.push(...opts.elements);
  for (const p of points) {
    elements.push({ t: "point", at: p.at, label: p.label ?? `(${p.at[0]},${p.at[1]})`, labelOffset: p.offset ?? [0.4, 0.4] });
  }
  return gridFig(view, elements, opts.caption);
}

// Fraction-of-fraction area model: width split into wDths (kW shaded), height into hDths (kH shaded); overlap shaded.
function fracMultFig(wD, kW, hD, kH, opts = {}) {
  const w = opts.w ?? wD;
  const h = opts.h ?? hD;
  const elements = [];
  // shade the overlapping region (bottom-left kW columns x kH rows)
  elements.push({
    t: "region",
    points: [
      [0, 0],
      [(kW * w) / wD, 0],
      [(kW * w) / wD, (kH * h) / hD],
      [0, (kH * h) / hD],
    ],
    fill: "url(#g-blue)",
    label: "$\\times$",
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

// Elapsed-time / schedule number line. times: [{x, label}], x in "minutes" units.
function timeLine(minX, maxX, step, tickLabels, marks, caption) {
  const elements = [{ t: "line", through: [[minX, 0], [maxX, 0]] }];
  for (let v = minX; v <= maxX + 1e-9; v += step) {
    elements.push({ t: "segment", from: [v, -0.15], to: [v, 0.15] });
  }
  for (const [x, text] of tickLabels) {
    elements.push({ t: "label", at: [x, -0.6], text, anchor: "middle" });
  }
  for (const mk of marks ?? []) {
    elements.push({ t: "point", at: [mk.x, 0], label: mk.label, labelOffset: [0, mk.above ? 0.9 : -1.1] });
    if (mk.line) {
      elements.push({ t: "segment", from: [mk.x, 0], to: [mk.x, mk.line], dashed: true });
    }
  }
  return geo({ x: [minX - 0.8, maxX + 0.8], y: [-2.2, 3] }, elements, caption);
}

// L-shaped polygon with side labels.
function lShapeFig(points, sideLabels, opts = {}) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const elements = [{ t: "polygon", points, fill: "url(#g-blue)" }];
  elements.push(...sideLabels);
  return geo(
    {
      x: [Math.min(...xs) - 1.5, Math.max(...xs) + 1.5],
      y: [Math.min(...ys) - 1.5, Math.max(...ys) + 1.5],
    },
    elements,
    opts.caption,
  );
}
const sideLab = (a, b, text, off = [0, -0.45]) => ({
  t: "label",
  at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
  text,
  offset: off,
  anchor: "middle",
});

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
  "us-math-g3/unit-1/lesson-1-5.ts": {
    sec: [
      0,
      lab(300, 150, [
        { t: "rect", x: 20, y: 40, w: 80, h: 60, fill: "url(#g-blue)", stroke: "#1e3a8a" },
        { t: "rect", x: 110, y: 40, w: 80, h: 60, fill: "url(#g-amber)", stroke: "#92400e" },
        { t: "rect", x: 200, y: 40, w: 80, h: 60, fill: "url(#g-green)", stroke: "#14532d" },
      ], [
        { text: "4", at: [60, 70], anchor: "middle" },
        { text: "6", at: [150, 70], anchor: "middle" },
        { text: "3", at: [240, 70], anchor: "middle" },
        { text: "hundreds", at: [60, 118], anchor: "middle" },
        { text: "tens", at: [150, 118], anchor: "middle" },
        { text: "ones", at: [240, 118], anchor: "middle" },
      ], "463 = 400 + 60 + 3."),
    ],
    worked: numLine(395, 505, 50, [[400, "400"], [500, "500"]], [{ x: 463, label: "463" }], "463 is closer to 500 than to 400."),
    qs: [
      Q("core", 1,
        "The number line shows 382 between 300 and 400. Rounded to the nearest hundred, 382 is...",
        numLine(295, 405, 50, [[300, "300"], [400, "400"]], [{ x: 382, label: "382" }], null),
        R.mcq([["a", "300"], ["b", "400"], ["c", "380"], ["d", "390"]], "b"),
        ms([pr("property", "Rounding to nearest hundred", "Look at the tens digit: 8 ≥ 5, so round up.")],
          [st("382 is past halfway (350) toward 400, so it rounds to 400.", 1, "B")],
          "**(b)** 400",
          ["Rounding to the nearest ten (380) instead of the nearest hundred."])),
      Q("core", 1,
        "The table shows numbers rounded to the nearest ten and nearest hundred. One row is wrong. Which row?",
        tbl("Rounding chart", ["Number", "Nearest ten", "Nearest hundred"], [
          ["463", "460", "400"],
          ["528", "530", "500"],
          ["275", "280", "300"],
          ["612", "610", "600"],
        ]),
        R.mcq([["a", "463 row"], ["b", "528 row"], ["c", "275 row"], ["d", "612 row"]], "a"),
        ms([pr("property", "Rounding", "Nearest ten looks at the ones digit; nearest hundred looks at the tens digit.")],
          [st("463 rounds to 460 to the nearest ten but to 500 — not 400 — to the nearest hundred. The other rows are all correct.", 1, "B")],
          "**(a)** The 463 row",
          ["Checking only the nearest-ten column and missing the nearest-hundred error."])),
    ],
  },

  // ---------------- Unit 2: Multiplication ----------------
  "us-math-g3/unit-2/lesson-2-1.ts": {
    sec: [0, arrayFig(6, 7, { caption: "6 rows of 7 squares — multiplication is equal groups." })],
    worked: numLine(0, 42, 7, [[0, "0"], [7, "7"], [14, "14"], [21, "21"], [28, "28"], [35, "35"], [42, "42"]], [], "Skip count by 7: seven sevens make 42."),
    qs: [
      Q("foundation", 1,
        "The array shows 4 rows of 5 squares. How many squares are there in all?",
        arrayFig(4, 5),
        R.num([["Squares", 20]]),
        ms([pr("principle", "Multiplication as equal groups", "$4 \\times 5$ means 4 groups of 5.")],
          [st("Count by fives four times, or count all squares: $4 \\times 5 = 20$.", 1, "B")],
          "20",
          ["Adding 4 + 5 instead of multiplying."])),
      Q("core", 1,
        "The array shows 3 rows of 6 counters. Which multiplication sentence matches the array?",
        arrayFig(3, 6),
        R.mcq([["a", "$3 \\times 6 = 18$"], ["b", "$3 + 6 = 9$"], ["c", "$6 \\times 6 = 36$"], ["d", "$3 \\times 5 = 15$"]], "a"),
        ms([pr("principle", "Array model", "Rows $\\times$ columns gives the total.")],
          [st("3 rows of 6 is $3 \\times 6 = 18$.", 1, "B")],
          "**(a)** $3 \\times 6 = 18$",
          ["Adding the rows and columns instead of multiplying."])),
    ],
  },
  "us-math-g3/unit-2/lesson-2-2.ts": {
    sec: [0, tbl("Multiplication facts", ["×", "1", "2", "3", "4", "5"], [
      ["6", "6", "12", "18", "24", "30"],
      ["7", "7", "14", "21", "28", "35"],
      ["8", "8", "16", "24", "32", "40"],
      ["9", "9", "18", "27", "36", "45"],
      ["10", "10", "20", "30", "40", "50"],
    ], null, "Facts to know — extend each row to 10.")],
    worked: arrayFig(7, 8, { caption: "$7 \\times 8 = 56$ — also $8 \\times 7$ by the commutative property." }),
    qs: [
      Q("foundation", 1,
        "The table shows part of the 9 times table. What is $9 \\times 7$?",
        tbl("9 times table", ["Fact", "Product"], [
          ["$9 \\times 1$", "9"],
          ["$9 \\times 2$", "18"],
          ["$9 \\times 3$", "27"],
          ["$9 \\times 4$", "36"],
          ["$9 \\times 5$", "45"],
          ["$9 \\times 6$", "54"],
          ["$9 \\times 7$", "?"],
        ]),
        R.mcq([["a", "63"], ["b", "72"], ["c", "56"], ["d", "61"]], "a"),
        ms([pr("principle", "Skip counting", "The 9 times table counts up in nines: 9, 18, 27, ...")],
          [st("After $9 \\times 6 = 54$ comes $54 + 9 = 63$.", 1, "B")],
          "**(a)** 63",
          ["Using the 8 times table or adding incorrectly."])),
      Q("core", 1,
        "The array shows 8 rows of 4 stars. Which fact gives the total number of stars?",
        arrayFig(8, 4),
        R.mcq([["a", "$8 \\times 4 = 32$"], ["b", "$8 + 4 = 12$"], ["c", "$4 \\times 4 = 16$"], ["d", "$8 \\times 8 = 64$"]], "a"),
        ms([pr("principle", "Array model", "Rows $\\times$ columns = total.")],
          [st("8 rows of 4 is $8 \\times 4 = 32$.", 1, "B")],
          "**(a)** $8 \\times 4 = 32$",
          ["Counting only one row or adding instead of multiplying."])),
    ],
  },
  "us-math-g3/unit-2/lesson-2-3.ts": {
    sec: [0, geo({ x: [-1, 16], y: [-1.5, 8] }, [
      { t: "polygon", points: [[0, 0], [10, 0], [10, 6], [0, 6]], fill: "url(#g-blue)" },
      { t: "polygon", points: [[10, 0], [14, 0], [14, 6], [10, 6]], fill: "url(#g-green)" },
      { t: "segment", from: [10, 0], to: [10, 6], dashed: true },
      { t: "label", at: [5, 3], text: "$10$", anchor: "middle" },
      { t: "label", at: [12, 3], text: "$4$", anchor: "middle" },
      { t: "label", at: [7, -0.6], text: "$\\times\\ 6$", anchor: "middle" },
    ], "Break 14 into $10 + 4$: $6 \\times 14 = 6 \\times 10 + 6 \\times 4$.")],
    worked: geo({ x: [-1, 16], y: [-1.5, 8] }, [
      { t: "polygon", points: [[0, 0], [10, 0], [10, 6], [0, 6]], fill: "url(#g-blue)" },
      { t: "polygon", points: [[10, 0], [14, 0], [14, 6], [10, 6]], fill: "url(#g-green)" },
      { t: "segment", from: [10, 0], to: [10, 6], dashed: true },
      { t: "label", at: [5, 3], text: "$6 \\times 10 = 60$", anchor: "middle" },
      { t: "label", at: [12, 3], text: "$6 \\times 4 = 24$", anchor: "middle" },
      { t: "label", at: [7, -0.6], text: "$60 + 24 = 84$", anchor: "middle" },
    ], "$6 \\times 14 = 60 + 24 = 84$."),
    qs: [
      Q("core", 2,
        "The area model shows $7 \\times 13$ split into $7 \\times 10$ and $7 \\times 3$. What is $7 \\times 13$?",
        geo({ x: [-1, 15], y: [-1.5, 8] }, [
          { t: "polygon", points: [[0, 0], [10, 0], [10, 7], [0, 7]], fill: "url(#g-blue)" },
          { t: "polygon", points: [[10, 0], [13, 0], [13, 7], [10, 7]], fill: "url(#g-green)" },
          { t: "segment", from: [10, 0], to: [10, 7], dashed: true },
          { t: "label", at: [5, 3.5], text: "$7 \\times 10 = 70$", anchor: "middle" },
          { t: "label", at: [11.5, 3.5], text: "$7 \\times 3 = 21$", anchor: "middle" },
          { t: "label", at: [6.5, -0.6], text: "$13$ split as $10 + 3$", anchor: "middle" },
        ]),
        R.num([["Answer", 91]]),
        ms([pr("method", "Break-apart strategy", "Split the two-digit factor into tens and ones, multiply each part, then add.")],
          [st("$7 \\times 10 = 70$ and $7 \\times 3 = 21$.", 1, "M"),
           st("$70 + 21 = 91$.", 1, "A")],
          "91",
          ["Multiplying $7 \\times 13$ as $7 \\times 1 + 7 \\times 3$ and getting 28."])),
      Q("challenge", 2,
        "The table shows how $8 \\times 25$ is broken apart. What is the missing product in the ones row?",
        tbl("Break-apart for $8 \\times 25$", ["Part", "Calculation", "Product"], [
          ["Tens", "$8 \\times 20$", "160"],
          ["Ones", "$8 \\times 5$", "?"],
          ["Total", "$160 + \\ \\square$", "200"],
        ]),
        R.num([["Missing product", 40]]),
        ms([pr("method", "Break-apart strategy", "25 = 20 + 5, so $8 \\times 25 = 8 \\times 20 + 8 \\times 5$.")],
          [st("$8 \\times 5 = 40$; check $160 + 40 = 200$.", 1, "M"),
           st("The missing product is 40.", 1, "A")],
          "40",
          ["Computing $8 \\times 5$ as 45 or 13."])),
    ],
  },
  "us-math-g3/unit-2/lesson-2-4.ts": {
    sec: [0, arrayFig(6, 9, { caption: "6 rows of 9 carrots — $6 \\times 9 = 54$." })],
    worked: arrayFig(6, 9),
    qs: [
      Q("core", 2,
        "The table shows school supplies. How many pencils are there altogether?",
        tbl("School supplies", ["Item", "Amount per pack", "Number of packs"], [
          ["Pencils", "12", "4"],
          ["Erasers", "6", "4"],
          ["Rulers", "3", "4"],
        ]),
        R.num([["Pencils", 48]]),
        ms([pr("context", "Equal groups word problem", "'Per pack' and 'number of packs' means multiply: $12 \\times 4$.")],
          [st("Pencils: $12 \\times 4 = 48$.", 1, "M"),
           st("There are 48 pencils.", 1, "A")],
          "48",
          ["Adding 12 + 4 or multiplying the wrong row."])),
      Q("foundation", 1,
        "The array shows 5 rows of 7 books. Which equation finds the total number of books?",
        arrayFig(5, 7),
        R.mcq([["a", "$5 \\times 7 = 35$"], ["b", "$5 + 7 = 12$"], ["c", "$7 \\times 7 = 49$"], ["d", "$5 \\times 5 = 25$"]], "a"),
        ms([pr("principle", "Array model", "Rows $\\times$ columns = total.")],
          [st("5 rows of 7 is $5 \\times 7 = 35$.", 1, "B")],
          "**(a)** $5 \\times 7 = 35$",
          ["Adding rows and columns."])),
    ],
  },
  "us-math-g3/unit-2/lesson-2-5.ts": {
    sec: [0, tbl("Multiplication strategies", ["Strategy", "Example", "Answer"], [
      ["Skip count", "$8 \\times 7$", "56"],
      ["Break apart", "$6 \\times 14 = 6 \\times 10 + 6 \\times 4$", "84"],
      ["Known facts", "$7 \\times 8$", "56"],
      ["Commutative", "$6 \\times 9 = 9 \\times 6$", "54"],
    ], null, "Choose the strategy that fits the problem.")],
    worked: tbl("Two problems, two strategies", ["Problem", "Strategy", "Answer"], [
      ["$8 \\times 7$", "Known fact / skip count", "56"],
      ["$6 \\times 14$", "Break apart: $60 + 24$", "84"],
    ]),
    qs: [
      Q("core", 1,
        "The table shows four calculations. One answer is wrong. Which one?",
        tbl("Calculations", ["Calculation", "Answer"], [
          ["$7 \\times 9$", "63"],
          ["$8 \\times 6$", "48"],
          ["$12 \\times 5$", "50"],
          ["$4 \\times 11$", "44"],
        ]),
        R.mcq([["a", "$7 \\times 9$"], ["b", "$8 \\times 6$"], ["c", "$12 \\times 5$"], ["d", "$4 \\times 11$"]], "c"),
        ms([pr("principle", "Checking calculations", "Check each product by skip counting or a known fact.")],
          [st("$12 \\times 5 = 60$, not 50 — this answer is wrong. The others check out: 63, 48, 44.", 1, "B")],
          "**(c)** $12 \\times 5$",
          ["Assuming $12 \\times 5 = 50$ without checking."])),
      Q("core", 2,
        "The array shows 9 rows of 6 counters. How many counters are there?",
        arrayFig(9, 6),
        R.num([["Counters", 54]]),
        ms([pr("principle", "Array model", "Rows $\\times$ columns = total.")],
          [st("$9 \\times 6 = 54$ (or $6 \\times 9$).", 1, "M"),
           st("There are 54 counters.", 1, "A")],
          "54",
          ["Adding 9 + 6 or counting only part of the array."])),
    ],
  },

  // ---------------- Unit 3: Division ----------------
  "us-math-g3/unit-3/lesson-3-1.ts": {
    sec: [0, arrayFig(8, 7, { caption: "56 shared into 8 equal groups of 7 — $56 \\div 8 = 7$." })],
    worked: arrayFig(8, 7, { caption: "8 equal groups of 7 make 56." }),
    qs: [
      Q("foundation", 1,
        "24 counters are shared into 6 equal groups, as shown. How many counters are in each group?",
        arrayFig(6, 4),
        R.num([["In each group", 4]]),
        ms([pr("principle", "Division as sharing", "$24 \\div 6$ asks for the size of each equal group.")],
          [st("Each of the 6 rows has 4 counters: $24 \\div 6 = 4$.", 1, "B")],
          "4",
          ["Answering 6 (the number of groups) instead of the group size."])),
      Q("core", 1,
        "The table pairs division facts with their multiplication inverses. One row is wrong. Which row?",
        tbl("Division and multiplication", ["Division", "Multiplication check"], [
          ["$56 \\div 8$", "$8 \\times 7 = 56$"],
          ["$72 \\div 9$", "$9 \\times 8 = 72$"],
          ["$63 \\div 7$", "$7 \\times 9 = 63$"],
          ["$48 \\div 6$", "$6 \\times 9 = 54$"],
        ]),
        R.mcq([["a", "$56 \\div 8$ row"], ["b", "$72 \\div 9$ row"], ["c", "$63 \\div 7$ row"], ["d", "$48 \\div 6$ row"]], "d"),
        ms([pr("principle", "Inverse operation", "Check $a \\div b = c$ with $b \\times c = a$.")],
          [st("$6 \\times 8 = 48$, not $6 \\times 9 = 54$ — the last row is wrong.", 1, "B")],
          "**(d)** The $48 \\div 6$ row",
          ["Not checking every row against its multiplication fact."])),
    ],
  },
  "us-math-g3/unit-3/lesson-3-2.ts": {
    sec: [0, tbl("Division by 9", ["Dividend", "Quotient"], [
      ["9", "1"], ["18", "2"], ["27", "3"], ["36", "4"], ["45", "5"],
      ["54", "6"], ["63", "7"], ["72", "8"], ["81", "9"],
    ], null, "Skip count by 9 to find $\\div 9$ facts.")],
    worked: arrayFig(9, 9, { caption: "$81 \\div 9 = 9$ — nine equal groups of nine." }),
    qs: [
      Q("foundation", 1,
        "The table shows some division facts. What is the missing quotient for $48 \\div 8$?",
        tbl("Division facts", ["Division", "Quotient"], [
          ["$64 \\div 8$", "8"],
          ["$56 \\div 8$", "7"],
          ["$48 \\div 8$", "?"],
          ["$40 \\div 8$", "5"],
          ["$32 \\div 8$", "4"],
        ]),
        R.num([["Quotient", 6]]),
        ms([pr("principle", "Related facts", "The quotients count down by 1 as the dividend drops by 8.")],
          [st("Between 7 and 5 the quotient must be 6: $8 \\times 6 = 48$.", 1, "B")],
          "6",
          ["Using $48 \\div 6$ or miscounting the quotients."])),
      Q("core", 1,
        "The array shows 8 rows of 3 tiles. What is $24 \\div 8$?",
        arrayFig(8, 3),
        R.num([["Answer", 3]]),
        ms([pr("principle", "Division as equal groups", "Sharing 24 into 8 equal groups gives the size of each group.")],
          [st("Each row has 3 tiles, so $24 \\div 8 = 3$.", 1, "B")],
          "3",
          ["Answering 8 (the number of groups) instead of the group size."])),
    ],
  },
  "us-math-g3/unit-3/lesson-3-3.ts": {
    sec: [0, geo({ x: [-1, 10], y: [-5, 3.5] }, [
      { t: "polygon", points: [[0, 1], [8, 1], [8, 3], [0, 3]], fill: "url(#g-blue)" },
      { t: "polygon", points: [[0, -3], [2, -3], [2, -1], [0, -1]], fill: "url(#g-green)" },
      { t: "label", at: [4, 2], text: "$80 \\div 8 = 10$", anchor: "middle" },
      { t: "label", at: [1, -2], text: "$16 \\div 8 = 2$", anchor: "middle" },
      { t: "label", at: [4.5, 0], text: "$96 = 80 + 16$", anchor: "middle" },
    ], "Break $96 \\div 8$ into $80 \\div 8$ and $16 \\div 8$.")],
    worked: geo({ x: [-1, 10], y: [-5, 3.5] }, [
      { t: "polygon", points: [[0, 1], [8, 1], [8, 3], [0, 3]], fill: "url(#g-blue)" },
      { t: "polygon", points: [[0, -3], [2, -3], [2, -1], [0, -1]], fill: "url(#g-green)" },
      { t: "label", at: [4, 2], text: "$80 \\div 8 = 10$", anchor: "middle" },
      { t: "label", at: [1, -2], text: "$16 \\div 8 = 2$", anchor: "middle" },
      { t: "label", at: [4.5, 0], text: "$10 + 2 = 12$", anchor: "middle" },
    ], "$96 \\div 8 = 10 + 2 = 12$."),
    qs: [
      Q("core", 2,
        "The diagram splits $72 \\div 8$ into $40 \\div 8$ and $32 \\div 8$. What is $72 \\div 8$?",
        geo({ x: [-1, 10], y: [-5, 3.5] }, [
          { t: "polygon", points: [[0, 1], [5, 1], [5, 3], [0, 3]], fill: "url(#g-blue)" },
          { t: "polygon", points: [[0, -3], [4, -3], [4, -1], [0, -1]], fill: "url(#g-green)" },
          { t: "label", at: [2.5, 2], text: "$40 \\div 8 = 5$", anchor: "middle" },
          { t: "label", at: [2, -2], text: "$32 \\div 8 = 4$", anchor: "middle" },
          { t: "label", at: [4.5, 0], text: "$72 = 40 + 32$", anchor: "middle" },
        ]),
        R.num([["Answer", 9]]),
        ms([pr("method", "Break-apart strategy", "Split the dividend into friendly parts, divide each, then add.")],
          [st("$40 \\div 8 = 5$ and $32 \\div 8 = 4$.", 1, "M"),
           st("$5 + 4 = 9$.", 1, "A")],
          "9",
          ["Dividing 72 by 8 directly but mis-adding, or splitting into parts that are not multiples of 8."])),
      Q("core", 1,
        "The table shows $84 \\div 7$ broken apart. What is the final quotient?",
        tbl("Break-apart for $84 \\div 7$", ["Step", "Calculation", "Value"], [
          ["Step 1", "$70 \\div 7$", "10"],
          ["Step 2", "$14 \\div 7$", "2"],
          ["Total", "$10 + 2$", "?"],
        ]),
        R.num([["Quotient", 12]]),
        ms([pr("method", "Break-apart strategy", "84 = 70 + 14; divide each part by 7 and add.")],
          [st("$10 + 2 = 12$, so $84 \\div 7 = 12$.", 1, "B")],
          "12",
          ["Stopping at $10 + 2$ without combining, or dividing 84 by 7 incorrectly."])),
    ],
  },
  "us-math-g3/unit-3/lesson-3-4.ts": {
    sec: [0, lab(340, 120, [
      { t: "rect", x: 20, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 100, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 180, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 260, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-slate)", stroke: "#334155" },
    ], [
      { text: "5", at: [55, 62], anchor: "middle" },
      { text: "5", at: [135, 62], anchor: "middle" },
      { text: "5", at: [215, 62], anchor: "middle" },
      { text: "5", at: [295, 62], anchor: "middle" },
      { text: "4 envelopes sharing 20 stickers equally", at: [170, 108], anchor: "middle" },
    ], "20 $\\div$ 4 = 5 per envelope.")],
    worked: lab(340, 120, [
      { t: "rect", x: 20, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 100, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 180, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 260, y: 30, w: 70, h: 60, rx: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
    ], [
      { text: "5", at: [55, 62], anchor: "middle" },
      { text: "5", at: [135, 62], anchor: "middle" },
      { text: "5", at: [215, 62], anchor: "middle" },
      { text: "5", at: [295, 62], anchor: "middle" },
      { text: "$20 \\div 4 = 5$", at: [170, 108], anchor: "middle" },
    ], "Sharing equally: divide by the number of groups."),
    qs: [
      Q("core", 2,
        "The table shows items being shared equally. How many pencils go in each pot?",
        tbl("Sharing equally", ["Items", "Number of groups"], [
          ["24 cookies on 6 plates", "6"],
          ["36 pencils in 9 pots", "9"],
          ["18 stickers in 3 envelopes", "3"],
        ]),
        R.num([["Per pot", 4]]),
        ms([pr("context", "Division word problem", "'Shared into groups' means divide the total by the number of groups.")],
          [st("Pencils: $36 \\div 9 = 4$ per pot.", 1, "M"),
           st("There are 4 pencils in each pot.", 1, "A")],
          "4",
          ["Dividing by the wrong number or multiplying instead."])),
      Q("foundation", 1,
        "The picture shows 24 apples shared into 3 bags equally. Which equation finds the apples in each bag?",
        lab(300, 110, [
          { t: "rect", x: 20, y: 30, w: 80, h: 60, rx: 10, fill: "url(#g-green)", stroke: "#14532d" },
          { t: "rect", x: 110, y: 30, w: 80, h: 60, rx: 10, fill: "url(#g-green)", stroke: "#14532d" },
          { t: "rect", x: 200, y: 30, w: 80, h: 60, rx: 10, fill: "url(#g-green)", stroke: "#14532d" },
        ], [
          { text: "?", at: [60, 62], anchor: "middle" },
          { text: "?", at: [150, 62], anchor: "middle" },
          { text: "?", at: [240, 62], anchor: "middle" },
          { text: "24 apples into 3 bags", at: [150, 105], anchor: "middle" },
        ]),
        R.mcq([["a", "$24 \\div 3 = 8$"], ["b", "$24 \\times 3 = 72$"], ["c", "$24 - 3 = 21$"], ["d", "$24 + 3 = 27$"]], "a"),
        ms([pr("context", "Sharing word problem", "'Into 3 bags equally' means divide by 3.")],
          [st("$24 \\div 3 = 8$ apples per bag.", 1, "B")],
          "**(a)** $24 \\div 3 = 8$",
          ["Choosing multiplication because 'in all' appears in similar problems."])),
    ],
  },
  "us-math-g3/unit-3/lesson-3-5.ts": {
    sec: [0, tbl("Division strategies", ["Strategy", "Example", "Answer"], [
      ["Multiplication fact", "$72 \\div 8$ (since $8 \\times 9 = 72$)", "9"],
      ["Break apart", "$96 \\div 8 = 80 \\div 8 + 16 \\div 8$", "12"],
      ["Skip count back", "$63 \\div 7$", "9"],
    ], null, "Pick the strategy that fits.")],
    worked: tbl("Two problems", ["Problem", "Strategy", "Answer"], [
      ["$72 \\div 8$", "Fact: $8 \\times 9$", "9"],
      ["$96 \\div 8$", "Break apart: $10 + 2$", "12"],
    ]),
    qs: [
      Q("core", 1,
        "The table shows four division calculations. One answer is wrong. Which one?",
        tbl("Division calculations", ["Calculation", "Answer"], [
          ["$56 \\div 7$", "8"],
          ["$81 \\div 9$", "9"],
          ["$64 \\div 8$", "9"],
          ["$45 \\div 5$", "9"],
        ]),
        R.mcq([["a", "$56 \\div 7$"], ["b", "$81 \\div 9$"], ["c", "$64 \\div 8$"], ["d", "$45 \\div 5$"]], "c"),
        ms([pr("principle", "Checking division", "Multiply the quotient by the divisor to check.")],
          [st("$8 \\times 8 = 64$, so $64 \\div 8 = 8$, not 9 — this row is wrong. The others check: 8, 9, 9.", 1, "B")],
          "**(c)** $64 \\div 8$",
          ["Assuming all quotients of 8 or 9 must be right without checking."])),
      Q("core", 2,
        "The array shows 9 rows of 8 counters shared equally. What is $72 \\div 9$?",
        arrayFig(9, 8),
        R.num([["Answer", 8]]),
        ms([pr("principle", "Division as equal groups", "The quotient is the size of each equal group.")],
          [st("Each row has 8 counters: $72 \\div 9 = 8$.", 1, "M"),
           st("The answer is 8.", 1, "A")],
          "8",
          ["Answering 9 — that is the number of groups, not the group size."])),
    ],
  },

  // ---------------- Unit 4: Multiplication and Division Word Problems ----------------
  "us-math-g3/unit-4/lesson-4-1.ts": {
    sec: [0, arrayFig(6, 9, { caption: "6 rows with 9 carrots in each row." })],
    worked: arrayFig(6, 9, { caption: "$6 \\times 9 = 54$ carrots." }),
    qs: [
      Q("core", 2,
        "The table shows an orchard. How many pear trees are there?",
        tbl("Orchard", ["Tree type", "Rows", "Trees in each row"], [
          ["Apple", "6", "9"],
          ["Pear", "5", "8"],
          ["Cherry", "4", "7"],
        ]),
        R.num([["Pear trees", 40]]),
        ms([pr("context", "Equal groups word problem", "'Rows' and 'trees in each row' means multiply: $5 \\times 8$.")],
          [st("Pear trees: $5 \\times 8 = 40$.", 1, "M"),
           st("There are 40 pear trees.", 1, "A")],
          "40",
          ["Multiplying the wrong row or adding 5 + 8."])),
      Q("foundation", 1,
        "The array shows 7 rows of 8 shells. Which equation finds the total number of shells?",
        arrayFig(7, 8),
        R.mcq([["a", "$7 \\times 8 = 56$"], ["b", "$7 + 8 = 15$"], ["c", "$8 \\times 8 = 64$"], ["d", "$7 \\times 7 = 49$"]], "a"),
        ms([pr("principle", "Array model", "Rows $\\times$ columns = total.")],
          [st("7 rows of 8 is $7 \\times 8 = 56$.", 1, "B")],
          "**(a)** $7 \\times 8 = 56$",
          ["Adding rows and columns."])),
    ],
  },
  "us-math-g3/unit-4/lesson-4-2.ts": {
    sec: [0, arrayFig(4, 5, { caption: "20 stickers shared into 4 equal groups of 5." })],
    worked: arrayFig(4, 5, { caption: "$20 \\div 4 = 5$ per envelope." }),
    qs: [
      Q("core", 2,
        "The table shows items being shared equally. How many stickers go in each envelope?",
        tbl("Sharing equally", ["Items", "Shared into"], [
          ["20 stickers", "4 envelopes"],
          ["28 grapes", "7 bags"],
          ["36 marbles", "6 jars"],
        ]),
        R.num([["Per envelope", 5]]),
        ms([pr("context", "Division word problem", "'Shared into' means divide by the number of groups.")],
          [st("Stickers: $20 \\div 4 = 5$.", 1, "M"),
           st("Each envelope gets 5 stickers.", 1, "A")],
          "5",
          ["Reading the wrong row or dividing 20 by 5."])),
      Q("foundation", 1,
        "The array shows 30 counters in 6 equal rows. What is $30 \\div 6$?",
        arrayFig(6, 5),
        R.num([["Answer", 5]]),
        ms([pr("principle", "Division as equal groups", "The quotient is the size of each equal group.")],
          [st("Each row has 5 counters: $30 \\div 6 = 5$.", 1, "B")],
          "5",
          ["Answering 6 — the number of groups, not the group size."])),
    ],
  },
  "us-math-g3/unit-4/lesson-4-3.ts": {
    sec: [0, lab(560, 140, [
      { t: "rect", x: 20, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 130, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 240, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 350, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 460, y: 90, w: 80, h: 40, rx: 8, fill: "url(#g-amber)", stroke: "#92400e" },
    ], [
      { text: "6", at: [70, 75], anchor: "middle" },
      { text: "6", at: [180, 75], anchor: "middle" },
      { text: "6", at: [290, 75], anchor: "middle" },
      { text: "6", at: [400, 75], anchor: "middle" },
      { text: "+5", at: [500, 110], anchor: "middle" },
      { text: "4 boxes of 6 eggs plus 5 loose eggs", at: [270, 128], anchor: "middle" },
    ], "Two steps: $4 \\times 6 = 24$, then $24 + 5 = 29$.")],
    worked: lab(560, 140, [
      { t: "rect", x: 20, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 130, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 240, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 350, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "rect", x: 460, y: 90, w: 80, h: 40, rx: 8, fill: "url(#g-amber)", stroke: "#92400e" },
    ], [
      { text: "6", at: [70, 75], anchor: "middle" },
      { text: "6", at: [180, 75], anchor: "middle" },
      { text: "6", at: [290, 75], anchor: "middle" },
      { text: "6", at: [400, 75], anchor: "middle" },
      { text: "+5", at: [500, 110], anchor: "middle" },
      { text: "$24 + 5 = 29$", at: [270, 128], anchor: "middle" },
    ], "$4 \\times 6 = 24$ eggs in boxes, plus 5 loose = 29."),
    qs: [
      Q("core", 2,
        "The table shows the steps for a two-step problem. What is the final answer?",
        tbl("Working for a two-step problem", ["Step", "Calculation", "Result"], [
          ["Step 1", "$3 \\times 7$ pencils in boxes", "21"],
          ["Step 2", "$21 + 6$ extra pencils", "?"],
        ]),
        R.num([["Total pencils", 27]]),
        ms([pr("method", "Two-step problems", "Do the first step (multiply), then the second step (add).")],
          [st("Step 1 gives 21; Step 2: $21 + 6 = 27$.", 1, "M"),
           st("The answer is 27.", 1, "A")],
          "27",
          ["Adding 3 + 7 first or forgetting the second step."])),
      Q("foundation", 1,
        "The picture shows 3 boxes of 7 crayons plus 4 loose crayons. How many crayons are there altogether?",
        lab(420, 140, [
          { t: "rect", x: 20, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 130, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 240, y: 40, w: 100, h: 70, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 350, y: 90, w: 60, h: 40, rx: 8, fill: "url(#g-amber)", stroke: "#92400e" },
        ], [
          { text: "7", at: [70, 75], anchor: "middle" },
          { text: "7", at: [180, 75], anchor: "middle" },
          { text: "7", at: [290, 75], anchor: "middle" },
          { text: "+4", at: [380, 110], anchor: "middle" },
          { text: "3 boxes of 7 plus 4 loose", at: [205, 128], anchor: "middle" },
        ]),
        R.num([["Crayons", 25]]),
        ms([pr("method", "Two-step problems", "Multiply first, then add the loose ones.")],
          [st("$3 \\times 7 = 21$; $21 + 4 = 25$.", 1, "B")],
          "25",
          ["Adding 7 + 4 before multiplying, or forgetting the loose crayons."])),
    ],
  },
  "us-math-g3/unit-4/lesson-4-4.ts": {
    sec: [0, tbl("Operation clues", ["Words in the problem", "Operation"], [
      ["each, in all, total, altogether", "Multiply"],
      ["share, equal groups, per, into", "Divide"],
      ["left over, remain, difference", "Subtract"],
      ["combine, both, sum", "Add"],
    ], null, "The words tell you which operation to use.")],
    worked: tbl("Choosing the operation", ["Problem", "Operation", "Answer"], [
      ["5 bags with 8 marbles each — how many in all?", "Multiply", "$5 \\times 8 = 40$"],
      ["40 marbles shared into 5 bags — how many each?", "Divide", "$40 \\div 5 = 8$"],
    ]),
    qs: [
      Q("core", 1,
        "The table describes a problem. Which operation should you use?",
        tbl("Problem", ["Situation"], [
          ["A farmer has 6 rows of apple trees with 9 trees in each row. How many apple trees are there?"],
        ]),
        R.mcq([["a", "Add: $6 + 9$"], ["b", "Subtract: $9 - 6$"], ["c", "Multiply: $6 \\times 9$"], ["d", "Divide: $54 \\div 9$"]], "c"),
        ms([pr("context", "Choosing the operation", "'Each row' and 'in each row' means equal groups — multiply.")],
          [st("6 groups of 9 trees: $6 \\times 9 = 54$.", 1, "B")],
          "**(c)** Multiply: $6 \\times 9$",
          ["Choosing division because 'rows' sounds like sharing."])),
      Q("core", 2,
        "The array shows 8 rows of 6 eggs. A recipe needs 8 trays with 6 eggs each, plus 5 extra eggs. How many eggs are needed?",
        arrayFig(8, 6, { caption: "8 rows of 6, plus 5 more." }),
        R.num([["Eggs", 53]]),
        ms([pr("method", "Two-step word problem", "Multiply for the trays, then add the extra eggs.")],
          [st("$8 \\times 6 = 48$ eggs in trays.", 1, "M"),
           st("$48 + 5 = 53$ eggs.", 1, "A")],
          "53",
          ["Multiplying 8 × 6 then forgetting the +5, or adding 8 + 6 first."])),
    ],
  },
  "us-math-g3/unit-4/lesson-4-5.ts": {
    sec: [0, tbl("Word problem types", ["Type", "Key words", "Operation"], [
      ["Equal groups", "each, per, in all", "Multiply"],
      ["Sharing", "shared, equal groups, per", "Divide"],
      ["Two-step", "first... then... plus/minus", "Two operations"],
    ], null, "Identify the type, then choose the operation.")],
    worked: tbl("Mixed problems", ["Problem", "Operation", "Answer"], [
      ["7 rows of 8 chairs", "Multiply", "56"],
      ["56 chairs in 7 rows", "Divide", "8"],
      ["3 boxes of 6 plus 4 loose", "Multiply then add", "22"],
    ]),
    qs: [
      Q("core", 1,
        "The table shows answers to three word problems. One answer is wrong. Which one?",
        tbl("Word problem answers", ["Problem", "Answer"], [
          ["6 bags of 7 marbles — how many in all?", "42"],
          ["42 stickers shared into 6 envelopes — how many each?", "7"],
          ["4 boxes of 5 eggs plus 3 loose — how many eggs?", "20"],
        ]),
        R.mcq([["a", "First row"], ["b", "Second row"], ["c", "Third row"], ["d", "None — all correct"]], "c"),
        ms([pr("principle", "Checking word problems", "Solve each problem independently and compare.")],
          [st("Row 3: $4 \\times 5 = 20$, then $20 + 3 = 23$, not 20 — this answer is wrong.", 1, "B")],
          "**(c)** Third row",
          ["Checking only the multiplication step and missing the +3."])),
      Q("challenge", 2,
        "The picture shows 5 packs of 9 cards plus 7 loose cards. How many cards are there in all?",
        lab(480, 130, [
          { t: "rect", x: 20, y: 40, w: 80, h: 60, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 110, y: 40, w: 80, h: 60, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 200, y: 40, w: 80, h: 60, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 290, y: 40, w: 80, h: 60, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 380, y: 40, w: 80, h: 60, rx: 8, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "rect", x: 450, y: 90, w: 40, h: 30, rx: 6, fill: "url(#g-amber)", stroke: "#92400e" },
        ], [
          { text: "9", at: [60, 70], anchor: "middle" },
          { text: "9", at: [150, 70], anchor: "middle" },
          { text: "9", at: [240, 70], anchor: "middle" },
          { text: "9", at: [330, 70], anchor: "middle" },
          { text: "9", at: [420, 70], anchor: "middle" },
          { text: "+7", at: [470, 105], anchor: "middle" },
          { text: "5 packs of 9 plus 7 loose", at: [250, 122], anchor: "middle" },
        ]),
        R.num([["Cards", 52]]),
        ms([pr("method", "Two-step word problem", "Multiply for the packs, then add the loose cards.")],
          [st("$5 \\times 9 = 45$ cards in packs.", 1, "M"),
           st("$45 + 7 = 52$ cards.", 1, "A")],
          "52",
          ["Adding 9 + 7 or forgetting the loose cards."])),
    ],
  },

  // ---------------- Unit 5: Fractions ----------------
  "us-math-g3/unit-5/lesson-5-1.ts": {
    sec: [0, fracBars([{ n: 8, k: 3, label: "$\\frac{3}{8}$" }], { caption: "3 shaded parts out of 8 equal parts." })],
    worked: fracBars([{ n: 8, k: 3, label: "$\\frac{3}{8}$" }], { caption: "Numerator = shaded parts; denominator = total equal parts." }),
    qs: [
      Q("foundation", 1,
        "What fraction of the bar is shaded?",
        fracBars([{ n: 6, k: 2 }]),
        R.mcq([["a", "$\\frac{1}{6}$"], ["b", "$\\frac{2}{6}$"], ["c", "$\\frac{4}{6}$"], ["d", "$\\frac{2}{3}$"]], "b"),
        ms([pr("definition", "Fraction", "Fraction = shaded parts / total equal parts.")],
          [st("2 shaded out of 6 equal parts: $\\frac{2}{6}$.", 1, "B")],
          "**(b)** $\\frac{2}{6}$",
          ["Counting all parts as shaded or flipping numerator and denominator."])),
      Q("core", 1,
        "The bar is divided into 8 equal parts and 5 are shaded. How many parts are NOT shaded?",
        fracBars([{ n: 8, k: 5 }]),
        R.num([["Unshaded parts", 3]]),
        ms([pr("principle", "Fraction parts", "Unshaded parts = total parts − shaded parts = $8 - 5$.")],
          [st("$8 - 5 = 3$ parts are not shaded.", 1, "B")],
          "3",
          ["Answering 5 (the shaded parts) or 8 (all parts)."])),
    ],
  },
  "us-math-g3/unit-5/lesson-5-2.ts": {
    sec: [0, fracBars([{ n: 4, k: 3, label: "$\\frac{3}{4}$" }, { n: 4, k: 1, label: "$\\frac{1}{4}$" }], { caption: "Same denominator: more shaded parts means a greater fraction." })],
    worked: fracBars([{ n: 4, k: 3, label: "$\\frac{3}{4}$" }, { n: 4, k: 1, label: "$\\frac{1}{4}$" }], { caption: "$\\frac{3}{4} > \\frac{1}{4}$ because 3 > 1." }),
    qs: [
      Q("foundation", 1,
        "Bar A shows $\\frac{3}{4}$ shaded and bar B shows $\\frac{2}{4}$ shaded. Which fraction is greater?",
        fracBars([{ n: 4, k: 3, label: "A" }, { n: 4, k: 2, label: "B" }]),
        R.mcq([["a", "A: $\\frac{3}{4}$"], ["b", "B: $\\frac{2}{4}$"], ["c", "They are equal"], ["d", "Cannot tell"]], "a"),
        ms([pr("property", "Comparing fractions with the same denominator", "With the same denominator, the larger numerator is the greater fraction.")],
          [st("Both bars have 4 parts; A shades 3 and B shades 2, so A is greater.", 1, "B")],
          "**(a)** A: $\\frac{3}{4}$",
          ["Comparing the shaded lengths instead of counting parts."])),
      Q("core", 1,
        "The number line from 0 to 1 is split into fourths. Which fraction does the point show?",
        numLine(0, 1, 0.25, [[0, "0"], [0.25, "$\\frac{1}{4}$"], [0.5, "$\\frac{1}{2}$"], [0.75, "$\\frac{3}{4}$"], [1, "1"]], [{ x: 0.75 }]),
        R.mcq([["a", "$\\frac{1}{4}$"], ["b", "$\\frac{1}{2}$"], ["c", "$\\frac{3}{4}$"], ["d", "$\\frac{1}{3}$"]], "c"),
        ms([pr("definition", "Fractions on a number line", "Each equal part is one fourth; the point is on the third mark after 0.")],
          [st("The point sits at the third fourth mark: $\\frac{3}{4}$.", 1, "B")],
          "**(c)** $\\frac{3}{4}$",
          ["Counting marks from 1 instead of from 0."])),
    ],
  },
  "us-math-g3/unit-5/lesson-5-3.ts": {
    sec: [0, numLine(0, 1, 0.25, [[0, "0"], [0.25, "$\\frac{1}{4}$"], [0.5, "$\\frac{1}{2}$"], [0.75, "$\\frac{3}{4}$"], [1, "1"]], [{ x: 0.75, label: "$\\frac{3}{4}$" }], "Divide 0 to 1 into 4 equal parts; $\\frac{3}{4}$ is the third mark.")],
    worked: numLine(0, 1, 0.25, [[0, "0"], [0.5, "$\\frac{1}{2}$"], [1, "1"]], [{ x: 0.75, label: "$\\frac{3}{4}$" }], "$\\frac{3}{4}$ is three fourths of the way from 0 to 1."),
    qs: [
      Q("foundation", 1,
        "The number line from 0 to 1 is split into thirds. Which fraction is at the point?",
        numLine(0, 1, 1 / 3, [[0, "0"], [1 / 3, "$\\frac{1}{3}$"], [2 / 3, "$\\frac{2}{3}$"], [1, "1"]], [{ x: 2 / 3 }]),
        R.mcq([["a", "$\\frac{1}{3}$"], ["b", "$\\frac{2}{3}$"], ["c", "$\\frac{1}{2}$"], ["d", "$\\frac{3}{4}$"]], "b"),
        ms([pr("definition", "Fractions on a number line", "Each part is one third; the point is on the second mark after 0.")],
          [st("The point is at the second third: $\\frac{2}{3}$.", 1, "B")],
          "**(b)** $\\frac{2}{3}$",
          ["Counting the point as the first mark instead of the second."])),
      Q("core", 1,
        "The number line from 0 to 1 is split into halves. Which fraction is at the point?",
        numLine(0, 1, 0.5, [[0, "0"], [0.5, "$\\frac{1}{2}$"], [1, "1"]], [{ x: 0.5 }]),
        R.mcq([["a", "$\\frac{1}{4}$"], ["b", "$\\frac{1}{3}$"], ["c", "$\\frac{1}{2}$"], ["d", "$\\frac{2}{3}$"]], "c"),
        ms([pr("definition", "Fractions on a number line", "The midpoint of 0 and 1 is $\\frac{1}{2}$.")],
          [st("The point is halfway between 0 and 1: $\\frac{1}{2}$.", 1, "B")],
          "**(c)** $\\frac{1}{2}$",
          ["Reading the point as a decimal 0.5 and not matching the fraction choices."])),
    ],
  },
  "us-math-g3/unit-5/lesson-5-4.ts": {
    sec: [0, fracBars([{ n: 3, k: 1, label: "$\\frac{1}{3}$" }, { n: 6, k: 2, label: "$\\frac{2}{6}$" }, { n: 9, k: 3, label: "$\\frac{3}{9}$" }], { caption: "All three bars show the same shaded amount." })],
    worked: fracBars([{ n: 3, k: 1, label: "$\\frac{1}{3}$" }, { n: 6, k: 2, label: "$\\frac{2}{6}$" }, { n: 9, k: 3, label: "$\\frac{3}{9}$" }], { caption: "$\\frac{1}{3} = \\frac{2}{6} = \\frac{3}{9}$ — multiply top and bottom by the same number." }),
    qs: [
      Q("core", 1,
        "The two bars show the same shaded amount. Which statement is true?",
        fracBars([{ n: 4, k: 2, label: "A: $\\frac{2}{4}$" }, { n: 8, k: 4, label: "B: $\\frac{4}{8}$" }]),
        R.mcq([["a", "They are equivalent fractions"], ["b", "A is greater than B"], ["c", "B is greater than A"], ["d", "They cannot be compared"]], "a"),
        ms([pr("definition", "Equivalent fractions", "Fractions that name the same amount are equivalent.")],
          [st("Both bars shade half the whole: $\\frac{2}{4} = \\frac{4}{8} = \\frac{1}{2}$.", 1, "B")],
          "**(a)** They are equivalent fractions",
          ["Comparing denominators instead of the shaded amounts."])),
      Q("challenge", 1,
        "The bar shows $\\frac{3}{5}$ shaded. Which fraction with denominator 10 is equivalent?",
        fracBars([{ n: 5, k: 3, label: "$\\frac{3}{5}$" }]),
        R.mcq([["a", "$\\frac{5}{10}$"], ["b", "$\\frac{6}{10}$"], ["c", "$\\frac{7}{10}$"], ["d", "$\\frac{8}{10}$"]], "b"),
        ms([pr("method", "Equivalent fractions", "Multiply numerator and denominator by the same number: $\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2}$.")],
          [st("$\\frac{3}{5} = \\frac{6}{10}$.", 1, "B")],
          "**(b)** $\\frac{6}{10}$",
          ["Adding 2 to both numbers instead of multiplying."])),
    ],
  },
  "us-math-g3/unit-5/lesson-5-5.ts": {
    sec: [0, tbl("Fraction skills", ["Skill", "Example"], [
      ["Identify", "$\\frac{3}{8}$ = 3 shaded parts out of 8"],
      ["Compare", "$\\frac{3}{4} > \\frac{1}{4}$ (same denominator)"],
      ["Number line", "$\\frac{3}{4}$ is the third mark after 0"],
      ["Equivalent", "$\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$"],
    ], null, "All the fraction skills together.")],
    worked: fracBars([{ n: 6, k: 4, label: "$\\frac{4}{6}$" }], { caption: "Review: identify, compare, place on a number line, find equivalents." }),
    qs: [
      Q("foundation", 1,
        "What fraction of the bar is shaded?",
        fracBars([{ n: 6, k: 4 }]),
        R.mcq([["a", "$\\frac{2}{6}$"], ["b", "$\\frac{4}{6}$"], ["c", "$\\frac{1}{6}$"], ["d", "$\\frac{4}{12}$"]], "b"),
        ms([pr("definition", "Fraction", "Fraction = shaded parts / total equal parts.")],
          [st("4 shaded out of 6 parts: $\\frac{4}{6}$.", 1, "B")],
          "**(b)** $\\frac{4}{6}$",
          ["Counting unshaded parts or using a different denominator."])),
      Q("core", 1,
        "The two bars show equivalent fractions. Which pair of fractions do they show?",
        fracBars([{ n: 3, k: 1, label: "A" }, { n: 6, k: 2, label: "B" }]),
        R.mcq([["a", "$\\frac{1}{3}$ and $\\frac{2}{6}$"], ["b", "$\\frac{1}{3}$ and $\\frac{1}{6}$"], ["c", "$\\frac{2}{3}$ and $\\frac{2}{6}$"], ["d", "$\\frac{1}{6}$ and $\\frac{2}{3}$"]], "a"),
        ms([pr("definition", "Equivalent fractions", "Same shaded amount with different denominators.")],
          [st("A shades 1 of 3 and B shades 2 of 6 — the same amount: $\\frac{1}{3} = \\frac{2}{6}$.", 1, "B")],
          "**(a)** $\\frac{1}{3}$ and $\\frac{2}{6}$",
          ["Reading only the shaded count and ignoring the denominators."])),
    ],
  },

  // ---------------- Unit 6: Measurement — Time and Mass ----------------
  "us-math-g3/unit-6/lesson-6-1.ts": {
    sec: [0, clockFig(3, 35, { caption: "Hour hand past 3, minute hand on 7 → 3:35." })],
    worked: clockFig(3, 35),
    qs: [
      Q("foundation", 1,
        "What time does the clock show?",
        clockFig(4, 20),
        R.mcq([["a", "4:20"], ["b", "5:20"], ["c", "4:04"], ["d", "3:20"]], "a"),
        ms([pr("skill", "Reading a clock", "Hour hand past 4, minute hand on 4 (20 minutes) → 4:20.")],
          [st("Minute hand on 4 means 20 minutes past; hour hand past 4 → 4:20.", 1, "B")],
          "**(a)** 4:20",
          ["Reading the minute hand as 4 minutes or the hour as 5."])),
      Q("core", 1,
        "The minute hand of the clock points to the 9. How many minutes past the hour is it?",
        clockFig(1, 45),
        R.num([["Minutes", 45]]),
        ms([pr("skill", "Clock minutes", "Each number on the clock stands for 5 minutes; 9 × 5 = 45.")],
          [st("$9 \\times 5 = 45$ minutes past the hour.", 1, "B")],
          "45",
          ["Answering 9 (the number the hand points to) instead of minutes."])),
    ],
  },
  "us-math-g3/unit-6/lesson-6-2.ts": {
    sec: [0, timeLine(60, 180, 15, [[60, "1:00"], [90, "1:30"], [120, "2:00"], [150, "2:30"], [180, "3:00"]],
      [{ x: 75, label: "1:15", above: true }, { x: 165, label: "2:45", above: true }],
      "Count up from 1:15 to 2:45 — elapsed time = end − start.")],
    worked: timeLine(60, 180, 15, [[60, "1:00"], [120, "2:00"], [180, "3:00"]],
      [{ x: 75, label: "1:15", above: true }, { x: 165, label: "2:45", above: true }],
      "1:15 → 2:00 is 45 min; 2:00 → 2:45 is 45 min; total 1 hour 30 minutes."),
    qs: [
      Q("core", 2,
        "The timeline shows a trip starting at 10:30 and ending at 11:45. How many minutes did the trip take?",
        timeLine(600, 720, 15, [[600, "10:00"], [630, "10:30"], [660, "11:00"], [690, "11:30"], [720, "12:00"]],
          [{ x: 630, label: "start", above: true }, { x: 705, label: "end", above: true }]),
        R.num([["Minutes", 75]]),
        ms([pr("skill", "Elapsed time", "Elapsed time = end time − start time; count up in friendly chunks.")],
          [st("10:30 → 11:00 is 30 min; 11:00 → 11:45 is 45 min.", 1, "M"),
           st("$30 + 45 = 75$ minutes.", 1, "A")],
          "75 minutes",
          ["Subtracting the times as whole numbers instead of counting up through the hour."])),
      Q("foundation", 1,
        "A movie starts at 2:00. It is 1 hour 30 minutes long. At what time does it end?",
        clockFig(2, 0, { caption: "Start time: 2:00" }),
        R.mcq([["a", "3:00"], ["b", "3:30"], ["c", "2:30"], ["d", "4:00"]], "b"),
        ms([pr("skill", "Adding elapsed time", "Add the hours first, then the minutes.")],
          [st("2:00 + 1 hour = 3:00; + 30 minutes = 3:30.", 1, "B")],
          "**(b)** 3:30",
          ["Adding 30 minutes to get 2:30 without the hour."])),
    ],
  },
  "us-math-g3/unit-6/lesson-6-3.ts": {
    sec: [0, tbl("Kilograms to grams", ["Kilograms", "Grams"], [
      ["1 kg", "1000 g"],
      ["2 kg", "2000 g"],
      ["3 kg", "3000 g"],
      ["4 kg", "4000 g"],
      ["5 kg", "5000 g"],
    ], null, "1 kg = 1000 g — multiply kilograms by 1000.")],
    worked: tbl("Converting mass", ["Mass", "In grams"], [
      ["2 kg", "$2 \\times 1000 = 2000$ g"],
      ["5 kg", "$5 \\times 1000 = 5000$ g"],
    ]),
    qs: [
      Q("foundation", 1,
        "The table shows kilogram-to-gram conversions. How many grams are in 3 kg?",
        tbl("Mass conversion", ["Kilograms", "Grams"], [
          ["1 kg", "1000 g"],
          ["2 kg", "2000 g"],
          ["3 kg", "?"],
          ["4 kg", "4000 g"],
        ]),
        R.num([["Grams", 3000]]),
        ms([pr("principle", "Metric conversion", "1 kg = 1000 g, so multiply by 1000.")],
          [st("$3 \\times 1000 = 3000$ g.", 1, "B")],
          "3000 g",
          ["Writing 300 g or 30 g — the conversion is ×1000."])),
      Q("core", 1,
        "The picture shows a pumpkin with a mass of 4 kg. What is its mass in grams?",
        lab(220, 170, [
          { t: "ellipse", cx: 110, cy: 95, rx: 80, ry: 60, fill: "url(#g-amber)", stroke: "#9a3412", strokeWidth: 3 },
          { t: "rect", x: 100, y: 25, w: 20, h: 18, rx: 4, fill: "#14532d", stroke: "#14532d" },
        ], [
          { text: "4 kg", at: [110, 100], anchor: "middle" },
        ], "Convert kilograms to grams."),
        R.num([["Grams", 4000]]),
        ms([pr("principle", "Metric conversion", "1 kg = 1000 g.")],
          [st("$4 \\times 1000 = 4000$ g.", 1, "B")],
          "4000 g",
          ["Multiplying by 100 instead of 1000."])),
    ],
  },
  "us-math-g3/unit-6/lesson-6-4.ts": {
    sec: [0, timeLine(120, 260, 15, [[120, "2:00"], [150, "2:30"], [180, "3:00"], [210, "3:30"], [240, "4:00"], [260, "4:20"]],
      [{ x: 150, label: "start 2:30", above: true }, { x: 255, label: "end 4:15", above: true }],
      "Elapsed time = end − start; count up to the next hour first.")],
    worked: timeLine(120, 260, 15, [[150, "2:30"], [180, "3:00"], [210, "3:30"], [240, "4:00"], [255, "4:15"]],
      [{ x: 150, label: "start", above: true }, { x: 255, label: "end", above: true }],
      "2:30 → 4:00 = 1 h 30 min; 4:00 → 4:15 = 15 min; total 1 h 45 min."),
    qs: [
      Q("core", 2,
        "Recess starts at 9:00 and ends at 9:45. How long is recess?",
        timeLine(540, 600, 15, [[540, "9:00"], [570, "9:30"], [600, "10:00"]],
          [{ x: 540, label: "start", above: true }, { x: 585, label: "end", above: true }]),
        R.num([["Minutes", 45]]),
        ms([pr("skill", "Elapsed time", "Count up from the start to the end time.")],
          [st("9:00 → 9:30 is 30 min; 9:30 → 9:45 is 15 min.", 1, "M"),
           st("$30 + 15 = 45$ minutes.", 1, "A")],
          "45 minutes",
          ["Subtracting the hour numbers only and ignoring minutes."])),
      Q("foundation", 1,
        "The table shows a school timetable. How long is lunch?",
        tbl("Timetable", ["Activity", "Time"], [
          ["Morning recess", "10:00 – 10:15"],
          ["Lunch", "12:00 – 12:45"],
          ["Dismissal", "3:00 – 3:15"],
        ]),
        R.num([["Minutes", 45]]),
        ms([pr("skill", "Elapsed time from a schedule", "Lunch runs from 12:00 to 12:45.")],
          [st("12:00 → 12:45 is 45 minutes.", 1, "B")],
          "45 minutes",
          ["Reading the timetable row for recess or dismissal instead of lunch."])),
    ],
  },
  "us-math-g3/unit-6/lesson-6-5.ts": {
    sec: [0, tbl("Measurement facts", ["Fact", "Equivalent"], [
      ["60 seconds", "1 minute"],
      ["60 minutes", "1 hour"],
      ["1000 grams", "1 kilogram"],
      ["100 centimetres", "1 metre"],
    ], null, "Know your conversions before solving problems.")],
    worked: tbl("Mixed measurement", ["Quantity", "Convert to"], [
      ["2 kg", "2000 g"],
      ["90 minutes", "1 hour 30 minutes"],
      ["150 cm", "1 m 50 cm"],
    ]),
    qs: [
      Q("foundation", 1,
        "What time does the clock show?",
        clockFig(7, 10),
        R.mcq([["a", "7:10"], ["b", "8:10"], ["c", "7:02"], ["d", "6:10"]], "a"),
        ms([pr("skill", "Reading a clock", "Hour hand past 7, minute hand on 2 → 7:10.")],
          [st("Minute hand on 2 means 10 minutes; hour hand past 7 → 7:10.", 1, "B")],
          "**(a)** 7:10",
          ["Reading 2 as 2 minutes or the hour as 8."])),
      Q("core", 1,
        "The table shows a conversion. How many grams are in 6 kg?",
        tbl("Mass conversion", ["Kilograms", "Grams"], [
          ["1 kg", "1000 g"],
          ["4 kg", "4000 g"],
          ["5 kg", "5000 g"],
          ["6 kg", "?"],
        ]),
        R.num([["Grams", 6000]]),
        ms([pr("principle", "Metric conversion", "1 kg = 1000 g — multiply by 1000.")],
          [st("$6 \\times 1000 = 6000$ g.", 1, "B")],
          "6000 g",
          ["Multiplying by 100 or reading the wrong row."])),
    ],
  },

  // ---------------- Unit 7: Data and Graphs ----------------
  "us-math-g3/unit-7/lesson-7-1.ts": {
    sec: [0, tbl("Favorite colors survey", ["Color", "Number of votes"], [
      ["Red", "7"],
      ["Blue", "5"],
      ["Green", "9"],
    ], null, "Tally the votes, then record them in a table.")],
    worked: tbl("Survey results", ["Favorite color", "Votes"], [
      ["Red", "7"],
      ["Blue", "5"],
      ["Green", "9"],
      ["Total", "21"],
    ], "Add the column to find the total: $7 + 5 + 9 = 21$."),
    qs: [
      Q("foundation", 1,
        "The table shows survey results. How many students were surveyed in total?",
        tbl("Favorite sport survey", ["Sport", "Votes"], [
          ["Soccer", "8"],
          ["Basketball", "6"],
          ["Swim", "4"],
          ["Tennis", "3"],
        ]),
        R.num([["Students", 21]]),
        ms([pr("skill", "Reading a data table", "Total = sum of all categories: $8 + 6 + 4 + 3$.")],
          [st("$8 + 6 + 4 + 3 = 21$ students.", 1, "B")],
          "21",
          ["Adding only two categories or reading the largest value."])),
      Q("core", 1,
        "The table shows votes for class pet. Which pet got the most votes?",
        tbl("Class pet votes", ["Pet", "Votes"], [
          ["Hamster", "5"],
          ["Fish", "9"],
          ["Bird", "7"],
          ["Turtle", "4"],
        ]),
        R.mcq([["a", "Hamster"], ["b", "Fish"], ["c", "Bird"], ["d", "Turtle"]], "b"),
        ms([pr("skill", "Reading a data table", "Compare the vote counts and pick the largest.")],
          [st("Fish has 9 votes, more than bird (7), hamster (5) and turtle (4).", 1, "B")],
          "**(b)** Fish",
          ["Picking the pet listed first instead of the one with most votes."])),
    ],
  },
  "us-math-g3/unit-7/lesson-7-2.ts": {
    sec: [0, barFig([{ label: "Apples", value: 8 }, { label: "Bananas", value: 5 }, { label: "Grapes", value: 3 }], { caption: "Bar graph of favorite fruit — title, labels, scale and bars." })],
    worked: barFig([{ label: "Apples", value: 8 }, { label: "Bananas", value: 5 }, { label: "Grapes", value: 3 }], { caption: "Each bar height shows the count; read it against the scale." }),
    qs: [
      Q("core", 1,
        "The bar graph shows pets chosen by students. How many students chose a dog?",
        barFig([{ label: "Dog", value: 9 }, { label: "Cat", value: 7 }, { label: "Fish", value: 4 }, { label: "Bird", value: 6 }]),
        R.num([["Dogs", 9]]),
        ms([pr("skill", "Reading a bar graph", "Find the 'Dog' bar and read its height against the scale.")],
          [st("The Dog bar reaches 9.", 1, "B")],
          "9",
          ["Reading the wrong bar or misreading the scale."])),
      Q("challenge", 1,
        "The bar graph shows books read. Which category has exactly twice as many books as 'Poetry'?",
        barFig([{ label: "Poetry", value: 4 }, { label: "Mystery", value: 8 }, { label: "Comic", value: 6 }, { label: "Science", value: 7 }]),
        R.mcq([["a", "Mystery"], ["b", "Comic"], ["c", "Science"], ["d", "None"]], "a"),
        ms([pr("skill", "Comparing bar heights", "Twice 4 is 8; find the bar of height 8.")],
          [st("Mystery has 8 books = $2 \\times 4$.", 1, "B")],
          "**(a)** Mystery",
          ["Comparing differences instead of doubling."])),
    ],
  },
  "us-math-g3/unit-7/lesson-7-3.ts": {
    sec: [0, barFig([{ label: "Apples", value: 8 }, { label: "Bananas", value: 5 }, { label: "Grapes", value: 3 }], { caption: "Read each bar, then compare or combine the values." })],
    worked: barFig([{ label: "Apples", value: 8 }, { label: "Bananas", value: 5 }, { label: "Grapes", value: 3 }], { caption: "Apples beat grapes by $8 - 3 = 5$." }),
    qs: [
      Q("core", 2,
        "The bar graph shows fruit sold. How many more apples were sold than grapes?",
        barFig([{ label: "Apples", value: 12 }, { label: "Bananas", value: 9 }, { label: "Grapes", value: 7 }, { label: "Oranges", value: 10 }]),
        R.num([["Difference", 5]]),
        ms([pr("skill", "Interpreting a bar graph", "'How many more' means subtract the smaller bar from the larger.")],
          [st("Apples = 12, Grapes = 7.", 1, "M"),
           st("$12 - 7 = 5$ more apples.", 1, "A")],
          "5",
          ["Subtracting in the wrong order or comparing apples with oranges."])),
      Q("foundation", 1,
        "The bar graph shows favourite seasons. How many students were surveyed altogether?",
        barFig([{ label: "Spring", value: 6 }, { label: "Summer", value: 10 }, { label: "Autumn", value: 8 }, { label: "Winter", value: 5 }]),
        R.num([["Total", 29]]),
        ms([pr("skill", "Total from a bar graph", "Add all four bar heights: $6 + 10 + 8 + 5$.")],
          [st("$6 + 10 + 8 + 5 = 29$ students.", 1, "B")],
          "29",
          ["Reading only the tallest bar (10) as the total."])),
    ],
  },
  "us-math-g3/unit-7/lesson-7-4.ts": {
    sec: [0, lab(300, 150, [
      { t: "circle", cx: 60, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "circle", cx: 100, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "circle", cx: 140, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "circle", cx: 60, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 100, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 140, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 180, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 220, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
    ], [
      { text: "Dogs", at: [14, 49], anchor: "start" },
      { text: "Cats", at: [14, 99], anchor: "start" },
      { text: "1 symbol = 2 animals", at: [150, 135], anchor: "middle" },
    ], "Each symbol stands for 2 animals — multiply symbols by the key.")],
    worked: lab(300, 150, [
      { t: "circle", cx: 60, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "circle", cx: 100, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "circle", cx: 140, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
      { t: "circle", cx: 60, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 100, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 140, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 180, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
      { t: "circle", cx: 220, cy: 95, r: 10, fill: "url(#g-green)", stroke: "#14532d" },
    ], [
      { text: "Dogs", at: [14, 49], anchor: "start" },
      { text: "Cats", at: [14, 99], anchor: "start" },
      { text: "1 symbol = 2 animals", at: [150, 135], anchor: "middle" },
      { text: "Dogs: $3 \\times 2 = 6$", at: [150, 20], anchor: "middle" },
    ], "3 dog symbols × 2 = 6 dogs."),
    qs: [
      Q("core", 2,
        "The picture graph shows pets with key 1 symbol = 3 pets. How many birds are shown?",
        lab(300, 150, [
          { t: "circle", cx: 60, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "circle", cx: 100, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "circle", cx: 60, cy: 95, r: 10, fill: "url(#g-amber)", stroke: "#92400e" },
          { t: "circle", cx: 100, cy: 95, r: 10, fill: "url(#g-amber)", stroke: "#92400e" },
          { t: "circle", cx: 140, cy: 95, r: 10, fill: "url(#g-amber)", stroke: "#92400e" },
          { t: "circle", cx: 180, cy: 95, r: 10, fill: "url(#g-amber)", stroke: "#92400e" },
        ], [
          { text: "Cats", at: [14, 49], anchor: "start" },
          { text: "Birds", at: [14, 99], anchor: "start" },
          { text: "1 symbol = 3 pets", at: [150, 135], anchor: "middle" },
        ]),
        R.num([["Birds", 12]]),
        ms([pr("skill", "Reading a picture graph", "Count the bird symbols (4) and multiply by the key value (3).")],
          [st("There are 4 bird symbols: $4 \\times 3 = 12$ birds.", 1, "M"),
           st("There are 12 birds.", 1, "A")],
          "12",
          ["Answering 4 (the number of symbols) without using the key."])),
      Q("foundation", 1,
        "In the picture graph, each symbol stands for 2 animals. How many symbols are needed to show 10 dogs?",
        lab(300, 120, [
          { t: "circle", cx: 60, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "circle", cx: 100, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "circle", cx: 140, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "circle", cx: 180, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
          { t: "circle", cx: 220, cy: 45, r: 10, fill: "url(#g-blue)", stroke: "#1e3a8a" },
        ], [
          { text: "Dogs", at: [14, 49], anchor: "start" },
          { text: "1 symbol = 2 animals", at: [150, 100], anchor: "middle" },
        ]),
        R.num([["Symbols", 5]]),
        ms([pr("skill", "Picture graph key", "Divide the total by the key value: $10 \\div 2$.")],
          [st("$10 \\div 2 = 5$ symbols.", 1, "B")],
          "5",
          ["Multiplying 10 × 2 instead of dividing."])),
    ],
  },
  "us-math-g3/unit-7/lesson-7-5.ts": {
    sec: [0, barFig([{ label: "Red", value: 7 }, { label: "Blue", value: 5 }, { label: "Green", value: 9 }], { caption: "Collect data → table → graph → interpret." })],
    worked: barFig([{ label: "Red", value: 7 }, { label: "Blue", value: 5 }, { label: "Green", value: 9 }], { caption: "Green is most popular; total is 21." }),
    qs: [
      Q("core", 1,
        "The bar graph shows items sold. Which item sold the most?",
        barFig([{ label: "Pencils", value: 15 }, { label: "Pens", value: 22 }, { label: "Rulers", value: 18 }, { label: "Erasers", value: 12 }]),
        R.mcq([["a", "Pencils"], ["b", "Pens"], ["c", "Rulers"], ["d", "Erasers"]], "b"),
        ms([pr("skill", "Reading a bar graph", "The tallest bar shows the greatest value: Pens at 22.")],
          [st("Pens has the tallest bar (22).", 1, "B")],
          "**(b)** Pens",
          ["Picking the longest label instead of the tallest bar."])),
      Q("foundation", 1,
        "The table shows data collected in a survey. What is the total number of responses?",
        tbl("Survey results", ["Choice", "Responses"], [
          ["Yes", "14"],
          ["No", "9"],
          ["Not sure", "5"],
        ]),
        R.num([["Total", 28]]),
        ms([pr("skill", "Total from a table", "Add all categories: $14 + 9 + 5$.")],
          [st("$14 + 9 + 5 = 28$ responses.", 1, "B")],
          "28",
          ["Adding only two rows."])),
    ],
  },

  // ---------------- Unit 8: Geometry — Shapes and Area ----------------
  "us-math-g3/unit-8/lesson-8-1.ts": {
    sec: [0, rectFig(6, 4, { unit: " cm", bottomLabel: "6 cm", leftLabel: "4 cm", extra: [
      { t: "label", at: [0, 4], text: "A", offset: [-0.4, 0.4] },
      { t: "label", at: [6, 4], text: "B", offset: [0.4, 0.4] },
      { t: "label", at: [6, 0], text: "C", offset: [0.4, -0.4] },
      { t: "label", at: [0, 0], text: "D", offset: [-0.4, -0.4] },
    ], caption: "A rectangle has 4 sides and 4 vertices (corners A, B, C, D)." })],
    worked: rectFig(6, 4, { unit: " cm", bottomLabel: "6 cm", leftLabel: "4 cm", caption: "4 sides, 4 vertices, 4 right angles." }),
    qs: [
      Q("foundation", 1,
        "How many sides does the triangle have?",
        geo({ x: [-1, 6], y: [-1, 5] }, [
          { t: "polygon", points: [[0, 0], [5, 0], [2.5, 4]], fill: "url(#g-blue)" },
          { t: "label", at: [0, 0], text: "A", offset: [-0.4, -0.4] },
          { t: "label", at: [5, 0], text: "B", offset: [0.4, -0.4] },
          { t: "label", at: [2.5, 4], text: "C", offset: [0, 0.4] },
        ]),
        R.num([["Sides", 3]]),
        ms([pr("definition", "Polygon sides", "A triangle is a 3-sided polygon.")],
          [st("Count the sides: 3.", 1, "B")],
          "3",
          ["Counting vertices as 4 or confusing sides with angles."])),
      Q("core", 1,
        "How many vertices does the pentagon have?",
        geo({ x: [-3, 4], y: [-3, 4] }, [
          { t: "polygon", points: [[0, 2.5], [2.4, 0.8], [1.5, -2], [-1.5, -2], [-2.4, 0.8]], fill: "url(#g-green)" },
        ]),
        R.num([["Vertices", 5]]),
        ms([pr("definition", "Vertices", "Vertices are the corners where sides meet; a pentagon has 5.")],
          [st("Count the corners: 5.", 1, "B")],
          "5",
          ["Counting sides instead of vertices or miscounting corners."])),
    ],
  },
  "us-math-g3/unit-8/lesson-8-2.ts": {
    sec: [0, gridRect(5, 4, { caption: "Area = number of unit squares inside: $5 \\times 4 = 20$." })],
    worked: gridRect(5, 4, { caption: "Count the squares: 5 rows of 4 = 20 square units." }),
    qs: [
      Q("foundation", 1,
        "How many unit squares cover the rectangle?",
        gridRect(6, 3),
        R.num([["Squares", 18]]),
        ms([pr("definition", "Area", "Area is the number of unit squares that cover a shape.")],
          [st("6 columns of 3 rows: $6 \\times 3 = 18$ squares.", 1, "B")],
          "18",
          ["Adding 6 + 3 or counting only the border squares."])),
      Q("core", 2,
        "What is the area of the rectangle in square units?",
        gridRect(7, 2, { caption: "Length 7 units, width 2 units." }),
        R.num([["Area", 14, "square units"]]),
        ms([pr("formula", "Area of a rectangle", "$A = \\text{length} \\times \\text{width}$.")],
          [st("$7 \\times 2 = 14$ square units.", 1, "M"),
           st("Area = 14 square units.", 1, "A")],
          "14 square units",
          ["Giving the perimeter (18) instead of the area."])),
    ],
  },
  "us-math-g3/unit-8/lesson-8-3.ts": {
    sec: [0, rectFig(8, 5, { unit: " units", bottomLabel: "8 units", leftLabel: "5 units", caption: "Perimeter = distance around the outside: $8 + 5 + 8 + 5 = 26$." })],
    worked: rectFig(8, 5, { unit: " units", bottomLabel: "8", leftLabel: "5", caption: "$2 \\times (8 + 5) = 26$ units." }),
    qs: [
      Q("core", 2,
        "What is the perimeter of the rectangle?",
        rectFig(6, 4, { unit: " cm", bottomLabel: "6 cm", leftLabel: "4 cm" }),
        R.num([["Perimeter", 20, "cm"]]),
        ms([pr("formula", "Perimeter of a rectangle", "$P = 2 \\times (l + w)$ or add all four sides.")],
          [st("$6 + 4 + 6 + 4 = 20$ cm (or $2 \\times 10$).", 1, "M"),
           st("Perimeter = 20 cm.", 1, "A")],
          "20 cm",
          ["Computing the area $6 \\times 4 = 24$ instead of the perimeter."])),
      Q("challenge", 2,
        "What is the perimeter of the L-shaped figure? All sides are labelled.",
        lShapeFig([[0, 0], [5, 0], [5, 2], [2, 2], [2, 5], [0, 5]], [
          sideLab([0, 0], [5, 0], "$5$", [0, -0.5]),
          sideLab([5, 0], [5, 2], "$2$", [0.5, 0]),
          sideLab([5, 2], [2, 2], "$3$", [0, -0.5]),
          sideLab([2, 2], [2, 5], "$3$", [-0.5, 0]),
          sideLab([2, 5], [0, 5], "$2$", [0, 0.5]),
          sideLab([0, 5], [0, 0], "$5$", [-0.5, 0]),
        ], { caption: "Add every labelled side — there are 6 of them." }),
        R.num([["Perimeter", 20]]),
        ms([pr("definition", "Perimeter", "Perimeter is the total distance around a shape — add every side.")],
          [st("$5 + 2 + 3 + 3 + 2 + 5 = 20$ units.", 1, "M"),
           st("Perimeter = 20 units.", 1, "A")],
          "20",
          ["Missing the two 'inner' sides of the L (3 and 3)."])),
    ],
  },
  "us-math-g3/unit-8/lesson-8-4.ts": {
    sec: [0, rectFig(4, 3, { unit: " units", bottomLabel: "4", leftLabel: "3", caption: "Area = $4 \\times 3 = 12$ square units; Perimeter = $4+3+4+3 = 14$ units." })],
    worked: rectFig(4, 3, { unit: " units", bottomLabel: "4", leftLabel: "3", caption: "Area counts the inside squares; perimeter measures the boundary." }),
    qs: [
      Q("core", 1,
        "The table shows two rectangles. Both have the same perimeter. Which has the larger area?",
        tbl("Two rectangles", ["Rectangle", "Length", "Width", "Perimeter"], [
          ["A", "6", "4", "20"],
          ["B", "7", "3", "20"],
        ]),
        R.mcq([["a", "Rectangle A"], ["b", "Rectangle B"], ["c", "They are equal"], ["d", "Cannot tell"]], "a"),
        ms([pr("definition", "Area vs perimeter", "Area = $l \\times w$; perimeter = $2(l+w)$. Equal perimeters can hide different areas.")],
          [st("A: $6 \\times 4 = 24$; B: $7 \\times 3 = 21$. A is larger.", 1, "B")],
          "**(a)** Rectangle A",
          ["Assuming equal perimeter means equal area."])),
      Q("core", 1,
        "The rectangle is 5 units by 3 units. Which statement is true?",
        rectFig(5, 3, { unit: " units", bottomLabel: "5", leftLabel: "3" }),
        R.mcq([["a", "Area = 8, perimeter = 16"], ["b", "Area = 15, perimeter = 16"], ["c", "Area = 15, perimeter = 8"], ["d", "Area = 16, perimeter = 15"]], "b"),
        ms([pr("formula", "Area and perimeter", "Area = $5 \\times 3 = 15$; perimeter = $2 \\times (5+3) = 16$.")],
          [st("Area 15 square units, perimeter 16 units.", 1, "B")],
          "**(b)** Area = 15, perimeter = 16",
          ["Swapping area and perimeter or adding instead of multiplying for area."])),
    ],
  },
  "us-math-g3/unit-8/lesson-8-5.ts": {
    sec: [0, lShapeFig([[0, 0], [5, 0], [5, 2], [2, 2], [2, 5], [0, 5]], [
      sideLab([0, 0], [5, 0], "$5$", [0, -0.5]),
      sideLab([5, 0], [5, 2], "$2$", [0.5, 0]),
      sideLab([5, 2], [2, 2], "$3$", [0, -0.5]),
      sideLab([2, 2], [2, 5], "$3$", [-0.5, 0]),
      sideLab([2, 5], [0, 5], "$2$", [0, 0.5]),
      sideLab([0, 5], [0, 0], "$5$", [-0.5, 0]),
    ], { caption: "Geometry review: shapes, sides, vertices, area and perimeter." })],
    worked: gridRect(4, 3, { caption: "Area = $4 \\times 3 = 12$; perimeter = $2 \\times (4+3) = 14$." }),
    qs: [
      Q("core", 2,
        "What is the perimeter of the L-shaped figure? All sides are labelled.",
        lShapeFig([[0, 0], [6, 0], [6, 2], [3, 2], [3, 5], [0, 5]], [
          sideLab([0, 0], [6, 0], "$6$", [0, -0.5]),
          sideLab([6, 0], [6, 2], "$2$", [0.5, 0]),
          sideLab([6, 2], [3, 2], "$3$", [0, -0.5]),
          sideLab([3, 2], [3, 5], "$3$", [-0.5, 0]),
          sideLab([3, 5], [0, 5], "$3$", [0, 0.5]),
          sideLab([0, 5], [0, 0], "$5$", [-0.5, 0]),
        ]),
        R.num([["Perimeter", 22]]),
        ms([pr("definition", "Perimeter", "Add all six labelled sides.")],
          [st("$6 + 2 + 3 + 3 + 3 + 5 = 22$ units.", 1, "M"),
           st("Perimeter = 22 units.", 1, "A")],
          "22",
          ["Missing the inner sides (3 and 3)."])),
      Q("foundation", 1,
        "How many unit squares cover the rectangle?",
        gridRect(5, 3),
        R.num([["Squares", 15]]),
        ms([pr("definition", "Area", "Area = length $\\times$ width = number of unit squares.")],
          [st("$5 \\times 3 = 15$ squares.", 1, "B")],
          "15",
          ["Adding 5 + 3 or counting the border only."])),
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

  // section figure
  if (spec.sec) {
    const [idx, fig] = spec.sec;
    const lessonPos = src.indexOf("lesson: {");
    const secPos = src.indexOf("sections: [", lessonPos);
    const endPos = src.indexOf("keyFormulas:", secPos);
    const region = src.slice(secPos, endPos > secPos ? endPos : src.indexOf("workedExample:", secPos));
    const re = /\n            body: /g;
    let mm; let count = -1; let bodyEnd = -1;
    while ((mm = re.exec(region))) {
      count++;
      if (count === idx) {
        const lineEnd = region.indexOf("\n", mm.index);
        bodyEnd = secPos + lineEnd;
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

  // questions
  if (spec.qs?.length) {
    const qAnchor = "\n      ],\n    },\n  ],";
    const first = src.indexOf(qAnchor);
    const second = src.indexOf(qAnchor, first + 1);
    if (first < 0 || second >= 0) { console.log("BAD Q ANCHOR", rel, first, second); continue; }
    const text = spec.qs.map((q, i) => "        " + JSON.stringify(buildQ(cid, i, q))).join(",\n");
    src = src.slice(0, first) + ",\n" + text + src.slice(first);
  }

  fs.writeFileSync(file, src);
  changed++;
  console.log("OK", rel);
}
console.log("changed", changed);
