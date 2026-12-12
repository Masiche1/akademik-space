import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  fr,
  ftex,
  fadd,
  fmul,
  ineqQuestion,
  mq,
  polyTex,
  qst,
  rootsAnswer,
  rootsOf,
  toVertex,
  turningPointTex,
  vertexTex,
  factorisedTex,
  type Poly2,
} from "../quadlib.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import {
  quadGraph,
  quadIntercepts,
  valuesTable,
  withFigure,
} from "../figures.ts";

const p2 = (a: number, b: number, c: number): Poly2 => ({
  a: fr(a),
  b: fr(b),
  c: fr(c),
});
const evalAt = (p: Poly2, x: number): number =>
  p.a.n * x * x + p.b.n * x + p.c.n;
const fmt = (n: number): string =>
  Number.isInteger(n) ? String(n) : n.toFixed(2);
const approxRoots = (
  a: { n: number; d: number },
  b: { n: number; d: number },
  c: { n: number; d: number },
): [number, number] => {
  const A = a.n / a.d,
    B = b.n / b.d,
    C = c.n / c.d;
  const D = B * B - 4 * A * C;
  const s = Math.sqrt(Math.max(D, 0));
  return [(-B - s) / (2 * A), (-B + s) / (2 * A)];
};

type Pt = [number, number];

/** $y=mx+n$ label matching the stem convention. */
const lineLabel = (m: number, n: number): string =>
  `$y=${m === 1 ? "" : m === -1 ? "-" : m}x${n === 0 ? "" : n > 0 ? `+${n}` : `${n}`}$`;

/**
 * Graph of $y=ax^2+bx+c$ with an optional horizontal line $y=k$ or sloped
 * line $y=mx+n$, marked intersection points and a window sized to the vertex.
 */
function figGraph(
  a: number,
  b: number,
  c: number,
  opts: {
    m?: number;
    n?: number;
    k?: number;
    pts?: Pt[];
    caption: string;
  },
): DiagramSpecInput {
  const p = p2(a, b, c);
  const f = (x: number) => a * x * x + b * x + c;
  const v = toVertex(p.a, p.b, p.c);
  const h = v.h.n / v.h.d;
  const xLo = Math.floor(h) - 6;
  const xHi = Math.ceil(h) + 6;
  const ys = [f(xLo), f(xHi)];
  const series: {
    kind: "fn";
    fn: { name: "quadratic" | "linear"; a: number; b: number; c: number };
    label?: string;
    dashed?: boolean;
  }[] = [
    {
      kind: "fn",
      fn: { name: "quadratic", a, b, c },
      label: `$y=${polyTex(p)}$`,
    },
  ];
  if (opts.k !== undefined) {
    series.push({
      kind: "fn",
      fn: { name: "linear", a: 0, b: opts.k, c: 0 },
      label: `$y=${opts.k}$`,
      dashed: true,
    });
    ys.push(opts.k);
  }
  if (opts.m !== undefined) {
    const n = opts.n ?? 0;
    series.push({
      kind: "fn",
      fn: { name: "linear", a: opts.m, b: n, c: 0 },
      label: lineLabel(opts.m, n),
      dashed: true,
    });
    ys.push(opts.m * xLo + n, opts.m * xHi + n);
  }
  const pad = (Math.max(...ys) - Math.min(...ys)) * 0.15 + 1;
  return {
    kind: "graph",
    x: [xLo, xHi],
    y: [Math.min(...ys) - pad, Math.max(...ys) + pad],
    grid: true,
    axes: true,
    series,
    points: (opts.pts ?? []).map(([x, y]) => ({ at: [x, y] as Pt })),
    caption: opts.caption,
  };
}

