import type { Lesson, Question } from "../../../types.ts";
import {
  compoundFigure,
  lShapeFigure,
  quadGraph,
  quadIntercepts,
  withFigure,
} from "../figures.ts";
import { mkQuestion, qstep } from "./quadratics.ts";

const EXPANSION_PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "method",
    name: "Distributive expansion",
    statement:
      "Multiply each term in the first bracket by each term in the second, then collect like terms.",
  },
  {
    kind: "property",
    name: "Conjugate brackets",
    statement: "$(A+B)(A-B)=A^2-B^2$: the middle terms cancel.",
  },
];

const DOS_PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "formula",
    name: "Difference of squares",
    statement:
      "$A^2-B^2=(A-B)(A+B)$; expanding conjugate brackets produces this form.",
  },
  {
    kind: "method",
    name: "Collect like terms",
    statement:
      "Simplify fully before deciding whether the result is a difference of two squares.",
  },
];

type Row = [expr: string, answer: string, dos: boolean];

function expand(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  [expr, answer, dos]: Row,
  prompt?: string,
): Question {
  const principles = dos ? DOS_PRINCIPLES : EXPANSION_PRINCIPLES;
  return mkQuestion({
    id,
    difficulty,
    stem: prompt ?? `Expand and simplify: $$${expr}$$.`,
    principles,
    steps: [
      qstep(
        "Use the distributive property to multiply every term in the first bracket by every term in the second.",
        undefined,
        "M",
      ),
      qstep(
        "Collect like terms and simplify the expression.",
        `${expr}=${answer}`,
        "M",
      ),
      qstep(
        dos
          ? "Recognise the simplified result as a difference of two squares $A^2-B^2$."
          : "Confirm that all like terms have been collected and the expression is fully simplified.",
        answer,
        "A",
      ),
    ],
    finalAnswer: `$${answer}$`,
    commonErrors: dos
      ? [
          "Keeping the middle terms instead of cancelling them.",
          "Writing the result as a sum rather than a difference of squares.",
        ]
      : [
          "Forgetting to distribute to every term.",
          "Making a sign error when collecting like terms.",
        ],
  });
}

const foundation: Row[] = [
  ["(x+2)(x-2)", "x^2-4", true],
  ["(x+3)(x-3)", "x^2-9", true],
  ["(x+4)(x-4)", "x^2-16", true],
  ["(x+6)(x-6)", "x^2-36", true],
  ["(a+5)(a-5)", "a^2-25", true],
  ["(y+7)(y-7)", "y^2-49", true],
  ["(m+8)(m-8)", "m^2-64", true],
  ["(p+10)(p-10)", "p^2-100", true],
  ["(b+9)(b-9)", "b^2-81", true],
  ["(2x+5)(2x-5)", "4x^2-25", true],
];

const intermediate: Row[] = [
  ["(2x+3)(2x-3)", "4x^2-9", true],
  ["(3x+4)(3x-4)", "9x^2-16", true],
  ["(4x+5)(4x-5)", "16x^2-25", true],
  ["(5x+6)(5x-6)", "25x^2-36", true],
  ["(6a+7)(6a-7)", "36a^2-49", true],
  ["(3y+8)(3y-8)", "9y^2-64", true],
  ["(7m+2)(7m-2)", "49m^2-4", true],
  ["(8p+9)(8p-9)", "64p^2-81", true],
  ["(5a+3b)(5a-3b)", "25a^2-9b^2", true],
  ["(4x+7y)(4x-7y)", "16x^2-49y^2", true],
];

