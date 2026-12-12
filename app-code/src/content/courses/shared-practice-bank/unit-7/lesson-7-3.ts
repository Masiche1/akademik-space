import type { Lesson, Question } from "../../../types.ts";
import { tableFigure, withFigure } from "../figures.ts";
import { ftex, type Frac } from "../quadlib.ts";
import {
  matrixFormQuestion,
  matrixQuestion,
  rawSysStem,
  modelQuestion,
  natureQuestion,
  sys3Question,
} from "./syslib.ts";
import { openQuestion } from "../unit-6/alg6.ts";
import { RAW, type RawItem } from "./rawdata.ts";

/* ---------- helpers ---------- */

const strandItems = (set: number): RawItem[] =>
  RAW.matrix.find((s) => s.num === set)?.items ?? [];

const eqItems = (set: number): RawItem[] =>
  strandItems(set).filter((i) => i.eqs && i.eqs.length === 2);

const pair =
  (a: string, b: string) =>
  (x: Frac, y: Frac): string =>
    `${a}${ftex(x)}; ${b}${ftex(y)}`;

/* ---------- build ---------- */

const c1: Question[] = eqItems(1).map((i) =>
  matrixFormQuestion({
    id: `bank-u7-mat-s1-q${String(i.q).padStart(2, "0")}`,
    difficulty: "foundation",
    eqs: i.eqs!,
  }),
);

