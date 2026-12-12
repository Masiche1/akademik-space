import type { Lesson, Question } from "../../../types.ts";
import {
  fr,
  ftex,
  mq,
  polyTex,
  qst,
  rootsOf,
  rootsAnswer,
  stdToVertexTex,
  toVertex,
  vertexTex,
  type Poly2,
} from "../quadlib.ts";
import { fromRoots, fromVertex } from "./formlib.ts";
import { quadGraph, quadIntercepts, withFigure } from "../figures.ts";

/** Graph figure for $y=ax^2+bx+c$ with a window sized to the vertex. */
function quadFig(a: number, b: number, c: number) {
  const h = -b / (2 * a);
  const k = c - (b * b) / (4 * a);
  const f = (x: number) => a * x * x + b * x + c;
  const xLo = Math.floor(h) - 5;
  const xHi = Math.ceil(h) + 5;
  const ys = [k, f(xLo), f(xHi)];
  const pad = (Math.max(...ys) - Math.min(...ys)) * 0.15 + 1;
  return quadGraph(a, b, c, {
    x: [xLo, xHi],
    y: [Math.min(...ys) - pad, Math.max(...ys) + pad],
    caption: `The graph of $y=${pStd({ a: F(a), b: F(b), c: F(c) } as Poly2)}$.`,
  });
}

const F = fr;
const pStd = (p: Poly2) => polyTex(p);

/* ---------- Set 9: functions from given conditions ---------- */
const set9: Question[] = [
  fromRoots({
    id: "bank-u4-forms3-q01",
    difficulty: "core",
    r1: 2,
    r2: 6,
    point: [0, 12],
    ask: "standard",
  }),
  fromVertex({
    id: "bank-u4-forms3-q02",
    difficulty: "core",
    h: 3,
    k: -4,
    point: [1, 4],
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms3-q03",
    difficulty: "core",
    r1: -2,
    r2: 4,
    point: [1, -9],
    ask: "factorised",
  }),
  fromVertex({
    id: "bank-u4-forms3-q04",
    difficulty: "core",
    h: 2,
    k: -5,
    point: [0, 3],
    ask: "standard",
  }),
  fromRoots({
    id: "bank-u4-forms3-q05",
    difficulty: "challenge",
    r1: 1,
    r2: 5,
    point: [0, 10],
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms3-q06",
    difficulty: "core",
    h: -2,
    k: 7,
    point: [0, 3],
    ask: "standard",
  }),
  fromRoots({
    id: "bank-u4-forms3-q07",
    difficulty: "challenge",
    r1: 3,
    r2: -1,
    point: [2, -6],
    ask: "factorised",
  }),
  fromVertex({
    id: "bank-u4-forms3-q08",
    difficulty: "challenge",
    h: 4,
    k: 8,
    point: [2, 4],
    ask: "vertex",
  }),
];

/* ---------- Set 10: identifying the most appropriate form ---------- */
function analyseQ(
  id: string,
  d: "core" | "challenge",
  a: number,
  b: number,
  c: number,
  extra?: string,
): Question {
  const p: Poly2 = { a: F(a), b: F(b), c: F(c) };
  const rt = rootsOf(p.a, p.b, p.c);
  const v = toVertex(p.a, p.b, p.c);
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `For $f(x)=${pStd(p)}$, answer the following using the most appropriate form.`,
      steps: [
        qst(
          "Factorise to read the roots.",
          `${pStd(p)} \\;\\Rightarrow\\; \\text{roots } ${rootsAnswer(rt)}`,
          "M",
        ),
        qst(
          "Complete the square to read the turning point.",
          `f(x)=${stdToVertexTex(p)}`,
          "M",
        ),
        qst(
          "Read off roots, turning point and intercept from the three forms.",
          `\\text{roots } ${rootsAnswer(rt)};\\ \\text{vertex } ${vertexTex(v)};\\ y\\text{-intercept } ${ftex(p.c)}`,
          "A",
        ),
      ],
      finalAnswer: `$${rootsAnswer(rt)};\\ f(x)=${stdToVertexTex(p)}$`,
      examinerNote: extra,
    }),
    quadFig(a, b, c),
  );
}
const set10: Question[] = [
  analyseQ(
    "bank-u4-forms3-q09",
    "core",
    1,
    -8,
    15,
    "Roots from factorised form; turning point from vertex form; y-intercept from standard form.",
  ),
  analyseQ("bank-u4-forms3-q10", "core", 2, 8, 6),
  analyseQ(
    "bank-u4-forms3-q11",
    "core",
    -1,
    6,
    -8,
    "Maximum point since $a<0$.",
  ),
  analyseQ(
    "bank-u4-forms3-q12",
    "core",
    1,
    4,
    8,
    "No real roots since the vertex value $k=4>0$ and $a>0$.",
  ),
  analyseQ("bank-u4-forms3-q13", "challenge", 3, -18, 24),
];