const multiple: Row[] = [
  ["(2a+3b)(2a-3b)", "4a^2-9b^2", true],
  ["(3x+5y)(3x-5y)", "9x^2-25y^2", true],
  ["(4m+7n)(4m-7n)", "16m^2-49n^2", true],
  ["(6p+5q)(6p-5q)", "36p^2-25q^2", true],
  ["(7a+2b)(7a-2b)", "49a^2-4b^2", true],
  ["(3x^2+4)(3x^2-4)", "9x^4-16", true],
  ["(2a^2+5b)(2a^2-5b)", "4a^4-25b^2", true],
  ["(5x^2+3y^2)(5x^2-3y^2)", "25x^4-9y^4", true],
  ["(4m^2+7n^2)(4m^2-7n^2)", "16m^4-49n^4", true],
  ["(6p^2+5q^2)(6p^2-5q^2)", "36p^4-25q^4", true],
];

const advanced: Row[] = [
  ["(x+4)(x-4)+3x", "x^2+3x-16", false],
  ["(2x+5)(2x-5)+7", "4x^2-18", false],
  ["2(x+3)(x-3)", "2x^2-18", false],
  ["3(2x+1)(2x-1)", "12x^2-3", false],
  ["2(3a+4)(3a-4)-5a", "18a^2-5a-32", false],
  ["(x+5)^2-(x-5)^2", "20x", false],
  ["(2x+3)^2-(2x-3)^2", "24x", false],
  ["(3a+2b)^2-(3a-2b)^2", "24ab", false],
  ["(x+4)(x-4)+(y+3)(y-3)", "x^2+y^2-25", false],
  ["(2a+5b)(2a-5b)-(3a+2b)(3a-2b)", "-5a^2-21b^2", false],
];

const exam: Row[] = [
  ["(3x+7)(3x-7)", "9x^2-49", true],
  ["(5a+2b)(5a-2b)", "25a^2-4b^2", true],
  ["(4x+3y)(4x-3y)+9", "16x^2-9y^2+9", false],
  ["2(3x+4)(3x-4)", "18x^2-32", false],
  ["(2x+5y)^2-(2x-5y)^2", "40xy", false],
  ["(4a+3b)^2-(4a-3b)^2", "48ab", false],
  ["(x+6)(x-6)-(2x+3)(2x-3)", "-3x^2-27", false],
  ["3(x+2)(x-2)+4(x+1)(x-1)", "7x^2-16", false],
  ["(3x^2+5y)(3x^2-5y)-4x^4", "5x^4-25y^2", false],
  ["(2a^2+3b^2)(2a^2-3b^2)+5b^4", "4a^4-4b^4", true],
];

const examPrompt = (expr: string) =>
  `Expand the brackets, simplify the expression and state whether the result is a difference of two squares: $$${expr}$$.`;

