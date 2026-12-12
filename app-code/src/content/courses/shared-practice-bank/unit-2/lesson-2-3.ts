import type { Lesson, Question } from "../../../types.ts";
import {
  quadGraph,
  quadIntercepts,
  tableFigure,
  valuesTable,
  withFigure,
} from "../figures.ts";
import {
  mkQuestion,
  qstep,
  quadExpr,
  factoriseQuestion,
  type QuadSpec,
} from "./quadratics.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "formula",
    name: "Factorisation",
    statement:
      "Rewrite $ax^2+bx+c$ as a product of linear factors, taking out any common factor first; use the zero-product property when solving.",
  },
  {
    kind: "property",
    name: "Zero-product property",
    statement:
      "If $AB=0$ then $A=0$ or $B=0$; every quadratic has two solutions counted with multiplicity.",
  },
];

function fac(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  a: number,
  b: number,
  c: number,
  prompt?: string,
): Question {
  const spec: QuadSpec = {
    id,
    difficulty,
    expr: quadExpr(a, b, c),
    a,
    b,
    c,
    prompt,
  };
  const q = factoriseQuestion(spec);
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
        "Rewrite the expression or equation in a form that reveals a product.",
        working,
        "M",
      ),
      qstep(
        "Give the factorised form or solve using the zero-product property.",
        answer,
        "A",
      ),
    ],
    finalAnswer: `$${answer}$`,
    examinerNote: note,
  });
}

const set1: [number, number, number][] = [
  [1, 5, 6],
  [1, 7, 10],
  [1, 8, 15],
  [1, 9, 20],
  [1, 6, 8],
  [1, 10, 21],
  [1, 11, 24],
  [1, 12, 35],
  [1, 13, 40],
  [1, 14, 45],
];
const set2: [number, number, number][] = [
  [1, -5, 6],
  [1, -7, 10],
  [1, -8, 15],
  [1, -9, 20],
  [1, -6, 8],
  [1, -10, 21],
  [1, -11, 24],
  [1, -12, 35],
  [1, -13, 40],
  [1, -14, 45],
];
const set3: [number, number, number][] = [
  [1, 3, -10],
  [1, 5, -14],
  [1, 2, -15],
  [1, 7, -18],
  [1, 4, -21],
  [1, -3, -10],
  [1, -5, -14],
  [1, -2, -15],
  [1, -7, -18],
  [1, -4, -21],
];
const set4: [number, number, number][] = [
  [2, 7, 3],
  [2, 9, 10],
  [3, 10, 8],
  [3, 11, 6],
  [4, 12, 9],
  [2, -7, 3],
  [2, -9, 10],
  [3, -10, 8],
  [3, -11, 6],
  [4, -12, 9],
];
const set5: [number, number, number][] = [
  [2, 5, -3],
  [2, -5, -3],
  [3, 7, -6],
  [3, -7, -6],
  [4, 4, -15],
  [4, -4, -15],
  [5, 13, 6],
  [5, -13, 6],
  [6, 11, 3],
  [6, -11, 3],
];
const set6: [number, number, number][] = [
  [2, 5, 2],
  [3, 8, 4],
  [4, 11, 6],
  [6, 13, 6],
  [6, 7, -3],
  [8, -2, -3],
  [10, 17, 3],
  [12, -11, -5],
  [15, 2, -8],
  [12, 11, -5],
];
const special: [number, number, number][] = [
  [1, 0, -25],
  [4, 0, -49],
  [9, 0, -16],
  [1, 10, 25],
  [1, -12, 36],
  [4, 12, 9],
  [9, -24, 16],
  [25, -40, 16],
];
const hcf: [number, number, number][] = [
  [2, 10, 12],
  [3, -15, 18],
  [4, 20, 24],
  [6, -18, -24],
  [5, 25, 30],
  [3, 12, 12],
  [8, -24, 16],
  [12, 36, 24],
  [10, -50, 60],
  [15, 30, -45],
];

