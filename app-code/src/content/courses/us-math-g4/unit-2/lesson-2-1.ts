import type { Lesson } from "../../../types.ts";

export const lesson21: Lesson = {
  id: "m4-u2-lesson-2-1",
  code: "2-1",
  title: "Add and Subtract with Regrouping",
  goal: "I CAN add and subtract multi-digit numbers with regrouping.",
  standards: ["4.NBT.B.4"],
  vocabulary: [
    { term: "Regroup", definition: "Carry or borrow." },
    { term: "Add", definition: "Combine numbers." },
    { term: "Subtract", definition: "Take away." },
    { term: "Column", definition: "Line up digits." },
    { term: "Ones", definition: "Rightmost place." },
    { term: "Carry", definition: "Move to next place." },
    { term: "Borrow", definition: "Take from next place." },
    { term: "Estimate", definition: "Check reasonableness." },
  ],
  concepts: [
    {
      id: "m4-u2-add-subtract-regroup",
      title: "Add and subtract with regrouping",
      skill: "Add and subtract multi-digit numbers using regrouping.",
      lesson: {
        sections: [
          {
            heading: "Line up and regroup",
            body: "To **add**, line up digits by place value. If a column sums to 10+, **regroup** (carry) to the next place. To **subtract**, **borrow** when needed.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Column addition with carrying",
                  columns: ["", "Thousands", "Hundreds", "Tens", "Ones"],
                  rows: [
                    ["$4{,}567$", "$4$", "$5$", "$6$", "$7$"],
                    ["$+\\,3{,}289$", "$3$", "$2$", "$8$", "$9$"],
                    ["Carries", "", "$1$", "$1$", "$1$"],
                    ["Total", "$7$", "$8$", "$5$", "$6$"],
                  ],
                  strongRows: [3],
                },
              ],
              caption:
                "Work from the ones column; carry $1$ whenever a column reaches $10$.",
            },
          },
          {
            heading: "Estimate first",
            body: "**Estimate** before you compute to check if your answer is reasonable: 4,567 + 3,210 ≈ 7,777.",
          },
        ],
        keyFormulas: [
          {
            name: "Add",
            statement:
              "Ones -> tens -> hundreds -> thousands; carry when >= 10.",
          },
          { name: "Subtract", statement: "Borrow when digit < subtrahend." },
        ],
        workedExample: {
          problem: "Calculate 4,567 + 3,289.",
          solution:
            "Ones: 7+9=16, write 6 carry 1. Tens: 6+8+1=15, write 5 carry 1. Hundreds: 5+2+1=8. Thousands: 4+3=7. **Answer: 7,856.**",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["", "Thousands", "Hundreds", "Tens", "Ones"],
                rows: [
                  ["$4{,}567$", "$4$", "$5$", "$6$", "$7$"],
                  ["$+\\,3{,}289$", "$3$", "$2$", "$8$", "$9$"],
                  ["Carries", "", "$1$", "$1$", "$1$"],
                  ["Total", "$7$", "$8$", "$5$", "$6$"],
                ],
                strongRows: [3],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "m4-u2-add-subtract-regroup-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 4,567 + 3,289?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7,856",
              },
              {
                id: "b",
                text: "7,756",
              },
              {
                id: "c",
                text: "8,856",
              },
              {
                id: "d",
                text: "7,866",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7,856 after regrouping.",
              },
            ],
            steps: [
              {
                reasoning: "7,856 after regrouping.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "7,856",
            commonErrors: ["Misses carry."],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 8,432 - 3,567?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4,875",
              },
              {
                id: "b",
                text: "4,765",
              },
              {
                id: "c",
                text: "5,865",
              },
              {
                id: "d",
                text: "4,865",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "8,432 - 3,567 = 4,865 after borrowing through the tens and hundreds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ones: borrow, $12-7=5$. Tens: borrow, $12-6=6$. Hundreds: borrow, $13-5=8$. Thousands: $7-3=4$. So $8{,}432-3{,}567=4{,}865$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4,865",
            commonErrors: ["Wrong subtraction."],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate 6,789 + 4,321 and 9,876 - 5,432. Show your work.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Add/subtract",
                statement: "11,110 and 4,444.",
              },
            ],
            steps: [
              {
                reasoning: "Adds correctly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtracts correctly.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**6,789 + 4,321 = 11,110; 9,876 - 5,432 = 4,444**",
            commonErrors: ["Wrong answers.", "Missing work."],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Estimate: 3,456 + 4,567 is about...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7,000",
              },
              {
                id: "b",
                text: "8,000",
              },
              {
                id: "c",
                text: "9,000",
              },
              {
                id: "d",
                text: "10,000",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "3,000 + 5,000 = 8,000.",
              },
            ],
            steps: [
              {
                reasoning: "3,000 + 5,000 = 8,000.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8,000",
            commonErrors: ["Poor estimate."],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Solve: A store sells 4,567 toys and 3,289 games. How many items total? Then it sells 2,156 items. How many left?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Add/subtract",
                statement: "Total + remaining.",
              },
            ],
            steps: [
              {
                reasoning: "Finds total.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Finds remaining.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**4,567 + 3,289 = 7,856; 7,856 - 2,156 = 5,700**",
            commonErrors: ["Wrong answers.", "Only one step."],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Regroup" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Combine numbers.",
              },
              {
                id: "b",
                text: "Carry or borrow.",
              },
              {
                id: "c",
                text: "Take away.",
              },
              {
                id: "d",
                text: "Line up digits.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Regroup" means Carry or borrow.',
              },
            ],
            steps: [
              {
                reasoning: '"Regroup" means Carry or borrow.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Regroup** = Carry or borrow.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Add" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Take away.",
              },
              {
                id: "b",
                text: "Line up digits.",
              },
              {
                id: "c",
                text: "Rightmost place.",
              },
              {
                id: "d",
                text: "Combine numbers.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Add" means Combine numbers.',
              },
            ],
            steps: [
              {
                reasoning: '"Add" means Combine numbers.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Add** = Combine numbers.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Subtract" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Line up digits.",
              },
              {
                id: "b",
                text: "Take away.",
              },
              {
                id: "c",
                text: "Rightmost place.",
              },
              {
                id: "d",
                text: "Move to next place.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Subtract" means Take away.',
              },
            ],
            steps: [
              {
                reasoning: '"Subtract" means Take away.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Subtract** = Take away.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u2-add-subtract-regroup-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The column addition is shown with one digit missing from the answer. What digit replaces the question mark?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: [
                  "",
                  "Ten thousands",
                  "Thousands",
                  "Hundreds",
                  "Tens",
                  "Ones",
                ],
                rows: [
                  ["$6{,}789$", "", "$6$", "$7$", "$8$", "$9$"],
                  ["$+\\,3{,}456$", "", "$3$", "$4$", "$5$", "$6$"],
                  ["Carries", "", "$1$", "$1$", "$1$", ""],
                  ["Total", "$1$", "$0$", "?", "$4$", "$5$"],
                ],
                strongRows: [3],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$4$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Column addition",
                statement:
                  "Add each column from the right, carrying when the sum is $10$ or more.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ones $9+6=15$ write $5$ carry $1$; tens $8+5+1=14$ write $4$ carry $1$; hundreds $7+4+1=12$ write $2$ carry $1$; thousands $6+3+1=10$ write $0$ carry $1$; ten thousands $=1$. The hundreds digit is $2$.",
                working: "6,789 + 3,456 = 10,245",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: [
              "Forgetting the carried $1$ in the hundreds column, giving $1$ instead of $2$.",
            ],
          },
        },
      ],
    },
  ],
};
