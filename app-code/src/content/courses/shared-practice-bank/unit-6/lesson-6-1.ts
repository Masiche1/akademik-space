import type { Lesson, MarkStep, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { ftex, mq, qst } from "../quadlib.ts";
import { withFigure } from "../figures.ts";
import { eqQuestion, solveEquation } from "./alg6.ts";

/* ---------- Set data (document: Algebra — Solving One-Step Equations) ---------- */

type Diff = "foundation" | "core" | "challenge";
const S = (diff: Diff, eqs: string[]) => ({ diff, eqs });

const SETS = [
  S("foundation", [
    "x+3=8",
    "a+5=12",
    "y+7=15",
    "m+9=20",
    "p+4=17",
    "x+12=25",
    "b+8=19",
    "n+15=30",
    "k+3=14",
    "t+25=41",
  ]),
  S("foundation", [
    "x-3=7",
    "a-5=9",
    "y-8=12",
    "m-6=15",
    "p-9=11",
    "x-14=20",
    "b-12=18",
    "n-17=23",
    "k-25=10",
    "t-30=45",
  ]),
  S("foundation", [
    "2x=10",
    "3a=21",
    "4y=32",
    "5m=45",
    "6p=54",
    "7x=63",
    "8b=72",
    "9n=81",
    "12k=96",
    "15t=120",
  ]),
  S("core", [
    "x/2=5",
    "a/3=7",
    "y/4=6",
    "m/5=9",
    "p/6=8",
    "x/7=11",
    "b/8=12",
    "n/9=10",
    "k/12=7",
    "t/15=6",
  ]),
  S("core", [
    "x+5=2",
    "a-7=-3",
    "y+9=-4",
    "m-6=-12",
    "-3p=15",
    "-4x=20",
    "5b=-35",
    "-6n=-42",
    "x/(-3)=4",
    "t/5=-8",
  ]),
  S("core", [
    "x/2=7",
    "a/3=5",
    "y/4=3/2",
    "m/5=2/5",
    "2p/3=8",
    "3x/4=9",
    "5a/2=15",
    "7y/3=14",
    "x/4=5/8",
    "3t/5=9/2",
  ]),
  S("core", [
    "x+2.5=7",
    "a-1.8=3.2",
    "y+4.6=10",
    "m-3.5=2.5",
    "2x=7.6",
    "3a=9.9",
    "0.5y=4",
    "1.5m=12",
    "0.2p=3.4",
    "2.5t=15",
  ]),
  S("challenge", [
    "x+14=29",
    "a-18=7",
    "5y=65",
    "m/8=9",
    "-7p=56",
    "b+(-9)=4",
    "3x/5=12",
    "0.4n=6",
    "k/(-6)=-7",
    "-2t/3=10",
  ]),
  S("challenge", [
    "2(x+3)=14",
    "3(a-2)=18",
    "4(y+1)=20",
    "5(m-3)=25",
    "2(3p)=24",
    "3(2x)=-18",
    "(x+4)/2=6",
    "(a-5)/3=4",
    "(2y+1)/5=3",
    "(3m-2)/4=7",
  ]),
];

const WORDS: { story: string; eq: string }[] = [
  { story: "A number increased by 8 gives 19. Find the number.", eq: "x+8=19" },
  {
    story:
      "When 12 is subtracted from a number, the result is 25. Find the number.",
    eq: "x-12=25",
  },
  { story: "Three times a number is 36. Find the number.", eq: "3x=36" },
  { story: "A number divided by 5 gives 9. Find the number.", eq: "x/5=9" },
  { story: "A number decreased by 17 gives 8. Find the number.", eq: "x-17=8" },
  {
    story:
      "Twice the number of books on a shelf is 48. How many books are there?",
    eq: "2x=48",
  },
  {
    story:
      "A rope is divided into 6 equal pieces. Each piece is 4 metres long. Find the original length.",
    eq: "x/6=4",
  },
  {
    story:
      "A person shares Ksh 1,200 equally among 4 children. How much does each child receive?",
    eq: "4x=1200",
  },
  {
    story:
      "The temperature increases by $7^\\circ\\text{C}$ to reach $12^\\circ\\text{C}$. What was the original temperature?",
    eq: "x+7=12",
  },
  {
    story: "A number multiplied by $-4$ gives 32. Find the number.",
    eq: "-4x=32",
  },
];

function wordQ(i: number, w: { story: string; eq: string }): Question {
  const id = `bank-u6-eq-s10-q${String(i + 1).padStart(2, "0")}`;
  const r = solveEquation(w.eq);
  const form: MarkStep = {
    reasoning: "Form an equation from the information.",
    working: `${r.lhsTex} = ${r.rhsTex}`,
    markCode: "M",
    marks: 1,
  };
  const norm = (s?: string) => (s ?? "").replace(/\s+/g, "");
  const steps: MarkStep[] = [form];
  for (const s of r.steps) {
    if (norm(s.working) !== norm(steps[steps.length - 1].working))
      steps.push(s);
  }
  return mq({
    id,
    difficulty: "core",
    stem: `${w.story} Form an equation and solve.`,
    steps,
    finalAnswer: `${r.varName}=${ftex(r.answer)}`,
    commonErrors: [
      "Writing the equation the wrong way round, e.g. dividing where the story says multiply.",
      "Arithmetic slips when applying the inverse operation.",
    ],
  });
}

function buildEqQuestions(): {
  c1: Question[];
  c2: Question[];
  c3: Question[];
} {
  const c1: Question[] = [];
  const c2: Question[] = [];
  const c3: Question[] = [];
  SETS.forEach((s, si) => {
    const setNo = si + 1;
    const qs = s.eqs.map((eq, qi) =>
      eqQuestion({
        id: `bank-u6-eq-s${setNo}-q${String(qi + 1).padStart(2, "0")}`,
        difficulty: s.diff,
        eq,
      }),
    );
    if (setNo <= 4) c1.push(...qs);
    else if (setNo <= 8) c2.push(...qs);
    else c3.push(...qs);
  });
  c3.push(...WORDS.map((w, i) => wordQ(i, w)));
  return { c1, c2, c3 };
}

const { c1, c2, c3 } = buildEqQuestions();

const eqLesson = {
  sections: [
    {
      heading: "Inverse operations",
      body: "Solving an equation means undoing whatever is done to the variable. Add and subtract are inverse; multiply and divide are inverse. Whatever operation is applied to one side must be applied to the other to keep the equation balanced.",
    },
    {
      heading: "Order of undoing",
      body: "Work outwards: clear brackets first (expand or divide), then deal with the coefficient (multiply or divide), and finally undo addition or subtraction. With fractions or decimals, multiplying both sides to clear them is often quickest.",
    },
    {
      heading: "Check",
      body: "Substitute your answer back into the original equation. Both sides should be equal.",
    },
  ],
  keyFormulas: [
    {
      name: "Balance rule",
      statement: "If $a=b$ then $a+c=b+c$ and $ac=bc$ for any $c\\neq 0$.",
    },
    {
      name: "Inverse pairs",
      statement:
        "Addition $\\leftrightarrow$ subtraction; multiplication $\\leftrightarrow$ division.",
    },
  ],
  workedExample: {
    problem: "Solve $3x+5=20$.",
    solution:
      "Subtract 5 from both sides: $3x=15$. Divide both sides by 3: $x=5$. Check: $3(5)+5=20$.",
    figure: {
      kind: "graph",
      x: [-2, 8],
      y: [-5, 25],
      grid: true,
      axes: true,
      series: [
        {
          kind: "fn",
          fn: { name: "linear", a: 3, b: 5 },
          label: "$y=3x+5$",
        },
        {
          kind: "fn",
          fn: { name: "linear", a: 0, b: 20 },
          label: "$y=20$",
          dashed: true,
        },
      ],
      points: [{ at: [5, 20], label: "$(5,20)$" }],
      caption:
        "The solution $x=5$ is the $x$-coordinate where $y=3x+5$ meets $y=20$.",
    } satisfies DiagramSpecInput,
  },
};

/** Graph of $y=mx+c$ meeting the horizontal line $y=r$ at their intersection. */
const meetLine = (
  m: number,
  c: number,
  r: number,
  xi: number,
  caption: string,
): DiagramSpecInput => {
  const cTex = c === 0 ? "" : c > 0 ? `+${c}` : `${c}`;
  return {
    kind: "graph",
    x: [-8, 8],
    y: [-10, 25],
    grid: true,
    axes: true,
    series: [
      {
        kind: "fn",
        fn: { name: "linear", a: m, b: c },
        label: `$y=${m}x${cTex}$`,
      },
      {
        kind: "fn",
        fn: { name: "linear", a: 0, b: r },
        label: `$y=${r}$`,
        dashed: true,
      },
    ],
    points: [{ at: [xi, r], label: `($${xi},${r}$)` }],
    caption,
  };
};

const figC1: Question[] = [
  withFigure(
    mq({
      id: "bank-u6-eq-fig-q01",
      difficulty: "foundation",
      stem: "The graph shows the lines $y=x+3$ and $y=8$. The solution of $x+3=8$ is the $x$-coordinate of their intersection. Find $x$.",
      steps: [
        qst("Read the intersection point from the graph.", "$(5,8)$", "M"),
        qst("The $x$-coordinate is the solution.", "$x=5$", "A"),
      ],
      finalAnswer: "$x=5$",
      commonErrors: [
        "Reading the $y$-coordinate $8$ as the answer — the solution is the $x$-coordinate.",
      ],
    }),
    meetLine(1, 3, 8, 5, "The lines $y=x+3$ and $y=8$ meet at $(5,8)$."),
  ),
];

const figC2: Question[] = [
  withFigure(
    mq({
      id: "bank-u6-eq-fig-q02",
      difficulty: "core",
      stem: "The graph shows the lines $y=-2x$ and $y=14$. The solution of $-2x=14$ is the $x$-coordinate of their intersection. Find $x$.",
      steps: [
        qst("Read the intersection point from the graph.", "$(-7,14)$", "M"),
        qst("The $x$-coordinate is the solution.", "$x=-7$", "A"),
      ],
      finalAnswer: "$x=-7$",
      commonErrors: [
        "Dropping the negative sign — the intersection lies to the left of the $y$-axis.",
      ],
    }),
    meetLine(-2, 0, 14, -7, "The lines $y=-2x$ and $y=14$ meet at $(-7,14)$."),
  ),
];

const figC3: Question[] = [
  withFigure(
    mq({
      id: "bank-u6-eq-fig-q03",
      difficulty: "core",
      stem: "The diagram shows a rope cut into 6 equal pieces. Each piece is 4 m long. Form an equation for the original length $x$ and solve it.",
      steps: [
        qst(
          "Each of the 6 equal pieces is $\\frac{x}{6}$; set it equal to 4 m.",
          "$\\frac{x}{6}=4$",
          "M",
        ),
        qst("Multiply both sides by 6.", "$x=24$", "A"),
      ],
      finalAnswer: "$x=24$ m",
      commonErrors: [
        "Writing $6x=4$ — the whole rope is 6 times one piece, not the other way round.",
      ],
    }),
    {
      kind: "geometry",
      view: { x: [-0.5, 7.5], y: [-2, 2] },
      grid: false,
      axes: false,
      elements: [
        { t: "segment", from: [0, 0], to: [6, 0] },
        ...[1, 2, 3, 4, 5].map((i) => ({
          t: "segment" as const,
          from: [i, -0.25] as [number, number],
          to: [i, 0.25] as [number, number],
        })),
        {
          t: "label",
          at: [0.5, -0.8],
          text: "$4$ m",
          anchor: "middle",
        },
        {
          t: "label",
          at: [5.5, -0.8],
          text: "$4$ m",
          anchor: "middle",
        },
        {
          t: "label",
          at: [3, 1],
          text: "6 equal pieces",
          anchor: "middle",
        },
      ],
      caption: "A rope of original length $x$ cut into 6 equal pieces.",
    } satisfies DiagramSpecInput,
  ),
];

c1.push(...figC1);
c2.push(...figC2);
c3.push(...figC3);

export const lesson61: Lesson = {
  id: "bank-u6-one-step-equations",
  code: "6-1",
  title: "Solving One-Step Equations",
  goal: "I CAN solve one-step linear equations using inverse operations, including negatives, fractions, decimals and brackets.",
  standards: ["HSA-REI.B.3", "HSA-CED.A.1"],
  vocabulary: [
    {
      term: "Inverse operation",
      definition:
        "The operation that undoes another: addition undoes subtraction and vice versa; multiplication undoes division and vice versa.",
    },
    {
      term: "Equation",
      definition:
        "A statement that two expressions are equal; solving it means finding the value(s) of the variable that make it true.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-eq-core",
      title: "One-step equations with +, −, ×, ÷",
      skill:
        "Apply a single inverse operation to both sides to isolate the variable.",
      lesson: eqLesson,
      questions: c1,
    },
    {
      id: "bank-u6-eq-extended",
      title: "Negative numbers, fractions and decimals",
      skill:
        "Solve equations containing negative coefficients, fractional coefficients and decimal values.",
      lesson: eqLesson,
      questions: c2,
    },
    {
      id: "bank-u6-eq-brackets-word",
      title: "Equations with brackets and word problems",
      skill:
        "Expand or divide through brackets first, then finish with inverse operations; translate word problems into equations before solving.",
      lesson: eqLesson,
      questions: c3,
    },
  ],
};