/* ---------- Set 1: reading quadratic graphs ---------- */
function graphReadQ(
  id: string,
  d: "foundation" | "core",
  a: number,
  b: number,
  c: number,
): Question {
  const p = p2(a, b, c);
  const v = toVertex(p.a, p.b, p.c);
  const rt = rootsOf(p.a, p.b, p.c);
  const fact = factorisedTex(p);
  const nature = v.A.n > 0 ? "minimum" : "maximum";
  const yint = `$y$-intercept $(0,${ftex(p.c)})$`;
  const hc = Math.round(v.h.n / v.h.d);
  const txs = [hc - 2, hc - 1, hc, hc + 1, hc + 2];
  const tys = txs.map((x) => fmt(evalAt(p, x)));
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `For $y=${polyTex(p)}$: sketch the graph and find the roots, turning point, axis of symmetry, $y$-intercept and state whether it is a maximum or minimum.`,
      steps: [
        qst(
          "Tabulate values around the vertex.",
          `x=-1,0,1 \\Rightarrow y=${fmt(evalAt(p, -1))},${fmt(evalAt(p, 0))},${fmt(evalAt(p, 1))}`,
          "M",
        ),
        qst(
          "Find the roots" +
            (fact ? " by factorising" : " using the quadratic formula") +
            ".",
          fact ? `${polyTex(p)}=${fact}` : rootsAnswer(rt),
          "M",
        ),
        qst("Complete the square for the vertex.", `y=${vertexTex(v)}`, "M"),
        qst(
          "State all features.",
          `roots: ${rootsAnswer(rt)};\\ ${yint};\\ \\text{vertex }${turningPointTex(v)} \\text{(${nature})};\\ \\text{axis }x=${ftex(v.h)};\\ \\text{graphical estimates agree to 2 d.p.}`,
          "A",
        ),
      ],
      finalAnswer: `roots ${rootsAnswer(rt)}; vertex ${turningPointTex(v)} (${nature}); axis $x=${ftex(v.h)}$; ${yint}`,
      examinerNote:
        "Graphical readings are estimates; exact values are shown for verification.",
    }),
    valuesTable("y", txs, tys, {
      title: "Table of values",
      caption: `Values of $y=${polyTex(p)}$ at integer $x$ near the vertex.`,
    }),
  );
}

const set1: Question[] = [
  graphReadQ("bank-u4-g1-q01", "foundation", 1, 0, -4),
  graphReadQ("bank-u4-g1-q02", "foundation", 1, 0, -9),
  graphReadQ("bank-u4-g1-q03", "core", 1, -2, -3),
  graphReadQ("bank-u4-g1-q04", "core", 1, 4, 3),
  graphReadQ("bank-u4-g1-q05", "core", -1, 0, 4),
  graphReadQ("bank-u4-g1-q06", "core", 1, -6, 8),
  graphReadQ("bank-u4-g1-q07", "challenge", -1, 2, 3),
  graphReadQ("bank-u4-g1-q08", "challenge", 1, 2, -8),
];

/* ---------- Set 2: solving equations graphically ---------- */
function graphSolveQ(
  id: string,
  d: "core" | "challenge",
  a: number,
  b: number,
  c: number,
): Question {
  const p = p2(a, b, c);
  const rt = rootsOf(p.a, p.b, p.c);
  // table of values: vertex x plus neighbours
  const v = toVertex(p.a, p.b, p.c);
  const h = v.h.n / v.h.d;
  const xs = [Math.floor(h) - 1, Math.floor(h), Math.ceil(h) + 1];
  const table = xs.map((x) => `(${x},${fmt(evalAt(p, x))})`).join(", ");
  const est = rt.kind === "surd" ? rootsAnswer(rt) : rootsAnswer(rt);
  const gys = xs.map((x) => fmt(evalAt(p, x)));
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `Solve graphically: $${polyTex(p)}=0$. Sketch $y=${polyTex(p)}$ using a table of values and estimate the solutions.`,
      steps: [
        qst(
          "Choose $x$-values around the vertex $x=${fmt(h)}$.",
          `\\text{vertex near }x=${fmt(h)};\\ \\text{table: }${table}`,
          "M",
        ),
        qst(
          "Plot points and draw the parabola; read the $x$-intercepts.",
          `\\text{intercepts near the roots of }${polyTex(p)}=0`,
          "M",
        ),
        qst(
          "State the graphical estimates and exact check.",
          `${est}\\ (\\text{graphical estimates to 2 d.p.})`,
          "A",
        ),
      ],
      finalAnswer: `${est} (graphical estimates)`,
      examinerNote:
        "Graphical solutions are estimates; algebraic methods give exact answers.",
    }),
    valuesTable("y", xs, gys, {
      title: "Table of values",
      caption: `Values of $y=${polyTex(p)}$ at integer $x$ near the vertex $x=${fmt(h)}$.`,
    }),
  );
}

const set2: Question[] = [
  graphSolveQ("bank-u4-g2-q01", "core", 1, -5, 6),
  graphSolveQ("bank-u4-g2-q02", "core", 1, -4, -5),
  graphSolveQ("bank-u4-g2-q03", "core", 1, 3, -4),
  graphSolveQ("bank-u4-g2-q04", "core", 2, -8, 6),
  graphSolveQ("bank-u4-g2-q05", "core", -1, 5, -4),
  graphSolveQ("bank-u4-g2-q06", "challenge", 1, -2, -7),
  graphSolveQ("bank-u4-g2-q07", "challenge", 2, 3, -2),
  graphSolveQ("bank-u4-g2-q08", "challenge", 1, 2, -5),
  graphSolveQ("bank-u4-g2-q09", "challenge", 3, -6, -2),
  graphSolveQ("bank-u4-g2-q10", "challenge", -2, 4, 6),
];

