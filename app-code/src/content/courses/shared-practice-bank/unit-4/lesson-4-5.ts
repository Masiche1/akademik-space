import type { Lesson, Question } from "../../../types.ts";
import {
  EN,
  EX,
  addS,
  fr,
  fIsInt,
  mulS,
  polyOf,
  pwS,
  vertexTex,
  vertexToStd,
  type Expr,
  type Vertex,
} from "../quadlib.ts";
import {
  factorToForm,
  fromRoots,
  fromVertex,
  stdToVertexForm,
} from "./formlib.ts";
import { quadGraph, quadIntercepts, withFigure } from "../figures.ts";

/** Graph figure for $y=ax^2+bx+c$ with a window sized to the vertex. */
function quadFigPoly(a: number, b: number, c: number) {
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
    caption: `The graph of $y=${a === 1 ? "" : a}x^2${b >= 0 ? "+" : ""}${b}x${c >= 0 ? "+" : ""}${c}$.`,
  });
}

const x = EX;
const n = EN;
const lin = (q: number) => addS(x, n(q));
const mul = (...f: Expr[]) => mulS(...f);
const add = (...t: Expr[]) => addS(...t);
const F = fr;

/* Set 5: factorised -> vertex form */
type F2V = { id: string; d: "core" | "challenge"; e: Expr; disp: string };
const set5: F2V[] = [
  {
    id: "bank-u4-forms2-q01",
    d: "core",
    e: mul(lin(-2), lin(-6)),
    disp: "(x-2)(x-6)",
  },
  {
    id: "bank-u4-forms2-q02",
    d: "core",
    e: mul(lin(1), lin(5)),
    disp: "(x+1)(x+5)",
  },
  {
    id: "bank-u4-forms2-q03",
    d: "core",
    e: mul(lin(-3), lin(1)),
    disp: "(x-3)(x+1)",
  },
  {
    id: "bank-u4-forms2-q04",
    d: "core",
    e: mul(n(2), lin(-1), lin(-5)),
    disp: "2(x-1)(x-5)",
  },
  {
    id: "bank-u4-forms2-q05",
    d: "core",
    e: mul(n(3), lin(2), lin(-4)),
    disp: "3(x+2)(x-4)",
  },
  {
    id: "bank-u4-forms2-q06",
    d: "challenge",
    e: mul(n(-1), lin(-2), lin(-8)),
    disp: "-(x-2)(x-8)",
  },
  {
    id: "bank-u4-forms2-q07",
    d: "challenge",
    e: mul(n(2), lin(3), lin(1)),
    disp: "2(x+3)(x+1)",
  },
  {
    id: "bank-u4-forms2-q08",
    d: "challenge",
    e: mul(n(3), lin(-4), lin(-2)),
    disp: "3(x-4)(x-2)",
  },
  {
    id: "bank-u4-forms2-q09",
    d: "challenge",
    e: mul(n(-2), lin(1), lin(-5)),
    disp: "-2(x+1)(x-5)",
  },
  {
    id: "bank-u4-forms2-q10",
    d: "challenge",
    e: mul(n(4), lin(-3), lin(1)),
    disp: "4(x-3)(x+1)",
  },
];

const set5q: Question[] = set5.map((r) => {
  const p = polyOf(r.e);
  if (!p) throw new Error(`set5 not quadratic: ${r.disp}`);
  return withFigure(
    stdToVertexForm({
      id: r.id,
      difficulty: r.d,
      a: p.a,
      b: p.b,
      c: p.c,
      exprDisplay: r.disp,
    }),
    quadFigPoly(p.a.n / p.a.d, p.b.n / p.b.d, p.c.n / p.c.d),
  );
});

