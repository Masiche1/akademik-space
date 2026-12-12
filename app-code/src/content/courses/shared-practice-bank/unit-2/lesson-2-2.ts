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
  type QuadSpec,
} from "./quadratics.ts";

const DOS_PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "formula",
    name: "Difference of squares",
    statement:
      "$a^2-b^2=(a-b)(a+b)$; for equations, factorise then apply the zero-product property.",
  },
  {
    kind: "property",
    name: "Zero-product property",
    statement:
      "If $AB=0$ then $A=0$ or $B=0$; every quadratic has two solutions counted with multiplicity.",
  },
];

function dos(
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
  q.markscheme.principles = DOS_PRINCIPLES;
  return q;
}

function word(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  stem: string,
  working: string,
  answer: string,
): Question {
  return mkQuestion({
    id,
    difficulty,
    stem,
    principles: DOS_PRINCIPLES,
    steps: [
      qstep("Translate the information into an equation.", working, "M"),
      qstep(
        "Solve the equation and interpret the result in context.",
        answer,
        "A",
      ),
    ],
    finalAnswer: `$${answer}$`,
    examinerNote:
      "Reject solutions that are impossible in the context, such as negative lengths or negative time.",
  });
}

const foundation: [number, number, number][] = [
  [1, 0, -4],
  [1, 0, -9],
  [1, 0, -16],
  [1, 0, -25],
  [1, 0, -36],
  [1, 0, -49],
  [1, 0, -64],
  [1, 0, -81],
  [1, 0, -100],
  [1, 0, -121],
];

const intermediate: [number, number, number][] = [
  [2, 0, -18],
  [3, 0, -48],
  [4, 0, -100],
  [5, 0, -125],
  [6, 0, -150],
  [7, 0, -175],
  [8, 0, -200],
  [9, 0, -225],
  [10, 0, -160],
  [12, 0, -300],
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
    b: 0,
    c: -25,
    prompt: "Solve: $$ (x+2)(x-2)=21 $$.",
    rearrange: "(x+2)(x-2)=21 \\Rightarrow x^2-4=21 \\Rightarrow x^2-25=0",
  },
  {
    a: 1,
    b: 0,
    c: -25,
    prompt: "Solve: $$ (x+3)(x-3)=16 $$.",
    rearrange: "(x+3)(x-3)=16 \\Rightarrow x^2-9=16 \\Rightarrow x^2-25=0",
  },
  {
    a: 1,
    b: 0,
    c: -36,
    prompt: "Solve: $$ (x+5)(x-5)=11 $$.",
    rearrange: "(x+5)(x-5)=11 \\Rightarrow x^2-25=11 \\Rightarrow x^2-36=0",
  },
  {
    a: 4,
    b: 0,
    c: -25,
    prompt: "Solve: $$ (2x+1)(2x-1)=24 $$.",
    rearrange: "(2x+1)(2x-1)=24 \\Rightarrow 4x^2-1=24 \\Rightarrow 4x^2-25=0",
  },
  {
    a: 9,
    b: 0,
    c: -81,
    prompt: "Solve: $$ (3x+2)(3x-2)=77 $$.",
    rearrange: "(3x+2)(3x-2)=77 \\Rightarrow 9x^2-4=77 \\Rightarrow 9x^2-81=0",
  },
  {
    a: 4,
    b: 0,
    c: -49,
    prompt: "Solve: $$ (2x+3)(2x-3)=40 $$.",
    rearrange: "(2x+3)(2x-3)=40 \\Rightarrow 4x^2-9=40 \\Rightarrow 4x^2-49=0",
  },
  {
    a: 16,
    b: 0,
    c: -64,
    prompt: "Solve: $$ (4x+1)(4x-1)=63 $$.",
    rearrange:
      "(4x+1)(4x-1)=63 \\Rightarrow 16x^2-1=63 \\Rightarrow 16x^2-64=0",
  },
  {
    a: 25,
    b: 0,
    c: -25,
    prompt: "Solve: $$ (5x+2)(5x-2)=21 $$.",
    rearrange:
      "(5x+2)(5x-2)=21 \\Rightarrow 25x^2-4=21 \\Rightarrow 25x^2-25=0",
  },
  {
    a: 9,
    b: 0,
    c: -81,
    prompt: "Solve: $$ (3x+4)(3x-4)=65 $$.",
    rearrange: "(3x+4)(3x-4)=65 \\Rightarrow 9x^2-16=65 \\Rightarrow 9x^2-81=0",
  },
  {
    a: 36,
    b: 0,
    c: -144,
    prompt: "Solve: $$ (6x+5)(6x-5)=119 $$.",
    rearrange:
      "(6x+5)(6x-5)=119 \\Rightarrow 36x^2-25=119 \\Rightarrow 36x^2-144=0",
  },
];

