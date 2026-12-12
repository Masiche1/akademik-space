import type { Lesson, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { withFigure } from "../figures.ts";
import { ftex, type Frac } from "../quadlib.ts";
import {
  elimQuestion,
  modelQuestion,
  natureQuestion,
  rawSysStem,
} from "./syslib.ts";
import { openQuestion } from "../unit-6/alg6.ts";
import { RAW, type RawItem } from "./rawdata.ts";

/* ---------- helpers ---------- */

const strandItems = (set: number): RawItem[] =>
  RAW.elim.find((s) => s.num === set)?.items ?? [];

const eqItems = (set: number): RawItem[] =>
  strandItems(set).filter((i) => i.eqs && i.eqs.length === 2);

type W = {
  story: string;
  vars: string;
  eqs: string[];
  fmt: (x: Frac, y: Frac) => string;
};

const pair =
  (a: string, b: string) =>
  (x: Frac, y: Frac): string =>
    `${a}${ftex(x)}; ${b}${ftex(y)}`;

/* Set 8 word problems */
const W8: Record<number, W> = {
  1: {
    story:
      "The sum of two numbers is 25. Their difference is 7. Find the two numbers.",
    vars: "x=\\text{first number},\\ y=\\text{second number}",
    eqs: ["x+y=25", "x-y=7"],
    fmt: (x, y) => `The numbers are ${ftex(x)} and ${ftex(y)}.`,
  },
  2: {
    story:
      "The sum of two numbers is 42. Three times the first number exceeds twice the second number by 11. Find the numbers.",
    vars: "x=\\text{first number},\\ y=\\text{second number}",
    eqs: ["x+y=42", "3x-2y=11"],
    fmt: (x, y) => `The numbers are ${ftex(x)} and ${ftex(y)}.`,
  },
  3: {
    story:
      "A shop sells pens and pencils. Three pens and two pencils cost Ksh 110. Two pens and three pencils cost Ksh 90. Find the price of each item.",
    vars: "x=\\text{price of a pen (Ksh)},\\ y=\\text{price of a pencil (Ksh)}",
    eqs: ["3x+2y=110", "2x+3y=90"],
    fmt: pair("A pen costs Ksh ", "a pencil costs Ksh "),
  },
  4: {
    story:
      "The sum of the ages of a father and his son is 60 years. The father is three times as old as his son. Find their ages.",
    vars: "x=\\text{father's age},\\ y=\\text{son's age}",
    eqs: ["x+y=60", "x-3y=0"],
    fmt: pair("Father = ", "son = "),
  },
  5: {
    story:
      "A cinema sells adult and child tickets. Two adult tickets and three child tickets cost Ksh 1,300. Three adult tickets and two child tickets cost Ksh 1,700. Find the price of each ticket.",
    vars: "x=\\text{adult ticket price (Ksh)},\\ y=\\text{child ticket price (Ksh)}",
    eqs: ["2x+3y=1300", "3x+2y=1700"],
    fmt: pair("Adult ticket = Ksh ", "child ticket = Ksh "),
  },
  6: {
    story:
      "A farmer has chickens and goats. There are 30 animals altogether and 84 legs. Find the number of chickens and goats.",
    vars: "x=\\text{number of chickens},\\ y=\\text{number of goats}",
    eqs: ["x+y=30", "2x+4y=84"],
    fmt: (x, y) => `${ftex(x)} chickens and ${ftex(y)} goats.`,
  },
  7: {
    story:
      "The perimeter of a rectangle is 54 cm. Its length is 3 cm more than twice its width. Find its dimensions.",
    vars: "x=\\text{length (cm)},\\ y=\\text{width (cm)}",
    eqs: ["x+y=27", "x-2y=3"],
    fmt: pair("Length = ", "width = "),
  },
  8: {
    story:
      "A school purchases 15 items consisting of notebooks and textbooks. A notebook costs Ksh 40 and a textbook costs Ksh 120. The total cost is Ksh 1,160. Find the number of each item.",
    vars: "x=\\text{number of notebooks},\\ y=\\text{number of textbooks}",
    eqs: ["x+y=15", "40x+120y=1160"],
    fmt: (x, y) => `${ftex(x)} notebooks and ${ftex(y)} textbooks.`,
  },
};
function wordQ(set: number, q: number, diff: "core" | "challenge"): Question {
  const w = W8[q];
  return modelQuestion({
    id: `bank-u7-elm-s${set}-q${String(q).padStart(2, "0")}`,
    difficulty: diff,
    story: w.story,
    varsTex: w.vars,
    eqs: w.eqs,
    formatAnswer: w.fmt,
  });
}

/** Graph of the system $y=5-x$ and $y=x-1$, intersecting at $(3,2)$. */
const systemGraph = (caption: string): DiagramSpecInput => ({
  kind: "graph",
  x: [-1, 7],
  y: [-3, 8],
  grid: true,
  axes: true,
  series: [
    { kind: "fn", fn: { name: "linear", a: -1, b: 0, c: 5 }, label: "$y=5-x$" },
    {
      kind: "fn",
      fn: { name: "linear", a: 1, b: 0, c: -1 },
      label: "$y=x-1$",
      dashed: true,
    },
  ],
  points: [{ at: [3, 2], label: "$(3,2)$" }],
  caption,
});

const eqStep = (
  reasoning: string,
  working: string,
  markCode: "M" | "A" | "R",
  marks = 1,
) => ({
  reasoning,
  working,
  markCode,
  marks,
});

/* ---------- build questions ---------- */

function buildSet(
  set: number,
  diff: "foundation" | "core" | "challenge",
): Question[] {
  return eqItems(set).map((i) =>
    elimQuestion({
      id: `bank-u7-elm-s${set}-q${String(i.q).padStart(2, "0")}`,
      difficulty: diff,
      eqs: i.eqs!,
      stem: rawSysStem(
        i.eqs!,
        "Solve the simultaneous equations by elimination",
      ),
    }),
  );
}

const c1: Question[] = [
  ...buildSet(1, "foundation"),
  ...buildSet(2, "foundation"),
];
const c2: Question[] = [
  ...buildSet(3, "core"),
  ...buildSet(4, "core"),
  ...buildSet(5, "core"),
  ...buildSet(6, "core"),
];
const c3: Question[] = [
  // Set 7: special cases — natureQuestion via elimQuestion auto-route
  ...eqItems(7).map((i) =>
    natureQuestion({
      id: `bank-u7-elm-s7-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
    }),
  ),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((q) => wordQ(8, q, "core")),
  // Set 9 challenges (q4 is parametric — hand-built below)
  ...eqItems(9)
    .filter((i) => i.q !== 4)
    .map((i) =>
      elimQuestion({
        id: `bank-u7-elm-s9-q${String(i.q).padStart(2, "0")}`,
        difficulty: "challenge",
        eqs: i.eqs!,
        stem: rawSysStem(i.eqs!, "Solve the simultaneous equations"),
      }),
    ),
  openQuestion({
    id: "bank-u7-elm-s9-q04",
    difficulty: "challenge",
    stem: "Consider the two systems:\n$$2x+3y=a,\\quad 4x+6y=12$$\n$$(k-1)x+2y=6,\\quad 3x+(k+1)y=9$$\n\n(a) Find the value of $a$ for which the first system has infinitely many solutions, and state what happens for other values of $a$.\n(b) Find the values of $k$ for which the second system has a unique solution.",
    steps: [
      {
        reasoning:
          "In the first system the left-hand sides are proportional: $4x+6y=12$ is twice $2x+3y=6$. The system is consistent only when $a=6$.",
        working:
          "a=6\\Rightarrow \\text{infinitely many};\\ a\\neq6\\Rightarrow \\text{no solution}",
        markCode: "M",
        marks: 2,
      },
      {
        reasoning:
          "For the second system compute the determinant of the coefficient matrix: $(k-1)(k+1)-2\\cdot3=k^2-7$.",
        working: "\\det=k^2-1-6=k^2-7",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "A unique solution exists exactly when the determinant is non-zero.",
        working: "k^2-7\\neq0\\Rightarrow k\\neq\\pm\\sqrt7",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "(a) $a=6$; (b) $k\\neq\\pm\\sqrt7$",
  }),
];

c1.push(
  withFigure(
    openQuestion({
      id: "bank-u7-elm-fig-q01",
      difficulty: "foundation",
      stem: "The graph shows the lines $y=5-x$ and $y=x-1$. Write down the solution of the simultaneous equations $x+y=5$ and $x-y=1$.",
      steps: [
        eqStep(
          "The solution is the intersection point of the two lines.",
          "(3,2)",
          "M",
        ),
        eqStep("Check: $3+2=5$ and $3-2=1$.", "x=3,\\ y=2", "A"),
      ],
      finalAnswer: "$x=3,\\ y=2$",
      commonErrors: [
        "Reading the intercepts instead of the intersection point.",
      ],
    }),
    systemGraph("The lines meet at $(3,2)$."),
  ),
);

c3.push(
  withFigure(
    openQuestion({
      id: "bank-u7-elm-fig-q02",
      difficulty: "challenge",
      stem: "The graph shows $y=5-x$ and $y=x-1$ crossing at $(3,2)$. Without solving algebraically, explain how you know the system $x+y=5$, $x-y=1$ has exactly one solution, and verify it by substitution.",
      steps: [
        eqStep(
          "Two non-parallel lines meet at exactly one point, so the system has one solution.",
          "Unique solution at (3,2)",
          "R",
        ),
        eqStep(
          "Substitute: $3+2=5$ and $3-2=1$ — both equations hold.",
          "x=3,\\ y=2",
          "A",
        ),
      ],
      finalAnswer: "$x=3,\\ y=2$",
      commonErrors: [
        "Claiming infinitely many solutions — that requires the two lines to coincide.",
      ],
    }),
    systemGraph("Non-parallel lines intersect once."),
  ),
);

/* ---------- lesson content ---------- */

const elimLesson = {
  sections: [
    {
      heading: "What elimination does",
      figure: systemGraph(
        "The solution of a simultaneous system is the point where the two lines cross: here $(3,2)$.",
      ),
      body: "To solve a pair of simultaneous equations by elimination you combine the equations so that one variable disappears. If the coefficients of a variable are already equal or opposite, add or subtract the equations directly. Otherwise multiply one or both equations by a constant first.",
    },
    {
      heading: "Choosing the multiplier",
      body: "Multiply each equation by the coefficient of the variable you are eliminating in the other equation, then subtract. A negative sign in front of an equation reverses all of its terms — take care with signs.",
    },
    {
      heading: "Special cases",
      body: "If elimination produces $0=k$ with $k\\neq0$ the lines are parallel: no solution. If it produces $0=0$ the equations are dependent: infinitely many solutions. Always check which case you are in before solving for $x$ and $y$.",
    },
    {
      heading: "Fractions and brackets",
      body: "Clear fractions first by multiplying through by the LCM of the denominators, and expand brackets before eliminating. This keeps the arithmetic in integers for as long as possible.",
    },
  ],
  keyFormulas: [
    {
      name: "Elimination step",
      statement:
        "$m_1(a_1x+b_1y=e_1)-m_2(a_2x+b_2y=e_2)$ removes one variable when the remaining coefficients match.",
    },
    {
      name: "Nature of the system",
      statement:
        "Determinant $a_1b_2-a_2b_1\\neq0$: one solution; $=0$ with consistent equations: infinitely many; $=0$ inconsistent: no solution.",
    },
  ],
  workedExample: {
    problem:
      "Solve $\\begin{aligned}2x+3y&=13\\\\4x-5y&=1\\end{aligned}$ by elimination.",
    solution:
      "Multiply the first equation by 2: $4x+6y=26$. Subtract the second equation: $11y=25$, so $y=\\frac{25}{11}$... (in general: eliminate, back-substitute, then check both equations.)",
  },
};

export const lesson71: Lesson = {
  id: "bank-u7-elimination",
  code: "7-1",
  title: "Solving Systems by Elimination",
  goal: "I CAN solve pairs of simultaneous linear equations by elimination, including equations with fractions, brackets and negative coefficients, and interpret special cases.",
  standards: ["HSA-REI.B.3", "HSA-REI.C.5"],
  vocabulary: [
    {
      term: "Simultaneous equations",
      definition:
        "A set of equations that must all be satisfied at the same time; the solution is the pair of values that satisfies every equation.",
    },
    {
      term: "Elimination",
      definition:
        "A method of solving simultaneous equations in which equations are added or subtracted (after scaling) so that one variable is removed.",
    },
    {
      term: "Consistent / inconsistent system",
      definition:
        "A consistent system has at least one solution; an inconsistent system has none (its graphs are parallel lines).",
    },
  ],
  concepts: [
    {
      id: "bank-u7-elm-basic",
      title: "Direct elimination and scaling",
      skill:
        "Eliminate a variable by adding, subtracting or first multiplying equations so coefficients match.",
      lesson: elimLesson,
      questions: c1,
    },
    {
      id: "bank-u7-elm-extended",
      title: "Negative coefficients, fractions and brackets",
      skill:
        "Handle sign changes, clear fractions and expand brackets before eliminating a variable.",
      lesson: elimLesson,
      questions: c2,
    },
    {
      id: "bank-u7-elm-nature-word",
      title: "Special cases, word problems and challenges",
      skill:
        "Classify systems with zero or dependent rows, translate word problems into systems, and solve multi-step challenges.",
      lesson: elimLesson,
      questions: c3,
    },
  ],
};
