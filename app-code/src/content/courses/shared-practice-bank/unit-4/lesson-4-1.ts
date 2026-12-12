import type { Lesson, Question } from "../../../types.ts";
import { ineqQuestion, type IneqOp } from "../quadlib.ts";
import { quadGraph, quadIntercepts, withFigure } from "../figures.ts";

const PRINCIPLES_NOTE =
  "For $a>0$ the parabola opens upwards: the quadratic is negative between its roots and positive outside them. For $a<0$ the picture is reversed. Include endpoints for $\\le$ and $\\ge$, exclude them for $<$ and $>$.";

type Row = [a: number, b: number, c: number, op: IneqOp];

function iq(
  id: string,
  d: "foundation" | "core" | "challenge",
  [a, b, c, op]: Row,
): Question {
  const q = ineqQuestion({ id, difficulty: d, a, b, c, op });
  q.markscheme.principles.push({
    kind: "property",
    name: "Sign of a quadratic",
    statement: PRINCIPLES_NOTE,
  });
  return q;
}

const set1: Row[] = [
  [1, 0, -9, ">"],
  [1, 0, -16, "<"],
  [1, 0, -25, ">="],
  [1, 0, -36, "<="],
  [1, 0, -4, ">"],
  [1, 0, -49, "<"],
  [1, 0, -1, ">="],
  [1, 0, -64, "<="],
  [1, 0, -100, ">"],
  [1, 0, -121, "<="],
];
const set2: Row[] = [
  [1, -5, 6, ">"],
  [1, -5, 6, "<"],
  [1, -7, 12, ">="],
  [1, -7, 12, "<="],
  [1, 1, -12, ">"],
  [1, 1, -12, "<"],
  [1, -2, -15, ">="],
  [1, -2, -15, "<="],
  [1, 5, 6, ">"],
  [1, 5, 6, "<="],
  [1, -9, 20, "<"],
  [1, 2, -24, ">="],
  [1, -11, 28, ">"],
  [1, 7, 10, "<="],
  [1, -3, -18, "<"],
];
const set3: Row[] = [
  [2, -8, 6, ">"],
  [3, -12, 9, "<"],
  [2, -10, 12, ">="],
  [4, -20, 24, "<="],
  [3, 6, -9, ">"],
  [2, 7, 3, "<"],
  [6, -1, -2, ">="],
  [5, -13, 6, "<="],
  [3, -15, 18, ">"],
  [4, 4, -15, "<"],
  [6, 11, 3, ">="],
  [8, -14, 3, "<="],
  [10, -17, 6, ">"],
  [12, 7, -12, "<"],
  [6, -19, 10, ">="],
];
const set4: Row[] = [
  [-1, 5, -6, ">"],
  [-1, 5, -6, "<"],
  [-1, 7, -12, ">="],
  [-1, 7, -12, "<="],
  [-2, 8, -6, ">"],
  [-3, 12, -9, "<"],
  [-1, -3, 10, ">="],
  [-1, 2, 15, "<="],
  [-2, -5, 3, ">"],
  [-4, 4, 8, ">="],
  [-3, 10, -3, "<="],
  [-5, 13, -6, ">"],
];
const set6: Row[] = [
  [1, -2, -2, ">"],
  [1, -4, 1, "<"],
  [2, -3, -1, ">="],
  [3, 2, -4, "<="],
  [1, 3, -5, ">"],
  [2, 5, -3, "<"],
  [4, -4, -7, ">="],
  [3, -7, 2, "<"],
  [5, 2, -3, "<="],
  [2, -6, 1, ">"],
];
const set7: Row[] = [
  [1, -6, 9, ">"],
  [1, -6, 9, ">="],
  [1, -6, 9, "<"],
  [1, -6, 9, "<="],
  [4, 12, 9, ">"],
  [4, 12, 9, "<="],
  [9, -12, 4, ">="],
  [9, -12, 4, "<"],
];

const figQuestions: Question[] = [
  withFigure(
    iq("bank-u4-ineq-q71", "core", [1, -4, -21, ">"]),
    quadGraph(1, -4, -21, {
      x: [-5, 9],
      y: [-27, 4],
      points: quadIntercepts([-3, 7]),
      caption: "The curve is above the axis outside the roots $-3$ and $7$.",
    }),
  ),
  withFigure(
    iq("bank-u4-ineq-q72", "core", [-1, 9, -14, "<"]),
    quadGraph(-1, 9, -14, {
      x: [-1, 10],
      y: [-26, 8],
      points: quadIntercepts([2, 7]),
      caption:
        "The downward curve is below the axis between the roots $2$ and $7$.",
    }),
  ),
];

