import type { Lesson, Question } from "../../../types.ts";
import { evalQuestion, fr, mq, polyX, qst, type Frac } from "../quadlib.ts";
import {
  quadGraph,
  quadIntercepts,
  valuesTable,
  withFigure,
} from "../figures.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "definition",
    name: "Substitution",
    statement:
      "Replace the variable by the given value, using brackets for negative or fractional values, then evaluate using the order of operations.",
  },
  {
    kind: "property",
    name: "Negative squares",
    statement:
      "$(-3)^2=9$ but $-3^2=-9$; always bracket a substituted negative before squaring.",
  },
];

type Row = [a: number, b: number, c: number, x: Frac];

function ev(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  [a, b, c, x]: Row,
): Question {
  const q = evalQuestion({ id, difficulty, expr: polyX(a, b, c), env: { x } });
  q.markscheme.principles = PRINCIPLES;
  return q;
}

// Set 1: basic substitution, positive integers
const set1: Row[] = [
  [1, 3, 2, fr(2)],
  [1, -5, 6, fr(3)],
  [2, 4, -7, fr(2)],
  [3, -2, 5, fr(4)],
  [5, -1, 3, fr(2)],
  [4, -7, 1, fr(3)],
  [1, -8, 12, fr(5)],
  [6, 2, -9, fr(1)],
  [7, -3, 4, fr(2)],
  [2, -9, 10, fr(5)],
];

// Set 2: negative values
const set2: Row[] = [
  [1, 4, 3, fr(-2)],
  [2, -3, 5, fr(-3)],
  [3, 5, -2, fr(-2)],
  [1, -6, 8, fr(-1)],
  [4, 2, -7, fr(-2)],
  [5, -4, 1, fr(-3)],
  [2, 7, 6, fr(-4)],
  [3, -8, 4, fr(-2)],
  [6, 5, -3, fr(-1)],
  [4, -9, 2, fr(-3)],
];

// Set 3: fractions and decimals
const set3: Row[] = [
  [1, 2, 1, fr(1, 2)],
  [2, 3, -4, fr(1, 2)],
  [3, -2, 5, fr(2, 3)],
  [4, 1, -3, fr(3, 2)],
  [1, -5, 6, fr(1, 2)],
  [2, -4, 7, fr(3, 2)],
  [5, 2, -1, fr(1, 5)],
  [3, -6, 2, fr(-1, 2)],
  [4, -3, 1, fr(5, 2)],
  [2, 5, -3, fr(-3, 2)],
];

const questions: Question[] = [
  ...set1.map(([a, b, c, x], i) =>
    ev(`bank-u3-eval-q${String(i + 1).padStart(2, "0")}`, "foundation", [
      a,
      b,
      c,
      x,
    ]),
  ),
  ...set2.map(([a, b, c, x], i) =>
    ev(`bank-u3-eval-q${String(i + 11).padStart(2, "0")}`, "core", [
      a,
      b,
      c,
      x,
    ]),
  ),
  ...set3.map(([a, b, c, x], i) =>
    ev(`bank-u3-eval-q${String(i + 21).padStart(2, "0")}`, "core", [
      a,
      b,
      c,
      x,
    ]),
  ),
  withFigure(
    mq({
      id: "bank-u3-eval-q31",
      difficulty: "core",
      stem: "The table shows values of $f(x)=x^2-3x-4$ for several values of $x$. Find all values of $x$ in the table for which $f(x)=0$.",
      steps: [
        qst(
          "Scan the table for entries equal to 0.",
          "f(-1)=0\\ \\text{and}\\ f(4)=0",
          "M",
        ),
        qst(
          "State the inputs that give zero.",
          "x=-1\\ \\text{and}\\ x=4",
          "A",
        ),
      ],
      finalAnswer: "$x=-1$ and $x=4$",
    }),
    valuesTable("f(x)", [-1, 0, 2, 4, 5], [0, -4, -6, 0, 6], {
      title: "Values of $f(x)=x^2-3x-4$",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u3-eval-q32",
      difficulty: "challenge",
      stem: "The graph shows $f(x)=x^2-2x-3$. Use the graph to find $f(0)$ and $f(4)$, and state which value is greater.",
      steps: [
        qst("Read $f(0)$ from the graph.", "f(0)=-3", "M"),
        qst("Read $f(4)$ from the graph.", "f(4)=16-8-3=5", "M"),
        qst("Compare the two values.", "f(4)=5>f(0)=-3", "A"),
      ],
      finalAnswer: "$f(0)=-3$,\\ $f(4)=5$;\\ $f(4)>f(0)$",
    }),
    quadGraph(1, -2, -3, {
      x: [-3, 6],
      y: [-6, 15],
      points: quadIntercepts([-1, 3]),
      label: "$f(x)=x^2-2x-3$",
      caption:
        "Read $f$-values by finding the height of the curve at each $x$.",
    }),
  ),
];

export const lesson311: Lesson = {
  id: "bank-u3-evaluating-substitution",
  code: "3-1",
  title: "Evaluating Quadratic Expressions: Substitution",
  goal: "I CAN substitute positive, negative, fractional and decimal values into a quadratic expression and evaluate it accurately.",
  standards: ["HSA-SSE.A.2", "HSA-REI.A.1"],
  vocabulary: [
    {
      term: "Substitution",
      definition: "Replacing the variable in an expression by a given number.",
    },
    {
      term: "Evaluate",
      definition:
        "Find the numerical value of an expression after substitution.",
    },
    {
      term: "Bracketing",
      definition:
        "Writing a substituted negative or fraction in brackets before applying operations, e.g. $(-3)^2$ or $\\left(\\frac12\\right)^2$.",
    },
  ],
  concepts: [
    {
      id: "bank-u3-evaluating-substitution",
      title: "Substituting into quadratics",
      skill:
        "Substitute a value for $x$ in $ax^2+bx+c$, evaluate powers before products, then combine terms.",
      lesson: {
        sections: [
          {
            heading: "Method",
            body: "Replace $x$ by the given value in every term. Put negative and fractional values in brackets before squaring. Evaluate $x^2$ first, then the products $bx$ and $cx$-free terms, and combine in order.",
          },
          {
            heading: "Worked example",
            body: "Evaluate $x^2-5x+6$ for $x=-2$: $(-2)^2-5(-2)+6=4+10+6=20$. Note $(-2)^2=4$, not $-4$.",
          },
          {
            heading: "Fractions",
            body: "For $x=\\frac12$, write each term with the fraction in brackets: $\\left(\\frac12\\right)^2+2\\left(\\frac12\\right)+1=\\frac14+1+1=\\frac94$. Keep answers exact as fractions or integers.",
          },
        ],
        keyFormulas: [
          {
            name: "Order of operations",
            statement:
              "Brackets, then indices/powers, then multiplication and division, then addition and subtraction.",
          },
          {
            name: "Negative squares",
            statement:
              "$(-a)^2=a^2$ but $-a^2=-a^2$; bracket the substituted value.",
          },
        ],
        workedExample: {
          problem: "Evaluate $3x^2-2x+5$ for $x=4$.",
          solution: "$3(4)^2-2(4)+5=3(16)-8+5=48-8+5=45$.",
          figure: valuesTable("3x^2-2x+5", [4], [45], {
            title: "Evaluating at $x=4$",
          }),
        },
      },
      questions,
    },
  ],
};