/* ---------- Set 3: solving f(x)=k graphically ---------- */
function fkQ(
  id: string,
  d: "core" | "challenge",
  a: number,
  b: number,
  c: number,
  k: number,
): Question {
  const p = p2(a, b, c);
  const shifted = p2(a, b, c - k);
  const rt = rootsOf(shifted.a, shifted.b, shifted.c);
  const fkPts: Pt[] = [];
  if (rt.kind === "rational" || rt.kind === "repeat") {
    const rs = rt.kind === "repeat" ? [rt.r] : [rt.r1, rt.r2];
    rs.forEach((r) => fkPts.push([r.n / r.d, k]));
  } else if (rt.kind === "surd") {
    const [x1, x2] = approxRoots(shifted.a, shifted.b, shifted.c);
    fkPts.push([x1, k], [x2, k]);
  }
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `Given $f(x)=${polyTex(p)}$, solve $f(x)=${k}$ graphically by drawing $y=f(x)$ and the line $y=${k}$.`,
      steps: [
        qst(
          "Rearrange: $f(x)-${k}=0$ gives $y=${polyTex(shifted)}$.",
          `intersections of $y=f(x)$ with $y=${k}$`,
          "M",
        ),
        qst("Solve the resulting quadratic.", rootsAnswer(rt), "M"),
        qst(
          "Read the $x$-coordinates of the intersection points.",
          `x: ${rootsAnswer(rt)}`,
          "A",
        ),
      ],
      finalAnswer: `${rootsAnswer(rt)}`,
    }),
    figGraph(a, b, c, {
      k,
      pts: fkPts,
      caption: `The intersections of $y=${polyTex(p)}$ with $y=${k}$ give the solutions.`,
    }),
  );
}

const set3: Question[] = [
  fkQ("bank-u4-fk-q01", "core", 1, -4, 3, 0),
  fkQ("bank-u4-fk-q02", "core", 1, -2, -3, 5),
  fkQ("bank-u4-fk-q03", "core", 1, -6, 5, -4),
  fkQ("bank-u4-fk-q04", "core", -1, 4, 5, 5),
  fkQ("bank-u4-fk-q05", "core", 2, -4, 1, 3),
  fkQ("bank-u4-fk-q06", "challenge", 1, 2, -8, 1),
  fkQ("bank-u4-fk-q07", "challenge", -2, 8, -3, 3),
  fkQ("bank-u4-fk-q08", "challenge", 1, -4, 7, 3),
];

/* ---------- Set 4: intersections of line and quadratic ---------- */
function intersectQ(
  id: string,
  d: "core" | "challenge",
  a: number,
  b: number,
  c: number,
  m: number,
  n: number,
): Question {
  const p = p2(a, b, c);
  const diff = p2(a, b - m, c - n); // quad - line = 0
  const rt = rootsOf(diff.a, diff.b, diff.c);
  const xs: { n: number; d: number }[] =
    rt.kind === "rational"
      ? [rt.r1, rt.r2]
      : rt.kind === "repeat"
        ? [rt.r]
        : [];
  let pts: string;
  if (xs.length) {
    pts = xs
      .map((r) => `(${ftex(r)},\\ ${ftex(fadd(fmul(fr(m), r), fr(n)))})`)
      .join(" \\text{ and } ");
  } else if (rt.kind === "surd") {
    // approximate intersection points to 2 d.p. for the graphical answer
    const [r1, r2] = approxRoots(diff.a, diff.b, diff.c);
    pts = `(${r1.toFixed(2)},\\ ${fmt(m * r1 + n)}) \\text{ and } (${r2.toFixed(2)},\\ ${fmt(m * r2 + n)}) \\text{ (approx.)}`;
  } else {
    pts = rootsAnswer(rt);
  }
  const intPts: Pt[] = [];
  if (rt.kind === "rational" || rt.kind === "repeat") {
    const rs = rt.kind === "repeat" ? [rt.r] : [rt.r1, rt.r2];
    rs.forEach((r) => {
      const xr = r.n / r.d;
      intPts.push([xr, m * xr + n]);
    });
  } else if (rt.kind === "surd") {
    const [x1, x2] = approxRoots(diff.a, diff.b, diff.c);
    intPts.push([x1, m * x1 + n], [x2, m * x2 + n]);
  }
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `Find the points of intersection of $y=${polyTex(p)}$ and ${lineLabel(m, n)} by solving graphically/algebraically.`,
      steps: [
        qst(
          "Set the expressions equal: $f(x)=mx+n$.",
          `${polyTex(diff)}=0`,
          "M",
        ),
        qst("Solve the quadratic.", rootsAnswer(rt), "M"),
        qst(
          "Find $y$ on the line for each $x$.",
          `\\text{points: }${pts}`,
          "A",
        ),
      ],
      finalAnswer: pts,
    }),
    figGraph(a, b, c, {
      m,
      n,
      pts: intPts,
      caption: `The intersections of $y=${polyTex(p)}$ and ${lineLabel(m, n)}.`,
    }),
  );
}