/* Set 6: vertex -> factorised form (difference of two squares) */
type V2F = {
  id: string;
  d: "core" | "challenge";
  v: Vertex;
  disp: string;
  noFactor?: boolean;
};
const set6: V2F[] = [
  {
    id: "bank-u4-forms2-q11",
    d: "core",
    v: { A: F(1), h: F(2), k: F(-9) },
    disp: "(x-2)^2-9",
  },
  {
    id: "bank-u4-forms2-q12",
    d: "core",
    v: { A: F(1), h: F(-3), k: F(-16) },
    disp: "(x+3)^2-16",
  },
  {
    id: "bank-u4-forms2-q13",
    d: "core",
    v: { A: F(2), h: F(1), k: F(-8) },
    disp: "2(x-1)^2-8",
  },
  {
    id: "bank-u4-forms2-q14",
    d: "core",
    v: { A: F(3), h: F(-2), k: F(-27) },
    disp: "3(x+2)^2-27",
  },
  {
    id: "bank-u4-forms2-q15",
    d: "core",
    v: { A: F(-1), h: F(4), k: F(25) },
    disp: "-(x-4)^2+25",
  },
  {
    id: "bank-u4-forms2-q16",
    d: "core",
    v: { A: F(2), h: F(-1), k: F(-18) },
    disp: "2(x+1)^2-18",
  },
  {
    id: "bank-u4-forms2-q17",
    d: "challenge",
    v: { A: F(4), h: F(3), k: F(-16) },
    disp: "4(x-3)^2-16",
  },
  {
    id: "bank-u4-forms2-q18",
    d: "challenge",
    v: { A: F(-2), h: F(-2), k: F(8) },
    disp: "-2(x+2)^2+8",
  },
  {
    id: "bank-u4-forms2-q19",
    d: "challenge",
    v: { A: F(1), h: F(5), k: F(-4) },
    disp: "(x-5)^2-4",
  },
  {
    id: "bank-u4-forms2-q20",
    d: "challenge",
    v: { A: F(3), h: F(1), k: F(-12) },
    disp: "3(x-1)^2-12",
  },
  {
    id: "bank-u4-forms2-q21",
    d: "core",
    v: { A: F(1), h: F(2), k: F(5) },
    disp: "(x-2)^2+5",
    noFactor: true,
  },
  {
    id: "bank-u4-forms2-q22",
    d: "core",
    v: { A: F(2), h: F(-3), k: F(7) },
    disp: "2(x+3)^2+7",
    noFactor: true,
  },
];

const set6q: Question[] = set6.map((r) => {
  if (r.noFactor) {
    const p = vertexToStd(r.v);
    const aN = p.a.n,
      bN = p.b.n,
      cN = p.c.n;
    return {
      id: r.id,
      difficulty: r.d,
      totalMarks: 3,
      stem: `Express $f(x)=${r.disp}$ in factorised form where real factors exist.`,
      response: { type: "open" },
      markscheme: {
        principles: [
          {
            kind: "definition",
            name: "Difference of two squares",
            statement:
              "$u^2-v^2=(u-v)(u+v)$; real linear factors exist only when the vertex form can be written as a difference of squares.",
          },
        ],
        steps: [
          {
            reasoning:
              "Try to write the vertex form as a difference of squares.",
            working: `${r.disp} \\;\\text{has vertex form } A(x-h)^2+k\\text{ with } \\frac{k}{A}>0`,
            markCode: "M",
            marks: 1,
          },
          {
            reasoning:
              "Equivalently, the expanded quadratic has no real roots.",
            working: `f(x)=${aN === 1 ? "" : aN}x^2${bN >= 0 ? "+" : ""}${bN}x${cN >= 0 ? "+" : ""}${cN};\\ \\Delta=${bN * bN - 4 * aN * cN}<0`,
            markCode: "M",
            marks: 1,
          },
          {
            reasoning: "State the conclusion.",
            working:
              "No real linear factors exist; the quadratic is always positive (or always negative if $A<0$).",
            markCode: "A",
            marks: 1,
          },
        ],
        finalAnswer: "$\\text{no real linear factors}$",
        commonErrors: [
          "Forcing a factorisation that involves imaginary numbers when the question asks for real factors.",
        ],
      },
    } as Question;
  }
  const p = vertexToStd(r.v);
  const toNum = (f: typeof p.a) => {
    if (!fIsInt(f)) throw new Error(`non-integer coeff in ${r.disp}`);
    return f.n;
  };
  return withFigure(
    factorToForm({
      id: r.id,
      difficulty: r.d,
      a: toNum(p.a),
      b: toNum(p.b),
      c: toNum(p.c),
      exprDisplay: r.disp,
    }),
    quadFigPoly(toNum(p.a), toNum(p.b), toNum(p.c)),
  );
});

/* Set 7: function from roots */
const set7: Question[] = [
  fromRoots({
    id: "bank-u4-forms2-q23",
    difficulty: "foundation",
    r1: 2,
    r2: 5,
    a: 1,
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms2-q24",
    difficulty: "foundation",
    r1: -3,
    r2: 4,
    a: 2,
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms2-q25",
    difficulty: "core",
    r1: 1,
    r2: -6,
    a: 3,
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms2-q26",
    difficulty: "core",
    r1: 4,
    r2: 7,
    a: -1,
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms2-q27",
    difficulty: "core",
    r1: -2,
    r2: -5,
    a: 4,
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms2-q28",
    difficulty: "challenge",
    r1: fr(1, 2),
    r2: 3,
    a: 2,
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms2-q29",
    difficulty: "challenge",
    r1: -1,
    r2: 5,
    a: -2,
    ask: "all",
  }),
  fromRoots({
    id: "bank-u4-forms2-q30",
    difficulty: "challenge",
    r1: 3,
    r2: 6,
    a: fr(1, 2),
    ask: "all",
  }),
];

