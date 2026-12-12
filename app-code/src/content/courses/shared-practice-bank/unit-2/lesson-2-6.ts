import type { Lesson, Question } from "../../../types.ts";
import { quadGraph, withFigure } from "../figures.ts";
import {
  mkQuestion,
  qstep,
  discriminantQuestion,
  formulaQuestion,
  type QuadSpec,
} from "./quadratics.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "property",
    name: "Discriminant",
    statement:
      "$\\Delta=b^2-4ac$; $\\Delta>0$ gives two real roots, $\\Delta=0$ one repeated root, $\\Delta<0$ no real roots.",
  },
  {
    kind: "formula",
    name: "Quadratic formula",
    statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
  },
];

function disc(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  a: number,
  b: number,
  c: number,
  prompt?: string,
  rearrange?: string,
): Question {
  const spec: QuadSpec = {
    id,
    difficulty,
    expr: `${a}x^2${b >= 0 ? `+${b}x` : `${b}x`}${c >= 0 ? `+${c}` : `${c}`}`,
    a,
    b,
    c,
    prompt,
    rearrange,
  };
  const q = discriminantQuestion(spec);
  q.markscheme.principles = PRINCIPLES;
  return q;
}

function formula(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  a: number,
  b: number,
  c: number,
  prompt?: string,
  rearrange?: string,
): Question {
  const spec: QuadSpec = {
    id,
    difficulty,
    expr: `${a}x^2${b >= 0 ? `+${b}x` : `${b}x`}${c >= 0 ? `+${c}` : `${c}`}`,
    a,
    b,
    c,
    prompt,
    rearrange,
  };
  const q = formulaQuestion(spec);
  q.markscheme.principles = PRINCIPLES;
  return q;
}

function open(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  stem: string,
  working: string,
  answer: string,
  note?: string,
): Question {
  return mkQuestion({
    id,
    difficulty,
    stem,
    principles: PRINCIPLES,
    steps: [
      qstep(
        "Use the discriminant or quadratic formula to analyse the equation.",
        working,
        "M",
      ),
      qstep(
        "State the number and nature of the roots, or solve for $x$.",
        answer,
        "A",
      ),
    ],
    finalAnswer: `$${answer}$`,
    examinerNote: note,
  });
}

const discData: [number, number, number][] = [
  [1, 3, -4],
  [1, 5, -6],
  [1, 7, -8],
  [1, 9, -10],
  [1, 11, -12],
  [1, -3, -4],
  [1, -5, -6],
  [1, -7, -8],
  [1, -9, -10],
  [1, -11, -12],
  [2, 5, -3],
  [2, 7, -4],
  [2, 9, -5],
  [2, 11, -6],
  [2, -5, -3],
  [2, -7, -4],
  [2, -9, -5],
  [2, -11, -6],
  [3, 8, -3],
  [3, 10, -4],
  [3, 12, -5],
  [3, -8, -3],
  [3, -10, -4],
  [3, -12, -5],
  [4, 9, -2],
  [4, 11, -3],
  [4, 13, -4],
  [4, -9, -2],
  [4, -11, -3],
  [4, -13, -4],
  [5, 12, -3],
  [5, 14, -4],
  [5, -12, -3],
  [5, -14, -4],
  [6, 13, -2],
  [6, 15, -3],
  [6, -13, -2],
  [6, -15, -3],
  [7, 16, -4],
  [7, -16, -4],
];