const set4: Question[] = [
  intersectQ("bank-u4-int-q01", "core", 1, 0, -4, 2, -1),
  intersectQ("bank-u4-int-q02", "core", 1, -2, -3, 1, 1),
  intersectQ("bank-u4-int-q03", "core", 1, -5, 4, -1, 2),
  intersectQ("bank-u4-int-q04", "challenge", -1, 4, 5, 1, 3),
  intersectQ("bank-u4-int-q05", "challenge", 2, -3, -2, 1, 1),
  intersectQ("bank-u4-int-q06", "challenge", 1, 2, -3, 2, 1),
  intersectQ("bank-u4-int-q07", "challenge", -2, 6, 2, 2, 2),
  intersectQ("bank-u4-int-q08", "challenge", 1, -4, 1, -2, 5),
];

/* ---------- Set 5: quadratic inequalities graphically ---------- */
const set5spec: [number, number, number, "<" | "<=" | ">" | ">="][] = [
  [1, -5, 6, "<"],
  [1, -4, -5, ">"],
  [1, -2, -8, "<="],
  [-1, 4, 5, ">="],
  [2, -8, 6, "<"],
  [1, 4, 4, ">="],
  [-2, 6, 8, ">"],
  [1, -6, 10, "<"],
];
const set5prompts = [
  "Solve graphically using the position of the curve relative to the $x$-axis.",
  "Solve graphically.",
  "Solve graphically.",
  "Solve graphically.",
  "Solve graphically.",
  "Solve graphically.",
  "Solve graphically.",
  "Solve graphically.",
];
const set5: Question[] = set5spec.map(([a, b, c, op], i) =>
  withFigure(
    ineqQuestion({
      id: `bank-u4-gineq-q0${i + 1}`,
      difficulty: i < 6 ? "core" : "challenge",
      a,
      b,
      c,
      op,
      prompt: set5prompts[i],
    }),
    quadGraph(a, b, c, {
      x: [-8, 8],
      y: [-14, 14],
      points: quadIntercepts(
        (() => {
          const rt = rootsOf(fr(a), fr(b), fr(c));
          return rt.kind === "rational"
            ? [rt.r1.n / rt.r1.d, rt.r2.n / rt.r2.d]
            : rt.kind === "repeat"
              ? [rt.r.n / rt.r.d]
              : [];
        })(),
      ),
      caption: `The graph of $y=${polyTex(p2(a, b, c))}$ with its $x$-intercepts marked.`,
    }),
  ),
);

