import type { Lesson, Question } from "../../../types.ts";
import { EN, EX, addS, fr, mulS, pwS, type Expr } from "../quadlib.ts";
import {
  expandToStd,
  factorToForm,
  stdToVertexForm,
  vertexToStdForm,
  type Vertex,
} from "./formlib.ts";
import { quadGraph, quadIntercepts, withFigure } from "../figures.ts";

const x = EX;
const n = EN;
const lin = (q: number) => addS(x, n(q)); // x+q  (q may be negative)
const mul = (...f: Expr[]) => mulS(...f);
const sq = (e: Expr) => pwS(e, 2);
const add = (...t: Expr[]) => addS(...t);

/* Set 1: expanding into standard form */
const set1: {
  id: string;
  d: "foundation" | "core" | "challenge";
  e: Expr;
  disp: string;
}[] = [
  {
    id: "bank-u4-forms-q01",
    d: "foundation",
    e: mul(lin(2), lin(3)),
    disp: "(x+2)(x+3)",
  },
  {
    id: "bank-u4-forms-q02",
    d: "foundation",
    e: mul(lin(-4), lin(2)),
    disp: "(x-4)(x+2)",
  },
  {
    id: "bank-u4-forms-q03",
    d: "foundation",
    e: mul(lin(-5), lin(-3)),
    disp: "(x-5)(x-3)",
  },
  {
    id: "bank-u4-forms-q04",
    d: "foundation",
    e: mul(n(2), lin(1), lin(-4)),
    disp: "2(x+1)(x-4)",
  },
  {
    id: "bank-u4-forms-q05",
    d: "foundation",
    e: mul(n(3), lin(-2), lin(5)),
    disp: "3(x-2)(x+5)",
  },
  {
    id: "bank-u4-forms-q06",
    d: "foundation",
    e: mul(n(-1), lin(-3), lin(4)),
    disp: "-(x-3)(x+4)",
  },
  {
    id: "bank-u4-forms-q07",
    d: "core",
    e: mul(n(2), sq(lin(-3))),
    disp: "2(x-3)^2",
  },
  {
    id: "bank-u4-forms-q08",
    d: "core",
    e: mul(n(3), sq(lin(2))),
    disp: "3(x+2)^2",
  },
  {
    id: "bank-u4-forms-q09",
    d: "core",
    e: mul(n(-2), sq(lin(-5))),
    disp: "-2(x-5)^2",
  },
  {
    id: "bank-u4-forms-q10",
    d: "core",
    e: mul(n(fr(1, 2)), lin(4), lin(-2)),
    disp: "\\frac12(x+4)(x-2)",
  },
  {
    id: "bank-u4-forms-q11",
    d: "core",
    e: mul(n(4), lin(-1), lin(3)),
    disp: "4(x-1)(x+3)",
  },
  {
    id: "bank-u4-forms-q12",
    d: "challenge",
    e: mul(n(-3), lin(2), lin(-6)),
    disp: "-3(x+2)(x-6)",
  },
  {
    id: "bank-u4-forms-q13",
    d: "challenge",
    e: add(mul(n(2), sq(lin(5))), n(-3)),
    disp: "2(x+5)^2-3",
  },
  {
    id: "bank-u4-forms-q14",
    d: "challenge",
    e: add(mul(n(3), sq(lin(-2))), n(4)),
    disp: "3(x-2)^2+4",
  },
  {
    id: "bank-u4-forms-q15",
    d: "challenge",
    e: add(mul(n(-2), sq(lin(1))), n(7)),
    disp: "-2(x+1)^2+7",
  },
];

/* Set 2: factorising standard form */
const set2: [number, number, number][] = [
  [1, 5, 6],
  [1, -7, 12],
  [1, -9, 20],
  [1, 1, -12],
  [1, -2, -15],
  [2, 7, 3],
  [3, -12, 9],
  [2, -10, 12],
  [3, 5, -2],
  [4, -4, -15],
  [5, -13, 6],
  [6, 1, -2],
  [-1, 5, -6],
  [-2, -5, 3],
  [2, -8, 8],
];

/* Set 3: standard -> vertex form */
const set3: [
  number | ReturnType<typeof fr>,
  number | ReturnType<typeof fr>,
  number | ReturnType<typeof fr>,
][] = [
  [1, 4, 3],
  [1, -6, 5],
  [1, 8, 7],
  [1, -10, 16],
  [1, 2, -8],
  [2, 8, 3],
  [3, -12, 5],
  [2, -4, 7],
  [4, 8, -3],
  [5, -20, 6],
  [-1, 6, -5],
  [-2, 8, 3],
  [-3, -12, 4],
  [fr(1, 2), -3, 4],
  [fr(3, 4), 3, -2],
];

