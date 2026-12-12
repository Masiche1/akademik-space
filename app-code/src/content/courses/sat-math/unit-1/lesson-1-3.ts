import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "satm-u1-lesson-1-3",
  code: "1-3",
  title: "Systems of Equations",
  goal: "I CAN solve systems by substitution and elimination.",
  standards: ["SAT M 1.x"],
  vocabulary: [
    {
      term: "System",
      definition: "Two or more equations with shared variables.",
    },
    {
      term: "Substitution",
      definition: "Solve one equation for a variable, plug into other.",
    },
    {
      term: "Elimination",
      definition: "Add/subtract equations to cancel a variable.",
    },
    {
      term: "No solution",
      definition: "Parallel lines — equations inconsistent.",
    },
    {
      term: "Infinite solutions",
      definition: "Same line — equations dependent.",
    },
    { term: "Graphical solution", definition: "Intersection point of lines." },
  ],
  concepts: [
    {
      id: "satm-u1-systems",
      title: "Systems of equations",
      skill: "Solve systems algebraically and interpret solutions.",
      lesson: {
        sections: [
          {
            heading: "Substitution",
            body: "Best when a variable has coefficient 1 or is easy to isolate. Solve one equation for $x$ (or $y$), substitute into the other, solve for the remaining variable, back-substitute. Example: $y = 2x + 1$ and $3x + y = 11$ → substitute: $3x + (2x+1) = 11$ → $5x = 10$ → $x = 2$, $y = 5$. Graphically, the solution is the **intersection point** of the two lines.",
            figure: {
              kind: "graph",
              x: [-2, 6],
              y: [-4, 14],
              series: [
                {
                  kind: "fn",
                  fn: { name: "linear", a: 2, b: 1 },
                  label: "$y=2x+1$",
                },
                {
                  kind: "fn",
                  fn: { name: "linear", a: -3, b: 11 },
                  label: "$y=-3x+11$",
                },
              ],
              points: [
                { at: [2, 5], label: "$(2,5)$", labelOffset: [0.5, 0.6] },
              ],
              caption: "The system's solution is the intersection $(2,5)$.",
            },
          },
          {
            heading: "Elimination",
            body: "Best when coefficients are similar. Multiply equations to match coefficients, add or subtract to eliminate a variable. $2x + 3y = 12$ and $4x - 3y = 6$: add → $6x = 18$ → $x = 3$, then solve for $y$. Check solution count: one solution (lines intersect), no solution (parallel), infinite (same line).",
          },
        ],
        keyFormulas: [
          {
            name: "Substitution",
            statement: "Isolate variable → plug into other equation",
          },
          {
            name: "Elimination",
            statement: "Match coefficients → add/subtract to cancel",
          },
        ],
        workedExample: {
          problem: "Solve $x + y = 10$ and $x - y = 4$.",
          solution:
            "Add equations: $2x = 14$ → $x = 7$. Substitute: $7 + y = 10$ → $y = 3$. Check: $7 - 3 = 4$. ✓",
          figure: {
            kind: "graph",
            x: [-2, 12],
            y: [-6, 12],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: -1, b: 10 },
                label: "$x+y=10$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 1, b: -4 },
                label: "$x-y=4$",
              },
            ],
            points: [
              { at: [7, 3], label: "$(7,3)$", labelOffset: [0.5, -0.9] },
            ],
          },
        },
      },
      questions: [
        {
          id: "satm-u1-systems-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A system of equations has ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "one equation",
              },
              {
                id: "b",
                text: "two or more equations with shared variables",
              },
              {
                id: "c",
                text: "only linear terms",
              },
              {
                id: "d",
                text: "no variables",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "System",
                statement: "Multiple equations, shared variables.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A system is multiple equations that must ALL be satisfied simultaneously — the solution is where they intersect.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Multiple equations",
            commonErrors: ["Thinking one equation suffices."],
          },
        },
        {
          id: "satm-u1-systems-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $y = x + 2$ and $2x + y = 8$, substitution gives ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$2x + x + 2 = 8$",
              },
              {
                id: "b",
                text: "$2x + x = 8$",
              },
              {
                id: "c",
                text: "$x + 2 + y = 8$",
              },
              {
                id: "d",
                text: "$2y + x = 8$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Substitute y",
                statement: "Replace y with x+2.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute $y = x+2$ into $2x + y = 8$: $2x + (x+2) = 8$ → $3x + 2 = 8$ → $x = 2$, $y = 4$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$2x + x + 2 = 8$",
            commonErrors: [
              "Substituting into wrong equation or wrong variable.",
            ],
          },
        },
        {
          id: "satm-u1-systems-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Solve the system $2x + y = 7$ and $x - y = 2$. What is $x + y$?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "x+y",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Elimination",
                statement: "Add equations to cancel y.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add: $3x = 9$ → $x = 3$. Substitute into $x - y = 2$: $3 - y = 2$ → $y = 1$. So $x + y = 3 + 1 = 4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check: $2(3)+1 = 7$ ✓ and $3-1 = 2$ ✓.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Arithmetic slip — verify by substitution."],
          },
        },
        {
          id: "satm-u1-systems-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How many solutions does the system $2x + 4y = 8$ and $x + 2y = 4$ have? Explain.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Dependent equations",
                statement: "Same line = infinite solutions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide first equation by 2: $x + 2y = 4$ — IDENTICAL to second equation; they're the same line → infinitely many solutions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Any point on the line satisfies both — e.g., $(0,2)$: $0+4=4$ ✓ and $0+4=4$ ✓.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Contrast: parallel lines (same slope, different intercept) → no solution; intersecting → one solution.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Infinite solutions — same line",
            commonErrors: ["Assuming every system has exactly one solution."],
          },
        },
        {
          id: "satm-u1-systems-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph shows the lines $y = x + 1$ and $y = -2x + 10$. Which ordered pair is the solution to the system?",
          figure: {
            kind: "graph",
            x: [-2, 8],
            y: [-4, 12],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 1, b: 1 },
                label: "$y=x+1$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: -2, b: 10 },
                label: "$y=-2x+10$",
              },
            ],
            points: [{ at: [3, 4], label: "$(3,4)$", labelOffset: [0.5, 0.7] }],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(1, 2)$" },
              { id: "b", text: "$(3, 4)$" },
              { id: "c", text: "$(4, 3)$" },
              { id: "d", text: "$(5, 5)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphical solution",
                statement:
                  "The solution to a linear system is the point where the two lines intersect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The lines cross at $(3,4)$. Check: $3+1=4$ ✓ and $-2(3)+10=4$ ✓.",
                working: "(3,4)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $(3,4)$",
            commonErrors: ["Reading coordinates in the wrong order."],
          },
        },
        {
          id: "satm-u1-systems-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The graph shows the lines $y = 2x + 1$ and $y = 2x + 5$. How many solutions does the system have?",
          figure: {
            kind: "graph",
            x: [-3, 6],
            y: [-4, 14],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 1 },
                label: "$y=2x+1$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 5 },
                label: "$y=2x+5$",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exactly one" },
              { id: "b", text: "No solution" },
              { id: "c", text: "Infinitely many" },
              { id: "d", text: "Two" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel lines",
                statement:
                  "Same slope, different intercept → the lines never meet → no solution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both lines have slope $2$ but different $y$-intercepts, so they are parallel and never intersect: no solution.",
                working: "m=2 \\text{ for both}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** No solution",
            commonErrors: ["Assuming every system has a solution."],
          },
        },
      ],
    },
  ],
};