/* ---------- Set 6: applied problems ---------- */
const set6: Question[] = [
  mq({
    id: "bank-u4-app-q01",
    difficulty: "challenge",
    stem: "The height of a ball after $t$ seconds is $h(t)=-5t^2+20t+1$.",
    parts: [
      { label: "a", prompt: "Sketch the graph for $0\\le t\\le5$.", marks: 1 },
      { label: "b", prompt: "Find the maximum height.", marks: 1 },
      {
        label: "c",
        prompt: "When does the ball reach maximum height?",
        marks: 1,
      },
      { label: "d", prompt: "When does the ball hit the ground?", marks: 2 },
    ],
    steps: [
      qst(
        "Vertex form: $h(t)=-5(t-2)^2+21$.",
        "parabola on $[0,5]$",
        "A",
        1,
        "a",
      ),
      qst("Read $k$.", "21 m", "A", 1, "b"),
      qst("Read $h$.", "$t=2$ s", "A", 1, "c"),
      qst(
        "Solve $h(t)=0$: $5t^2-20t-1=0 \\Rightarrow t=\\frac{20\\pm\\sqrt{420}}{10}=2\\pm\\frac{\\sqrt{105}}{5}$; positive root $\\approx4.05$ s.",
        "$t\\approx4.05$ s",
        "M",
        1,
        "d",
      ),
      qst(
        "State.",
        "hits ground at $t=2+\\frac{\\sqrt{105}}{5}\\approx4.05$ s",
        "A",
        1,
        "d",
      ),
    ],
    finalAnswer:
      "max 21 m at $t=2$ s; lands at $t=2+\\frac{\\sqrt{105}}{5}\\approx4.05$ s",
  }),
  mq({
    id: "bank-u4-app-q02",
    difficulty: "challenge",
    stem: "Daily profit is $P(x)=-2x^2+24x-40$, where $x$ is products sold in tens and $P$ in thousands of shillings.",
    parts: [
      { label: "a", prompt: "Sketch the graph.", marks: 1 },
      {
        label: "b",
        prompt: "Find the production level maximising profit.",
        marks: 1,
      },
      { label: "c", prompt: "Find the maximum profit.", marks: 1 },
      {
        label: "d",
        prompt: "Determine the break-even production levels.",
        marks: 2,
      },
    ],
    steps: [
      qst("Vertex form: $P(x)=-2(x-6)^2+32$.", "", "A", 1, "a"),
      qst("Read $h$.", "$x=6$ (i.e. 60 products)", "A", 1, "b"),
      qst("Read $k$.", "32 thousand shillings", "A", 1, "c"),
      qst(
        "Solve $P(x)=0$: $x^2-12x+20=0 \\Rightarrow (x-2)(x-10)=0$.",
        "$x=2$ and $x=10$",
        "M",
        1,
        "d",
      ),
      qst(
        "State with units.",
        "break-even at 20 and 100 products",
        "A",
        1,
        "d",
      ),
    ],
    finalAnswer:
      "max profit 32000 at $x=6$ (60 products); break-even at 20 and 100 products",
  }),
  mq({
    id: "bank-u4-app-q03",
    difficulty: "core",
    stem: "A rectangular garden has width $x$ m and length $(12-x)$ m; area $A(x)=x(12-x)$.",
    parts: [
      { label: "a", prompt: "Expand the function.", marks: 1 },
      { label: "b", prompt: "Sketch for $0\\le x\\le12$.", marks: 1 },
      { label: "c", prompt: "Find dimensions for maximum area.", marks: 1 },
      { label: "d", prompt: "Find the maximum area.", marks: 1 },
    ],
    steps: [
      qst("Expand.", "$A(x)=12x-x^2$", "A", 1, "a"),
      qst("Vertex form: $A(x)=-(x-6)^2+36$.", "graph on $[0,12]$", "A", 1, "b"),
      qst(
        "Read vertex.",
        "$x=6$ m width, $12-6=6$ m length (square)",
        "A",
        1,
        "c",
      ),
      qst("Read $k$.", "$36\\text{ m}^2$", "A", 1, "d"),
    ],
    finalAnswer:
      "$A(x)=-(x-6)^2+36$; max $36\\text{ m}^2$ for a $6\\times6$ m square",
  }),
  mq({
    id: "bank-u4-app-q04",
    difficulty: "core",
    stem: "The height of a projectile is $h(t)=-4t^2+16t+20$.",
    parts: [
      { label: "a", prompt: "Find the initial height.", marks: 1 },
      { label: "b", prompt: "Determine the maximum height.", marks: 2 },
      { label: "c", prompt: "Find when maximum height occurs.", marks: 1 },
      { label: "d", prompt: "Determine when it reaches the ground.", marks: 2 },
    ],
    steps: [
      qst("$h(0)=20$.", "20 m", "A", 1, "a"),
      qst("Vertex form: $h(t)=-4(t-2)^2+36$.", "", "M", 1, "b"),
      qst("Read $k$.", "36 m", "A", 1, "b"),
      qst("Read $h$.", "$t=2$ s", "A", 1, "c"),
      qst(
        "Solve $h(t)=0$: $t^2-4t-5=0 \\Rightarrow (t-5)(t+1)=0$.",
        "$t=5$ s",
        "M",
        1,
        "d",
      ),
      qst("State.", "reaches ground at $t=5$ s", "A", 1, "d"),
    ],
    finalAnswer: "initial 20 m; max 36 m at $t=2$ s; lands at $t=5$ s",
  }),
  mq({
    id: "bank-u4-app-q05",
    difficulty: "core",
    stem: "Revenue from selling $x$ items is $R(x)=-x^2+30x$.",
    parts: [
      { label: "a", prompt: "Sketch the graph.", marks: 1 },
      { label: "b", prompt: "Find the maximum revenue.", marks: 1 },
      { label: "c", prompt: "Find items giving maximum revenue.", marks: 1 },
      { label: "d", prompt: "Find $x$ for which revenue is zero.", marks: 1 },
    ],
    steps: [
      qst("Vertex form: $R(x)=-(x-15)^2+225$.", "", "A", 1, "a"),
      qst("Read $k$.", "225", "A", 1, "b"),
      qst("Read $h$.", "$x=15$ items", "A", 1, "c"),
      qst("Solve $R(x)=0$: $x(30-x)=0$.", "$x=0$ and $x=30$", "A", 1, "d"),
    ],
    finalAnswer: "max revenue 225 at $x=15$; zero revenue at $x=0$ and $x=30$",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      quadGraph(-5, 20, 1, {
        x: [-1, 6],
        y: [-15, 30],
        points: [{ at: [2, 21], label: "$(2,21)$" }],
        caption: "$h(t)=-5t^2+20t+1$ peaks at $(2,21)$.",
      }),
      quadGraph(-2, 24, -40, {
        x: [-1, 13],
        y: [-50, 40],
        points: [
          ...quadIntercepts([2, 10]),
          { at: [6, 32], label: "$(6,32)$" },
        ],
        caption: "$P(x)=-2x^2+24x-40$ has maximum $32$ at $x=6$.",
      }),
      quadGraph(-1, 12, 0, {
        x: [-1, 13],
        y: [-50, 40],
        points: [
          ...quadIntercepts([0, 12]),
          { at: [6, 36], label: "$(6,36)$" },
        ],
        caption: "$A(x)=-x^2+12x$ is maximised at $x=6$.",
      }),
      quadGraph(-4, 16, 20, {
        x: [-2, 7],
        y: [-10, 45],
        points: [
          { at: [0, 20], label: "$(0,20)$" },
          ...quadIntercepts([5, -1]),
          { at: [2, 36], label: "$(2,36)$" },
        ],
        caption:
          "$h(t)=-4t^2+16t+20$ starts at $20$ m, peaks at $36$ m and lands at $t=5$ s.",
      }),
      quadGraph(-1, 30, 0, {
        x: [-2, 32],
        y: [-50, 260],
        points: [
          ...quadIntercepts([0, 30]),
          { at: [15, 225], label: "$(15,225)$" },
        ],
        caption: "$R(x)=-x^2+30x$ has maximum revenue $225$ at $x=15$.",
      }),
    ][i],
  ),
);

