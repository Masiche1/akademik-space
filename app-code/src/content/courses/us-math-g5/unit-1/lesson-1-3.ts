import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "m5-u1-lesson-1-3",
  code: "1-3",
  title: "Multi-Digit Division",
  goal: "I CAN divide multi-digit numbers fluently.",
  standards: ["5.NBT.B.6"],
  vocabulary: [
    { term: "Divide", definition: "Split into parts." },
    { term: "Quotient", definition: "Answer." },
    { term: "Dividend", definition: "Number divided." },
    { term: "Divisor", definition: "Number divided by." },
    { term: "Remainder", definition: "Left over." },
    { term: "Algorithm", definition: "Step-by-step." },
    { term: "Estimate", definition: "Check." },
    { term: "Check", definition: "Multiply to verify." },
  ],
  concepts: [
    {
      id: "m5-u1-multi-digit-divide",
      title: "Multi-digit division",
      skill: "Divide multi-digit numbers using the standard algorithm.",
      lesson: {
        sections: [
          {
            heading: "Algorithm",
            body: "Divide one place at a time: **quotient** digit above dividend, **multiply**, **subtract**, **bring down** next digit, repeat.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Long division steps",
                  columns: [
                    "Step",
                    "Divide",
                    "Multiply",
                    "Subtract",
                    "Bring down",
                  ],
                  rows: [
                    [
                      "1",
                      "$56 \\div 15 = 3$",
                      "$15 \\times 3 = 45$",
                      "$56-45=11$",
                      "$3$",
                    ],
                    [
                      "2",
                      "$117 \\div 15 = 7$",
                      "$15 \\times 7 = 105$",
                      "$117-105=12$",
                      "$6$",
                    ],
                  ],
                },
              ],
            },
          },
          {
            heading: "Example",
            body: "$5,670 \\div 15$: 15 into 56 = 3, bring down; 15 into 17 = 1; 15 into 20 = 1 r5 -> **378 r5**.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "$5{,}670 \\div 15$",
                  columns: ["Step", "Working", "Result"],
                  rows: [
                    ["$15$ into $56$", "$15 \\times 3 = 45$", "$3$ r $11$"],
                    ["Bring down $7$", "$15$ into $117$", "$7$ r $12$"],
                    ["Bring down $0$", "$15$ into $120$", "$8$ r $0$"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          {
            name: "Divide",
            statement: "Dividend / divisor = quotient + remainder.",
          },
        ],
        workedExample: {
          problem: "Calculate $4,536 \\div 12$.",
          solution:
            "12 into 45 = 3 r9; bring down 3: 12 into 93 = 7 r9; bring down 6: 12 into 96 = 8. **Answer: 378.**",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Divide", "Quotient digit"],
                rows: [
                  ["$45 \\div 12$", "$12 \\times 3 = 36$, r $9$", "$3$"],
                  ["$93 \\div 12$", "$12 \\times 7 = 84$, r $9$", "$7$"],
                  ["$96 \\div 12$", "$12 \\times 8 = 96$, r $0$", "$8$"],
                ],
                strongRows: [2],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "m5-u1-multi-digit-divide-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $4,536 \\div 12$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "378",
              },
              {
                id: "b",
                text: "378 r6",
              },
              {
                id: "c",
                text: "379",
              },
              {
                id: "d",
                text: "377",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "4,536 / 12 = 378.",
              },
            ],
            steps: [
              {
                reasoning: "4,536 / 12 = 378.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "378",
            commonErrors: ["Wrong quotient."],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is $6,789 \\div 15$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "452 r9",
              },
              {
                id: "b",
                text: "453",
              },
              {
                id: "c",
                text: "452",
              },
              {
                id: "d",
                text: "451 r14",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "6,789 / 15 = 452 r 9.",
              },
            ],
            steps: [
              {
                reasoning: "6,789 / 15 = 452 r 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "452 r9",
            commonErrors: ["Wrong remainder."],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Calculate $8,976 \\div 24$ and $5,670 \\div 15$. Show work.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Divide",
                statement: "374 and 378.",
              },
            ],
            steps: [
              {
                reasoning: "Divides both.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**8,976 / 24 = 374; 5,670 / 15 = 378**",
            commonErrors: ["Wrong quotients.", "Missing work."],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To check division, you should...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "add",
              },
              {
                id: "b",
                text: "multiply quotient by divisor and add remainder",
              },
              {
                id: "c",
                text: "subtract",
              },
              {
                id: "d",
                text: "estimate",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Multiply + add remainder.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply + add remainder.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "multiply quotient by divisor and add remainder",
            commonErrors: ["Wrong check."],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Divide $12,345 \\div 25$. Show each step of the algorithm.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Divide",
                statement: "493 r20.",
              },
            ],
            steps: [
              {
                reasoning: "Shows steps.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct answer.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**12,345 / 25 = 493 r 20**",
            commonErrors: ["Wrong quotient.", "Missing steps."],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Divide" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Answer.",
              },
              {
                id: "b",
                text: "Split into parts.",
              },
              {
                id: "c",
                text: "Number divided.",
              },
              {
                id: "d",
                text: "Number divided by.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Divide" means Split into parts.',
              },
            ],
            steps: [
              {
                reasoning: '"Divide" means Split into parts.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Divide** = Split into parts.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Quotient" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Number divided.",
              },
              {
                id: "b",
                text: "Number divided by.",
              },
              {
                id: "c",
                text: "Left over.",
              },
              {
                id: "d",
                text: "Answer.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Quotient" means Answer.',
              },
            ],
            steps: [
              {
                reasoning: '"Quotient" means Answer.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Quotient** = Answer.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Dividend" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Number divided by.",
              },
              {
                id: "b",
                text: "Number divided.",
              },
              {
                id: "c",
                text: "Left over.",
              },
              {
                id: "d",
                text: "Step-by-step.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Dividend" means Number divided.',
              },
            ],
            steps: [
              {
                reasoning: '"Dividend" means Number divided.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Dividend** = Number divided.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u1-multi-digit-divide-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the steps of a long division. What is the quotient and remainder for $8{,}547 \\div 24$?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Long division steps",
                columns: ["Step", "Divide", "Result"],
                rows: [
                  ["$85 \\div 24$", "$24 \\times 3 = 72$", "$3$ r $13$"],
                  ["$134 \\div 24$", "$24 \\times 5 = 120$", "$5$ r $14$"],
                  ["$147 \\div 24$", "$24 \\times 6 = 144$", "$6$ r $3$"],
                ],
              },
            ],
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Read long division",
                statement:
                  "The quotient digits in order give the quotient; the final remainder stays.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Quotient digits are $3$, $5$, $6$ in order, so quotient $356$ with remainder $3$.",
                working: "356 R 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: $24 \\times 356 = 8{,}544$ and $8{,}544 + 3 = 8{,}547$ ✓.",
                working: "356 R 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$356$ R $3$",
            commonErrors: [
              "Reading the remainder digits as part of the quotient.",
            ],
          },
        },
      ],
    },
  ],
};