const rearranged: {
  a: number;
  b: number;
  c: number;
  prompt: string;
  rearrange: string;
}[] = [
  {
    a: 1,
    b: 0,
    c: -16,
    prompt: "Solve: $$ x^2+9=25 $$.",
    rearrange: "x^2+9=25 \\Rightarrow x^2-16=0",
  },
  {
    a: 4,
    b: 0,
    c: -36,
    prompt: "Solve: $$ 4x^2+9=45 $$.",
    rearrange: "4x^2+9=45 \\Rightarrow 4x^2-36=0",
  },
  {
    a: 9,
    b: 0,
    c: -81,
    prompt: "Solve: $$ 9x^2-16=65 $$.",
    rearrange: "9x^2-16=65 \\Rightarrow 9x^2-81=0",
  },
  {
    a: 25,
    b: 0,
    c: -225,
    prompt: "Solve: $$ 25x^2-49=176 $$.",
    rearrange: "25x^2-49=176 \\Rightarrow 25x^2-225=0",
  },
  {
    a: 16,
    b: 0,
    c: -144,
    prompt: "Solve: $$ 16x^2+25=169 $$.",
    rearrange: "16x^2+25=169 \\Rightarrow 16x^2-144=0",
  },
  {
    a: 3,
    b: 0,
    c: -27,
    prompt: "Solve: $$ 4x^2-9=7x^2-36 $$.",
    rearrange: "4x^2-9=7x^2-36 \\Rightarrow 0=3x^2-27 \\Rightarrow 3x^2-27=0",
  },
  {
    a: 4,
    b: 0,
    c: -36,
    prompt: "Solve: $$ 9x^2-25=5x^2+11 $$.",
    rearrange: "9x^2-25=5x^2+11 \\Rightarrow 4x^2-36=0",
  },
  {
    a: 9,
    b: 0,
    c: -81,
    prompt: "Solve: $$ 16x^2-81=7x^2 $$.",
    rearrange: "16x^2-81=7x^2 \\Rightarrow 9x^2-81=0",
  },
  {
    a: 16,
    b: 0,
    c: -144,
    prompt: "Solve: $$ 25x^2-100=9x^2+44 $$.",
    rearrange: "25x^2-100=9x^2+44 \\Rightarrow 16x^2-144=0",
  },
  {
    a: 16,
    b: 0,
    c: -64,
    prompt: "Solve: $$ 36x^2-49=20x^2+15 $$.",
    rearrange: "36x^2-49=20x^2+15 \\Rightarrow 16x^2-64=0",
  },
];

const challenge: {
  a: number;
  b: number;
  c: number;
  prompt: string;
  rearrange: string;
}[] = [
  {
    a: 1,
    b: 8,
    c: -9,
    prompt: "Solve: $$ (x+4)^2-25=0 $$.",
    rearrange: "(x+4)^2-25=0 \\Rightarrow x^2+8x-9=0",
  },
  {
    a: 1,
    b: -6,
    c: -40,
    prompt: "Solve: $$ (x-3)^2-49=0 $$.",
    rearrange: "(x-3)^2-49=0 \\Rightarrow x^2-6x-40=0",
  },
  {
    a: 4,
    b: 4,
    c: -35,
    prompt: "Solve: $$ (2x+1)^2-36=0 $$.",
    rearrange: "(2x+1)^2-36=0 \\Rightarrow 4x^2+4x-35=0",
  },
  {
    a: 9,
    b: -12,
    c: -60,
    prompt: "Solve: $$ (3x-2)^2-64=0 $$.",
    rearrange: "(3x-2)^2-64=0 \\Rightarrow 9x^2-12x-60=0",
  },
  {
    a: 16,
    b: 40,
    c: -56,
    prompt: "Solve: $$ (4x+5)^2-81=0 $$.",
    rearrange: "(4x+5)^2-81=0 \\Rightarrow 16x^2+40x-56=0",
  },
  {
    a: 3,
    b: 14,
    c: 8,
    prompt: "Solve: $$ (2x+3)^2-(x-1)^2=0 $$.",
    rearrange: "(2x+3)^2-(x-1)^2=0 \\Rightarrow 3x^2+14x+8=0",
  },
  {
    a: 8,
    b: 20,
    c: 12,
    prompt: "Solve: $$ (3x+4)^2-(x+2)^2=0 $$.",
    rearrange: "(3x+4)^2-(x+2)^2=0 \\Rightarrow 8x^2+20x+12=0",
  },
  {
    a: 21,
    b: -22,
    c: -8,
    prompt: "Solve: $$ (5x-1)^2-(2x+3)^2=0 $$.",
    rearrange: "(5x-1)^2-(2x+3)^2=0 \\Rightarrow 21x^2-22x-8=0",
  },
  {
    a: 7,
    b: 68,
    c: 45,
    prompt: "Solve: $$ (4x+7)^2-(3x-2)^2=0 $$.",
    rearrange: "(4x+7)^2-(3x-2)^2=0 \\Rightarrow 7x^2+68x+45=0",
  },
  {
    a: 32,
    b: -64,
    c: 24,
    prompt: "Solve: $$ (6x-5)^2-(2x+1)^2=0 $$.",
    rearrange: "(6x-5)^2-(2x+1)^2=0 \\Rightarrow 32x^2-64x+24=0",
  },
];