const questions: Question[] = [
  ...discData.map(([a, b, c], i) =>
    disc(
      `bank-u2-disc-q${String(i + 1).padStart(2, "0")}`,
      i < 20 ? "foundation" : "core",
      a,
      b,
      c,
    ),
  ),
  disc(
    "bank-u2-disc-q41",
    "core",
    2,
    7,
    3,
    "Find the discriminant of $2x^2+7x+3$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q42",
    "core",
    3,
    5,
    2,
    "Find the discriminant of $3x^2+5x+2$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q43",
    "core",
    4,
    3,
    1,
    "Find the discriminant of $4x^2+3x+1$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q44",
    "challenge",
    5,
    2,
    1,
    "Find the discriminant of $5x^2+2x+1$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q45",
    "challenge",
    6,
    1,
    1,
    "Find the discriminant of $6x^2+x+1$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q46",
    "challenge",
    7,
    -3,
    5,
    "Find the discriminant of $7x^2-3x+5$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q47",
    "challenge",
    8,
    -5,
    3,
    "Find the discriminant of $8x^2-5x+3$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q48",
    "challenge",
    9,
    -7,
    4,
    "Find the discriminant of $9x^2-7x+4$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q49",
    "challenge",
    10,
    -9,
    5,
    "Find the discriminant of $10x^2-9x+5$ without solving.",
    "Already in standard form.",
  ),
  disc(
    "bank-u2-disc-q50",
    "challenge",
    11,
    -11,
    6,
    "Find the discriminant of $11x^2-11x+6$ without solving.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q51",
    "challenge",
    1,
    2,
    5,
    "Solve $x^2+2x+5=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q52",
    "challenge",
    2,
    3,
    4,
    "Solve $2x^2+3x+4=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q53",
    "challenge",
    3,
    4,
    5,
    "Solve $3x^2+4x+5=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q54",
    "challenge",
    4,
    5,
    6,
    "Solve $4x^2+5x+6=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q55",
    "challenge",
    5,
    6,
    7,
    "Solve $5x^2+6x+7=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q56",
    "challenge",
    6,
    7,
    8,
    "Solve $6x^2+7x+8=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q57",
    "challenge",
    7,
    8,
    9,
    "Solve $7x^2+8x+9=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q58",
    "challenge",
    8,
    9,
    10,
    "Solve $8x^2+9x+10=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q59",
    "challenge",
    9,
    10,
    11,
    "Solve $9x^2+10x+11=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-disc-q60",
    "challenge",
    10,
    11,
    12,
    "Solve $10x^2+11x+12=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  open(
    "bank-u2-disc-q61",
    "challenge",
    "For what value of $k$ does $x^2+6x+k=0$ have exactly one real root?",
    "$\\Delta=36-4k=0 \\Rightarrow k=9$.",
    "$k=9$",
    "Set the discriminant equal to zero for a repeated root.",
  ),
  open(
    "bank-u2-disc-q62",
    "challenge",
    "For what values of $k$ does $x^2+kx+9=0$ have two distinct real roots?",
    "$\\Delta=k^2-36>0 \\Rightarrow k<-6$ or $k>6$.",
    "$k<-6$ or $k>6$",
    "Two distinct real roots require a positive discriminant.",
  ),
  open(
    "bank-u2-disc-q63",
    "challenge",
    "A quadratic $2x^2+bx+8=0$ has no real roots. Find the possible values of $b$.",
    "$\\Delta=b^2-64<0 \\Rightarrow -8<b<8$.",
    "$-8<b<8$",
    "No real roots require a negative discriminant.",
  ),
  open(
    "bank-u2-disc-q64",
    "challenge",
    "The equation $3x^2-6x+k=0$ has a repeated root. Find $k$ and the root.",
    "$\\Delta=36-12k=0 \\Rightarrow k=3$; then $3x^2-6x+3=0 \\Rightarrow (x-1)^2=0$.",
    "$k=3$, repeated root $x=1$",
    "Check by substituting back.",
  ),
  open(
    "bank-u2-disc-q65",
    "challenge",
    "Show that $x^2-4x+5=0$ has no real solutions, and find the complex roots.",
    "$\\Delta=16-20=-4<0$; roots are $x=\\frac{4\\pm\\sqrt{-4}}{2}=2\\pm i$.",
    "No real roots; $x=2\\pm i$",
    "Complex roots occur in conjugate pairs.",
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-disc-q66",
      difficulty: "core",
      stem: "The graph shows $y=x^2-4x+5$. Use the discriminant and the graph to explain why $x^2-4x+5=0$ has no real roots.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Compute the discriminant.",
          "\\Delta=(-4)^2-4(1)(5)=16-20=-4",
          "M",
        ),
        qstep(
          "Since $\\Delta<0$, the quadratic has no real roots; the graph confirms this.",
          "\\Delta=-4<0 \\Rightarrow \\text{no real roots}",
          "M",
        ),
        qstep(
          "The upward parabola lies entirely above the $x$-axis, so it never crosses it.",
          "y>0\\ \\text{for all }x\\ \\text{(minimum }y=1\\text{ at }x=2)",
          "A",
        ),
      ],
      finalAnswer:
        "No real roots: $\\Delta=-4<0$ and the parabola never meets the $x$-axis",
      commonErrors: [
        "Claiming two real roots from the formula without checking the sign of the discriminant.",
      ],
    }),
    quadGraph(1, -4, 5, {
      x: [-2, 6],
      y: [-3, 14],
      label: "$y=x^2-4x+5$",
      caption:
        "The parabola lies entirely above the $x$-axis, so $x^2-4x+5=0$ has no real roots.",
    }),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-disc-q67",
      difficulty: "challenge",
      stem: "The graph shows $y=x^2+6x+9$, which touches the $x$-axis at one point. Write $x^2+6x+9$ in completed-square form and state the repeated root of $x^2+6x+9=0$.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "The vertex is the point where the parabola touches the axis.",
          "(-3,0)",
          "M",
        ),
        qstep(
          "Write in completed-square form using $a=1$ and vertex $(-3,0)$.",
          "x^2+6x+9=(x+3)^2",
          "M",
        ),
        qstep(
          "The repeated root is where $(x+3)^2=0$; confirm $\\Delta=0$.",
          "x=-3\\ \\text{(repeated)};\\ \\Delta=36-36=0",
          "A",
        ),
      ],
      finalAnswer: "$(x+3)^2$; repeated root $x=-3$",
    }),
    quadGraph(1, 6, 9, {
      x: [-8, 2],
      y: [-2, 20],
      points: [{ at: [-3, 0], label: "$x=-3$" }],
      label: "$y=x^2+6x+9$",
      caption:
        "The parabola touches the $x$-axis at $x=-3$: a repeated root ($\\Delta=0$).",
    }),
  ),
];