const c2: Question[] = [
  ...eqItems(2).map((i) =>
    matrixQuestion({
      id: `bank-u7-mat-s2-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
      stem: rawSysStem(
        i.eqs!,
        "Solve the simultaneous equations using matrices",
      ),
    }),
  ),
  ...eqItems(3).map((i) =>
    matrixQuestion({
      id: `bank-u7-mat-s3-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
      stem: rawSysStem(
        i.eqs!,
        "Solve the simultaneous equations using matrices",
      ),
    }),
  ),
  ...eqItems(4).map((i) =>
    matrixQuestion({
      id: `bank-u7-mat-s4-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
      stem: rawSysStem(
        i.eqs!,
        "Solve the simultaneous equations using matrices",
      ),
    }),
  ),
  ...eqItems(5).map((i) =>
    matrixQuestion({
      id: `bank-u7-mat-s5-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
      method: "cramer",
      stem: rawSysStem(i.eqs!, "Solve the simultaneous equations using matrices"),
    }),
  ),
  ...eqItems(6).map((i) =>
    matrixQuestion({
      id: `bank-u7-mat-s6-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
      stem: rawSysStem(
        i.eqs!,
        "Solve the simultaneous equations using matrices",
      ),
    }),
  ),
];

const c3: Question[] = [
  // Set 7: singular matrices / nature of solutions
  ...eqItems(7).map((i) =>
    natureQuestion({
      id: `bank-u7-mat-s7-q${String(i.q).padStart(2, "0")}`,
      difficulty: "core",
      eqs: i.eqs!,
    }),
  ),
  // Set 8: three-variable systems
  ...strandItems(8)
    .filter((i) => i.eqs && i.eqs.length === 3)
    .map((i) =>
      sys3Question({
        id: `bank-u7-mat-s8-q${String(i.q).padStart(2, "0")}`,
        difficulty: "core",
        eqs: i.eqs!,
        stem: rawSysStem(
          i.eqs!,
          "Solve the simultaneous equations using matrices",
        ),
      }),
    ),
  // Set 9: applications
  modelQuestion({
    id: "bank-u7-mat-s9-q01",
    difficulty: "core",
    story:
      "A shop sells pens and pencils. Two pens and three pencils cost Ksh 130. Three pens and two pencils cost Ksh 140. Use matrices to find the price of each item.",
    varsTex:
      "x=\\text{price of a pen (Ksh)},\\ y=\\text{price of a pencil (Ksh)}",
    eqs: ["2x+3y=130", "3x+2y=140"],
    method: "matrix",
    formatAnswer: pair("A pen costs Ksh ", "a pencil costs Ksh "),
  }),
  openQuestion({
    id: "bank-u7-mat-s9-q02",
    difficulty: "challenge",
    stem: "A company supplies products to two sites using two suppliers. The cost matrix and supply matrix are\n$$C=\\begin{bmatrix}20&30\\\\25&15\\end{bmatrix},\\qquad Q=\\begin{bmatrix}40&30\\\\20&50\\end{bmatrix}$$\nRows of $C$ represent products and columns represent suppliers; rows of $Q$ represent suppliers and columns represent sites. Calculate the total cost matrix $CQ$ and interpret its entries.",
    steps: [
      {
        reasoning:
          "Matrix multiplication: entry $(i,j)$ of $CQ$ is the dot product of row $i$ of $C$ and column $j$ of $Q$.",
        working:
          "CQ=\\begin{bmatrix}20&30\\\\25&15\\end{bmatrix}\\begin{bmatrix}40&30\\\\20&50\\end{bmatrix}",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Compute each entry.",
        working:
          "CQ=\\begin{bmatrix}20\\cdot40+30\\cdot20 & 20\\cdot30+30\\cdot50\\\\25\\cdot40+15\\cdot20 & 25\\cdot30+15\\cdot50\\end{bmatrix}=\\begin{bmatrix}1400&2100\\\\1300&1500\\end{bmatrix}",
        markCode: "M",
        marks: 2,
      },
      {
        reasoning:
          "Each entry is the total cost (in the cost units) of supplying one product to one site.",
        working: "\\text{e.g. }1400=\\text{cost of product 1 at site 1}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer:
      "$CQ=\\begin{bmatrix}1400&2100\\\\1300&1500\\end{bmatrix}$ — total cost of each product at each site",
  }),
  sys3Question({
    id: "bank-u7-mat-s9-q03",
    difficulty: "challenge",
    eqs: ["2x+y+z=1000", "x+2y+z=800", "x+y+2z=900"],
    stem: "A cinema sells adult, child and student tickets. The transactions $2$ adult, $1$ child and $1$ student cost Ksh 1,000; $1$ adult, $2$ child and $1$ student cost Ksh 800; $1$ adult, $1$ child and $2$ student tickets cost Ksh 900. Let $x,y,z$ be the adult, child and student ticket prices. Use a $3\\times3$ matrix to determine the price of each ticket.",
  }),
  sys3Question({
    id: "bank-u7-mat-s9-q04",
    difficulty: "challenge",
    eqs: ["2x+y+3z=100", "x+2y+2z=80", "3x+y+z=90"],
    stem: "A factory manufactures three products using three resources. The resource consumption matrix is $A=\\begin{bmatrix}2&1&3\\\\1&2&2\\\\3&1&1\\end{bmatrix}$ and the resource cost vector is $B=\\begin{bmatrix}100\\\\80\\\\90\\end{bmatrix}$, where $X=\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}$ is the production vector satisfying $AX=B$. Find the production quantities.",
  }),
  sys3Question({
    id: "bank-u7-mat-s9-q05",
    difficulty: "challenge",
    eqs: ["2x+3y+2z=1100", "3x+2y+z=1250", "x+4y+3z=950"],
    stem: "A school purchases textbooks, exercise books and pens. Purchases of $2$ textbooks, $3$ exercise books and $2$ pens cost Ksh 1,100; $3$ textbooks, $2$ exercise books and $1$ pen cost Ksh 1,250; $1$ textbook, $4$ exercise books and $3$ pens cost Ksh 950. Use matrix inversion to determine the unit price of each item.",
  }),
  // Set 10: advanced challenges (hand-built)
  openQuestion({
    id: "bank-u7-mat-s10-q01",
    difficulty: "challenge",
    stem: "Given $A=\\begin{bmatrix}k&2\\\\3&6\\end{bmatrix}$, find the value of $k$ for which $A$ has no inverse.",
    steps: [
      {
        reasoning:
          "A $2\\times2$ matrix has no inverse exactly when its determinant is zero.",
        working: "\\det A=6k-6",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Set the determinant to zero and solve.",
        working: "6k-6=0\\Rightarrow k=1",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "$k=1$",
  }),
  openQuestion({
    id: "bank-u7-mat-s10-q02",
    difficulty: "challenge",
    stem: "Given $A=\\begin{bmatrix}2&1\\\\3&k\\end{bmatrix}$, find the values of $k$ for which the system $AX=B$ has a unique solution.",
    steps: [
      {
        reasoning:
          "The system $AX=B$ has a unique solution exactly when $A$ is invertible, i.e. $\\det A\\neq0$.",
        working: "\\det A=2k-3",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "State the excluded value.",
        working: "2k-3\\neq0\\Rightarrow k\\neq\\frac32",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "$k\\neq\\frac{3}{2}$",
  }),
  openQuestion({
    id: "bank-u7-mat-s10-q03",
    difficulty: "challenge",
    stem: "A system is represented by $\\begin{bmatrix}2&3\\\\4&k\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}7\\\\14\\end{bmatrix}$. Determine the value of $k$ for which the system has infinitely many solutions.",
    steps: [
      {
        reasoning:
          "Infinitely many solutions require a zero determinant AND consistency. First find $k$ making the rows proportional.",
        working: "\\det=2k-12=0\\Rightarrow k=6",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "With $k=6$ the second equation is exactly twice the first: $4x+6y=14=2(2x+3y)=2\\cdot7$, so the system is consistent.",
        working: "4x+6y=14\\ \\checkmark\\ \\text{consistent}",
        markCode: "R",
        marks: 1,
      },
      {
        reasoning: "Conclude.",
        working: "k=6\\Rightarrow \\text{infinitely many solutions}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "$k=6$",
  }),
  matrixQuestion({
    id: "bank-u7-mat-s10-q04",
    difficulty: "challenge",
    eqs: ["3x+2y=16", "5x+4y=28"],
    stem: "Given $A=\\begin{bmatrix}3&2\\\\5&4\\end{bmatrix}$, find $A^{-1}$, then solve $AX=\\begin{bmatrix}16\\\\28\\end{bmatrix}$ using the matrix method.",
  }),
  matrixQuestion({
    id: "bank-u7-mat-s10-q05",
    difficulty: "challenge",
    eqs: ["x+2y=6", "3x+5y=11"],
    stem: "Given $A=\\begin{bmatrix}1&2\\\\3&5\\end{bmatrix}$ and $B=\\begin{bmatrix}4\\\\7\\end{bmatrix}$, find $X$ if $AX+B=\\begin{bmatrix}10\\\\18\\end{bmatrix}$, using the matrix method.",
  }),
];

/* ---------- lesson content ---------- */

const matLesson = {
  sections: [
    {
      heading: "Systems as matrix equations",
      figure: tableFigure(
        [
          {
            title: "$AX=B$ for $x+y=9$, $x-y=3$",
            columns: ["Matrix", "Contents"],
            rows: [
              ["$A$", "$\\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix}$"],
              ["$X$", "$\\begin{bmatrix}x\\\\y\\end{bmatrix}$"],
              ["$B$", "$\\begin{bmatrix}9\\\\3\\end{bmatrix}$"],
            ],
          },
        ],
        "The coefficient matrix $A$ holds only the coefficients of $x$ and $y$.",
      ),
      body: "A pair of equations $a_1x+b_1y=e_1$ and $a_2x+b_2y=e_2$ can be written as $AX=B$ where $A=\\begin{bmatrix}a_1&b_1\\\\a_2&b_2\\end{bmatrix}$, $X=\\begin{bmatrix}x\\\\y\\end{bmatrix}$ and $B=\\begin{bmatrix}e_1\\\\e_2\\end{bmatrix}$. The coefficient matrix $A$ contains only the coefficients of the variables — never the constants.",
    },
    {
      heading: "Inverse matrices",
      body: "For $A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}$ with $\\det A=ad-bc\\neq0$, the inverse is $A^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$. Then $X=A^{-1}B$. Order matters: compute $A^{-1}B$, not $BA^{-1}$.",
    },
    {
      heading: "Cramer's rule",
      body: "Replace one column of $A$ at a time with $B$ to form $A_x$ and $A_y$. Then $x=\\frac{\\det A_x}{\\det A}$ and $y=\\frac{\\det A_y}{\\det A}$.",
    },
    {
      heading: "Singular matrices and larger systems",
      body: "When $\\det A=0$ the system has no unique solution — either none or infinitely many, decided by consistency. Three-variable systems are solved the same way: write $AX=B$, compute the inverse (or row-reduce) and multiply.",
    },
  ],
  keyFormulas: [
    {
      name: "Inverse of a 2×2 matrix",
      statement:
        "$A^{-1}=\\frac{1}{\\det A}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$, valid only when $\\det A=ad-bc\\neq0$.",
    },
    {
      name: "Solution by matrices",
      statement:
        "$X=A^{-1}B$ — multiply the inverse of the coefficient matrix by the constant vector.",
    },
    {
      name: "Cramer's rule",
      statement:
        "$x=\\dfrac{\\det A_x}{\\det A}$, $y=\\dfrac{\\det A_y}{\\det A}$.",
    },
  ],
  workedExample: {
    problem:
      "Solve $\\begin{aligned}x+y&=9\\\\x-y&=3\\end{aligned}$ using matrices.",
    solution:
      "$A=\\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix}$, $\\det A=-2$, $A^{-1}=\\begin{bmatrix}\\frac12&\\frac12\\\\ \\frac12&-\\frac12\\end{bmatrix}$. Then $X=A^{-1}\\begin{bmatrix}9\\\\3\\end{bmatrix}=\\begin{bmatrix}6\\\\3\\end{bmatrix}$, so $x=6$, $y=3$.",
    figure: tableFigure(
      [
        {
          title: "Matrix solution of $x+y=9$, $x-y=3$",
          columns: ["Step", "Result"],
          rows: [
            ["$A$", "$\\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix}$"],
            ["$\\det A$", "$-2$"],
            [
              "$A^{-1}$",
              "$\\begin{bmatrix}\\frac12&\\frac12\\\\\\frac12&-\\frac12\\end{bmatrix}$",
            ],
            ["$X=A^{-1}B$", "$\\begin{bmatrix}6\\\\3\\end{bmatrix}$"],
          ],
        },
      ],
      "Multiplying $A^{-1}B$ gives $x=6$, $y=3$.",
    ),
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

c1.push(
  withFigure(
    openQuestion({
      id: "bank-u7-mat-fig-q01",
      difficulty: "foundation",
      stem: "The table shows the matrices $A$, $X$ and $B$ for a system written as $AX=B$. Write down the two simultaneous equations the system represents.",
      steps: [
        eqStep(
          "Row 1 of $A$ times $X$ equals the first entry of $B$: $x+y=9$.",
          "x+y=9",
          "M",
        ),
        eqStep("Row 2 gives $x-y=3$.", "x-y=3", "A"),
      ],
      finalAnswer: "$x+y=9,\\ x-y=3$",
      commonErrors: [
        "Including the constants 9 and 3 inside $A$ — $A$ holds coefficients only.",
      ],
    }),
    tableFigure(
      [
        {
          title: "$AX=B$",
          columns: ["Matrix", "Contents"],
          rows: [
            ["$A$", "$\\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix}$"],
            ["$X$", "$\\begin{bmatrix}x\\\\y\\end{bmatrix}$"],
            ["$B$", "$\\begin{bmatrix}9\\\\3\\end{bmatrix}$"],
          ],
        },
      ],
      "Each row of $A$ gives one equation.",
    ),
  ),
);

c3.push(
  withFigure(
    openQuestion({
      id: "bank-u7-mat-fig-q02",
      difficulty: "challenge",
      stem: "The table shows $\\det A$, $\\det A_x$ and $\\det A_y$ for a system. Use Cramer's rule to find $x$ and $y$.",
      steps: [
        eqStep(
          "Cramer's rule: $x=\\det A_x/\\det A$ and $y=\\det A_y/\\det A$.",
          "x=\\frac{-12}{-2},\\ y=\\frac{-6}{-2}",
          "M",
        ),
        eqStep("Evaluate both fractions.", "x=6,\\ y=3", "A"),
      ],
      finalAnswer: "$x=6,\\ y=3$",
      commonErrors: [
        "Dividing $\\det A$ by $\\det A_x$ — the determinant of $A$ goes in the denominator.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Determinants for Cramer's rule",
          columns: ["Determinant", "Value"],
          rows: [
            ["$\\det A$", "$-2$"],
            ["$\\det A_x$", "$-12$"],
            ["$\\det A_y$", "$-6$"],
          ],
        },
      ],
      "$x=\\frac{\\det A_x}{\\det A}$ and $y=\\frac{\\det A_y}{\\det A}$.",
    ),
  ),
);

export const lesson73: Lesson = {
  id: "bank-u7-matrices",
  code: "7-3",
  title: "Solving Systems Using Matrices",
  goal: "I CAN express systems as matrix equations, find inverses and determinants, apply Cramer's rule, solve three-variable systems and interpret singular matrices.",
  standards: ["HSA-REI.B.3", "HSA-REI.C.9"],
  vocabulary: [
    {
      term: "Coefficient matrix",
      definition:
        "The matrix $A$ formed by the coefficients of the variables in a system, excluding the constants.",
    },
    {
      term: "Determinant",
      definition:
        "For $A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}$, $\\det A=ad-bc$; it determines whether $A$ is invertible.",
    },
    {
      term: "Singular matrix",
      definition:
        "A matrix with determinant zero; it has no inverse and the corresponding system has no unique solution.",
    },
    {
      term: "Cramer's rule",
      definition:
        "A determinant-based formula giving each unknown as a ratio of determinants built from $A$ and $B$.",
    },
  ],
  concepts: [
    {
      id: "bank-u7-mat-form",
      title: "Matrix form of a system",
      skill:
        "Write simultaneous equations as $AX=B$, identifying coefficients, variables and constants correctly.",
      lesson: matLesson,
      questions: c1,
    },
    {
      id: "bank-u7-mat-solve",
      title: "Inverses, determinants, fractions and Cramer's rule",
      skill:
        "Compute determinants and inverses (including fractional coefficients), apply Cramer's rule and solve by $X=A^{-1}B$.",
      lesson: matLesson,
      questions: c2,
    },
    {
      id: "bank-u7-mat-advanced",
      title: "Singular matrices, 3×3 systems and applications",
      skill:
        "Classify systems with singular coefficient matrices, solve three-variable systems and apply matrices to real contexts.",
      lesson: matLesson,
      questions: c3,
    },
  ],
};
