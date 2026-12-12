import type { Lesson, Question } from "../../../types.ts";
import {
  ineqQuestion,
  polyTex,
  type Frac,
  type IneqOp,
  type Poly2,
} from "../quadlib.ts";
import { quadGraph, quadIntercepts, withFigure } from "../figures.ts";

const NOTE =
  "Rearrange first: collect all terms on one side so the inequality reads $ax^2+bx+c\\lesseqgtr0$, then find critical values and analyse the parabola's sign.";

type Rearr = {
  id: string;
  d: "core" | "challenge";
  a: number;
  b: number;
  c: number;
  op: IneqOp;
  rearrange: string;
};

const set5: Rearr[] = [
  {
    id: "bank-u4-ineq2-q01",
    d: "core",
    a: 1,
    b: 3,
    c: -10,
    op: ">",
    rearrange: "x^2+3x>10 \\Rightarrow x^2+3x-10>0",
  },
  {
    id: "bank-u4-ineq2-q02",
    d: "core",
    a: 1,
    b: -4,
    c: -5,
    op: "<",
    rearrange: "x^2-4x<5 \\Rightarrow x^2-4x-5<0",
  },
  {
    id: "bank-u4-ineq2-q03",
    d: "core",
    a: 2,
    b: 3,
    c: -5,
    op: ">=",
    rearrange: "2x^2+3x\\ge5 \\Rightarrow 2x^2+3x-5\\ge0",
  },
  {
    id: "bank-u4-ineq2-q04",
    d: "core",
    a: 3,
    b: -5,
    c: -2,
    op: "<=",
    rearrange: "3x^2-5x\\le2 \\Rightarrow 3x^2-5x-2\\le0",
  },
  {
    id: "bank-u4-ineq2-q05",
    d: "core",
    a: 1,
    b: 5,
    c: -14,
    op: ">",
    rearrange: "x(x+5)>14 \\Rightarrow x^2+5x-14>0",
  },
  {
    id: "bank-u4-ineq2-q06",
    d: "core",
    a: 1,
    b: -3,
    c: -4,
    op: "<=",
    rearrange:
      "2x(x-3)\\le8 \\Rightarrow 2x^2-6x-8\\le0 \\Rightarrow x^2-3x-4\\le0",
  },
  {
    id: "bank-u4-ineq2-q07",
    d: "core",
    a: 1,
    b: -1,
    c: -10,
    op: ">",
    rearrange: "(x+2)(x-3)>4 \\Rightarrow x^2-x-6>4 \\Rightarrow x^2-x-10>0",
  },
  {
    id: "bank-u4-ineq2-q08",
    d: "core",
    a: 1,
    b: -2,
    c: -8,
    op: "<",
    rearrange: "(x-1)^2<9 \\Rightarrow x^2-2x+1<9 \\Rightarrow x^2-2x-8<0",
  },
  {
    id: "bank-u4-ineq2-q09",
    d: "challenge",
    a: 1,
    b: 4,
    c: 0,
    op: ">=",
    rearrange:
      "3(x+2)^2\\ge12 \\Rightarrow 3x^2+12x\\ge0 \\Rightarrow x^2+4x\\ge0",
  },
  {
    id: "bank-u4-ineq2-q10",
    d: "challenge",
    a: 1,
    b: -6,
    c: 0,
    op: "<=",
    rearrange:
      "2(x-3)^2\\le18 \\Rightarrow 2x^2-12x\\le0 \\Rightarrow x^2-6x\\le0",
  },
  {
    id: "bank-u4-ineq2-q11",
    d: "challenge",
    a: 1,
    b: -4,
    c: 3,
    op: ">",
    rearrange: "x(x-4)+3>0 \\Rightarrow x^2-4x+3>0",
  },
  {
    id: "bank-u4-ineq2-q12",
    d: "challenge",
    a: 2,
    b: 1,
    c: -8,
    op: "<=",
    rearrange:
      "2x(x+1)-3\\le x+5 \\Rightarrow 2x^2+2x-3\\le x+5 \\Rightarrow 2x^2+x-8\\le0",
  },
  {
    id: "bank-u4-ineq2-q13",
    d: "challenge",
    a: 2,
    b: 5,
    c: -8,
    op: ">=",
    rearrange:
      "(2x-1)(x+3)\\ge5 \\Rightarrow 2x^2+5x-3\\ge5 \\Rightarrow 2x^2+5x-8\\ge0",
  },
  {
    id: "bank-u4-ineq2-q14",
    d: "challenge",
    a: 1,
    b: 5,
    c: 6,
    op: ">",
    rearrange:
      "(x+4)^2>3x+10 \\Rightarrow x^2+8x+16>3x+10 \\Rightarrow x^2+5x+6>0",
  },
  {
    id: "bank-u4-ineq2-q15",
    d: "challenge",
    a: 3,
    b: -14,
    c: 5,
    op: "<=",
    rearrange:
      "3(x-2)^2\\le2x+7 \\Rightarrow 3x^2-12x+12\\le2x+7 \\Rightarrow 3x^2-14x+5\\le0",
  },
];