/* Set 4: vertex -> standard form */
const set4: Vertex[] = [
  { A: fr(1), h: fr(2), k: fr(3) },
  { A: fr(1), h: fr(-4), k: fr(-5) },
  { A: fr(2), h: fr(3), k: fr(1) },
  { A: fr(3), h: fr(-2), k: fr(-4) },
  { A: fr(-1), h: fr(5), k: fr(6) },
  { A: fr(-2), h: fr(-1), k: fr(8) },
  { A: fr(4), h: fr(2), k: fr(-7) },
  { A: fr(1, 2), h: fr(-6), k: fr(-3) },
  { A: fr(3), h: fr(1), k: fr(5) },
  { A: fr(-3), h: fr(-4), k: fr(2) },
  { A: fr(2), h: fr(-5), k: fr(-9) },
  { A: fr(5), h: fr(2), k: fr(4) },
];

const figQuestions: Question[] = [
  withFigure(
    factorToForm({
      id: "bank-u4-forms-q58",
      difficulty: "core",
      a: 1,
      b: -8,
      c: 15,
    }),
    quadGraph(1, -8, 15, {
      x: [-1, 9],
      y: [-6, 8],
      points: quadIntercepts([3, 5]),
      caption:
        "The graph of $y=x^2-8x+15$ crosses the axis at $x=3$ and $x=5$.",
    }),
  ),
  withFigure(
    stdToVertexForm({
      id: "bank-u4-forms-q59",
      difficulty: "challenge",
      a: 1,
      b: -12,
      c: 27,
    }),
    quadGraph(1, -12, 27, {
      x: [-1, 13],
      y: [-12, 8],
      points: quadIntercepts([3, 9]),
      caption: "The turning point of $y=x^2-12x+27$ is at $(6,-9)$.",
    }),
  ),
];

const questions: Question[] = [
  ...figQuestions,
  ...set1.map((r) =>
    expandToStd({ id: r.id, difficulty: r.d, expr: r.e, exprDisplay: r.disp }),
  ),
  ...set2.map(([a, b, c], i) =>
    factorToForm({
      id: `bank-u4-forms-q${String(i + 16).padStart(2, "0")}`,
      difficulty: i < 5 ? "foundation" : i < 11 ? "core" : "challenge",
      a,
      b,
      c,
    }),
  ),
  ...set3.map(([a, b, c], i) =>
    stdToVertexForm({
      id: `bank-u4-forms-q${String(i + 31).padStart(2, "0")}`,
      difficulty: i < 5 ? "foundation" : i < 11 ? "core" : "challenge",
      a,
      b,
      c,
    }),
  ),
  ...set4.map((v, i) =>
    vertexToStdForm({
      id: `bank-u4-forms-q${String(i + 46).padStart(2, "0")}`,
      difficulty: i < 4 ? "foundation" : i < 9 ? "core" : "challenge",
      v,
    }),
  ),
];

export const lesson44: Lesson = {
  id: "bank-u4-forms-basic",
  code: "4-4",
  title:
    "Forms of Quadratics: Expanding, Factorising and Completing the Square",
  goal: "I CAN convert between standard, factorised and vertex forms of a quadratic function.",
  standards: ["HSA-SSE.A.2", "HSA-SSE.B.3", "HSG-GPE.B.6"],
  vocabulary: [
    {
      term: "Standard form",
      definition:
        "$ax^2+bx+c$: best for reading the $y$-intercept and expanding.",
    },
    {
      term: "Factorised form",
      definition: "$a(x-r_1)(x-r_2)$: best for reading the roots.",
    },
    {
      term: "Vertex form",
      definition: "$a(x-h)^2+k$: best for reading the turning point.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-forms-basic",
      title: "Converting between the three forms",
      skill:
        "Expand factorised and vertex forms to standard form; factorise standard form; complete the square to reach vertex form.",
      lesson: {
        sections: [
          {
            heading: "Expansion",
            body: "Use $(x+p)(x+q)=x^2+(p+q)x+pq$ and $(x+p)^2=x^2+2px+p^2$, then multiply by any leading coefficient and collect like terms.",
          },
          {
            heading: "Factorisation",
            body: "Find two numbers with product $c$ and sum $b$ (or split $bx$ for $a\\ne1$); keep the leading coefficient outside if it does not divide through.",
          },
          {
            heading: "Completing the square",
            body: "For $ax^2+bx+c$: $h=-\\frac{b}{2a}$, $k=c-ah^2$, giving $f(x)=a(x-h)^2+k$.",
          },
        ],
        keyFormulas: [
          {
            name: "Vertex form",
            statement: "$f(x)=a(x-h)^2+k$ with turning point $(h,k)$.",
          },
          {
            name: "Completing the square",
            statement: "$h=-\\frac{b}{2a},\\quad k=c-ah^2$.",
          },
        ],
        workedExample: {
          problem: "Express $f(x)=x^2-6x+5$ in vertex form.",
          solution: "$h=-\\frac{-6}{2}=3$, $k=5-9=-4$, so $f(x)=(x-3)^2-4$.",
          figure: quadGraph(1, -6, 5, {
            x: [-1, 7],
            y: [-6, 10],
            points: quadIntercepts([1, 5]),
            caption:
              "The turning point $(3,-4)$ is the vertex of the completed square.",
          }),
        },
      },
      questions,
    },
  ],
};
