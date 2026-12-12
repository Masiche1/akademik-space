import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "edm7-u3-lesson-3-2",
  code: "3-2",
  title: "Simple Equations",
  goal: "I CAN solve one-step and two-step linear equations.",
  standards: ["Edexcel KS3 Maths — Algebra"],
  vocabulary: [
    {
      term: "Equation",
      definition:
        "A statement that two expressions are equal — e.g. $2x + 3 = 11$.",
    },
    {
      term: "Unknown",
      definition: "The variable whose value we're finding — usually $x$.",
    },
    {
      term: "Inverse operation",
      definition:
        "The operation that undoes another — addition↔subtraction, multiplication↔division.",
    },
    {
      term: "Solution",
      definition: "The value of the variable that makes the equation true.",
    },
  ],
  concepts: [
    {
      id: "edm7-u3-onestep",
      title: "One-Step Equations",
      skill: "Solve equations of the form $x + a = b$ and $ax = b$.",
      lesson: {
        sections: [
          {
            heading: "Balancing the equation",
            body: "An equation is a balance — whatever you do to one side, do to the other. To solve, **isolate the variable** using inverse operations: undo addition with subtraction, undo multiplication with division.\n\n$x + 5 = 12$ → subtract 5 from both sides → $x = 7$. $3x = 21$ → divide both sides by 3 → $x = 7$. Always check by substituting back.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Undoing operations",
                  columns: ["Equation", "Operation", "Result"],
                  rows: [
                    ["$x + 5 = 12$", "subtract 5", "$x = 7$"],
                    ["$3x = 21$", "divide by 3", "$x = 7$"],
                    ["$\\frac{x}{4} = 6$", "multiply by 4", "$x = 24$"],
                  ],
                },
              ],
              caption: "Do the inverse operation to BOTH sides.",
            },
          },
          {
            heading: "Negative solutions",
            body: "Equations can have negative answers: $x - 8 = -3$ → $x = 5$. $-2x = 10$ → $x = -5$. Fractions too: $\\frac{x}{4} = 6$ → $x = 24$.\n\n**Checking**: substitute your answer back — $3(7) = 21$ ✓. If it doesn't work, recheck each step — most errors are sign or arithmetic slips.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Equations with negative/fraction solutions",
                  columns: ["Equation", "Solve", "Check"],
                  rows: [
                    ["$x - 8 = -3$", "$x = 5$", "$5 - 8 = -3$ ✓"],
                    ["$-2x = 10$", "$x = -5$", "$-2(-5) = 10$ ✓"],
                    ["$\\frac{x}{4} = 6$", "$x = 24$", "$\\frac{24}{4} = 6$ ✓"],
                  ],
                },
              ],
              caption: "Substitute back to confirm every solution.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Inverse operations",
            statement: "Undo + with −, × with ÷, on BOTH sides.",
          },
          {
            name: "Check",
            statement: "Substitute solution back into original equation.",
          },
        ],
        workedExample: {
          problem: "Solve $x + 7 = -2$.",
          solution: "Subtract 7: $x = -2 - 7 = -9$. Check: $-9 + 7 = -2$ ✓.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Working", "Equation"],
                rows: [
                  ["Start", "—", "$x + 7 = -2$"],
                  ["Subtract 7", "$-2 - 7$", "$x = -9$"],
                  ["Check", "$-9 + 7$", "$= -2$ ✓"],
                ],
                strongRows: [1],
              },
            ],
            caption: "Subtract 7 from both sides, then verify.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u3-onestep-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Solve $x + 5 = 12$.",
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Inverse operation",
                statement: "Subtract 5 from both sides.",
              },
            ],
            steps: [
              {
                reasoning: "$x = 12 - 5 = 7$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$x = 7$",
            commonErrors: ["$x = 17$ — adding instead of subtracting."],
          },
        },
        {
          id: "edm7-u3-onestep-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve $4x = 36$.",
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Inverse operation",
                statement: "Divide both sides by 4.",
              },
            ],
            steps: [
              {
                reasoning: "$x = 36 \\div 4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$= 9$.", marks: 1, markCode: "M" },
              {
                reasoning: "Check: $4 \\times 9 = 36$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x = 9$",
            commonErrors: ["$x = 144$ — multiplying instead of dividing."],
          },
        },
        {
          id: "edm7-u3-onestep-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Solve $x - 8 = -3$.",
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Negative solutions",
                statement: "Add 8 to both sides: $x = -3 + 8 = 5$.",
              },
            ],
            steps: [
              {
                reasoning: "Add 8 to both sides.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$x = -3 + 8$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$= 5$.", marks: 1, markCode: "M" },
              {
                reasoning: "Check: $5 - 8 = -3$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x = 5$",
            commonErrors: ["$x = -11$ — subtracting instead of adding."],
          },
        },
        {
          id: "edm7-u3-onestep-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Solve each equation.",
          parts: [
            { label: "a", prompt: "Solve $3x = -18$.", marks: 2 },
            { label: "b", prompt: "Solve $x + (-4) = 7$.", marks: 2 },
            { label: "c", prompt: "Solve $\\frac{x}{5} = -6$.", marks: 2 },
            { label: "d", prompt: "Solve $-2x = 14$.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Equation solving",
                statement: "Inverse operations on both sides; watch signs.",
              },
            ],
            steps: [
              {
                reasoning: "(a) $x = -6$.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "(b) $x = 11$ — add 4.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "(c) $x = -30$ — multiply by 5.",
                marks: 2,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "(d) $x = -7$ — divide by $-2$.",
                marks: 2,
                markCode: "M",
                part: "d",
              },
            ],
            finalAnswer: "(a) $-6$ (b) $11$ (c) $-30$ (d) $-7$",
            commonErrors: [
              "Sign errors throughout.",
              "Wrong inverse operation.",
            ],
          },
        },
        {
          id: "edm7-u3-onestep-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the last two steps and the check for solving an equation. What was the original equation?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Stage", "Working"],
                rows: [
                  ["After subtracting 6", "$2x = 14$"],
                  ["After dividing by 2", "$x = 7$"],
                  ["Check", "$2(7) + 6 = 20$ ✓"],
                ],
              },
            ],
            caption:
              "Work backwards from the check to find the starting equation.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2x + 6 = 20$" },
              { id: "b", text: "$2x - 6 = 20$" },
              { id: "c", text: "$2x + 6 = 14$" },
              { id: "d", text: "$x + 6 = 20$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Reversing solution steps",
                statement:
                  "The check $2(7) + 6 = 20$ identifies the original equation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Check shows $x = 7$ satisfies $2x + 6 = 20$; the steps (−6 then ÷2) match.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only option (a) is consistent with both the steps and the check.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $2x + 6 = 20$",
            commonErrors: [
              "Choosing (c) — $2x + 6 = 14$ gives $x = 4$, not 7.",
            ],
          },
        },
        {
          id: "edm7-u3-onestep-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The table lists equations with their solutions. One row contains an incorrect solution. Which one?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Equation", "Given solution"],
                rows: [
                  ["$x + 5 = 12$", "$x = 7$"],
                  ["$4x = 36$", "$x = 9$"],
                  ["$x - 8 = -3$", "$x = -11$"],
                  ["$\\frac{x}{5} = -6$", "$x = -30$"],
                ],
              },
            ],
            caption: "Check each solution by substituting back.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x + 5 = 12$, $x = 7$" },
              { id: "b", text: "$4x = 36$, $x = 9$" },
              { id: "c", text: "$x - 8 = -3$, $x = -11$" },
              { id: "d", text: "$\\frac{x}{5} = -6$, $x = -30$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Checking solutions",
                statement: "Substitute each solution back into its equation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rows a, b, d check out; $-11 - 8 = -19 \\neq -3$, so row c is wrong — the solution is $x = 5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identifies row c as the error.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $x - 8 = -3$, $x = -11$",
            commonErrors: [
              "Assuming the printed solution is right without checking.",
            ],
          },
        },
      ],
    },
    {
      id: "edm7-u3-twostep",
      title: "Two-Step Equations",
      skill:
        "Solve equations requiring two inverse operations, with expressions on both sides.",
      lesson: {
        sections: [
          {
            heading: "Two-step equations",
            body: "Undo operations in **reverse BIDMAS order** — deal with addition/subtraction first, then multiplication/division: $2x + 5 = 13$ → subtract 5 → $2x = 8$ → divide by 2 → $x = 4$.\n\n**Expressions on both sides**: $3x + 2 = x + 10$ → collect x terms: subtract x from both sides → $2x + 2 = 10$ → $2x = 8$ → $x = 4$. Move all x to one side, numbers to the other.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Solving $2x + 5 = 13$",
                  columns: ["Step", "Operation", "Equation"],
                  rows: [
                    ["Start", "—", "$2x + 5 = 13$"],
                    ["1", "subtract 5", "$2x = 8$"],
                    ["2", "divide by 2", "$x = 4$"],
                  ],
                },
                {
                  title: "Solving $3x + 2 = x + 10$",
                  columns: ["Step", "Operation", "Equation"],
                  rows: [
                    ["Start", "—", "$3x + 2 = x + 10$"],
                    ["1", "subtract $x$", "$2x + 2 = 10$"],
                    ["2", "subtract 2", "$2x = 8$"],
                    ["3", "divide by 2", "$x = 4$"],
                  ],
                },
              ],
              caption: "Undo +/− first, then ×/÷ — reverse BIDMAS order.",
            },
          },
          {
            heading: "Common pitfalls",
            body: "**Order matters**: in $2x + 5$, the +5 was applied last — undo it first. In $2(x + 5)$, expand first or divide by 2 first. **Fractions**: clear denominators by multiplying both sides.\n\n**Always check**: substitute back into the ORIGINAL equation. $2(4) + 5 = 13$ ✓. If wrong, retrace — usually an order or sign error.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Common mistakes",
                  columns: ["Mistake", "Why it is wrong"],
                  rows: [
                    [
                      "Dividing $2x + 5$ by 2 first",
                      "Undoes ×2 before +5 — wrong order",
                    ],
                    [
                      "Treating $2(x + 5)$ as $2x + 5$",
                      "Brackets mean ×2 applies to both terms",
                    ],
                    [
                      "$2x + 3 = 15$ from $2x + 3 = x + 15$",
                      "Must subtract $x$, not 3, from the right side",
                    ],
                  ],
                },
              ],
              caption: "Check the order of operations before solving.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Two-step method",
            statement: "Undo +/− first, then ×/÷ — reverse BIDMAS.",
          },
          {
            name: "Both sides",
            statement:
              "Collect variable terms on one side, constants on other.",
          },
        ],
        workedExample: {
          problem: "Solve $3x - 4 = 11$.",
          solution:
            "Add 4: $3x = 15$; divide by 3: $x = 5$. Check: $3(5) - 4 = 11$ ✓.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Operation", "Equation"],
                rows: [
                  ["Start", "—", "$3x - 4 = 11$"],
                  ["1", "add 4", "$3x = 15$"],
                  ["2", "divide by 3", "$x = 5$"],
                  ["Check", "$3(5) - 4$", "$= 11$ ✓"],
                ],
                strongRows: [2],
              },
            ],
            caption: "Add first (undo −4), then divide — reverse BIDMAS.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u3-twostep-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Solve $2x + 3 = 11$.",
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Two-step",
                statement: "Subtract 3, then divide by 2.",
              },
            ],
            steps: [
              {
                reasoning: "$2x = 8$, $x = 4$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$x = 4$",
            commonErrors: ["Dividing first — getting $x = 7$."],
          },
        },
        {
          id: "edm7-u3-twostep-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve $5x - 7 = 18$.",
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Two-step",
                statement: "Add 7 then divide by 5.",
              },
            ],
            steps: [
              { reasoning: "$5x = 25$.", marks: 1, markCode: "M" },
              { reasoning: "$x = 5$.", marks: 1, markCode: "M" },
              {
                reasoning: "Check: $5(5) - 7 = 18$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x = 5$",
            commonErrors: ["Subtracting 7 instead of adding."],
          },
        },
        {
          id: "edm7-u3-twostep-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Solve $4x + 3 = 2x + 15$.",
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Both sides",
                statement: "Collect x terms and constants separately.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract $2x$: $2x + 3 = 15$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract 3: $2x = 12$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$x = 6$.", marks: 1, markCode: "M" },
              {
                reasoning: "Check: $24 + 3 = 27$, $12 + 15 = 27$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x = 6$",
            commonErrors: ["Not collecting like terms properly."],
          },
        },
        {
          id: "edm7-u3-twostep-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A number is doubled and 5 is added to give 21.",
          parts: [
            { label: "a", prompt: "Write this as an equation.", marks: 2 },
            { label: "b", prompt: "Solve the equation.", marks: 4 },
            { label: "c", prompt: "State the original number.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Word problems to equations",
                statement: "Translate words to algebra, solve, interpret.",
              },
            ],
            steps: [
              {
                reasoning: "$2x + 5 = 21$.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Subtract 5: $2x = 16$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Divide by 2: $x = 8$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Check: $2(8) + 5 = 21$ ✓.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Correct answer.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Original number = 8.",
                marks: 2,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer: "(a) $2x + 5 = 21$ (b) $x = 8$ (c) 8",
            commonErrors: [
              "Wrong equation — $2(x+5)$ instead of $2x+5$.",
              "Forgetting to answer the question.",
            ],
          },
        },
        {
          id: "edm7-u3-twostep-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the steps used to solve $5x - 7 = 18$. According to the table, which operation was applied FIRST?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Stage", "Equation after step"],
                rows: [
                  ["Start", "$5x - 7 = 18$"],
                  ["After step 1", "$5x = 25$"],
                  ["After step 2", "$x = 5$"],
                  ["Check", "$5(5) - 7 = 18$ ✓"],
                ],
              },
            ],
            caption: "Identify the first inverse operation from the equations.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Add 7 to both sides" },
              { id: "b", text: "Subtract 7 from both sides" },
              { id: "c", text: "Divide both sides by 5" },
              { id: "d", text: "Multiply both sides by 5" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Reverse BIDMAS order",
                statement: "Undo +/− before ×/÷: add 7 first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$5x - 7 = 18$ becomes $5x = 25$ — that is adding 7 to both sides.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Dividing by 5 comes second.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Add 7 to both sides",
            commonErrors: [
              "Choosing 'divide by 5' — that is step 2, not step 1.",
            ],
          },
        },
        {
          id: "edm7-u3-twostep-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The table shows the solution of an equation with $x$ on both sides. What was the original equation?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Operation", "Equation"],
                rows: [
                  ["Start", "—", "$4x + 3 = 2x + 15$"],
                  ["1", "subtract $2x$", "$2x + 3 = 15$"],
                  ["2", "subtract 3", "$2x = 12$"],
                  ["3", "divide by 2", "$x = 6$"],
                  ["Check", "$4(6) + 3 = 27$ and $2(6) + 15 = 27$", "✓"],
                ],
              },
            ],
            caption: "Read the check row to confirm the starting equation.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4x + 3 = 2x + 15$" },
              { id: "b", text: "$4x + 3 = 2x + 12$" },
              { id: "c", text: "$2x + 3 = 15$" },
              { id: "d", text: "$4x = 2x + 15$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Collecting like terms",
                statement: "The first step subtracts $2x$ from both sides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Step 1 turns the equation into $2x + 3 = 15$, which only comes from $4x + 3 = 2x + 15$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The check $27 = 27$ confirms $x = 6$ satisfies option (a).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $4x + 3 = 2x + 15$",
            commonErrors: [
              "Choosing (c) — that is the equation AFTER step 1, not the original.",
            ],
          },
        },
      ],
    },
  ],
};
