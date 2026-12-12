import type { Lesson } from "../../../types.ts";

export const lesson11: Lesson = {
  id: "satm-u1-lesson-1-1",
  code: "1-1",
  title: "Linear Equations and Inequalities",
  goal: "I CAN solve linear equations and inequalities.",
  standards: ["SAT M 1.x"],
  vocabulary: [
    {
      term: "Linear equation",
      definition:
        "Equation where variable appears to power 1 — straight-line graph.",
    },
    {
      term: "Solution",
      definition: "Value(s) of variable making equation true.",
    },
    {
      term: "Isolate variable",
      definition: "Undo operations to get variable alone.",
    },
    {
      term: "Inequality",
      definition: "Relation showing <, >, ≤, ≥ instead of =.",
    },
    {
      term: "Flip inequality",
      definition: "When multiplying/dividing by negative, flip the sign.",
    },
    {
      term: "No solution",
      definition: "Equation that simplifies to contradiction like $0 = 5$.",
    },
  ],
  concepts: [
    {
      id: "satm-u1-linear-equations",
      title: "Linear equations",
      skill: "Solve linear equations and inequalities algebraically.",
      lesson: {
        sections: [
          {
            heading: "Solving linear equations",
            body: "Goal: isolate the variable. Undo operations in reverse order — add/subtract constants first, then multiply/divide by coefficients. Check by substituting back. For $ax + b = c$: subtract $b$, then divide by $a$ → $x = (c-b)/a$. Graphically, solving $3x - 7 = 14$ means finding where the line $y = 3x - 7$ meets the horizontal line $y = 14$.",
            figure: {
              kind: "graph",
              x: [-2, 10],
              y: [-10, 35],
              series: [
                {
                  kind: "fn",
                  fn: { name: "linear", a: 3, b: -7 },
                  label: "$y=3x-7$",
                },
                {
                  kind: "fn",
                  fn: { name: "linear", a: 0, b: 14 },
                  label: "$y=14$",
                },
              ],
              points: [
                { at: [7, 14], label: "$(7,14)$", labelOffset: [0.4, -0.8] },
              ],
              caption:
                "The solution $x=7$ is the $x$-coordinate of the intersection.",
            },
          },
          {
            heading: "Inequalities",
            body: "Same process BUT when you multiply or divide by a NEGATIVE number, FLIP the inequality sign: $-2x < 6$ → $x > -3$ (flipped from < to >). Forgetting to flip is the most common error. Compound inequalities like $-3 < 2x + 1 le 7$ solve by isolating $x$ in the middle — the solution is a **segment on the number line**, open at an excluded endpoint and closed at an included one.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-2, 2] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [-5.5, 0], to: [5.5, 0] },
                { t: "segment", from: [-3, 0], to: [5, 0] },
                {
                  t: "point",
                  at: [-3, 0],
                  label: "open",
                  labelOffset: [0, -0.9],
                },
                {
                  t: "point",
                  at: [5, 0],
                  label: "closed",
                  labelOffset: [0, -0.9],
                },
                {
                  t: "label",
                  at: [-4, 0],
                  text: "$-0.5 \\le x < 5$",
                  offset: [0, 0.9],
                },
              ],
              caption: "Number-line solution of a compound inequality.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Linear equation",
            statement: "$ax + b = c \\Rightarrow x = \\frac{c-b}{a}$",
          },
          {
            name: "Inequality flip",
            statement:
              "Multiply/divide by negative → flip $<$ to $>$, $\\le$ to $\\ge$",
          },
        ],
        workedExample: {
          problem: "Solve $3x - 7 = 14$.",
          solution:
            "Add 7: $3x = 21$. Divide by 3: $x = 7$. Check: $3(7) - 7 = 21 - 7 = 14$. ✓",
          figure: {
            kind: "graph",
            x: [-2, 10],
            y: [-10, 35],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 3, b: -7 },
                label: "$y=3x-7$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 0, b: 14 },
                label: "$y=14$",
              },
            ],
            points: [
              { at: [7, 14], label: "$(7,14)$", labelOffset: [0.4, -0.8] },
            ],
          },
        },
      },
      questions: [
        {
          id: "satm-u1-linear-equations-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To solve $2x + 5 = 13$, first ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "divide by 2",
              },
              {
                id: "b",
                text: "subtract 5",
              },
              {
                id: "c",
                text: "add 5",
              },
              {
                id: "d",
                text: "multiply by 2",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Reverse order",
                statement: "Undo addition first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Isolate $x$: undo $+5$ first by subtracting 5 → $2x = 8$, then divide by 2 → $x = 4$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$x = 4$",
            commonErrors: [
              "Dividing first — must undo addition before multiplication.",
            ],
          },
        },
        {
          id: "satm-u1-linear-equations-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $-3x < 12$. The solution is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$x < -4$",
              },
              {
                id: "b",
                text: "$x > -4$",
              },
              {
                id: "c",
                text: "$x < 4$",
              },
              {
                id: "d",
                text: "$x > 4$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Flip inequality",
                statement: "Negative division flips sign.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide by $-3$ (negative) → flip $<$ to $>$: $x > -4$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$x > -4$",
            commonErrors: ["Forgetting to flip — most common error."],
          },
        },
        {
          id: "satm-u1-linear-equations-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Solve $5(x - 2) = 3x + 4$. Enter the value of $x$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "x",
                answer: 7,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Distribute then isolate",
                statement: "Expand left side first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distribute: $5x - 10 = 3x + 4$. Subtract $3x$: $2x - 10 = 4$. Add 10: $2x = 14$. Divide: $x = 7$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check: $5(7-2) = 25$; $3(7)+4 = 25$. ✓",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$x = 7$",
            commonErrors: ["Sign errors when distributing or moving terms."],
          },
        },
        {
          id: "satm-u1-linear-equations-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Solve the compound inequality $-4 \\le 2x - 3 < 7$ and express the answer as an interval or inequality.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Isolate x in middle",
                statement: "Add 3 to all parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add 3 to all three parts: $-1 \\le 2x < 10$. Divide by 2 (positive, no flip): $-0.5 \\le x < 5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Answer: $-0.5 \\le x < 5$ (or $[-0.5, 5)$ in interval notation — note $-0.5$ included, $5$ excluded).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Watch the inequality directions carefully — the compound inequality preserves the relationships through each operation.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$-0.5 \\le x < 5$",
            commonErrors: [
              "Flipping signs when dividing by positive 2 — no flip needed.",
            ],
          },
        },
        {
          id: "satm-u1-linear-equations-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph shows the lines $y = 2x - 3$ and $y = x + 1$. What is the $x$-coordinate of their point of intersection?",
          figure: {
            kind: "graph",
            x: [-2, 8],
            y: [-8, 10],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: -3 },
                label: "$y=2x-3$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 1, b: 1 },
                label: "$y=x+1$",
              },
            ],
            points: [
              { at: [4, 5], label: "$(4,5)$", labelOffset: [0.5, -0.8] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2$" },
              { id: "b", text: "$4$" },
              { id: "c", text: "$5$" },
              { id: "d", text: "$7$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Intersection solves the system",
                statement: "Set the two expressions equal: $2x - 3 = x + 1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At the intersection the $y$-values are equal: $2x - 3 = x + 1$, so $x = 4$.",
                working: "2x-3=x+1 \\Rightarrow x=4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$x = 4$",
            commonErrors: [
              "Reading the $y$-coordinate $5$ instead of the $x$-coordinate.",
            ],
          },
        },
        {
          id: "satm-u1-linear-equations-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The number line shows the solution set of an inequality in $x$. Which inequality has this solution set?",
          figure: {
            kind: "geometry",
            view: { x: [-6, 6], y: [-2, 2] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-5.5, 0], to: [5.5, 0] },
              { t: "segment", from: [1, 0], to: [4, 0] },
              { t: "point", at: [1, 0], label: "open", labelOffset: [0, -0.9] },
              {
                t: "point",
                at: [4, 0],
                label: "closed",
                labelOffset: [0, -0.9],
              },
            ],
            caption: "Open circle at $1$, closed circle at $4$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1 \\le x \\le 4$" },
              { id: "b", text: "$1 < x \\le 4$" },
              { id: "c", text: "$1 \\le x < 4$" },
              { id: "d", text: "$1 < x < 4$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Open vs closed endpoint",
                statement:
                  "Open circle = strict inequality ($<$ or $>$); closed circle = weak inequality ($\\le$ or $\\ge$).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Open at $1$ means $x > 1$; closed at $4$ means $x \\le 4$. So $1 < x \\le 4$.",
                working: "1 < x \\le 4",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Check each option: (a) wrongly includes 1, (c) wrongly excludes 4, (d) wrongly excludes 4 as well.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(b)** $1 < x \\le 4$",
            commonErrors: [
              "Swapping which endpoint is open and which is closed.",
            ],
          },
        },
      ],
    },
  ],
};
