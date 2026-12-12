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
  formulaQuestion,
  type QuadSpec,
} from "./quadratics.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "formula",
    name: "Quadratic formula",
    statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
  },
  {
    kind: "property",
    name: "Discriminant",
    statement: "$\\Delta=b^2-4ac$; $\\Delta<0$ means no real roots.",
  },
];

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
        "Form the quadratic equation or expression required.",
        working,
        "M",
      ),
      qstep("Solve and interpret the result in context.", answer, "A"),
    ],
    finalAnswer: `$${answer}$`,
    examinerNote: note,
  });
}

const advanced: {
  a: number;
  b: number;
  c: number;
  prompt: string;
  rearrange?: string;
}[] = [
  {
    a: 3,
    b: -8,
    c: -3,
    prompt: "Solve $3x^2-8x-3=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 5,
    b: -12,
    c: 4,
    prompt: "Solve $5x^2-12x+4=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 7,
    b: -15,
    c: 2,
    prompt: "Solve $7x^2-15x+2=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 9,
    b: -18,
    c: 1,
    prompt: "Solve $9x^2-18x+1=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 11,
    b: -21,
    c: 3,
    prompt: "Solve $11x^2-21x+3=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 13,
    b: -24,
    c: 4,
    prompt: "Solve $13x^2-24x+4=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 4,
    b: 9,
    c: -2,
    prompt: "Solve $4x^2+9x-2=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 6,
    b: 11,
    c: -3,
    prompt: "Solve $6x^2+11x-3=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 8,
    b: 13,
    c: -4,
    prompt: "Solve $8x^2+13x-4=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 10,
    b: 15,
    c: -5,
    prompt: "Solve $10x^2+15x-5=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 12,
    b: 17,
    c: -6,
    prompt: "Solve $12x^2+17x-6=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 2,
    b: 9,
    c: 7,
    prompt: "Solve $2x^2+9x+7=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 3,
    b: 11,
    c: 6,
    prompt: "Solve $3x^2+11x+6=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 4,
    b: 13,
    c: 9,
    prompt: "Solve $4x^2+13x+9=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 5,
    b: 15,
    c: 14,
    prompt: "Solve $5x^2+15x+14=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 6,
    b: 17,
    c: 12,
    prompt: "Solve $6x^2+17x+12=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 7,
    b: 19,
    c: 10,
    prompt: "Solve $7x^2+19x+10=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 8,
    b: 21,
    c: 5,
    prompt: "Solve $8x^2+21x+5=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 9,
    b: 23,
    c: 8,
    prompt: "Solve $9x^2+23x+8=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 10,
    b: 25,
    c: 12,
    prompt: "Solve $10x^2+25x+12=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 2,
    b: 7,
    c: 3,
    prompt: "Solve $2x^2+7x+3=5x+6$ exactly.",
    rearrange: "2x^2+7x+3=5x+6 \\Rightarrow 2x^2+2x-3=0",
  },
  {
    a: 3,
    b: -5,
    c: 0,
    prompt: "Solve $3x^2-5x=2x^2+8$ exactly.",
    rearrange: "3x^2-5x=2x^2+8 \\Rightarrow x^2-5x-8=0",
  },
  {
    a: 4,
    b: -12,
    c: 9,
    prompt: "Solve $4x^2-12x+9=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 9,
    b: -24,
    c: 16,
    prompt: "Solve $9x^2-24x+16=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 5,
    b: -11,
    c: 2,
    prompt: "Solve $5x^2-11x+2=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 7,
    b: -13,
    c: 6,
    prompt: "Solve $7x^2-13x+6=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 8,
    b: -15,
    c: 9,
    prompt: "Solve $8x^2-15x+9=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 9,
    b: -17,
    c: 8,
    prompt: "Solve $9x^2-17x+8=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 10,
    b: -19,
    c: 10,
    prompt: "Solve $10x^2-19x+10=0$ exactly.",
    rearrange: "Already in standard form.",
  },
  {
    a: 11,
    b: -21,
    c: 12,
    prompt: "Solve $11x^2-21x+12=0$ exactly.",
    rearrange: "Already in standard form.",
  },
];

