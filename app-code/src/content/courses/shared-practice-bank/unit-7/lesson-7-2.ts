import type { Lesson, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { withFigure } from "../figures.ts";
import { ftex, type Frac } from "../quadlib.ts";
import { modelQuestion, rawSysStem, subQuestion } from "./syslib.ts";
import { openQuestion } from "../unit-6/alg6.ts";
import { RAW, type RawItem } from "./rawdata.ts";

/* ---------- helpers ---------- */

const strandItems = (set: number): RawItem[] =>
  RAW.sub.find((s) => s.num === set)?.items ?? [];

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
      "The sum of two numbers is 36. The larger number is twice the smaller number. Find both numbers.",
    vars: "x=\\text{larger number},\\ y=\\text{smaller number}",
    eqs: ["x+y=36", "x-2y=0"],
    fmt: (x, y) => `The numbers are ${ftex(x)} and ${ftex(y)}.`,
  },
  2: {
    story:
      "The sum of a father's age and his son's age is 56 years. The father is four times as old as his son. Find their ages.",
    vars: "x=\\text{father's age},\\ y=\\text{son's age}",
    eqs: ["x+y=56", "x-4y=0"],
    fmt: pair("Father = ", "son = "),
  },
  3: {
    story:
      "A stationery shop sells pens and pencils. A pen costs Ksh 20 more than a pencil. Three pens and two pencils cost Ksh 160. Find the price of each item.",
    vars: "x=\\text{price of a pen (Ksh)},\\ y=\\text{price of a pencil (Ksh)}",
    eqs: ["x-y=20", "3x+2y=160"],
    fmt: pair("A pen costs Ksh ", "a pencil costs Ksh "),
  },
  4: {
    story:
      "The length of a rectangle is 5 cm more than its width. Its perimeter is 50 cm. Find its dimensions.",
    vars: "x=\\text{length (cm)},\\ y=\\text{width (cm)}",
    eqs: ["x+y=25", "x-y=5"],
    fmt: pair("Length = ", "width = "),
  },
  5: {
    story:
      "A taxi charges a fixed booking fee plus a constant amount per kilometre. A 5 km journey costs Ksh 450, while an 8 km journey costs Ksh 600. Find the booking fee and the cost per kilometre.",
    vars: "x=\\text{booking fee (Ksh)},\\ y=\\text{cost per km (Ksh)}",
    eqs: ["x+5y=450", "x+8y=600"],
    fmt: pair("Booking fee = Ksh ", "cost per km = Ksh "),
  },
  6: {
    story:
      "Two numbers have a difference of 8. Three times the smaller number plus twice the larger number equals 46. Find the numbers.",
    vars: "x=\\text{larger number},\\ y=\\text{smaller number}",
    eqs: ["x-y=8", "2x+3y=46"],
    fmt: (x, y) => `The numbers are ${ftex(x)} and ${ftex(y)}.`,
  },
  7: {
    story:
      "A school sells adult and student tickets for an event. An adult ticket costs twice as much as a student ticket. Two adult tickets and five student tickets cost Ksh 1,100. Find the price of each ticket.",
    vars: "x=\\text{adult ticket price (Ksh)},\\ y=\\text{student ticket price (Ksh)}",
    eqs: ["x-2y=0", "2x+5y=1100"],
    fmt: pair("Adult ticket = Ksh ", "student ticket = Ksh "),
  },
  8: {
    story:
      "A farmer has chickens and goats. There are 35 animals altogether. The number of chickens is five more than twice the number of goats. Find the number of each animal.",
    vars: "x=\\text{number of chickens},\\ y=\\text{number of goats}",
    eqs: ["x+y=35", "x-2y=5"],
    fmt: (x, y) => `${ftex(x)} chickens and ${ftex(y)} goats.`,
  },
};