const questions: Question[] = [
  ...set1.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 1).padStart(2, "0")}`,
      "foundation",
      a,
      b,
      c,
    ),
  ),
  ...set2.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 11).padStart(2, "0")}`,
      "foundation",
      a,
      b,
      c,
    ),
  ),
  ...set3.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 21).padStart(2, "0")}`,
      "core",
      a,
      b,
      c,
    ),
  ),
  ...set4.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 31).padStart(2, "0")}`,
      "core",
      a,
      b,
      c,
    ),
  ),
  ...set5.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 41).padStart(2, "0")}`,
      "core",
      a,
      b,
      c,
    ),
  ),
  ...set6.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 51).padStart(2, "0")}`,
      "challenge",
      a,
      b,
      c,
    ),
  ),
  ...special.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 61).padStart(2, "0")}`,
      "challenge",
      a,
      b,
      c,
    ),
  ),
  open(
    "bank-u2-factorise-q69",
    "challenge",
    "Factorise: $$ 16x^2-81y^2 $$.",
    "$16x^2-81y^2=(4x)^2-(9y)^2=(4x-9y)(4x+9y)$.",
    "$(4x-9y)(4x+9y)$",
    "Two-variable difference of squares.",
  ),
  open(
    "bank-u2-factorise-q70",
    "challenge",
    "Factorise: $$ a^4-16 $$.",
    "$a^4-16=(a^2)^2-4^2=(a^2-4)(a^2+4)=(a-2)(a+2)(a^2+4)$.",
    "$(a-2)(a+2)(a^2+4)$",
    "Factorise completely; $a^2+4$ has no real linear factors.",
  ),
  ...hcf.map(([a, b, c], i) =>
    fac(
      `bank-u2-factorise-q${String(i + 71).padStart(2, "0")}`,
      "challenge",
      a,
      b,
      c,
      "Factorise fully: $$ " + quadExpr(a, b, c) + " $$.",
    ),
  ),
  open(
    "bank-u2-factorise-q81",
    "challenge",
    "A rectangle has area $x^2+9x+20$ square units, with integer side lengths. Factorise the expression to find the length and width.",
    "$x^2+9x+20=(x+4)(x+5)$, so the dimensions are $x+4$ and $x+5$.",
    "Length $x+5$ units, width $x+4$ units",
    "Take out the common factor first when needed.",
  ),
  open(
    "bank-u2-factorise-q82",
    "challenge",
    "The product of two consecutive positive integers is 72. Set up and factorise a quadratic equation.",
    "$n(n+1)=72 \\Rightarrow n^2+n-72=0 \\Rightarrow (n-8)(n+9)=0$.",
    "$n=8$, so the integers are $8$ and $9$",
    "Reject $n=-9$ because lengths/counts are positive.",
  ),
  open(
    "bank-u2-factorise-q83",
    "challenge",
    "One factor of $x^2+kx+24$ is $(x+4)$. Find the other factor and hence the value of $k$.",
    "$24=4\\times6$, so $x^2+kx+24=(x+4)(x+6)=x^2+10x+24$.",
    "Other factor $(x+6)$; $k=10$",
    "Use the product of roots to identify the second factor.",
  ),
  fac(
    "bank-u2-factorise-q84",
    "challenge",
    2,
    7,
    3,
    "Factorise $2x^2+7x+3$ and hence solve $2x^2+7x+3=0$.",
  ),
  open(
    "bank-u2-factorise-q85",
    "challenge",
    "A rectangular garden has area $2x^2+7x+3$ m² and integer side lengths. Factorise the expression to find possible dimensions.",
    "$2x^2+7x+3=(2x+1)(x+3)$, so the dimensions are $2x+1$ m and $x+3$ m.",
    "Dimensions $2x+1$ m and $x+3$ m",
    "Check that both expressions are positive for valid $x$.",
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-factorise-q86",
      difficulty: "foundation",
      stem: "The graph shows $y=x^2+9x+20$ with its $x$-intercepts marked. Write $x^2+9x+20$ in factorised form.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Read the $x$-intercepts from the graph; they are the roots.",
          "x=-4\\ \\text{and}\\ x=-5",
          "M",
        ),
        qstep(
          "Each intercept gives a linear factor.",
          "x^2+9x+20=(x+4)(x+5)",
          "A",
        ),
        qstep("Check by expanding.", "(x+4)(x+5)=x^2+9x+20", "R"),
      ],
      finalAnswer: "$(x+4)(x+5)$",
    }),
    quadGraph(1, 9, 20, {
      x: [-9, 3],
      y: [-6, 20],
      points: quadIntercepts([-5, -4]),
      label: "$y=x^2+9x+20$",
      caption: "The marked points are the $x$-intercepts.",
    }),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-factorise-q87",
      difficulty: "core",
      stem: "The table shows selected values of $f(x)=x^2-7x+12$. Use the zeros in the table to write $f(x)$ in factorised form.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Find the zeros of $f$ from the table.",
          "f(3)=0\\ \\text{and}\\ f(4)=0",
          "M",
        ),
        qstep("Each zero gives a linear factor.", "x^2-7x+12=(x-3)(x-4)", "A"),
        qstep("Check by expanding.", "(x-3)(x-4)=x^2-7x+12", "R"),
      ],
      finalAnswer: "$(x-3)(x-4)$",
    }),
    valuesTable("f(x)", [1, 2, 3, 4, 5], [6, 2, 0, 0, 2], {
      title: "Values of $f(x)=x^2-7x+12$",
    }),
  ),
];

export const lesson213: Lesson = {
  id: "bank-u2-factorising-quadratics",
  code: "2-3",
  title: "Factorising Quadratic Expressions",
  goal: "I CAN factorise quadratic expressions, including those with a common factor, by inspection and grouping.",
  standards: ["HSA-SSE.B.3", "HSA-REI.B.4"],
  vocabulary: [
    {
      term: "Quadratic expression",
      definition:
        "A polynomial of degree two, usually written $ax^2+bx+c$ with $a\\neq0$.",
    },
    {
      term: "Factor pair",
      definition:
        "Two numbers whose product is the constant term and whose sum gives the middle coefficient.",
    },
    {
      term: "Grouping",
      definition:
        "Splitting the middle term so the expression can be factorised by grouping pairs of terms.",
    },
  ],
  concepts: [
    {
      id: "bank-u2-factorising-quadratics",
      title: "Factorising quadratics",
      skill:
        "Factorise $ax^2+bx+c$ by finding factor pairs or grouping, and take out any common factor first.",
      lesson: {
        sections: [
          {
            heading: "Method",
            body: "First take out any common factor. For $x^2+bx+c$, find two numbers that multiply to $c$ and add to $b$. For $ax^2+bx+c$ with $a>1$, use the factor-pair/grid method or split the middle term and group.",
          },
          {
            heading: "Worked example",
            body: "Factorise $6x^2+7x-3$: split as $6x^2+9x-2x-3=3x(2x+3)-(2x+3)=(2x+3)(3x-1)$. Check by expanding.",
          },
          {
            heading: "Special cases",
            body: "Recognise $a^2-b^2=(a-b)(a+b)$ and perfect squares $(a\\pm b)^2=a^2\\pm2ab+b^2$; factorise completely so no factor can be broken down further.",
          },
        ],
        keyFormulas: [
          {
            name: "Quadratic factorisation",
            statement:
              "$ax^2+bx+c=(px+q)(rx+s)$ where $pr=a$, $qs=c$, and $ps+qr=b$",
          },
          {
            name: "Special identities",
            statement:
              "$a^2-b^2=(a-b)(a+b)$; $(a+b)^2=a^2+2ab+b^2$; $(a-b)^2=a^2-2ab+b^2$",
          },
        ],
        workedExample: {
          problem: "Factorise $12x^2+11x-5$.",
          solution:
            "Try factor pairs of 12 and -5: $12=4\\times3$, $-5=5\\times(-1)$, and $4(-1)+3(5)=11$, so $12x^2+11x-5=(4x+5)(3x-1)$.",
          figure: tableFigure(
            [
              {
                title: "Factor pairs of $12$",
                columns: ["$p$", "$r$", "$pr$"],
                rows: [
                  ["$1$", "$12$", "$12$"],
                  ["$2$", "$6$", "$12$"],
                  ["$3$", "$4$", "$12$"],
                  ["$4$", "$3$", "$12$"],
                  ["$6$", "$2$", "$12$"],
                  ["$12$", "$1$", "$12$"],
                ],
              },
              {
                title: "Factor pairs of $-5$",
                columns: ["$q$", "$s$", "$qs$"],
                rows: [
                  ["$1$", "$-5$", "$-5$"],
                  ["$5$", "$-1$", "$-5$"],
                  ["$-1$", "$5$", "$-5$"],
                  ["$-5$", "$1$", "$-5$"],
                ],
              },
            ],
            "Look for $ps+qr=11$: with $(p,r)=(4,3)$ and $(q,s)=(5,-1)$, $4(-1)+3(5)=-4+15=11$.",
          ),
        },
      },
      questions,
    },
  ],
};