const questions: Question[] = [
  ...advanced.map((r, i) => {
    const spec: QuadSpec = {
      id: `bank-u2-adv-formula-q${String(i + 1).padStart(2, "0")}`,
      difficulty: i < 10 ? "core" : ("challenge" as const),
      expr: `${r.a}x^2${r.b >= 0 ? `+${r.b}x` : `${r.b}x`}${r.c >= 0 ? `+${r.c}` : `${r.c}`}`,
      a: r.a,
      b: r.b,
      c: r.c,
      prompt: r.prompt,
      rearrange: r.rearrange,
    };
    const q = formulaQuestion(spec);
    q.markscheme.principles = PRINCIPLES;
    return q;
  }),
  word(
    "bank-u2-adv-formula-q31",
    "challenge",
    "A ball is projected vertically. Its height $h$ metres after $t$ seconds is $h=-5t^2+20t+1$. When is the ball at a height of 6 m?",
    "$-5t^2+20t+1=6 \\Rightarrow -5t^2+20t-5=0 \\Rightarrow t^2-4t+1=0$; solve by formula.",
    "$t=2\\pm\\sqrt{3}$ s; only the smaller positive value is physically reasonable before reaching maximum",
    "Give exact values and interpret in context.",
  ),
  word(
    "bank-u2-adv-formula-q32",
    "challenge",
    "The product of two numbers is 48 and their sum is 14. Find the numbers.",
    "$x+y=14$, $xy=48$; substitute $y=14-x$ to get $x(14-x)=48$, so $x^2-14x+48=0$.",
    "The numbers are $6$ and $8$",
    "Check by substituting.",
  ),
  word(
    "bank-u2-adv-formula-q33",
    "challenge",
    "A rectangular field has area 120 m². Its length is 4 m more than its width. Find the dimensions.",
    "$w(w+4)=120 \\Rightarrow w^2+4w-120=0 \\Rightarrow (w+12)(w-10)=0$; take $w=10$.",
    "Width $10$ m, length $14$ m",
    "Reject the negative root.",
  ),
  word(
    "bank-u2-adv-formula-q34",
    "challenge",
    "The sum of a number and its reciprocal is $\\frac{10}{3}$. Find the number.",
    "$x+\\frac1x=\\frac{10}{3} \\Rightarrow 3x^2-10x+3=0 \\Rightarrow (3x-1)(x-3)=0$.",
    "$x=3$ or $x=\\frac13$",
    "Both satisfy the original equation.",
  ),
  word(
    "bank-u2-adv-formula-q35",
    "challenge",
    "A car travels 240 km. If it had travelled 10 km/h faster, the journey would have taken 1 hour less. Find its actual speed.",
    "Let speed be $v$ km/h: $\\frac{240}{v}-\\frac{240}{v+10}=1$, leading to a quadratic in $v$.",
    "Solve the resulting quadratic; give the positive speed in km/h",
    "Set up carefully and reject non-physical roots.",
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-adv-formula-q36",
      difficulty: "core",
      stem: "The graph shows $y=2x^2+x-6$ with its $x$-intercepts marked. Write $2x^2+x-6$ in factorised form and hence solve $2x^2+x-6=0$.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Read the $x$-intercepts from the graph; they are the roots.",
          "x=-\\frac32\\ \\text{and}\\ x=2",
          "M",
        ),
        qstep(
          "Write the factorised form with leading coefficient 2.",
          "2x^2+x-6=(2x+3)(x-2)",
          "A",
        ),
        qstep(
          "Apply the zero-product property to solve.",
          "x=-\\frac32\\ \\text{or}\\ x=2",
          "A",
        ),
      ],
      finalAnswer: "$(2x+3)(x-2)$; $x=-\\frac32$ or $x=2$",
    }),
    quadGraph(2, 1, -6, {
      x: [-4, 4],
      y: [-12, 30],
      points: quadIntercepts([-1.5, 2]),
      label: "$y=2x^2+x-6$",
      caption: "The marked points are the $x$-intercepts.",
    }),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-adv-formula-q37",
      difficulty: "challenge",
      stem: "The figure shows a rectangle of length $x+9$ and width $x-2$. Its area is 40 cm². Use the quadratic formula to find $x$, given that both dimensions are positive.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Form the area equation and rearrange to standard form.",
          "(x+9)(x-2)=40 \\Rightarrow x^2+7x-18=40 \\Rightarrow x^2+7x-58=0",
          "M",
        ),
        qstep(
          "This does not factorise over the integers; apply the quadratic formula.",
          "x=\\frac{-7\\pm\\sqrt{49+232}}{2}=\\frac{-7\\pm\\sqrt{281}}{2}",
          "M",
        ),
        qstep(
          "Reject the negative root since $x-2$ must be positive.",
          "x=\\frac{-7+\\sqrt{281}}{2}",
          "A",
        ),
      ],
      finalAnswer: "$x=\\frac{-7+\\sqrt{281}}{2}$",
      examinerNote: "The exact value is approximately $4.88$; check $x-2>0$.",
    }),
    compoundFigure(
      [
        [0, 0],
        [11, 0],
        [11, 4],
        [0, 4],
      ],
      [
        { at: [5.5, -0.45], text: "$x+9$" },
        { at: [-0.55, 2], text: "$x-2$", offset: [-0.4, 0] },
      ],
      { caption: "Length $x+9$, width $x-2$ (diagram not to scale)." },
    ),
  ),
];