function polyTexOf(a: number, b: number, c: number): string {
  return polyTex({
    a: { n: a, d: 1 },
    b: { n: b, d: 1 },
    c: { n: c, d: 1 },
  } as Poly2);
}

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
    caption: `The graph of $y=${polyTexOf(a, b, c)}$.`,
  });
}

/* Set 8: graphical — same mathematics, prompt asks for graph interpretation. */
const set8: { a: number; b: number; c: number; op: IneqOp }[] = [
  { a: 1, b: -4, c: 3, op: "<" },
  { a: 1, b: -5, c: 6, op: ">=" },
  { a: -1, b: 6, c: -8, op: ">" },
  { a: 2, b: -8, c: 6, op: "<=" },
  { a: 1, b: 2, c: -8, op: ">" },
  { a: -1, b: 4, c: 5, op: "<=" },
  { a: 1, b: -4, c: 7, op: ">" },
  { a: 1, b: -6, c: 10, op: "<" },
];

/* Set 9: completing the square. */
const set9: { a: number; b: number; c: number; op: IneqOp }[] = [
  { a: 1, b: -4, c: 1, op: "<" },
  { a: 1, b: 6, c: 5, op: ">=" },
  { a: 1, b: -8, c: 12, op: "<=" },
  { a: 1, b: 4, c: -7, op: ">" },
  { a: 2, b: -8, c: 5, op: "<" },
  { a: 3, b: 6, c: -2, op: ">=" },
  { a: 1, b: -10, c: 16, op: ">" },
  { a: 2, b: 12, c: 7, op: "<=" },
  { a: 4, b: -16, c: 11, op: "<" },
  { a: 3, b: -12, c: 8, op: ">=" },
];

const OPT: Record<IneqOp, string> = {
  "<": "<",
  "<=": "\\le",
  ">": ">",
  ">=": "\\ge",
};