/* ---------- Set 7: examination-style ---------- */
const set7: Question[] = [
  mq({
    id: "bank-u4-exam-q01",
    difficulty: "core",
    stem: "For $f(x)=x^2-4x-5$:",
    parts: [
      {
        label: "a",
        prompt: "Tabulate values for $-2\\le x\\le6$ in steps of 1.",
        marks: 2,
      },
      { label: "b", prompt: "Draw the graph (describe key points).", marks: 2 },
      { label: "c", prompt: "Use the graph to solve $f(x)=0$.", marks: 1 },
      { label: "d", prompt: "State the minimum value.", marks: 1 },
    ],
    steps: [
      qst(
        "Compute $f(x)$ at $x=-2,-1,0,1,2,3,4,5,6$.",
        "values: $7,0,-5,-8,-9,-8,-5,0,7$",
        "M",
        1,
        "a",
      ),
      qst("Plot and join smoothly.", "parabola through $(2,-9)$", "A", 1, "a"),
      qst(
        "Key features for sketching.",
        "roots $-1,5$; vertex $(2,-9)$; axis $x=2$; $y$-intercept $(0,-5)$",
        "M",
        1,
        "b",
      ),
      qst("Curve shape.", "smooth upward parabola", "A", 1, "b"),
      qst("Read intercepts.", "$x=-1$ and $x=5$", "A", 1, "c"),
      qst("Read vertex $y$.", "$-9$", "A", 1, "d"),
    ],
    finalAnswer:
      "table values $7,0,-5,-8,-9,-8,-5,0,7$; roots $-1,5$; min $-9$",
  }),
  mq({
    id: "bank-u4-exam-q02",
    difficulty: "core",
    stem: "For $f(x)=x^2-6x+5$:",
    parts: [
      { label: "a", prompt: "Sketch the graph.", marks: 2 },
      {
        label: "b",
        prompt: "Find the turning point from the graph.",
        marks: 2,
      },
      { label: "c", prompt: "Solve $f(x)=5$ graphically.", marks: 2 },
      { label: "d", prompt: "State the axis of symmetry.", marks: 1 },
    ],
    steps: [
      qst(
        "Roots $1,5$; vertex $(3,-4)$; $y$-intercept $(0,5)$.",
        "key points identified",
        "M",
        1,
        "a",
      ),
      qst(
        "Sketch upward parabola through these points.",
        "smooth curve",
        "A",
        1,
        "a",
      ),
      qst("Vertex is the lowest point.", "$(3,-4)$", "A", 2, "b"),
      qst(
        "$f(x)=5 \\Rightarrow x^2-6x=0 \\Rightarrow x(x-6)=0$; intersections with $y=5$ at $x=0,6$.",
        "$x=0$ and $x=6$",
        "M",
        1,
        "c",
      ),
      qst("State solutions.", "$x=0,6$", "A", 1, "c"),
      qst("Axis through vertex.", "$x=3$", "A", 1, "d"),
    ],
    finalAnswer: "vertex $(3,-4)$; $f(x)=5$ at $x=0,6$; axis $x=3$",
  }),
  mq({
    id: "bank-u4-exam-q03",
    difficulty: "challenge",
    stem: "Two functions: $f(x)=x^2-3x-4$ and $g(x)=2x-4$.",
    parts: [
      {
        label: "a",
        prompt: "Describe drawing both graphs on the same axes.",
        marks: 3,
      },
      { label: "b", prompt: "Find the intersection points.", marks: 3 },
      { label: "c", prompt: "Hence solve $x^2-5x=0$.", marks: 2 },
    ],
    steps: [
      qst(
        "$f$: roots $-1,4$ (since $x^2-3x-4=(x-4)(x+1)$), vertex $(1.5,-6.25)$, opens upward.",
        "key points",
        "M",
        1,
        "a",
      ),
      qst(
        "$g$: straight line through $(0,-4)$ and $(2,0)$.",
        "key points",
        "M",
        1,
        "a",
      ),
      qst(
        "Both on same axes, intersections marked.",
        "two intersection points",
        "A",
        1,
        "a",
      ),
      qst(
        "Solve $x^2-3x-4=2x-4 \\Rightarrow x^2-5x=0 \\Rightarrow x(x-5)=0$.",
        "$x=0$ or $x=5$",
        "M",
        1,
        "b",
      ),
      qst(
        "$y$-values on $g$: $g(0)=-4$, $g(5)=6$.",
        "$(0,-4)$ and $(5,6)$",
        "A",
        2,
        "b",
      ),
      qst("From part (b), $x^2-5x=0$.", "$x=0$ or $x=5$", "A", 2, "c"),
    ],
    finalAnswer: "intersections $(0,-4)$ and $(5,6)$; hence $x=0$ or $x=5$",
  }),
  mq({
    id: "bank-u4-exam-q04",
    difficulty: "challenge",
    stem: "The height of a ball is $h(t)=-5t^2+25t+30$ ($h$ in metres, $t$ in seconds).",
    parts: [
      {
        label: "a",
        prompt: "Describe the graph for $0\\le t\\le6$.",
        marks: 2,
      },
      { label: "b", prompt: "Find the maximum height.", marks: 2 },
      { label: "c", prompt: "Determine when maximum height occurs.", marks: 1 },
      {
        label: "d",
        prompt: "Estimate when the ball hits the ground.",
        marks: 2,
      },
      {
        label: "e",
        prompt: "State the physical meaning of the positive root.",
        marks: 1,
      },
    ],
    steps: [
      qst(
        "Vertex form: $h(t)=-5(t-2.5)^2+61.25$; endpoints $h(0)=30$, $h(6)=-30$.",
        "graph on $[0,6]$",
        "M",
        1,
        "a",
      ),
      qst("Curve shape.", "downward parabola", "A", 1, "a"),
      qst("Read $k$.", "61.25 m", "A", 1, "b"),
      qst("Check: $-5(6.25)+62.5+30=61.25$ ✓.", "confirmed", "A", 1, "b"),
      qst("Read $h$.", "$t=2.5$ s", "A", 1, "c"),
      qst(
        "Solve $h(t)=0$: $t^2-5t-6=0 \\Rightarrow (t-6)(t+1)=0$; positive root $t=6$.",
        "$t=6$ s",
        "M",
        1,
        "d",
      ),
      qst("State.", "hits ground at $t=6$ s", "A", 1, "d"),
      qst(
        "Interpret.",
        "the ball lands 6 seconds after being thrown",
        "A",
        1,
        "e",
      ),
    ],
    finalAnswer: "max 61.25 m at $t=2.5$ s; hits ground at $t=6$ s",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      quadGraph(1, -4, -5, {
        x: [-3, 7],
        y: [-12, 12],
        points: [
          ...quadIntercepts([-1, 5]),
          { at: [2, -9], label: "$(2,-9)$" },
        ],
        caption: "$f(x)=x^2-4x-5$ has roots $-1,5$ and minimum $-9$ at $x=2$.",
      }),
      figGraph(1, -6, 5, {
        k: 5,
        pts: [
          [0, 5],
          [6, 5],
        ],
        caption: "$f(x)=x^2-6x+5$ meets $y=5$ at $x=0$ and $x=6$.",
      }),
      figGraph(1, -3, -4, {
        m: 2,
        n: -4,
        pts: [
          [0, -4],
          [5, 6],
        ],
        caption:
          "$f(x)=x^2-3x-4$ and $g(x)=2x-4$ intersect at $(0,-4)$ and $(5,6)$.",
      }),
      quadGraph(-5, 25, 30, {
        x: [-1, 7],
        y: [-10, 70],
        points: [
          { at: [0, 30], label: "$(0,30)$" },
          ...quadIntercepts([6, -1]),
          { at: [2.5, 61.25], label: "$(2.5,61.25)$" },
        ],
        caption:
          "$h(t)=-5t^2+25t+30$ peaks at $(2.5,61.25)$ and lands at $t=6$ s.",
      }),
    ][i],
  ),
);