const questions: Question[] = [
  ...foundation.map((row, i) =>
    expand(
      `bank-u2-expand-q${String(i + 1).padStart(2, "0")}`,
      "foundation",
      row,
      `Expand and simplify: $$${row[0]}$$.`,
    ),
  ),
  ...intermediate.map((row, i) =>
    expand(
      `bank-u2-expand-q${String(i + 11).padStart(2, "0")}`,
      "core",
      row,
      `Expand and simplify: $$${row[0]}$$.`,
    ),
  ),
  ...multiple.map((row, i) =>
    expand(
      `bank-u2-expand-q${String(i + 21).padStart(2, "0")}`,
      "challenge",
      row,
      `Expand and simplify completely: $$${row[0]}$$.`,
    ),
  ),
  ...advanced.map((row, i) =>
    expand(
      `bank-u2-expand-q${String(i + 31).padStart(2, "0")}`,
      "challenge",
      row,
      `Expand, simplify and collect all like terms: $$${row[0]}$$.`,
    ),
  ),
  ...exam.map((row, i) =>
    expand(
      `bank-u2-expand-q${String(i + 41).padStart(2, "0")}`,
      "challenge",
      row,
      examPrompt(row[0]),
    ),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-expand-q51",
      difficulty: "foundation",
      stem: "The figure shows a rectangle of length $x+6$ and width $x-6$. Write down its area as a product of two binomials, then expand and simplify.",
      principles: DOS_PRINCIPLES,
      steps: [
        qstep(
          "Write the area as the product of length and width.",
          "A=(x+6)(x-6)",
          "M",
        ),
        qstep(
          "Recognise conjugate brackets: the middle terms cancel.",
          "(x+6)(x-6)=x^2-36",
          "M",
        ),
        qstep("State the simplified difference of two squares.", "x^2-36", "A"),
      ],
      finalAnswer: "$x^2-36$",
    }),
    compoundFigure(
      [
        [0, 0],
        [8, 0],
        [8, 3],
        [0, 3],
      ],
      [
        { at: [4, -0.45], text: "$x+6$" },
        { at: [-0.55, 1.5], text: "$x-6$", offset: [-0.4, 0] },
      ],
      { caption: "Length $x+6$, width $x-6$ (diagram not to scale)." },
    ),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-expand-q52",
      difficulty: "core",
      stem: "The graph shows $y=(x+5)(x-5)$. Write down the $x$-intercepts, then expand $(x+5)(x-5)$ and simplify.",
      principles: DOS_PRINCIPLES,
      steps: [
        qstep(
          "Read the $x$-intercepts from the graph.",
          "x=-5\\ \\text{and}\\ x=5",
          "M",
        ),
        qstep(
          "Expand using the distributive property; the middle terms cancel.",
          "(x+5)(x-5)=x^2-25x+25x-25=x^2-25",
          "M",
        ),
        qstep(
          "State the simplified result as a difference of two squares.",
          "x^2-25",
          "A",
        ),
      ],
      finalAnswer: "$x^2-25$",
    }),
    quadGraph(1, 0, -25, {
      x: [-8, 8],
      y: [-30, 15],
      points: quadIntercepts([-5, 5]),
      label: "$y=(x+5)(x-5)$",
      caption: "The marked points are the $x$-intercepts.",
    }),
  ),
];

export const lesson211: Lesson = {
  id: "bank-u2-expand",
  code: "2-1",
  title: "Expanding Brackets and the Difference of Two Squares",
  goal: "I CAN expand expressions involving brackets, simplify like terms, and identify when the result is a difference of two squares.",
  standards: ["HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Expand",
      definition:
        "Remove brackets by multiplying every term inside by every term outside.",
    },
    {
      term: "Like terms",
      definition:
        "Terms with the same variables raised to the same powers, which can be combined.",
    },
    {
      term: "Conjugate brackets",
      definition:
        "A pair of brackets $(A+B)$ and $(A-B)$ whose expansion gives $A^2-B^2$.",
    },
  ],
  concepts: [
    {
      id: "bank-u2-expand-conjugates",
      title: "Expanding conjugate brackets",
      skill:
        "Expand expressions involving brackets, simplify like terms, and identify when the result is a difference of two squares.",
      lesson: {
        sections: [
          {
            heading: "Key pattern",
            body: "When expanded, $(A+B)(A-B)=A^2-AB+AB-B^2=A^2-B^2$. The middle terms cancel, leaving a difference of two squares.",
            figure: lShapeFigure({
              side: "$A$",
              cut: "$B$",
              caption:
                "Area model: a square of side $A$ with a $B\\times B$ corner removed has area $A^2-B^2$, which rearranges to $(A-B)(A+B)$.",
            }),
          },
          {
            heading: "Worked example",
            body: "$(x+5)(x-5)=x^2-5x+5x-25=x^2-25$, so the middle terms cancel.",
          },
          {
            heading: "Teaching tip",
            body: "Have the learner show all four multiplication steps before simplifying. This distinguishes genuine expansion from memorising the identity.",
          },
        ],
        keyFormulas: [
          { name: "Conjugate expansion", statement: "$(A+B)(A-B)=A^2-B^2$" },
          { name: "Difference of squares", statement: "$A^2-B^2=(A-B)(A+B)$" },
        ],
        workedExample: {
          problem: "Expand and simplify $(2x+3)(2x-3)$.",
          solution:
            "Multiply each term: $4x^2-6x+6x-9$. Collect like terms: $4x^2-9$.",
        },
      },
      questions,
    },
  ],
};