const questions: Question[] = [
  ...figQuestions,
  ...set1.map(([a, b, c, op], i) =>
    iq(`bank-u4-ineq-q${String(i + 1).padStart(2, "0")}`, "foundation", [
      a,
      b,
      c,
      op,
    ]),
  ),
  ...set2.map(([a, b, c, op], i) =>
    iq(`bank-u4-ineq-q${String(i + 11).padStart(2, "0")}`, "foundation", [
      a,
      b,
      c,
      op,
    ]),
  ),
  ...set3.map(([a, b, c, op], i) =>
    iq(`bank-u4-ineq-q${String(i + 26).padStart(2, "0")}`, "core", [
      a,
      b,
      c,
      op,
    ]),
  ),
  ...set4.map(([a, b, c, op], i) =>
    iq(`bank-u4-ineq-q${String(i + 41).padStart(2, "0")}`, "core", [
      a,
      b,
      c,
      op,
    ]),
  ),
  ...set6.map(([a, b, c, op], i) =>
    iq(`bank-u4-ineq-q${String(i + 53).padStart(2, "0")}`, "challenge", [
      a,
      b,
      c,
      op,
    ]),
  ),
  ...set7.map(([a, b, c, op], i) =>
    iq(`bank-u4-ineq-q${String(i + 63).padStart(2, "0")}`, "challenge", [
      a,
      b,
      c,
      op,
    ]),
  ),
];

export const lesson41: Lesson = {
  id: "bank-u4-inequalities-basic",
  code: "4-1",
  title: "Quadratic Inequalities: Factorising and Sign Analysis",
  goal: "I CAN solve quadratic inequalities by finding critical values and analysing the sign of the parabola.",
  standards: ["HSA-REI.B.3", "HSA-REI.D.11"],
  vocabulary: [
    {
      term: "Critical values",
      definition:
        "The $x$-values where the quadratic equals zero; they split the number line into intervals of constant sign.",
    },
    {
      term: "Interval notation",
      definition:
        "$(a,b)$ excludes endpoints, $[a,b]$ includes them; $\\cup$ joins two intervals, $\\mathbb{R}$ means all real numbers.",
    },
    {
      term: "Sign chart",
      definition:
        "A record of whether the quadratic is positive or negative on each interval between critical values.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-inequalities-basic",
      title: "Solving quadratic inequalities",
      skill:
        "Solve $ax^2+bx+c\\lesseqgtr0$ using factorisation or the discriminant, then choose the correct intervals.",
      lesson: {
        sections: [
          {
            heading: "Method",
            body: "1) Solve the boundary equation $ax^2+bx+c=0$ to find critical values. 2) Sketch or reason about the parabola: for $a>0$ the expression is negative between roots and positive outside; for $a<0$ it is reversed. 3) Pick the intervals matching the inequality, including endpoints only for $\\le$ and $\\ge$.",
          },
          {
            heading: "No real roots",
            body: "If the discriminant is negative the parabola never crosses the axis. The inequality is then either true for all $x$ or has no solution, decided by the sign of $a$.",
          },
          {
            heading: "Repeated roots",
            body: "A repeated root means the parabola touches but does not cross the axis. For $a>0$: $>0$ gives $x\\ne r$, $\\ge0$ gives all $x$, $<0$ has no solution, $\\le0$ gives only $x=r$.",
          },
        ],
        keyFormulas: [
          {
            name: "Boundary equation",
            statement:
              "Solve $ax^2+bx+c=0$; its roots are the critical values.",
          },
          {
            name: "Sign rule",
            statement:
              "$a>0$: negative between roots, positive outside. $a<0$: reversed.",
          },
        ],
        workedExample: {
          problem: "Solve $x^2-5x+6<0$.",
          solution:
            "$(x-2)(x-3)<0$; roots $2,3$; upward parabola is negative between roots, so $2<x<3$.",
          figure: quadGraph(1, -5, 6, {
            x: [-1, 6],
            y: [-4, 8],
            points: quadIntercepts([2, 3]),
            caption:
              "The curve is below the axis between the critical values $2$ and $3$.",
          }),
        },
      },
      questions,
    },
  ],
};