const questions: Question[] = [
  ...set5.map((r) => {
    const q = ineqQuestion({
      id: r.id,
      difficulty: r.d,
      a: r.a,
      b: r.b,
      c: r.c,
      op: r.op,
      rearrange: r.rearrange,
    });
    q.markscheme.principles.push({
      kind: "property",
      name: "Rearrangement",
      statement: NOTE,
    });
    return q;
  }),
  ...set8.map((r, i) => {
    const lhs = polyTexOf(r.a, r.b, r.c);
    const q = ineqQuestion({
      id: `bank-u4-ineq2-q${String(i + 16).padStart(2, "0")}`,
      difficulty: "core",
      a: r.a,
      b: r.b,
      c: r.c,
      op: r.op,
      prompt: `The graph of $y=${lhs}$ is shown. Solve $${lhs}\\ ${OPT[r.op]}\\ 0$ by identifying the $x$-intercepts and determining where the graph lies above or below the $x$-axis.`,
    });
    q.markscheme.examinerNote =
      (q.markscheme.examinerNote ?? "") +
      " Sketch the parabola, mark the intercepts, and read off the required region.";
    return withFigure(q, quadFig(r.a, r.b, r.c));
  }),
  ...set9.map((r, i) =>
    ineqQuestion({
      id: `bank-u4-ineq2-q${String(i + 24).padStart(2, "0")}`,
      difficulty: "challenge",
      a: r.a,
      b: r.b,
      c: r.c,
      op: r.op,
      method: "cpt",
      prompt: `Solve by completing the square: $${polyTexOf(r.a, r.b, r.c)}\\ ${OPT[r.op]}\\ 0$.`,
    }),
  ),
  ...[
    { a: 1, b: -6, c: -7, op: ">" as IneqOp },
    { a: 2, b: 6, c: 1, op: "<=" as IneqOp },
  ].map((r, i) =>
    withFigure(
      ineqQuestion({
        id: `bank-u4-ineq2-q${String(i + 34).padStart(2, "0")}`,
        difficulty: "challenge",
        a: r.a,
        b: r.b,
        c: r.c,
        op: r.op,
        method: "cpt",
        prompt: `Solve by completing the square: $${polyTexOf(r.a, r.b, r.c)}\\ ${OPT[r.op]}\\ 0$.`,
      }),
      quadFig(r.a, r.b, r.c),
    ),
  ),
];

export const lesson42: Lesson = {
  id: "bank-u4-inequalities-methods",
  code: "4-2",
  title:
    "Quadratic Inequalities: Rearrangement, Graphs and Completing the Square",
  goal: "I CAN rearrange non-standard inequalities, interpret solutions graphically, and solve using completed-square form.",
  standards: ["HSA-REI.B.3", "HSA-REI.D.11", "HSG-GPE.B.6"],
  vocabulary: [
    {
      term: "Standard form",
      definition:
        "A quadratic inequality written as $ax^2+bx+c\\lesseqgtr0$ with zero on one side.",
    },
    {
      term: "x-intercepts",
      definition:
        "The points where the graph crosses the $x$-axis; the critical values of the inequality.",
    },
    {
      term: "Completed square",
      definition:
        "$a(x-h)^2+k$; isolating $(x-h)^2$ gives the boundary values directly.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-inequalities-methods",
      title: "Advanced inequality techniques",
      skill:
        "Rearrange products and brackets into standard form, use graphs to read solution sets, and apply completing the square.",
      lesson: {
        sections: [
          {
            heading: "Rearranging",
            body: "Expand brackets and collect all terms on one side before solving. Watch for expressions like $(x-1)^2<9$ which rearrange to $x^2-2x-8<0$.",
          },
          {
            heading: "Graphical method",
            body: "The solution of $f(x)<0$ is where the parabola lies below the $x$-axis; $f(x)>0$ where it lies above. Intercepts are the boundary values.",
          },
          {
            heading: "Completing the square",
            body: "Write $ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+k$, move $k$, divide by $a$ (flipping the inequality if $a<0$), then take square roots.",
          },
        ],
        keyFormulas: [
          {
            name: "Standard form",
            statement:
              "$ax^2+bx+c\\lesseqgtr0$; rearrange products and brackets first.",
          },
          {
            name: "Completed square",
            statement:
              "$ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+\\left(c-\\frac{b^2}{4a}\\right)$.",
          },
        ],
        workedExample: {
          problem: "Solve $(x-1)^2<9$.",
          solution:
            "$x^2-2x-8<0 \\Rightarrow (x-4)(x+2)<0 \\Rightarrow -2<x<4$.",
          figure: quadGraph(1, -2, -8, {
            x: [-3, 5],
            y: [-12, 4],
            points: quadIntercepts([-2, 4]),
            caption: "The curve is below the axis between $-2$ and $4$.",
          }),
        },
      },
      questions,
    },
  ],
};
