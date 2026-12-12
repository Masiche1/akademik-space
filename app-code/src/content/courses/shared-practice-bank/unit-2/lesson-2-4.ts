import type { Lesson, Question } from "../../../types.ts";
import {
  compoundFigure,
  quadGraph,
  quadIntercepts,
  withFigure,
} from "../figures.ts";
import {
  mkQuestion,
  qstep,
  quadExpr,
  solveFactorQuestion,
  formulaQuestion,
  type QuadSpec,
} from "./quadratics.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "property",
    name: "Zero-product property",
    statement:
      "If $AB=0$ then $A=0$ or $B=0$; use this after factorising a quadratic equation.",
  },
  {
    kind: "formula",
    name: "Quadratic formula",
    statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
  },
];

function solve(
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
    expr: quadExpr(a, b, c),
    a,
    b,
    c,
    prompt,
    rearrange,
  };
  const q = solveFactorQuestion(spec);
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
    expr: quadExpr(a, b, c),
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

function word(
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
        "Translate the information into a quadratic equation.",
        working,
        "M",
      ),
      qstep("Solve and interpret the result in context.", answer, "A"),
    ],
    finalAnswer: `$${answer}$`,
    examinerNote: note,
  });
}

const sets: [number, number, number][][] = [
  [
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
  ],
  [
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
  ],
  [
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
  ],
  [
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
  ],
  [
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
  ],
  [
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
  ],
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
const brackets: {
  a: number;
  b: number;
  c: number;
  prompt: string;
  rearrange: string;
}[] = [
  {
    a: 1,
    b: 7,
    c: -18,
    prompt: "Solve: $$ (x+2)(x+5)=28 $$.",
    rearrange: "(x+2)(x+5)=28 \\Rightarrow x^2+7x-18=0",
  },
  {
    a: 1,
    b: 4,
    c: -21,
    prompt: "Solve: $$ (x-2)(x+6)=9 $$.",
    rearrange: "(x-2)(x+6)=9 \\Rightarrow x^2+4x-21=0",
  },
  {
    a: 2,
    b: 5,
    c: -12,
    prompt: "Solve: $$ (2x-1)(x+3)=9 $$.",
    rearrange: "(2x-1)(x+3)=9 \\Rightarrow 2x^2+5x-12=0",
  },
  {
    a: 3,
    b: 10,
    c: -8,
    prompt: "Solve: $$ (3x-2)(x+4)=0 $$.",
    rearrange: "Already factorised: $3x^2+10x-8=0$",
  },
  {
    a: 4,
    b: -12,
    c: -16,
    prompt: "Solve: $$ (2x-3)^2=25 $$.",
    rearrange: "(2x-3)^2=25 \\Rightarrow 4x^2-12x-16=0",
  },
  {
    a: 1,
    b: 10,
    c: -24,
    prompt: "Solve: $$ (x+5)^2=49 $$.",
    rearrange: "(x+5)^2=49 \\Rightarrow x^2+10x-24=0",
  },
  {
    a: 9,
    b: 12,
    c: -12,
    prompt: "Solve: $$ (3x+2)^2=16 $$.",
    rearrange: "(3x+2)^2=16 \\Rightarrow 9x^2+12x-12=0",
  },
  {
    a: 4,
    b: 0,
    c: -49,
    prompt: "Solve: $$ (2x+3)(2x-3)=40 $$.",
    rearrange: "(2x+3)(2x-3)=40 \\Rightarrow 4x^2-49=0",
  },
  {
    a: 8,
    b: 4,
    c: 0,
    prompt: "Solve: $$ (x+4)^2-(x-2)^2=24 $$.",
    rearrange:
      "(x+4)^2-(x-2)^2=24 \\Rightarrow 8x^2+4x=24 \\Rightarrow 8x^2+4x-24=0",
  },
  {
    a: 8,
    b: 4,
    c: 0,
    prompt: "Solve: $$ (3x+1)^2-(x+1)^2=0 $$.",
    rearrange: "(3x+1)^2-(x+1)^2=0 \\Rightarrow 8x^2+4x=0",
  },
];
const exam: {
  a: number;
  b: number;
  c: number;
  prompt: string;
  rearrange: string;
}[] = [
  {
    a: 6,
    b: 13,
    c: 6,
    prompt: "Solve: $$ 6x^2+13x+6=0 $$.",
    rearrange: "Already in standard form.",
  },
  {
    a: 8,
    b: -2,
    c: -3,
    prompt: "Solve: $$ 8x^2-2x-3=0 $$.",
    rearrange: "Already in standard form.",
  },
  {
    a: 10,
    b: 17,
    c: 3,
    prompt: "Solve: $$ 10x^2+17x+3=0 $$.",
    rearrange: "Already in standard form.",
  },
  {
    a: 12,
    b: -11,
    c: -5,
    prompt: "Solve: $$ 12x^2-11x-5=0 $$.",
    rearrange: "Already in standard form.",
  },
  {
    a: 15,
    b: 2,
    c: -8,
    prompt: "Solve: $$ 15x^2+2x-8=0 $$.",
    rearrange: "Already in standard form.",
  },
  {
    a: 12,
    b: 11,
    c: -5,
    prompt: "Solve: $$ 12x^2+11x-5=0 $$.",
    rearrange: "Already in standard form.",
  },
];

const questions: Question[] = [
  ...sets.flatMap((set, si) =>
    set.map(([a, b, c], i) =>
      solve(
        `bank-u2-solve-factor-q${String(si * 10 + i + 1).padStart(2, "0")}`,
        si < 2 ? "foundation" : "core",
        a,
        b,
        c,
      ),
    ),
  ),
  ...special.map(([a, b, c], i) =>
    solve(
      `bank-u2-solve-factor-q${String(i + 61).padStart(2, "0")}`,
      "challenge",
      a,
      b,
      c,
    ),
  ),
  ...brackets.slice(0, 8).map((r, i) => {
    const spec: QuadSpec = {
      id: `bank-u2-solve-factor-q${String(i + 71).padStart(2, "0")}`,
      difficulty: "core" as const,
      expr: quadExpr(r.a, r.b, r.c),
      a: r.a,
      b: r.b,
      c: r.c,
      prompt: r.prompt,
      rearrange: r.rearrange,
    };
    const q = solveFactorQuestion(spec);
    q.markscheme.principles = PRINCIPLES;
    return q;
  }),
  ...brackets.slice(8).map((r, i) => {
    if (i === 0)
      return word(
        "bank-u2-solve-factor-q79",
        "challenge",
        "Solve: $$ (x+4)^2-(x-2)^2=24 $$.",
        "$(x+4)^2-(x-2)^2=[(x+4)-(x-2)][(x+4)+(x-2)]=6(2x+2)=12x+12$, so $12x+12=24$.",
        "$x=1$",
        "The equation is linear after expanding the difference of squares.",
      );
    return word(
      "bank-u2-solve-factor-q80",
      "challenge",
      "Solve: $$ (3x+1)^2-(x+1)^2=0 $$.",
      "$(3x+1)^2-(x+1)^2=[(3x+1)-(x+1)][(3x+1)+(x+1)]=(2x)(4x+2)=4x(2x+1)=0$.",
      "$x=0$ or $x=-\\frac{1}{2}$",
      "Use the zero-product property.",
    );
  }),
  ...exam.slice(0, 6).map((r, i) => {
    const spec: QuadSpec = {
      id: `bank-u2-solve-factor-q${String(i + 81).padStart(2, "0")}`,
      difficulty: "challenge" as const,
      expr: quadExpr(r.a, r.b, r.c),
      a: r.a,
      b: r.b,
      c: r.c,
      prompt: r.prompt,
      rearrange: r.rearrange,
    };
    const q = solveFactorQuestion(spec);
    q.markscheme.principles = PRINCIPLES;
    return q;
  }),
  formula(
    "bank-u2-solve-factor-q87",
    "challenge",
    2,
    2,
    -3,
    "Solve: $$ 2x^2+7x+3=5x+6 $$.",
    "2x^2+7x+3=5x+6 \\Rightarrow 2x^2+2x-3=0",
  ),
  formula(
    "bank-u2-solve-factor-q88",
    "challenge",
    1,
    -5,
    -8,
    "Solve: $$ 3x^2-5x=2x^2+8 $$.",
    "3x^2-5x=2x^2+8 \\Rightarrow x^2-5x-8=0",
  ),
  solve(
    "bank-u2-solve-factor-q89",
    "challenge",
    4,
    -12,
    9,
    "Solve: $$ 4x^2-12x+9=0 $$.",
    "Already in standard form.",
  ),
  solve(
    "bank-u2-solve-factor-q90",
    "challenge",
    9,
    -24,
    16,
    "Solve: $$ 9x^2-24x+16=0 $$.",
    "Already in standard form.",
  ),
  word(
    "bank-u2-solve-factor-q91",
    "challenge",
    "The product of two consecutive positive integers is 72. Find the integers.",
    "$n(n+1)=72 \\Rightarrow n^2+n-72=0 \\Rightarrow (n-8)(n+9)=0$; take the positive root $n=8$.",
    "The integers are $8$ and $9$",
    "Reject $n=-9$.",
  ),
  word(
    "bank-u2-solve-factor-q92",
    "challenge",
    "A rectangle's length is 3 more than its width and its area is 40 cm². Find the dimensions.",
    "$w(w+3)=40 \\Rightarrow w^2+3w-40=0 \\Rightarrow (w+8)(w-5)=0$; take $w=5$.",
    "Width $5$ cm, length $8$ cm",
    "Reject the negative width.",
  ),
  word(
    "bank-u2-solve-factor-q93",
    "challenge",
    "The product of two consecutive positive even integers is 168. Find the integers.",
    "Let the integers be $2n$ and $2n+2$: $4n(n+1)=168 \\Rightarrow n^2+n-42=0 \\Rightarrow (n-6)(n+7)=0$; take $n=6$.",
    "The integers are $12$ and $14$",
    "Reject the negative root.",
  ),
  word(
    "bank-u2-solve-factor-q94",
    "challenge",
    "The square of a number exceeds five times the number by 14. Find the possible values of the number.",
    "$x^2=5x+14 \\Rightarrow x^2-5x-14=0 \\Rightarrow (x-7)(x+2)=0$.",
    "$x=7$ or $x=-2$",
    "Both values satisfy the original statement.",
  ),
  word(
    "bank-u2-solve-factor-q95",
    "challenge",
    "A rectangle has length $x+5$ and width $x-2$, and its area is 36 cm². Find the possible values of $x$ for which the dimensions are valid.",
    "$(x+5)(x-2)=36 \\Rightarrow x^2+3x-46=0$; use the quadratic formula.",
    "$x=\\frac{-3\\pm\\sqrt{193}}{2}$; only the positive root gives positive width and length",
    "Check $x-2>0$ and interpret the exact value.",
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-solve-factor-q96",
      difficulty: "core",
      stem: "The graph shows $y=x^2-10x+24$ with its $x$-intercepts marked. Use the graph to solve $x^2-10x+24=0$.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Read the $x$-intercepts of the graph; they are the solutions.",
          "x=4\\ \\text{and}\\ x=6",
          "M",
        ),
        qstep("Confirm by factorising.", "x^2-10x+24=(x-4)(x-6)=0", "M"),
        qstep("State both solutions.", "x=4\\ \\text{or}\\ x=6", "A"),
      ],
      finalAnswer: "$x=4$ or $x=6$",
    }),
    quadGraph(1, -10, 24, {
      x: [-1, 11],
      y: [-15, 20],
      points: quadIntercepts([4, 6]),
      label: "$y=x^2-10x+24$",
      caption: "The marked points are the $x$-intercepts.",
    }),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-solve-factor-q97",
      difficulty: "challenge",
      stem: "The figure shows a rectangle of length $x+7$ and width $x-1$. Its area is 48 cm². Find $x$, given that both dimensions are positive.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Form the area equation and rearrange to standard form.",
          "(x+7)(x-1)=48 \\Rightarrow x^2+6x-7=48 \\Rightarrow x^2+6x-55=0",
          "M",
        ),
        qstep(
          "Factorise and apply the zero-product property.",
          "(x+11)(x-5)=0 \\Rightarrow x=-11\\ \\text{or}\\ x=5",
          "M",
        ),
        qstep(
          "Reject $x=-11$ since $x-1$ must be positive; state $x$ and check.",
          "x=5\\ \\text{(dimensions }12\\times4=48\\text{)}",
          "A",
        ),
      ],
      finalAnswer: "$x=5$",
      examinerNote: "Dimensions are $12$ cm by $4$ cm; check $12\\times4=48$.",
    }),
    compoundFigure(
      [
        [0, 0],
        [10, 0],
        [10, 4],
        [0, 4],
      ],
      [
        { at: [5, -0.45], text: "$x+7$" },
        { at: [-0.55, 2], text: "$x-1$", offset: [-0.4, 0] },
      ],
      { caption: "Length $x+7$, width $x-1$ (diagram not to scale)." },
    ),
  ),
];