/* Set 8: function from turning point */
const set8: Question[] = [
  fromVertex({
    id: "bank-u4-forms2-q31",
    difficulty: "foundation",
    h: 2,
    k: 3,
    a: 1,
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms2-q32",
    difficulty: "foundation",
    h: -3,
    k: 4,
    a: 2,
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms2-q33",
    difficulty: "core",
    h: 1,
    k: -5,
    a: 3,
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms2-q34",
    difficulty: "core",
    h: 4,
    k: -2,
    a: -1,
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms2-q35",
    difficulty: "core",
    h: -2,
    k: -6,
    a: -2,
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms2-q36",
    difficulty: "challenge",
    h: 5,
    k: 1,
    a: fr(1, 2),
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms2-q37",
    difficulty: "challenge",
    h: -1,
    k: 3,
    a: 4,
    ask: "all",
  }),
  fromVertex({
    id: "bank-u4-forms2-q38",
    difficulty: "challenge",
    h: 3,
    k: -4,
    a: -3,
    ask: "all",
  }),
];

const figQuestions: Question[] = [
  withFigure(
    fromRoots({
      id: "bank-u4-forms2-q39",
      difficulty: "challenge",
      r1: 3,
      r2: 7,
      a: 1,
      ask: "all",
    }),
    quadGraph(1, -10, 21, {
      x: [-1, 11],
      y: [-8, 10],
      points: quadIntercepts([3, 7]),
      caption: "The parabola through the marked roots has vertex $(5,-4)$.",
    }),
  ),
  withFigure(
    fromVertex({
      id: "bank-u4-forms2-q40",
      difficulty: "challenge",
      h: 3,
      k: -2,
      a: 2,
      ask: "all",
    }),
    quadGraph(2, -12, 16, {
      x: [-1, 7],
      y: [-10, 10],
      points: quadIntercepts([2, 4]),
      caption: "The curve $y=2(x-3)^2-2$ has turning point $(3,-2)$.",
    }),
  ),
];

const questions: Question[] = [
  ...figQuestions,
  ...set5q,
  ...set6q,
  ...set7,
  ...set8,
];

export const lesson45: Lesson = {
  id: "bank-u4-forms-conversions",
  code: "4-5",
  title: "Forms of Quadratics: Conversions and Constructing Functions",
  goal: "I CAN convert factorised form to vertex form, vertex form to factorised form, and construct quadratics from roots or turning points.",
  standards: ["HSA-SSE.A.2", "HSA-SSE.B.3", "HSG-GPE.B.6"],
  vocabulary: [
    {
      term: "Difference of two squares",
      definition:
        "$u^2-v^2=(u-v)(u+v)$; the key to turning $a(x-h)^2+k$ into factors when $k/a<0$ is a perfect square.",
    },
    {
      term: "Axis midpoint",
      definition: "For roots $r_1,r_2$ the vertex has $h=\\frac{r_1+r_2}{2}$.",
    },
    {
      term: "Point condition",
      definition:
        "A point $(x_0,y_0)$ on the curve fixes the leading coefficient $a$ once the form is chosen.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-forms-conversions",
      title: "Advanced form conversions",
      skill:
        "Convert between factorised and vertex forms and build quadratics from roots, turning points and points they pass through.",
      lesson: {
        sections: [
          {
            heading: "Factorised to vertex",
            body: "Expand to standard form, then complete the square — or use $h=\\frac{r_1+r_2}{2}$ directly and evaluate $k=f(h)$.",
          },
          {
            heading: "Vertex to factorised",
            body: "If $\\frac{k}{A}<0$ is a perfect square, write $A(x-h)^2+k=A\\left[(x-h)-\\sqrt{-k/A}\\right]\\left[(x-h)+\\sqrt{-k/A}\\right]$; otherwise no real factors exist.",
          },
          {
            heading: "From conditions",
            body: "Roots give $f(x)=a(x-r_1)(x-r_2)$; a turning point gives $f(x)=a(x-h)^2+k$. A point through the curve then determines $a$.",
          },
        ],
        keyFormulas: [
          {
            name: "Vertex from roots",
            statement: "$h=\\frac{r_1+r_2}{2},\\quad k=f(h)$.",
          },
          {
            name: "Leading coefficient",
            statement:
              "$a=\\dfrac{y_0}{(x_0-r_1)(x_0-r_2)}$ from a point $(x_0,y_0)$.",
          },
        ],
        workedExample: {
          problem: "Express $f(x)=(x-2)(x-6)$ in vertex form.",
          solution:
            "$h=\\frac{2+6}{2}=4$, $k=f(4)=2\\cdot(-2)=-4$, so $f(x)=(x-4)^2-4$.",
          figure: quadGraph(1, -8, 12, {
            x: [-1, 9],
            y: [-6, 8],
            points: quadIntercepts([2, 6]),
            caption:
              "The roots $2$ and $6$ are symmetric about the vertex $x=4$.",
          }),
        },
      },
      questions,
    },
  ],
};
