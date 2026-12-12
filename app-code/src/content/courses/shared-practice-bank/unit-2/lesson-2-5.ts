import type { Lesson, Question } from "../../../types.ts";
import { quadGraph, valuesTable, withFigure } from "../figures.ts";
import {
  mkQuestion,
  qstep,
  completeSquareQuestion,
  formulaQuestion,
  type QuadSpec,
} from "./quadratics.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "formula",
    name: "Completing the square",
    statement:
      "$ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+\\left(c-\\frac{b^2}{4a}\\right)$",
  },
  {
    kind: "formula",
    name: "Quadratic formula",
    statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
  },
];

function cs(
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
    expr: prompt
      ? prompt.replace(/^Complete the square: \$\$|\$\$$/g, "").trim()
      : `${a}x^2${b >= 0 ? `+${b}x` : `${b}x`}${c >= 0 ? `+${c}` : `${c}`}`,
    a,
    b,
    c,
    prompt,
    rearrange,
  };
  const q = completeSquareQuestion(spec);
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
      qstep("Choose and apply the appropriate quadratic method.", working, "M"),
      qstep("Give the result in the requested form.", answer, "A"),
    ],
    finalAnswer: `$${answer}$`,
    examinerNote: note,
  });
}

const csData: [number, number, number][] = [
  [1, 6, 5],
  [1, 8, 13],
  [1, 10, 21],
  [1, 12, 29],
  [1, 14, 37],
  [1, -6, 5],
  [1, -8, 13],
  [1, -10, 21],
  [1, -12, 29],
  [1, -14, 37],
  [2, 8, 3],
  [2, 12, 5],
  [2, 16, 9],
  [2, -8, 3],
  [2, -12, 5],
  [2, -16, 9],
  [3, 12, 7],
  [3, 18, 11],
  [3, 24, 15],
  [3, -12, 7],
  [3, -18, 11],
  [3, -24, 15],
  [4, 8, 3],
  [4, 12, 5],
  [4, 16, 7],
  [4, 20, 9],
  [4, -8, 3],
  [4, -12, 5],
  [4, -16, 7],
  [4, -20, 9],
  [5, 10, 4],
  [5, 20, 8],
  [5, 30, 12],
  [5, -10, 4],
  [5, -20, 8],
  [5, -30, 12],
];

const formulaData: [number, number, number][] = [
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
];

const questions: Question[] = [
  ...csData.map(([a, b, c], i) =>
    cs(
      `bank-u2-cs-q${String(i + 1).padStart(2, "0")}`,
      i < 20 ? "foundation" : "core",
      a,
      b,
      c,
    ),
  ),
  formula(
    "bank-u2-cs-q37",
    "core",
    2,
    7,
    -4,
    "Solve $2x^2+7x-4=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q38",
    "core",
    3,
    5,
    -2,
    "Solve $3x^2+5x-2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q39",
    "core",
    4,
    3,
    -1,
    "Solve $4x^2+3x-1=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q40",
    "core",
    5,
    2,
    -1,
    "Solve $5x^2+2x-1=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q41",
    "core",
    2,
    -7,
    3,
    "Solve $2x^2-7x+3=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q42",
    "core",
    3,
    -8,
    4,
    "Solve $3x^2-8x+4=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q43",
    "core",
    4,
    -9,
    2,
    "Solve $4x^2-9x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q44",
    "core",
    5,
    -11,
    2,
    "Solve $5x^2-11x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q45",
    "core",
    6,
    -13,
    2,
    "Solve $6x^2-13x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q46",
    "challenge",
    7,
    -15,
    2,
    "Solve $7x^2-15x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q47",
    "challenge",
    8,
    -17,
    2,
    "Solve $8x^2-17x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q48",
    "challenge",
    9,
    -19,
    2,
    "Solve $9x^2-19x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q49",
    "challenge",
    10,
    -21,
    2,
    "Solve $10x^2-21x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q50",
    "challenge",
    11,
    -23,
    2,
    "Solve $11x^2-23x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q51",
    "challenge",
    12,
    -25,
    2,
    "Solve $12x^2-25x+2=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q52",
    "challenge",
    2,
    9,
    -7,
    "Solve $2x^2+9x-7=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q53",
    "challenge",
    3,
    11,
    -8,
    "Solve $3x^2+11x-8=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q54",
    "challenge",
    4,
    13,
    -9,
    "Solve $4x^2+13x-9=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q55",
    "challenge",
    5,
    15,
    -10,
    "Solve $5x^2+15x-10=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q56",
    "challenge",
    6,
    17,
    -11,
    "Solve $6x^2+17x-11=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q57",
    "challenge",
    7,
    19,
    -12,
    "Solve $7x^2+19x-12=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q58",
    "challenge",
    8,
    21,
    -13,
    "Solve $8x^2+21x-13=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q59",
    "challenge",
    9,
    23,
    -14,
    "Solve $9x^2+23x-14=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q60",
    "challenge",
    10,
    25,
    -15,
    "Solve $10x^2+25x-15=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q61",
    "challenge",
    11,
    27,
    -16,
    "Solve $11x^2+27x-16=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  formula(
    "bank-u2-cs-q62",
    "challenge",
    12,
    29,
    -17,
    "Solve $12x^2+29x-17=0$ using the quadratic formula.",
    "Already in standard form.",
  ),
  ...formulaData.map(([a, b, c], i) =>
    formula(
      `bank-u2-cs-q${String(i + 63).padStart(2, "0")}`,
      i < 20 ? "foundation" : "core",
      a,
      b,
      c,
    ),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-cs-q97",
      difficulty: "core",
      stem: "The graph shows $y=x^2-8x+15$ with its vertex marked. Write $x^2-8x+15$ in completed-square form $a(x-h)^2+k$.",
      principles: PRINCIPLES,
      steps: [
        qstep("Read the vertex $(h,k)$ from the graph.", "(h,k)=(4,-1)", "M"),
        qstep(
          "Write the quadratic in vertex form using $a=1$.",
          "x^2-8x+15=(x-4)^2-1",
          "A",
        ),
        qstep("Check by expanding.", "(x-4)^2-1=x^2-8x+15", "R"),
      ],
      finalAnswer: "$(x-4)^2-1$",
    }),
    quadGraph(1, -8, 15, {
      x: [-1, 9],
      y: [-6, 20],
      points: [{ at: [4, -1], label: "$(4,-1)$" }],
      label: "$y=x^2-8x+15$",
      caption: "The marked point is the vertex of the parabola.",
    }),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-cs-q98",
      difficulty: "core",
      stem: "The table shows selected values of $f(x)=x^2-6x+11$. Use the table to estimate the minimum value of $f(x)$ and the value of $x$ at which it occurs.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "The smallest tabulated value occurs at $x=3$.",
          "f(3)=2\\ \\text{is the minimum in the table}",
          "M",
        ),
        qstep(
          "Complete the square to confirm: $f(x)=(x-3)^2+2$.",
          "f(x)=(x-3)^2+2",
          "M",
        ),
        qstep(
          "Since $(x-3)^2\\ge0$, the minimum value is $2$ at $x=3$.",
          "\\min f=2\\ \\text{at}\\ x=3",
          "A",
        ),
      ],
      finalAnswer: "Minimum value $2$ at $x=3$",
    }),
    valuesTable("f(x)", [1, 2, 3, 4, 5], [6, 3, 2, 3, 6], {
      title: "Values of $f(x)=x^2-6x+11$",
    }),
  ),
];