const questions: Question[] = [
  ...foundation.map(([a, b, c], i) =>
    dos(
      `bank-u2-dos-eq-q${String(i + 1).padStart(2, "0")}`,
      "foundation",
      a,
      b,
      c,
    ),
  ),
  ...intermediate.map(([a, b, c], i) =>
    dos(`bank-u2-dos-eq-q${String(i + 11).padStart(2, "0")}`, "core", a, b, c),
  ),
  ...brackets.map((r, i) =>
    dos(
      `bank-u2-dos-eq-q${String(i + 21).padStart(2, "0")}`,
      "core",
      r.a,
      r.b,
      r.c,
      r.prompt,
      r.rearrange,
    ),
  ),
  ...rearranged.map((r, i) =>
    dos(
      `bank-u2-dos-eq-q${String(i + 31).padStart(2, "0")}`,
      "challenge",
      r.a,
      r.b,
      r.c,
      r.prompt,
      r.rearrange,
    ),
  ),
  ...challenge.map((r, i) =>
    dos(
      `bank-u2-dos-eq-q${String(i + 41).padStart(2, "0")}`,
      "challenge",
      r.a,
      r.b,
      r.c,
      r.prompt,
      r.rearrange,
    ),
  ),
  word(
    "bank-u2-dos-eq-q51",
    "challenge",
    "The difference between the squares of two consecutive odd integers is 40. Find the integers.",
    "Let the integers be $n$ and $n+2$. Then $(n+2)^2-n^2=40$, so $4n+4=40$ and $n=9$.",
    "The integers are $9$ and $11$ (since $11^2-9^2=40$).",
  ),
  word(
    "bank-u2-dos-eq-q52",
    "challenge",
    "The square of a number exceeds 49 by 72. Find the possible values of the number.",
    "If the number is $x$, then $x^2-49=72$, so $x^2=121$.",
    "$x=11$ or $x=-11$",
  ),
  word(
    "bank-u2-dos-eq-q53",
    "challenge",
    "A rectangle has length $x+5$ and width $x-5$. Its area is 144 cm². Find the possible values of $x$, given that both dimensions are positive.",
    "$(x+5)(x-5)=144$, so $x^2-25=144$ and $x^2=169$, giving $x=\\pm13$. Positivity of $x-5$ requires $x>5$.",
    "$x=13$",
  ),
  word(
    "bank-u2-dos-eq-q54",
    "challenge",
    "Solve: $$ (x+7)^2-(x-7)^2=112 $$.",
    "$(x+7)^2-(x-7)^2=(x^2+14x+49)-(x^2-14x+49)=28x$, so $28x=112$.",
    "$x=4$",
  ),
  word(
    "bank-u2-dos-eq-q55",
    "challenge",
    "Solve: $$ (3x+5)^2-(3x-5)^2=120 $$.",
    "$(3x+5)^2-(3x-5)^2=4(3x)(5)=60x$, so $60x=120$.",
    "$x=2$",
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-dos-eq-q56",
      difficulty: "foundation",
      stem: "The graph shows $y=x^2-49$. Use the graph to solve $x^2-49=0$, giving both solutions.",
      principles: DOS_PRINCIPLES,
      steps: [
        qstep(
          "Read the $x$-intercepts of the graph; they are the solutions of $x^2-49=0$.",
          "x=-7\\ \\text{and}\\ x=7",
        ),
        qstep(
          "Confirm by factorising as a difference of squares.",
          "x^2-49=(x-7)(x+7)=0",
          "M",
        ),
        qstep("State both solutions.", "x=7\\ \\text{or}\\ x=-7", "A"),
      ],
      finalAnswer: "$x=7$ or $x=-7$",
    }),
    quadGraph(1, 0, -49, {
      x: [-10, 10],
      y: [-55, 60],
      points: quadIntercepts([-7, 7]),
      label: "$y=x^2-49$",
      caption: "The $x$-intercepts are the solutions of $x^2-49=0$.",
    }),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-dos-eq-q57",
      difficulty: "core",
      stem: "The figure shows a rectangle of length $x+8$ and width $x-8$. Its area is 36 cm². Use the difference of two squares to find $x$, given that both dimensions are positive.",
      principles: DOS_PRINCIPLES,
      steps: [
        qstep(
          "Write the area equation using conjugate brackets.",
          "(x+8)(x-8)=36 \\Rightarrow x^2-64=36 \\Rightarrow x^2-100=0",
          "M",
        ),
        qstep(
          "Factorise as a difference of squares and apply the zero-product property.",
          "(x-10)(x+10)=0 \\Rightarrow x=\\pm10",
          "M",
        ),
        qstep(
          "Reject $x=-10$ since $x-8$ must be positive; state $x$.",
          "x=10",
          "A",
        ),
      ],
      finalAnswer: "$x=10$",
      examinerNote:
        "The dimensions are $18$ cm and $2$ cm; check $(18)(2)=36$.",
    }),
    compoundFigure(
      [
        [0, 0],
        [9, 0],
        [9, 4],
        [0, 4],
      ],
      [
        { at: [4.5, -0.45], text: "$x+8$" },
        { at: [-0.55, 2], text: "$x-8$", offset: [-0.4, 0] },
      ],
      { caption: "Length $x+8$, width $x-8$ (diagram not to scale)." },
    ),
  ),
];