export const lesson216: Lesson = {
  id: "bank-u2-discriminant-formula",
  code: "2-6",
  title: "Discriminant and Quadratic Formula",
  goal: "I CAN use the discriminant to determine the nature of roots and apply the quadratic formula to solve equations.",
  standards: ["HSA-REI.B.4", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Discriminant",
      definition: "$b^2-4ac$ determines the number and type of roots.",
    },
    { term: "Real root", definition: "A solution that is a real number." },
    {
      term: "Complex root",
      definition:
        "A non-real solution involving $i=\\sqrt{-1}$, occurring in conjugate pairs.",
    },
  ],
  concepts: [
    {
      id: "bank-u2-discriminant-formula",
      title: "Discriminant and formula",
      skill:
        "Evaluate the discriminant to classify roots and solve quadratics with the quadratic formula.",
      lesson: {
        sections: [
          {
            heading: "Discriminant",
            body: "For $ax^2+bx+c=0$, compute $\\Delta=b^2-4ac$. Positive gives two distinct real roots, zero gives one repeated real root, negative gives two complex conjugate roots.",
          },
          {
            heading: "Quadratic formula",
            body: "Apply $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ when factorisation is difficult; simplify the surd and express exact answers.",
          },
          {
            heading: "Parameter problems",
            body: "To find conditions on a coefficient, set the discriminant greater than, equal to, or less than zero as required.",
          },
        ],
        keyFormulas: [
          { name: "Discriminant", statement: "$\\Delta=b^2-4ac$" },
          {
            name: "Quadratic formula",
            statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
          },
        ],
        workedExample: {
          problem: "Find $k$ so that $x^2+6x+k=0$ has a repeated root.",
          solution:
            "$\\Delta=36-4k=0$, so $k=9$; the equation becomes $(x+3)^2=0$ with root $x=-3$.",
          figure: quadGraph(1, 6, 9, {
            x: [-8, 2],
            y: [-2, 20],
            points: [{ at: [-3, 0], label: "$x=-3$" }],
            label: "$y=x^2+6x+9=(x+3)^2$",
            caption:
              "The parabola touches the $x$-axis at $x=-3$: one repeated real root ($\\Delta=0$).",
          }),
        },
      },
      questions,
    },
  ],
};
