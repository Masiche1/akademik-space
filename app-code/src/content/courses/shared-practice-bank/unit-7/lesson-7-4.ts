import type { Lesson, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { tableFigure, withFigure } from "../figures.ts";
import { ftex, type Frac } from "../quadlib.ts";
import { graphQuestion, modelQuestion, wordSingleQuestion } from "./syslib.ts";
import { openQuestion } from "../unit-6/alg6.ts";
import { RAW, type RawItem } from "./rawdata.ts";

/* ---------- helpers ---------- */

const strandItems = (set: number): RawItem[] =>
  RAW.graph.find((s) => s.num === set)?.items ?? [];

const eqItems = (set: number): RawItem[] =>
  strandItems(set).filter((i) => i.eqs && i.eqs.length === 2);

const pair =
  (a: string, b: string) =>
  (x: Frac, y: Frac): string =>
    `${a}${ftex(x)}; ${b}${ftex(y)}`;

/* ---------- build ---------- */

const c1: Question[] = [
  ...[1, 2].flatMap((s) =>
    eqItems(s).map((i) =>
      graphQuestion({
        id: `bank-u7-gph-s${s}-q${String(i.q).padStart(2, "0")}`,
        difficulty: "foundation",
        eqs: i.eqs!,
      }),
    ),
  ),
  ...eqItems(3).map((i) =>
    graphQuestion({
      id: `bank-u7-gph-s3-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
    }),
  ),
];

const c2: Question[] = [
  ...[4, 5].flatMap((s) =>
    eqItems(s).map((i) =>
      graphQuestion({
        id: `bank-u7-gph-s${s}-q${String(i.q).padStart(2, "0")}`,
        difficulty: "core",
        eqs: i.eqs!,
      }),
    ),
  ),
];

/* Set 6 word problems (solved graphically) */
const W6: {
  id: number;
  story: string;
  vars: string;
  eqs?: string[];
  single?: { eq: string; answer: string };
  fmt?: (x: Frac, y: Frac) => string;
}[] = [
  {
    id: 1,
    story:
      "A pen and a pencil have prices $x$ and $y$ Ksh respectively. Two pens and three pencils cost Ksh 110. Three pens and two pencils cost Ksh 140. Find the price of each item.",
    vars: "x=\\text{price of a pen (Ksh)},\\ y=\\text{price of a pencil (Ksh)}",
    eqs: ["2x+3y=110", "3x+2y=140"],
    fmt: pair("A pen costs Ksh ", "a pencil costs Ksh "),
  },
  {
    id: 2,
    story:
      "The sum of the ages of two siblings is 30 years. The older sibling is 6 years older than the younger sibling. Find their ages.",
    vars: "x=\\text{older sibling's age},\\ y=\\text{younger sibling's age}",
    eqs: ["x+y=30", "x-y=6"],
    fmt: pair("Older = ", "younger = "),
  },
  {
    id: 3,
    story:
      "Taxi A charges a fixed fee of Ksh 100 and Ksh 40 per kilometre. Taxi B charges a fixed fee of Ksh 200 and Ksh 20 per kilometre. Determine the distance at which both taxis charge the same amount.",
    single: { eq: "100+40x=200+20x", answer: "5 km" },
  },
  {
    id: 4,
    story:
      "Adult tickets cost Ksh 500 and child tickets cost Ksh 300. A group buys 10 tickets for Ksh 3,800. Find the number of adult and child tickets purchased.",
    vars: "x=\\text{number of adult tickets},\\ y=\\text{number of child tickets}",
    eqs: ["x+y=10", "500x+300y=3800"],
    fmt: (x, y) => `${ftex(x)} adult and ${ftex(y)} child tickets.`,
  },
  {
    id: 5,
    story:
      "The perimeter of a rectangle is 40 cm. Its length is 4 cm greater than its width. Find its length and width.",
    vars: "x=\\text{length (cm)},\\ y=\\text{width (cm)}",
    eqs: ["x+y=20", "x-y=4"],
    fmt: pair("Length = ", "width = "),
  },
  {
    id: 6,
    story:
      "Plan A charges Ksh 300 monthly plus Ksh 5 per minute of calls. Plan B charges Ksh 100 monthly plus Ksh 10 per minute. After how many minutes will the two plans cost the same?",
    single: { eq: "300+5x=100+10x", answer: "40 minutes" },
  },
  {
    id: 7,
    story:
      "A factory manufactures two products. The total production is 50 items. Product A requires 2 hours per item, while product B requires 3 hours per item. The factory uses 120 production hours. Find the number of each product manufactured.",
    vars: "x=\\text{units of product A},\\ y=\\text{units of product B}",
    eqs: ["x+y=50", "2x+3y=120"],
    fmt: (x, y) => `${ftex(x)} units of A and ${ftex(y)} units of B.`,
  },
  {
    id: 8,
    story:
      "Student A starts with Ksh 500 and saves Ksh 100 every week. Student B starts with Ksh 1,000 and saves Ksh 50 every week. After how many weeks will they have equal savings, and how much will each have?",
    vars: "x=\\text{weeks},\\ y=\\text{savings (Ksh)}",
    eqs: ["y-100x=500", "y-50x=1000"],
    fmt: (x, y) => `After ${ftex(x)} weeks each has Ksh ${ftex(y)}.`,
  },
];

const c3: Question[] = [
  ...W6.map((w) =>
    w.single
      ? wordSingleQuestion({
          id: `bank-u7-gph-s6-q${String(w.id).padStart(2, "0")}`,
          difficulty: "core",
          story: w.story,
          eq: w.single.eq,
          answer: w.single.answer,
        })
      : modelQuestion({
          id: `bank-u7-gph-s6-q${String(w.id).padStart(2, "0")}`,
          difficulty: "core",
          story: w.story,
          varsTex: w.vars!,
          eqs: w.eqs!,
          method: "graph",
          formatAnswer: w.fmt!,
        }),
  ),
  // Set 7: challenge — graphical interpretation
  openQuestion({
    id: "bank-u7-gph-s7-q01",
    difficulty: "challenge",
    stem: "The equations of two straight lines are $y=2x+k$ and $y=-x+6$. If the lines intersect at $(2,4)$, determine $k$.",
    steps: [
      {
        reasoning: "The intersection point must satisfy both equations.",
        working: "4=2(2)+k",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Solve for $k$ and verify with the second line.",
        working: "k=0\\quad(4=-2+6\\ \\checkmark)",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "$k=0$",
  }),
  openQuestion({
    id: "bank-u7-gph-s7-q02",
    difficulty: "challenge",
    stem: "Two lines intersect at $(3,5)$. One line has equation $y=2x-1$. Find the equation of the second line if its gradient is $-2$.",
    steps: [
      {
        reasoning:
          "Use point-gradient form $y-y_1=m(x-x_1)$ with $(x_1,y_1)=(3,5)$ and $m=-2$.",
        working: "y-5=-2(x-3)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Rearrange into $y=mx+c$ form.",
        working: "y=-2x+11",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "$y=-2x+11$",
  }),
  openQuestion({
    id: "bank-u7-gph-s7-q03",
    difficulty: "challenge",
    stem: "The lines $y=mx+2$ and $y=3x-4$ intersect at a point whose $x$-coordinate is $3$. Determine $m$.",
    steps: [
      {
        reasoning: "At $x=3$ both equations give the same $y$.",
        working: "3m+2=3(3)-4",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Solve for $m$.",
        working: "3m+2=5\\Rightarrow m=1",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "$m=1$",
  }),
  openQuestion({
    id: "bank-u7-gph-s7-q04",
    difficulty: "challenge",
    stem: "A learner graphs two equations and obtains two parallel lines. Explain what this tells you about the system of equations.",
    steps: [
      {
        reasoning:
          "Parallel lines have equal gradients but different intercepts, so they never meet.",
        working: "m_1=m_2,\\ c_1\\neq c_2",
        markCode: "R",
        marks: 1,
      },
      {
        reasoning: "Conclude the nature of the system.",
        working: "\\text{No solution}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "The system has no solution (inconsistent).",
  }),
  openQuestion({
    id: "bank-u7-gph-s7-q05",
    difficulty: "challenge",
    stem: "A learner graphs two equations and obtains exactly the same line. Explain the number of possible solutions and why.",
    steps: [
      {
        reasoning:
          "Identical lines mean the equations are equivalent — every point on the line satisfies both.",
        working:
          "\\text{coincident lines}\\Rightarrow\\text{all points common}",
        markCode: "R",
        marks: 1,
      },
      {
        reasoning: "Conclude.",
        working: "\\text{Infinitely many solutions}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "Infinitely many solutions — the equations are dependent.",
  }),
  openQuestion({
    id: "bank-u7-gph-s7-q06",
    difficulty: "challenge",
    stem: "The equations of two lines are $2x+3y=12$ and $4x+6y=k$. Determine the value of $k$ for which (a) the lines coincide and (b) the lines are parallel and distinct.",
    steps: [
      {
        reasoning:
          "Write both in $y=mx+c$ form: $y=-\\frac23x+4$ and $y=-\\frac23x+\\frac{k}{6}$. The gradients are always equal, so the lines are always parallel.",
        working:
          "y=-\\frac23x+4\\quad\\text{and}\\quad y=-\\frac23x+\\frac{k}{6}",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "The lines coincide when the intercepts are equal: $\\frac{k}{6}=4$, so $k=24$. For any other $k$ they are parallel and distinct.",
        working:
          "k=24\\Rightarrow\\text{coincident};\\ k\\neq24\\Rightarrow\\text{parallel, distinct}",
        markCode: "A",
        marks: 2,
      },
    ],
    finalAnswer: "(a) $k=24$; (b) any $k\\neq24$",
  }),
  graphQuestion({
    id: "bank-u7-gph-s7-q07",
    difficulty: "challenge",
    eqs: ["y=2x+4", "y=-3x+10"],
    stem: "A straight line passes through $(0,4)$ and $(2,8)$. Another passes through $(0,10)$ and $(2,4)$. Find their intersection graphically.",
  }),
  wordSingleQuestion({
    id: "bank-u7-gph-s7-q08",
    difficulty: "challenge",
    story:
      "Two linear functions represent the costs of two businesses: $C_1(x)=150+25x$ and $C_2(x)=300+10x$, where $x$ is the number of units sold. Find the break-even quantity, the common cost, and state which business is cheaper below and above the break-even quantity.",
    eq: "150+25x=300+10x",
    answer:
      "Break-even at $x=10$ units, common cost Ksh 400; business 1 is cheaper below 10 units and business 2 is cheaper above 10 units",
  }),
];

/** Graph of $y=x+3$ and $y=2x+1$ meeting at $(2,5)$. */
const systemGraph = (caption: string): DiagramSpecInput => ({
  kind: "graph",
  x: [-4, 6],
  y: [-4, 10],
  grid: true,
  axes: true,
  series: [
    { kind: "fn", fn: { name: "linear", a: 1, b: 0, c: 3 }, label: "$y=x+3$" },
    {
      kind: "fn",
      fn: { name: "linear", a: 2, b: 0, c: 1 },
      label: "$y=2x+1$",
      dashed: true,
    },
  ],
  points: [{ at: [2, 5], label: "$(2,5)$" }],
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

const gphLesson = {
  sections: [
    {
      heading: "Graphical solution",
      figure: systemGraph(
        "The solution is the intersection point $(2,5)$ of $y=x+3$ and $y=2x+1$.",
      ),
      body: "The solution of a pair of linear equations is the point where their graphs intersect. Rewrite each equation as $y=mx+c$, make a table of values, plot both lines on the same axes and read off the intersection.",
    },
    {
      heading: "Tables of values",
      figure: tableFigure(
        [
          {
            title: "Values for $y=x+3$ and $y=2x+1$",
            columns: ["$x$", "$y=x+3$", "$y=2x+1$"],
            rows: [
              ["0", "3", "1"],
              ["1", "4", "3"],
              ["2", "5", "5"],
              ["3", "6", "7"],
            ],
          },
        ],
        "At $x=2$ both equations give $y=5$ — the lines intersect there.",
      ),
      body: "Choose at least three $x$-values (include negative and zero where useful), substitute into each equation to find $y$, and plot the points. Two points determine a line but a third checks your arithmetic.",
    },
    {
      heading: "Standard form",
      body: "Equations like $ax+by=c$ must first be rearranged: make $y$ the subject by isolating it and dividing by its coefficient. Fractional gradients are fine — plot carefully.",
    },
    {
      heading: "Special cases and interpretation",
      body: "Equal gradients mean parallel lines: no solution unless the lines coincide (infinitely many). In modelling, the intersection is often a break-even point — cheaper on one side, dearer on the other.",
    },
  ],
  keyFormulas: [
    {
      name: "Gradient-intercept form",
      statement:
        "$y=mx+c$ where $m$ is the gradient and $c$ the $y$-intercept.",
    },
    {
      name: "Intersection",
      statement:
        "Solve $m_1x+c_1=m_2x+c_2$ to find the $x$-coordinate, then substitute back to get $y$ — this checks the graphical reading.",
    },
  ],
  workedExample: {
    problem: "Solve $y=x+3$ and $y=2x+1$ graphically.",
    solution:
      "Tables give points on both lines; they intersect at $(2,5)$. Check: $5=2+3$ and $5=2(2)+1$. Solution: $(x,y)=(2,5)$.",
    figure: systemGraph("Reading the graph gives the solution $(2,5)$."),
  },
};

c1.push(
  withFigure(
    openQuestion({
      id: "bank-u7-gph-fig-q01",
      difficulty: "foundation",
      stem: "The graph shows $y=x+3$ and $y=2x+1$. Write down the solution of the system.",
      steps: [
        eqStep(
          "The solution is the intersection point of the two lines.",
          "(2,5)",
          "M",
        ),
        eqStep("Check: $5=2+3$ and $5=2(2)+1$.", "x=2,\\ y=5", "A"),
      ],
      finalAnswer: "$x=2,\\ y=5$",
      commonErrors: ["Reading a $y$-intercept instead of the intersection."],
    }),
    systemGraph("The lines meet at $(2,5)$."),
  ),
);

c3.push(
  withFigure(
    openQuestion({
      id: "bank-u7-gph-fig-q02",
      difficulty: "challenge",
      stem: "The graph shows $y=x+3$ and $y=2x+1$ meeting at $(2,5)$. Explain how you would check graphically whether a second system has no solution, and verify the solution $(2,5)$ algebraically.",
      steps: [
        eqStep(
          "Parallel lines (equal gradients, different intercepts) never meet — that means no solution.",
          "m_1=m_2,\\ c_1\\neq c_2",
          "R",
        ),
        eqStep(
          "Verify: $x+3=2+3=5$ and $2x+1=4+1=5$ — equal, so $(2,5)$ is correct.",
          "x=2,\\ y=5",
          "A",
        ),
      ],
      finalAnswer: "$x=2,\\ y=5$",
      commonErrors: [
        "Assuming two lines always intersect — parallel lines do not.",
      ],
    }),
    systemGraph("Non-parallel lines intersect once."),
  ),
);

export const lesson74: Lesson = {
  id: "bank-u7-graphing",
  code: "7-4",
  title: "Solving Systems by Graphing",
  goal: "I CAN solve systems graphically using tables of values and gradient-intercept form, recognise parallel and coincident lines, and interpret intersections in context.",
  standards: ["HSA-REI.B.3", "HSA-REI.D.11"],
  vocabulary: [
    {
      term: "Gradient-intercept form",
      definition:
        "$y=mx+c$: $m$ gives the steepness and direction of a line, $c$ is where it crosses the $y$-axis.",
    },
    {
      term: "Point of intersection",
      definition:
        "The single point common to two lines; its coordinates are the solution of the system.",
    },
    {
      term: "Break-even point",
      definition:
        "The quantity at which two cost functions are equal — below it one option is cheaper, above it the other.",
    },
  ],
  concepts: [
    {
      id: "bank-u7-gph-basics",
      title: "Plotting lines and reading intersections",
      skill:
        "Build tables of values, plot lines in $y=mx+c$ form and standard form, and state the intersection.",
      lesson: gphLesson,
      questions: c1,
    },
    {
      id: "bank-u7-gph-special",
      title: "Fractional gradients and special cases",
      skill:
        "Graph lines with fractional or negative gradients and interpret parallel and coincident lines.",
      lesson: gphLesson,
      questions: c2,
    },
    {
      id: "bank-u7-gph-model",
      title: "Graphical modelling and challenges",
      skill:
        "Translate real situations into linear graphs, find break-even points and interpret graphical results.",
      lesson: gphLesson,
      questions: c3,
    },
  ],
};