function buildSet(
  set: number,
  diff: "foundation" | "core" | "challenge",
): Question[] {
  return eqItems(set).map((i) =>
    subQuestion({
      id: `bank-u7-sub-s${set}-q${String(i.q).padStart(2, "0")}`,
      difficulty: diff,
      eqs: i.eqs!,
      stem: rawSysStem(
        i.eqs!,
        "Solve the simultaneous equations by substitution",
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
  // Set 7: special cases
  ...buildSet(7, "core"),
  // Set 8: word problems by substitution
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((q) => {
    const w = W8[q];
    return modelQuestion({
      id: `bank-u7-sub-s8-q${String(q).padStart(2, "0")}`,
      difficulty: "core",
      story: w.story,
      varsTex: w.vars,
      eqs: w.eqs,
      method: "sub",
      formatAnswer: w.fmt,
    });
  }),
  // Set 9: challenges q1-3, parametric q4-5 hand-built
  ...eqItems(9)
    .filter((i) => i.q <= 3)
    .map((i) =>
      subQuestion({
        id: `bank-u7-sub-s9-q${String(i.q).padStart(2, "0")}`,
        difficulty: "challenge",
        eqs: i.eqs!,
        stem: rawSysStem(i.eqs!, "Solve the simultaneous equations"),
      }),
    ),
  openQuestion({
    id: "bank-u7-sub-s9-q04",
    difficulty: "challenge",
    stem: "The system $y=kx+3,\\ 2x+y=9$ contains a parameter $k$. Use substitution to determine the values of $k$ for which the system has a unique solution, no solution, or infinitely many solutions.",
    steps: [
      {
        reasoning:
          "Make $y$ the subject in the second equation is unnecessary — substitute $y=kx+3$ into $2x+y=9$.",
        working: "2x+(kx+3)=9",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Collect terms in $x$.",
        working: "(k+2)x=6",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "If $k\\neq-2$ there is a unique solution $x=\\frac{6}{k+2}$. If $k=-2$ the equation becomes $0=6$, a contradiction, so there is no solution. The system never has infinitely many solutions since the constants cannot be made proportional for all $x$.",
        working: "k=-2\\Rightarrow 0=6\\;(\\text{no solution})",
        markCode: "A",
        marks: 2,
      },
    ],
    finalAnswer:
      "Unique solution for $k\\neq-2$; no solution for $k=-2$; never infinitely many",
  }),
  openQuestion({
    id: "bank-u7-sub-s9-q05",
    difficulty: "challenge",
    stem: "The system $y=3x+a,\\ 2y=6x+8$ contains a parameter $a$. Use substitution to find the value of $a$ that makes the system consistent, and state the nature of the solution in each case.",
    steps: [
      {
        reasoning: "Substitute $y=3x+a$ into $2y=6x+8$.",
        working: "2(3x+a)=6x+8",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Expand and simplify — the $x$ terms cancel.",
        working: "6x+2a=6x+8\\Rightarrow 2a=8",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "If $a=4$ the equations are identical and there are infinitely many solutions $y=3x+4$. For any other value of $a$ the system is inconsistent (no solution).",
        working:
          "a=4\\Rightarrow \\text{infinitely many};\\ a\\neq4\\Rightarrow \\text{no solution}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "$a=4$: infinitely many solutions; $a\\neq4$: no solution",
  }),
];

/** Graph of $y=2x-1$ and $y=9-3x$ meeting at $(2,3)$. */
const systemGraph = (caption: string): DiagramSpecInput => ({
  kind: "graph",
  x: [-2, 6],
  y: [-5, 10],
  grid: true,
  axes: true,
  series: [
    {
      kind: "fn",
      fn: { name: "linear", a: 2, b: 0, c: -1 },
      label: "$y=2x-1$",
    },
    {
      kind: "fn",
      fn: { name: "linear", a: -3, b: 0, c: 9 },
      label: "$y=9-3x$",
      dashed: true,
    },
  ],
  points: [{ at: [2, 3], label: "$(2,3)$" }],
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

/* ---------- lesson content ---------- */

const subLesson = {
  sections: [
    {
      heading: "The substitution idea",
      figure: systemGraph(
        "Substituting $y=2x-1$ into $3x+y=9$ finds where the two lines meet: $(2,3)$.",
      ),
      body: "If one equation already gives a variable on its own (for example $y=2x+1$), substitute that expression into the other equation. This produces a single equation in one variable, which you solve first, then back-substitute.",
    },
    {
      heading: "Making a variable the subject",
      body: "When neither equation is solved for a variable, rearrange the simpler equation first: isolate the variable with coefficient $1$ if possible, or the one that produces the simplest fraction.",
    },
    {
      heading: "Substitution versus elimination",
      body: "Substitution is often cleaner when a variable is already isolated or has coefficient $1$. Elimination is usually quicker when coefficients are large or similar. Both methods must give the same answer — use one to check the other.",
    },
    {
      heading: "Special cases under substitution",
      body: "Substituting may lead to a contradiction ($0=k$, $k\\neq0$): no solution. It may also lead to an identity ($0=0$): infinitely many solutions, and any point on the line works.",
    },
  ],
  keyFormulas: [
    {
      name: "Substitution",
      statement:
        "If $y=mx+c$, replace every $y$ in the second equation by $mx+c$, solve for $x$, then find $y$.",
    },
    {
      name: "Back-substitution",
      statement:
        "Always substitute the found value back into the simplest original equation to get the second variable.",
    },
  ],
  workedExample: {
    problem: "Solve $y=2x-1$ and $3x+y=9$ by substitution.",
    solution:
      "Substitute: $3x+(2x-1)=9$, so $5x=10$ and $x=2$. Then $y=2(2)-1=3$. Check: $3(2)+3=9$.",
    figure: systemGraph(
      "The solution $(2,3)$ is the intersection of the two lines.",
    ),
  },
};

c1.push(
  withFigure(
    openQuestion({
      id: "bank-u7-sub-fig-q01",
      difficulty: "foundation",
      stem: "The graph shows $y=2x-1$ and $y=9-3x$. Write down the solution of the system $y=2x-1$, $3x+y=9$.",
      steps: [
        eqStep(
          "The solution is the intersection point of the two lines.",
          "(2,3)",
          "M",
        ),
        eqStep("Check: $3(2)+3=9$ and $2(2)-1=3$.", "x=2,\\ y=3", "A"),
      ],
      finalAnswer: "$x=2,\\ y=3$",
      commonErrors: [
        "Reading a $y$-intercept instead of the intersection point.",
      ],
    }),
    systemGraph("The lines meet at $(2,3)$."),
  ),
);

c3.push(
  withFigure(
    openQuestion({
      id: "bank-u7-sub-fig-q02",
      difficulty: "challenge",
      stem: "The graph shows $y=2x-1$ and $y=9-3x$ meeting at $(2,3)$. Explain why substitution and the graph must give the same answer, and verify the point satisfies both equations.",
      steps: [
        eqStep(
          "Both methods find the point lying on both lines — the unique intersection.",
          "Unique solution (2,3)",
          "R",
        ),
        eqStep(
          "Check: $2(2)-1=3$ and $3(2)+3=9$ — both hold.",
          "x=2,\\ y=3",
          "A",
        ),
      ],
      finalAnswer: "$x=2,\\ y=3$",
      commonErrors: [
        "Forgetting to check the second equation after finding $x$.",
      ],
    }),
    systemGraph("Both equations are satisfied at $(2,3)$."),
  ),
);

export const lesson72: Lesson = {
  id: "bank-u7-substitution",
  code: "7-2",
  title: "Solving Systems by Substitution",
  goal: "I CAN solve simultaneous equations by substitution, including fractions, brackets, decimals and special cases, and apply the method to word problems.",
  standards: ["HSA-REI.B.3", "HSA-REI.C.5"],
  vocabulary: [
    {
      term: "Subject of an equation",
      definition:
        "A variable that has been isolated on one side of the equation, e.g. $y$ in $y=3x+2$.",
    },
    {
      term: "Back-substitution",
      definition:
        "Replacing a solved variable back into an equation to find the remaining unknown.",
    },
    {
      term: "Dependent system",
      definition:
        "A system whose equations are multiples of each other; it has infinitely many solutions.",
    },
  ],
  concepts: [
    {
      id: "bank-u7-sub-basic",
      title: "Isolating a variable and substituting",
      skill:
        "Substitute an isolated variable into the other equation, or make a variable the subject first.",
      lesson: subLesson,
      questions: c1,
    },
    {
      id: "bank-u7-sub-extended",
      title: "Fractions, brackets and decimals",
      skill:
        "Substitute carefully through fractional coefficients, brackets and decimal values without sign errors.",
      lesson: subLesson,
      questions: c2,
    },
    {
      id: "bank-u7-sub-nature-word",
      title: "Special cases, modelling and challenges",
      skill:
        "Recognise dependent and inconsistent systems under substitution and translate word problems into systems.",
      lesson: subLesson,
      questions: c3,
    },
  ],
};