/* ---------- Set 8: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u4-gfig-q01",
      difficulty: "core",
      stem: "The graph shows a parabola with $x$-intercepts at the marked points $x=-2$ and $x=6$ and vertex $(2,-16)$. Find the equation of the parabola and its minimum value.",
      steps: [
        qst(
          "Read the intercepts and vertex from the graph.",
          "roots $x=-2,\\ 6$;\\ vertex $(2,-16)$",
          "M",
        ),
        qst(
          "Write $f(x)=a(x+2)(x-6)$ and substitute the vertex.",
          "f(2)=a(4)(-4)=-16a=-16 \\Rightarrow a=1",
          "M",
        ),
        qst(
          "State the equation and minimum.",
          "f(x)=(x+2)(x-6)=x^2-4x-12;\\ \\min=-16",
          "A",
        ),
      ],
      finalAnswer: "$f(x)=x^2-4x-12$; minimum $-16$",
    }),
    quadGraph(1, -4, -12, {
      x: [-6, 10],
      y: [-20, 16],
      points: [
        ...quadIntercepts([-2, 6]),
        { at: [2, -16], label: "$(2,-16)$" },
      ],
      caption: "A parabola through $(-2,0)$ and $(6,0)$ with vertex $(2,-16)$.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u4-gfig-q02",
      difficulty: "core",
      stem: "The graph shows $y=x^2-2x-3$ and the line $y=2x-3$ intersecting at the marked points. Write down the coordinates of the intersections and hence solve $x^2-4x=0$.",
      steps: [
        qst(
          "Read the intersection points from the graph.",
          "$(0,-3)$ and $(4,5)$",
          "M",
        ),
        qst(
          "Verify algebraically: $x^2-2x-3=2x-3 \\Rightarrow x^2-4x=0$.",
          "x(x-4)=0 \\Rightarrow x=0 \\text{ or } x=4",
          "M",
        ),
        qst(
          "The $x$-coordinates match the graph.",
          "intersections at $x=0$ and $x=4$ ✓",
          "A",
        ),
      ],
      finalAnswer: "intersections $(0,-3)$ and $(4,5)$; $x=0$ or $x=4$",
    }),
    figGraph(1, -2, -3, {
      m: 2,
      n: -3,
      pts: [
        [0, -3],
        [4, 5],
      ],
      caption: "$y=x^2-2x-3$ meets $y=2x-3$ at $(0,-3)$ and $(4,5)$.",
    }),
  ),
];

const questions: Question[] = [
  ...set1,
  ...set2,
  ...set3,
  ...set4,
  ...set5,
  ...set6,
  ...set7,
  ...figQuestions,
];

export const lesson410: Lesson = {
  id: "bank-u4-graphical",
  code: "4-10",
  title: "Graphical Quadratics",
  goal: "I CAN read features from quadratic graphs, solve equations and inequalities graphically, and interpret intersections and applied problems.",
  standards: ["HSA-SSE.B.3", "HSA-REI.B.3", "HSG-GPE.B.6", "HSA-CED.A.1"],
  vocabulary: [
    {
      term: "Table of values",
      definition: "A list of $(x,y)$ pairs used to plot a curve accurately.",
    },
    {
      term: "Intersection",
      definition:
        "A point where two graphs meet; solving $f(x)=g(x)$ finds the $x$-coordinates of intersections.",
    },
    {
      term: "Graphical estimate",
      definition:
        "A solution read from a sketch, accurate to about 2 decimal places, versus an exact algebraic answer.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-graphical",
      title: "Graphs as a problem-solving tool",
      skill:
        "Use tables of values and sketches to find roots, intersections and extrema; recognise that graphical answers are estimates while algebraic answers are exact.",
      lesson: {
        sections: [
          {
            heading: "Tables and sketches",
            body: "Choose $x$-values around the vertex, compute $y$, plot, and join with a smooth parabola. Intercepts and turning points can be read directly.",
          },
          {
            heading: "Equations from graphs",
            body: "$f(x)=0$ gives $x$-intercepts; $f(x)=k$ gives intersections with $y=k$; $f(x)=g(x)$ gives intersections of two curves.",
          },
          {
            heading: "Estimates vs exact",
            body: "Graphical solutions are estimates; verify with algebraic methods when exact answers are required.",
          },
        ],
        keyFormulas: [
          {
            name: "Graphical solving",
            statement:
              "$f(x)=k$ is solved where $y=f(x)$ meets $y=k$; intersections give both $x$ and $y$ coordinates.",
          },
        ],
        workedExample: {
          problem: "Solve $x^2-2x-3=0$ graphically.",
          solution:
            "Roots $x=-1$ and $x=3$ are read from the $x$-intercepts of the parabola.",
          figure: quadGraph(1, -2, -3, {
            x: [-4, 6],
            y: [-8, 10],
            points: quadIntercepts([-1, 3]),
            caption:
              "The $x$-intercepts of $y=x^2-2x-3$ are at $x=-1$ and $x=3$.",
          }),
        },
      },
      questions,
    },
  ],
};