export const lesson214: Lesson = {
  id: "bank-u2-solving-quadratics-factorisation",
  code: "2-4",
  title: "Solving Quadratic Equations by Factorisation",
  goal: "I CAN solve quadratic equations by rearranging to standard form, factorising, and applying the zero-product property.",
  standards: ["HSA-REI.B.4", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Standard form",
      definition: "$ax^2+bx+c=0$ with all terms on one side.",
    },
    {
      term: "Zero-product property",
      definition: "If a product is zero, at least one factor must be zero.",
    },
    {
      term: "Repeated root",
      definition:
        "A quadratic with a double root, e.g. $(x-3)^2=0$ gives $x=3$ twice.",
    },
  ],
  concepts: [
    {
      id: "bank-u2-solving-quadratics-factorisation",
      title: "Solving by factorisation",
      skill:
        "Rearrange an equation to $ax^2+bx+c=0$, factorise, and solve each linear factor.",
      lesson: {
        sections: [
          {
            heading: "Method",
            body: "Expand brackets, collect all terms on one side, factor out any common factor, factorise the quadratic, set each factor to zero and solve.",
          },
          {
            heading: "Worked example",
            body: "Solve $(2x-3)^2=25$: expand to $4x^2-12x+9=25$, rearrange to $4x^2-12x-16=0$, divide by 4 to get $x^2-3x-4=0$, factorise $(x-4)(x+1)=0$, so $x=4$ or $x=-1$.",
          },
          {
            heading: "Context",
            body: "For word problems, reject solutions that are impossible (negative lengths, negative time, non-integer counts when required).",
          },
        ],
        keyFormulas: [
          {
            name: "Zero-product property",
            statement: "$AB=0 \\Rightarrow A=0$ or $B=0$",
          },
          {
            name: "Quadratic formula",
            statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
          },
        ],
        workedExample: {
          problem: "Solve $(x+5)^2=49$.",
          solution:
            "Expand: $x^2+10x+25=49$, so $x^2+10x-24=0$, factorise $(x+12)(x-2)=0$, giving $x=-12$ or $x=2$.",
          figure: quadGraph(1, 10, -24, {
            x: [-15, 5],
            y: [-45, 30],
            points: quadIntercepts([-12, 2]),
            label: "$y=(x+5)^2-49$",
            caption:
              "The $x$-intercepts of $y=(x+5)^2-49$ are the solutions of $(x+5)^2=49$.",
          }),
        },
      },
      questions,
    },
  ],
};
