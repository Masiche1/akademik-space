import type { Lesson, Question } from "../../../types.ts";
import { tableFigure, valuesTable, withFigure } from "../figures.ts";
import {
  simpQuestion,
  expandQuestion,
  factQuestion,
  openQuestion,
} from "./alg6.ts";

const C1: Question[] = [
  simpQuestion({
    id: "bank-u6-sube-s01-q01",
    difficulty: "foundation",
    expr: "5x-2x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q02",
    difficulty: "foundation",
    expr: "8a-3a",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q03",
    difficulty: "foundation",
    expr: "9y-4y",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q04",
    difficulty: "foundation",
    expr: "7m-2m",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q05",
    difficulty: "foundation",
    expr: "12p-5p",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q06",
    difficulty: "foundation",
    expr: "10x-6x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q07",
    difficulty: "foundation",
    expr: "15a-8a",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q08",
    difficulty: "foundation",
    expr: "11b-4b",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q09",
    difficulty: "foundation",
    expr: "13y-7y",
  }),
  simpQuestion({
    id: "bank-u6-sube-s01-q10",
    difficulty: "foundation",
    expr: "20m-9m",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q01",
    difficulty: "foundation",
    expr: "5x+3y-2x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q02",
    difficulty: "foundation",
    expr: "8a+4b-3a",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q03",
    difficulty: "foundation",
    expr: "7m+5n-2m",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q04",
    difficulty: "foundation",
    expr: "9p+6q-4q",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q05",
    difficulty: "foundation",
    expr: "6x+8y-3x-2y",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q06",
    difficulty: "foundation",
    expr: "10a+7b-4a-3b",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q07",
    difficulty: "foundation",
    expr: "12m+5n-6m-2n",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q08",
    difficulty: "foundation",
    expr: "9p+8q-3p-5q",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q09",
    difficulty: "foundation",
    expr: "7x+4y+3z-2x-y",
  }),
  simpQuestion({
    id: "bank-u6-sube-s02-q10",
    difficulty: "foundation",
    expr: "11a+6b+5c-4a-2b-3c",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q01",
    difficulty: "foundation",
    expr: "5x-(-2x)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q02",
    difficulty: "foundation",
    expr: "7a-(-3a)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q03",
    difficulty: "foundation",
    expr: "-4y-3y",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q04",
    difficulty: "foundation",
    expr: "-6m-(-2m)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q05",
    difficulty: "foundation",
    expr: "8p-(-5p)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q06",
    difficulty: "foundation",
    expr: "3x-7x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q07",
    difficulty: "foundation",
    expr: "-5a-4a",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q08",
    difficulty: "foundation",
    expr: "-8b-(-3b)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q09",
    difficulty: "foundation",
    expr: "6m-(-4m)-2m",
  }),
  simpQuestion({
    id: "bank-u6-sube-s03-q10",
    difficulty: "foundation",
    expr: "-9x-(-5x)-3x",
  }),
];
const C2: Question[] = [
  simpQuestion({
    id: "bank-u6-sube-s04-q01",
    difficulty: "core",
    expr: "(5x+3)-(2x+1)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q02",
    difficulty: "core",
    expr: "(7a+5)-(3a+2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q03",
    difficulty: "core",
    expr: "(8x+4y)-(3x+2y)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q04",
    difficulty: "core",
    expr: "(9m-2)-(4m+5)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q05",
    difficulty: "core",
    expr: "(7a-3b)-(2a-b)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q06",
    difficulty: "core",
    expr: "(6x-5y)-(2x-3y)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q07",
    difficulty: "core",
    expr: "(9p+4q)-(3p-2q)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q08",
    difficulty: "core",
    expr: "(8m-3n)-(5m+4n)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q09",
    difficulty: "core",
    expr: "(10x-7)-(4x-9)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s04-q10",
    difficulty: "core",
    expr: "(6a+5b-3)-(2a-3b+4)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q01",
    difficulty: "core",
    expr: "(8x+5)-(3x+2)-(2x+1)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q02",
    difficulty: "core",
    expr: "(9a+6b)-(4a+2b)-(2a+b)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q03",
    difficulty: "core",
    expr: "(10x-3y)-(4x+2y)-(2x-y)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q04",
    difficulty: "core",
    expr: "(12m+5n)-(3m-2n)-(4m+n)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q05",
    difficulty: "core",
    expr: "(15p-6q)-(5p+2q)-(3p-q)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q06",
    difficulty: "core",
    expr: "(10a+5b-3)-(4a-2b+1)-(2a+b-4)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q07",
    difficulty: "core",
    expr: "(12x-5y+4)-(3x+2y-1)-(4x-y+2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q08",
    difficulty: "core",
    expr: "(9m+6n-4p)-(3m-2n+p)-(2m+3n-2p)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q09",
    difficulty: "core",
    expr: "(11a-4b+6c)-(3a+2b-c)-(2a-b+3c)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s05-q10",
    difficulty: "core",
    expr: "(15x+7y-5z)-(4x-3y+2z)-(5x+2y-z)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q01",
    difficulty: "core",
    expr: "8x^2-3x^2",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q02",
    difficulty: "core",
    expr: "9a^2-4a^2",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q03",
    difficulty: "core",
    expr: "7x^2+5x-3x^2",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q04",
    difficulty: "core",
    expr: "8y^2+4y-5y^2",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q05",
    difficulty: "core",
    expr: "10a^2+6a-4a^2-2a",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q06",
    difficulty: "core",
    expr: "9x^3+5x^2-4x^3",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q07",
    difficulty: "core",
    expr: "8m^2+6m-3m^2-2m",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q08",
    difficulty: "core",
    expr: "10p^3-4p^2-3p^3+2p^2",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q09",
    difficulty: "core",
    expr: "9x^2+5xy-4x^2-2xy",
  }),
  simpQuestion({
    id: "bank-u6-sube-s06-q10",
    difficulty: "core",
    expr: "8a^2+5ab-3b^2-2a^2-3ab+b^2",
  }),
];
const C3: Question[] = [
  simpQuestion({
    id: "bank-u6-sube-s07-q01",
    difficulty: "challenge",
    expr: "5(x+2)-2(x+3)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q02",
    difficulty: "challenge",
    expr: "4(a+3)-3(a+2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q03",
    difficulty: "challenge",
    expr: "6(2x+3)-2(x+4)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q04",
    difficulty: "challenge",
    expr: "5(2a-b)-3(a+2b)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q05",
    difficulty: "challenge",
    expr: "4(x-2y)-2(2x+y)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q06",
    difficulty: "challenge",
    expr: "6(2m-3n)-2(m+n)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q07",
    difficulty: "challenge",
    expr: "5(2x+4)-3(x-2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q08",
    difficulty: "challenge",
    expr: "4(3a-2b)-2(a+3b)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q09",
    difficulty: "challenge",
    expr: "3(2x^2+3x)-2(x^2-4x)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s07-q10",
    difficulty: "challenge",
    expr: "5(a^2-2a+3)-2(2a^2+a-4)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q01",
    difficulty: "challenge",
    expr: "(3)/(4)x-(1)/(4)x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q02",
    difficulty: "challenge",
    expr: "(5)/(6)a-(1)/(3)a",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q03",
    difficulty: "challenge",
    expr: "3.5x-1.5x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q04",
    difficulty: "challenge",
    expr: "2.8y-0.6y",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q05",
    difficulty: "challenge",
    expr: "(2)/(3)x-(1)/(3)x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q06",
    difficulty: "challenge",
    expr: "(3)/(4)a-(1)/(2)a",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q07",
    difficulty: "challenge",
    expr: "3.5x+2y-1.5x-y",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q08",
    difficulty: "challenge",
    expr: "(5)/(6)a+(3)/(4)b-(1)/(3)a-(1)/(4)b",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q09",
    difficulty: "challenge",
    expr: "2x^2+5x-(1)/(2)x^2-3x",
  }),
  simpQuestion({
    id: "bank-u6-sube-s08-q10",
    difficulty: "challenge",
    expr: "(3)/(4)x^2+(3)/(2)xy-(1)/(4)x^2-(1)/(2)xy",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q01",
    difficulty: "challenge",
    expr: "(5x^2+3x+2)-(2x^2+x+1)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q02",
    difficulty: "challenge",
    expr: "(7a^2+5a-3)-(3a^2+2a-1)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q03",
    difficulty: "challenge",
    expr: "(8x^2-4x+5)-(3x^2+2x-7)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q04",
    difficulty: "challenge",
    expr: "(6y^2+7y-4)-(2y^2-3y+5)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q05",
    difficulty: "challenge",
    expr: "(9a^2+4ab-3b^2)-(5a^2-2ab+b^2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q06",
    difficulty: "challenge",
    expr: "(7x^2+5xy-2y^2)-(3x^2-4xy+6y^2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q07",
    difficulty: "challenge",
    expr: "(10m^3+4m^2-3m)-(6m^3-2m^2+5m)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q08",
    difficulty: "challenge",
    expr: "(8p^2+3pq-4q^2)-(2p^2-5pq-3q^2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q09",
    difficulty: "challenge",
    expr: "(5x^3+4x^2-2x+1)-(2x^3-3x^2+5x-4)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s09-q10",
    difficulty: "challenge",
    expr: "(6a^2+4ab-3b^2)-(2a^2-5ab+7b^2)",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q01",
    difficulty: "challenge",
    expr: "5x^2+3x-4-(2x^2-4x+6)",
    stem: "Given $A=5x^2+3x-4$ and $B=2x^2-4x+6$, find $A-B$.",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q02",
    difficulty: "challenge",
    expr: "(5x+7)-(2x+3)",
    stem: "A rectangle has length $5x+7$ and width $2x+3$. Find the difference between its length and width.",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q03",
    difficulty: "challenge",
    expr: "(7a+4b-3)-(3a-2b+5)",
    stem: "Two students have the expressions $P=7a+4b-3$ and $Q=3a-2b+5$. Find $P-Q$.",
  }),
  openQuestion({
    id: "bank-u6-sube-s10-q04",
    difficulty: "challenge",
    stem: "A learner simplifies $(5x+3)-(2x-4)$ to $3x-1$. Identify the error and give the correct answer.",
    steps: [
      {
        reasoning:
          "The error is failing to change the sign of the $-4$ inside the subtracted bracket: $-(2x-4)=-2x+4$, not $-2x-4$.",
        working: "(5x+3)-(2x-4)=5x+3-2x+4",
        markCode: "R",
        marks: 1,
      },
      {
        reasoning: "Collect like terms.",
        working: "3x+7",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "3x+7",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q05",
    difficulty: "challenge",
    expr: "(4x^2-3x+2)-(x^2+5x-6)",
    stem: "Given $f(x)=4x^2-3x+2$ and $g(x)=x^2+5x-6$, find and simplify $f(x)-g(x)$.",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q06",
    difficulty: "challenge",
    expr: "3(2x^2-4x+5)-2(x^2+3x-1)",
    stem: "Simplify $3(2x^2-4x+5)-2(x^2+3x-1)$.",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q07",
    difficulty: "challenge",
    expr: "(5x^2-3x+8)+(8x^2+2x-4)",
    stem: "The difference between two algebraic expressions is $5x^2-3x+8$. One expression is $8x^2+2x-4$. Find the other expression.",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q08",
    difficulty: "challenge",
    expr: "2(3a^2+4ab-2b^2)-(a^2-5ab+6b^2)",
    stem: "Given $P=3a^2+4ab-2b^2$ and $Q=a^2-5ab+6b^2$, find $2P-Q$.",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q09",
    difficulty: "challenge",
    expr: "(9x^2+6x+1)-(4x^2+2x+1)",
    stem: "The area of a large square is $9x^2+6x+1$, while the area of a smaller square is $4x^2+2x+1$. Find the difference in their areas.",
  }),
  simpQuestion({
    id: "bank-u6-sube-s10-q10",
    difficulty: "challenge",
    expr: "(4x^2-9)-(x^2-6x+9)",
    stem: "Simplify: $(4x^2-9)-(x^2-6x+9)$.",
  }),
];
const lesson613Content = {
  sections: [
    {
      heading: "Negate everything",
      body: "In $A-(B)$ every term of $B$ flips sign — including terms that were already negative, which become positive.",
      figure: tableFigure(
        [
          {
            title: "Example: $(5x+3)-(2x-4)$",
            columns: ["Step", "Working"],
            rows: [
              ["Negate second bracket", "$5x+3-2x+4$"],
              ["Collect $x$ terms", "$3x$"],
              ["Collect constants", "$+7$"],
              ["Result", "$3x+7$"],
            ],
          },
        ],
        "The $-4$ becomes $+4$ — every term flips sign.",
      ),
    },
    {
      heading: "Work term by term",
      body: "List the coefficient of each distinct term (e.g. $x^2$, $xy$, $y^2$, constant) and combine only matching ones.",
    },
    {
      heading: "Check bracket pairs",
      body: "With several brackets, process one subtraction at a time and keep signs attached to each term.",
    },
  ],
  keyFormulas: [
    {
      name: "Bracket subtraction",
      statement: "$A-(B)=A-B$ with every term of $B$ negated.",
    },
    {
      name: "Like terms",
      statement: "Combine only terms with identical variable parts.",
    },
    { name: "Expansion", statement: "$k(a+b)=ka+kb$." },
  ],
  workedExample: {
    problem: "Simplify $(5x+3)-(2x-4)$.",
    solution: "Negate the second bracket: $5x+3-2x+4$. Collect: $3x+7$.",
    figure: valuesTable("S(x)", [0, 1], [7, 10], {
      title: "Values of $(5x+3)-(2x-4)$",
      caption: "The difference equals $3x+7$.",
    }),
  },
};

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

C1.push(
  withFigure(
    openQuestion({
      id: "bank-u6-subq-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $(4x+1)-(x+3)$ for different $x$. Write the expression in its simplest form.",
      steps: [
        eqStep("Negate the second bracket: $4x+1-x-3$.", "$3x-2$", "M"),
        eqStep("State the simplified form.", "$3x-2$", "A"),
      ],
      finalAnswer: "$3x-2$",
      commonErrors: [
        "Writing $4x+1-x+3$ — the $+3$ inside the brackets must become $-3$.",
      ],
    }),
    valuesTable("S(x)", [0, 1, 3], [-2, 1, 7], {
      title: "Values of $(4x+1)-(x+3)$",
      caption: "The difference equals $3x-2$.",
    }),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-subq-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $(x^2+2x+1)-(x^2-3x+4)$ for different $x$. Write the expression in its simplest form.",
      steps: [
        eqStep(
          "Negate every term of the second bracket: $x^2+2x+1-x^2+3x-4$.",
          "$5x-3$",
          "M",
        ),
        eqStep("The $x^2$ terms cancel.", "$5x-3$", "A"),
      ],
      finalAnswer: "$5x-3$",
      commonErrors: [
        "Writing $-x^2-3x+4$ — the $-3x$ becomes $+3x$ and $+4$ becomes $-4$.",
      ],
    }),
    valuesTable("S(x)", [0, 1, 2], [-3, 2, 7], {
      title: "Values of $(x^2+2x+1)-(x^2-3x+4)$",
      caption: "The difference equals $5x-3$.",
    }),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-subq-fig-q03",
      difficulty: "challenge",
      stem: "The table shows values of $(3x^2-2xy+y^2)-(x^2-xy+2y^2)$ for different $x$, with $y=1$. Write the expression in its simplest form.",
      steps: [
        eqStep(
          "Negate the second bracket: $3x^2-2xy+y^2-x^2+xy-2y^2$.",
          "$2x^2-xy-y^2$",
          "M",
        ),
        eqStep("Collect like terms.", "$2x^2-xy-y^2$", "A"),
      ],
      finalAnswer: "$2x^2-xy-y^2$",
      commonErrors: [
        "Sign errors on the $xy$ and $y^2$ terms — every term of the subtracted bracket flips.",
      ],
    }),
    valuesTable("S(x)", [1, 2, 3], [0, 5, 14], {
      title: "Values with $y=1$",
      caption: "With $y=1$ the difference is $2x^2-x-1$: at $x=1$ it is $0$.",
    }),
  ),
);

export const lesson613: Lesson = {
  id: "bank-u6-sube",
  code: "6-13",
  title: "Subtracting Algebraic Expressions",
  goal: "I CAN subtract algebraic expressions by changing the sign of every term in the bracket being subtracted.",
  standards: ["HSA-REI.B.3", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Like terms",
      definition:
        "Terms containing the same variables raised to the same powers.",
    },
    {
      term: "Sign change",
      definition: "Subtracting a bracket negates every term inside it.",
    },
    {
      term: "Collecting",
      definition: "Combining like terms into a single simplified expression.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-sube-c1",
      title: "Like terms and negative coefficients",
      skill:
        "Only like terms can be combined: $3x$ and $5x$ combine, $3x$ and $3y$ do not.",
      lesson: lesson613Content,
      questions: C1,
    },
    {
      id: "bank-u6-sube-c2",
      title: "Removing brackets",
      skill:
        "When subtracting a bracket, every term inside changes sign: $-(a-b)=-a+b$.",
      lesson: lesson613Content,
      questions: C2,
    },
    {
      id: "bank-u6-sube-c3",
      title: "Quadratic expressions",
      skill: "Expand brackets before collecting like terms.",
      lesson: lesson613Content,
      questions: C3,
    },
  ],
};