export const lesson217: Lesson = {
  id: "bank-u2-quadratic-formula-advanced",
  code: "2-7",
  title: "Quadratic Formula: Advanced and Application",
  goal: "I CAN apply the quadratic formula to harder equations and interpret solutions in context.",
  standards: ["HSA-REI.B.4", "HSA-CED.A.1"],
  vocabulary: [
    {
      term: "Exact solution",
      definition:
        "A solution expressed with surds or fractions rather than a rounded decimal.",
    },
    {
      term: "Physical root",
      definition: "The solution that makes sense in the real-world context.",
    },
    {
      term: "Discriminant",
      definition: "$b^2-4ac$; check its sign before solving.",
    },
  ],
  concepts: [
    {
      id: "bank-u2-quadratic-formula-advanced",
      title: "Advanced quadratic formula",
      skill:
        "Solve non-trivial quadratics exactly and translate word problems into quadratic equations.",
      lesson: {
        sections: [
          {
            heading: "Strategy",
            body: "Rearrange to standard form, identify $a,b,c$, compute the discriminant, substitute into the formula, and simplify exactly. Reject roots that are impossible in context.",
          },
          {
            heading: "Applications",
            body: "For area, motion, or number problems, define variables clearly, form one quadratic equation, solve, and check all conditions.",
          },
          {
            heading: "Exact answers",
            body: "Leave surds unsimplified only if required; rationalise denominators and give both roots unless context restricts them.",
          },
        ],
        keyFormulas: [
          {
            name: "Quadratic formula",
            statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
          },
          { name: "Discriminant", statement: "$\\Delta=b^2-4ac$" },
        ],
        workedExample: {
          problem: "Solve $3x^2-8x-3=0$ exactly.",
          solution:
            "$\\Delta=64+36=100$, so $x=\\frac{8\\pm10}{6}$, giving $x=3$ or $x=-\\frac13$.",
          figure: quadGraph(3, -8, -3, {
            x: [-3, 5],
            y: [-15, 40],
            points: quadIntercepts([3, -1 / 3]),
            label: "$y=3x^2-8x-3$",
            caption:
              "The $x$-intercepts are the exact solutions $x=3$ and $x=-\\frac13$.",
          }),
        },
      },
      questions,
    },
  ],
};