export const lesson212: Lesson = {
  id: "bank-u2-dos-equations",
  code: "2-2",
  title: "Solving Equations with the Difference of Two Squares",
  goal: "I CAN recognise a difference of two squares in an equation, factorise it, and solve using the zero-product property.",
  standards: ["HSA-SSE.A.2", "HSA-REI.B.4"],
  vocabulary: [
    {
      term: "Zero-product property",
      definition:
        "If a product of factors is zero, at least one factor must be zero.",
    },
    {
      term: "Conjugate factors",
      definition:
        "Factors such as $(x-5)$ and $(x+5)$ produced by the difference-of-squares identity.",
    },
    {
      term: "Rearrange",
      definition:
        "Move all terms to one side so the equation can be factorised.",
    },
  ],
  concepts: [
    {
      id: "bank-u2-dos-equations",
      title: "Difference-of-squares equations",
      skill:
        "Recognise a difference of two squares in an equation, factorise using $a^2-b^2=(a-b)(a+b)$, and solve by the zero-product property.",
      lesson: {
        sections: [
          {
            heading: "Method",
            body: "Expand brackets if necessary, rearrange so the equation equals zero, collect like terms and take out any common factor, factorise using the difference of two squares, then equate each factor to zero.",
          },
          {
            heading: "Worked example",
            body: "Solve $(x+3)(x-3)=16$: expand to $x^2-9=16$, rearrange to $x^2-25=0$, factorise as $(x-5)(x+5)=0$, so $x=5$ or $x=-5$.",
            figure: quadGraph(1, 0, -25, {
              x: [-8, 8],
              y: [-30, 15],
              points: quadIntercepts([-5, 5]),
              label: "$y=x^2-25$",
              caption:
                "After rearranging, $x^2-25=0$; the $x$-intercepts give the solutions $x=\\pm5$.",
            }),
          },
          {
            heading: "Important",
            body: "$x^2=25$ gives two solutions, $x=5$ and $x=-5$, not just $x=5$. Always check solutions in the original equation and reject impossible context values.",
          },
        ],
        keyFormulas: [
          { name: "Difference of squares", statement: "$a^2-b^2=(a-b)(a+b)$" },
          {
            name: "Zero-product property",
            statement: "$AB=0 \\Rightarrow A=0$ or $B=0$",
          },
        ],
        workedExample: {
          problem: "Solve $(2x+3)^2-(x+1)^2=0$.",
          solution:
            "Treat as a difference of squares: $[(2x+3)-(x+1)][(2x+3)+(x+1)]=(x+2)(3x+4)=0$, so $x=-2$ or $x=-\\frac{4}{3}$.",
        },
      },
      questions,
    },
  ],
};