/* ---------- Set 11: examination-style questions ---------- */
const s11: Question[] = [
  mq({
    id: "bank-u4-forms3-q14",
    difficulty: "core",
    stem: "Given $f(x)=2x^2-12x+13$, answer all parts.",
    parts: [
      {
        label: "a",
        prompt: "Express $f(x)$ in completed-square form.",
        marks: 3,
      },
      {
        label: "b",
        prompt: "State the coordinates of the turning point.",
        marks: 1,
      },
      {
        label: "c",
        prompt: "Determine whether the turning point is a maximum or minimum.",
        marks: 1,
      },
      {
        label: "d",
        prompt: "Find the equation of the axis of symmetry.",
        marks: 1,
      },
    ],
    steps: [
      qst(
        "Factor out 2 from the first two terms and complete the square.",
        "f(x)=2(x^2-6x)+13=2(x-3)^2-18+13",
        "M",
        2,
        "a",
      ),
      qst("Simplify the constant.", "f(x)=2(x-3)^2-5", "A", 1, "a"),
      qst("Read the vertex from vertex form.", "(3,-5)", "A", 1, "b"),
      qst(
        "The sign of $a$ decides the nature.",
        "$a=2>0$, so the turning point is a minimum.",
        "A",
        1,
        "c",
      ),
      qst(
        "The axis passes through the vertex's $x$-coordinate.",
        "x=3",
        "A",
        1,
        "d",
      ),
    ],
    finalAnswer:
      "$f(x)=2(x-3)^2-5$; turning point $(3,-5)$, a minimum; axis $x=3$",
  }),
  mq({
    id: "bank-u4-forms3-q15",
    difficulty: "challenge",
    stem: "A quadratic function has roots $x=-2$ and $x=5$. Its graph passes through $(1,-18)$.",
    parts: [
      {
        label: "a",
        prompt: "Write the function in factorised form.",
        marks: 3,
      },
      { label: "b", prompt: "Expand to obtain standard form.", marks: 2 },
      { label: "c", prompt: "Convert into vertex form.", marks: 2 },
    ],
    steps: [
      qst(
        "Start from $f(x)=a(x+2)(x-5)$ and substitute the point.",
        "-18=a(3)(-4) \\Rightarrow a=\\frac32",
        "M",
        2,
        "a",
      ),
      qst("Write the factorised form.", "f(x)=\\frac32(x+2)(x-5)", "A", 1, "a"),
      qst("Expand.", "f(x)=\\frac32x^2-\\frac92x-15", "A", 2, "b"),
      qst(
        "Complete the square: $h=\\frac32$, $k=f(\\frac32)=-\\frac{147}{8}$.",
        "f(x)=\\frac32\\left(x-\\frac32\\right)^2-\\frac{147}{8}",
        "A",
        2,
        "c",
      ),
    ],
    finalAnswer:
      "$f(x)=\\frac32(x+2)(x-5)=\\frac32x^2-\\frac92x-15=\\frac32(x-\\frac32)^2-\\frac{147}{8}$",
  }),
  mq({
    id: "bank-u4-forms3-q16",
    difficulty: "challenge",
    stem: "A quadratic function has a minimum point at $(3,-8)$ and passes through $(1,0)$.",
    parts: [
      { label: "a", prompt: "Write the function in vertex form.", marks: 3 },
      { label: "b", prompt: "Expand into standard form.", marks: 2 },
      { label: "c", prompt: "Find the roots.", marks: 2 },
      { label: "d", prompt: "State the $y$-intercept.", marks: 1 },
    ],
    steps: [
      qst(
        "Write $f(x)=a(x-3)^2-8$ and substitute $(1,0)$.",
        "0=a(1-3)^2-8 \\Rightarrow 4a=8 \\Rightarrow a=2",
        "M",
        2,
        "a",
      ),
      qst("State vertex form.", "f(x)=2(x-3)^2-8", "A", 1, "a"),
      qst("Expand.", "f(x)=2x^2-12x+10", "A", 2, "b"),
      qst(
        "Solve $f(x)=0$: $2(x-3)^2=8 \\Rightarrow (x-3)^2=4$.",
        "x=1 \\text{ or } x=5",
        "A",
        2,
        "c",
      ),
      qst("Read the constant term.", "y\\text{-intercept}=(0,10)", "A", 1, "d"),
    ],
    finalAnswer:
      "$f(x)=2(x-3)^2-8=2x^2-12x+10$; roots $x=1,5$; $y$-intercept $10$",
  }),
  mq({
    id: "bank-u4-forms3-q17",
    difficulty: "challenge",
    stem: "Consider $f(x)=x^2-6x+5$.",
    parts: [
      {
        label: "a",
        prompt: "Express the function in factorised form.",
        marks: 2,
      },
      { label: "b", prompt: "Express it in vertex form.", marks: 3 },
      {
        label: "c",
        prompt:
          "Use the three forms to identify the roots, the $y$-intercept and the turning point.",
        marks: 3,
      },
    ],
    steps: [
      qst(
        "Factorise: two numbers with product 5 and sum -6.",
        "f(x)=(x-1)(x-5)",
        "A",
        2,
        "a",
      ),
      qst(
        "Complete the square: $h=3$, $k=5-9=-4$.",
        "f(x)=(x-3)^2-4",
        "M",
        2,
        "b",
      ),
      qst("State the vertex form result.", "f(x)=(x-3)^2-4", "A", 1, "b"),
      qst(
        "Read off: roots from factors, intercept from standard, vertex from vertex form.",
        "roots $x=1,5$; $y$-intercept $5$; turning point $(3,-4)$",
        "R",
        3,
        "c",
      ),
    ],
    finalAnswer:
      "$f(x)=(x-1)(x-5)=(x-3)^2-4$; roots $1,5$; intercept $5$; vertex $(3,-4)$",
  }),
  mq({
    id: "bank-u4-forms3-q18",
    difficulty: "challenge",
    stem: "A quadratic function $f(x)=ax^2+bx+c$ has roots 1 and 5, and its maximum value is 8.",
    parts: [
      {
        label: "a",
        prompt: "Write the function in factorised form.",
        marks: 3,
      },
      { label: "b", prompt: "Determine the value of $a$.", marks: 2 },
      { label: "c", prompt: "Expand into standard form.", marks: 2 },
      { label: "d", prompt: "Express the function in vertex form.", marks: 3 },
    ],
    steps: [
      qst(
        "Roots 1 and 5 give $f(x)=a(x-1)(x-5)$.",
        "f(x)=a(x-1)(x-5)",
        "M",
        2,
        "a",
      ),
      qst(
        "The maximum occurs at $h=3$; $f(3)=a(2)(-2)=-4a=8$.",
        "a=-2",
        "M",
        2,
        "b",
      ),
      qst(
        "Write factorised form and expand.",
        "f(x)=-2(x-1)(x-5)=-2x^2+12x-10",
        "A",
        2,
        "c",
      ),
      qst(
        "Complete the square with $h=3$, $k=8$.",
        "f(x)=-2(x-3)^2+8",
        "A",
        3,
        "d",
      ),
    ],
    finalAnswer: "$f(x)=-2(x-1)(x-5)=-2x^2+12x-10=-2(x-3)^2+8$",
  }),
];