export const lesson215: Lesson = {
  id: "bank-u2-completing-square-formula",
  code: "2-5",
  title: "Completing the Square and the Quadratic Formula",
  goal: "I CAN complete the square and use the quadratic formula to solve equations that do not factorise neatly.",
  standards: ["HSA-REI.B.4", "HSA-SSE.B.3"],
  vocabulary: [
    {
      term: "Completing the square",
      definition:
        "Rewriting $ax^2+bx+c$ as $a(x-h)^2+k$ to reveal the vertex and solve equations.",
    },
    {
      term: "Discriminant",
      definition:
        "$b^2-4ac$; its sign shows whether roots are real, repeated, or complex.",
    },
    {
      term: "Vertex form",
      definition: "$a(x-h)^2+k$ where $(h,k)$ is the turning point.",
    },
  ],
  concepts: [
    {
      id: "bank-u2-completing-square-formula",
      title: "Completing the square and formula",
      skill:
        "Complete the square for quadratics and apply the quadratic formula when factorisation is not straightforward.",
      lesson: {
        sections: [
          {
            heading: "Completing the square",
            body: "For $x^2+bx+c$, add and subtract $(b/2)^2$: $x^2+bx+c=(x+b/2)^2+(c-b^2/4)$. For $ax^2+bx+c$, factor out $a$ first, then complete the square inside the brackets.",
          },
          {
            heading: "Quadratic formula",
            body: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. Use it when the quadratic does not factorise over the integers; simplify surds and give exact answers.",
          },
          {
            heading: "Discriminant",
            body: "$\\Delta=b^2-4ac$: $\\Delta>0$ two real roots, $\\Delta=0$ one repeated root, $\\Delta<0$ no real roots.",
          },
        ],
        keyFormulas: [
          {
            name: "Vertex form",
            statement:
              "$ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+\\left(c-\\frac{b^2}{4a}\\right)$",
          },
          {
            name: "Quadratic formula",
            statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
          },
        ],
        workedExample: {
          problem: "Solve $2x^2+7x-4=0$ using the quadratic formula.",
          solution:
            "$a=2,b=7,c=-4$, so $x=\\frac{-7\\pm\\sqrt{49+32}}{4}=\\frac{-7\\pm\\sqrt{81}}{4}=\\frac{-7\\pm9}{4}$, giving $x=\\frac12$ or $x=-4$.",
          figure: quadGraph(2, 7, -4, {
            x: [-6, 4],
            y: [-15, 30],
            points: [
              { at: [0.5, 0], label: "$x=\\frac12$" },
              { at: [-4, 0], label: "$x=-4$" },
            ],
            label: "$y=2x^2+7x-4$",
            caption: "The $x$-intercepts are the solutions of $2x^2+7x-4=0$.",
          }),
        },
      },
      questions,
    },
  ],
};