/* ---------- Set 12: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    fromRoots({
      id: "bank-u4-forms3-q19",
      difficulty: "core",
      r1: 1,
      r2: 3,
      a: 2,
      ask: "all",
    }),
    quadGraph(2, -8, 6, {
      x: [-1, 5],
      y: [-6, 6],
      points: quadIntercepts([1, 3]),
      caption:
        "The parabola crosses the $x$-axis at the marked points; its vertex is $(2,-2)$.",
    }),
  ),
  withFigure(
    fromVertex({
      id: "bank-u4-forms3-q20",
      difficulty: "challenge",
      h: -2,
      k: -8,
      a: 2,
      ask: "all",
    }),
    quadGraph(2, 8, 0, {
      x: [-7, 3],
      y: [-10, 6],
      points: quadIntercepts([0, -4]),
      caption:
        "The parabola has vertex $(-2,-8)$ and crosses the $x$-axis at the marked points.",
    }),
  ),
];

const questions: Question[] = [...set9, ...set10, ...s11, ...figQuestions];

export const lesson46: Lesson = {
  id: "bank-u4-forms-applications",
  code: "4-6",
  title: "Forms of Quadratics: Mixed Conditions and Examination Questions",
  goal: "I CAN construct quadratics from combined conditions and choose the most efficient form for each task.",
  standards: ["HSA-SSE.A.2", "HSA-SSE.B.3", "HSG-GPE.B.6"],
  vocabulary: [
    {
      term: "Condition",
      definition:
        "A requirement such as passing through a point or having a given turning point that fixes the unknown coefficient.",
    },
    {
      term: "Best form",
      definition:
        "Factorised for roots, vertex for turning point and extrema, standard for expansion and the $y$-intercept.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-forms-applications",
      title: "Choosing and using the right form",
      skill:
        "Combine roots, vertices and points to build functions; select the efficient form for each sub-question.",
      lesson: {
        sections: [
          {
            heading: "Mixed conditions",
            body: "Roots or a turning point give the shape up to the coefficient $a$; any additional point determines $a$. Substitute carefully — the point need not be the vertex.",
          },
          {
            heading: "Choosing a form",
            body: "To find roots use factorised form; for the turning point, maximum or minimum use vertex form; for the $y$-intercept or expansion use standard form.",
          },
          {
            heading: "Exam technique",
            body: "In multi-part questions each part usually targets one form — match your method to the part rather than re-deriving everything.",
          },
        ],
        keyFormulas: [
          {
            name: "Leading coefficient",
            statement:
              "$a=\\dfrac{y_0}{(x_0-r_1)(x_0-r_2)}$ or $a=\\dfrac{y_0-k}{(x_0-h)^2}$.",
          },
          {
            name: "Form selection",
            statement:
              "Roots $\\to$ factorised; turning point/extremum $\\to$ vertex; intercept/expand $\\to$ standard.",
          },
        ],
        workedExample: {
          problem:
            "A quadratic has roots 1 and 5 and maximum value 8. Find $a$.",
          solution:
            "$f(x)=a(x-1)(x-5)$; max at $x=3$: $-4a=8 \\Rightarrow a=-2$.",
          figure: quadGraph(-2, 12, -10, {
            x: [-1, 7],
            y: [-26, 10],
            points: quadIntercepts([1, 5]),
            caption:
              "The downward parabola crosses the $x$-axis at $x=1$ and $x=5$ with maximum value $8$ at $x=3$.",
          }),
        },
      },
      questions,
    },
  ],
};
