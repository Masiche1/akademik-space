import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "edpm6-u6-lesson-6-1",
  code: "6.1",
  title: "Expressions, Formulae and Equations",
  goal: "I can expressions, Formulae and Equations with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Algebra, Ratio and Examination Skills",
  ],
  vocabulary: [
    {
      term: "Place value",
      definition: "The value of a digit depends on its position in the number.",
    },
    {
      term: "Inverse operation",
      definition:
        "The operation that undoes another, e.g. subtraction undoes addition.",
    },
    {
      term: "Factor",
      definition: "A number that divides exactly into another number.",
    },
    {
      term: "Multiple",
      definition: "The result of multiplying a number by an integer.",
    },
  ],
  concepts: [
    {
      id: "edpm6-u6-lesson-6-1-c1",
      title: "Expressions, Formulae and Equations — part 1",
      skill: "Apply expressions, formulae and equations skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore expressions, formulae and equations as part of algebra, ratio and examination skills. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Words to expressions",
                  columns: ["Words", "Expression"],
                  rows: [
                    ["5 more than $n$", "$n + 5$"],
                    ["3 times $n$", "$3n$"],
                    ["half of $n$", "$\\frac{n}{2}$"],
                    ["$n$ decreased by 4", "$n - 4$"],
                    ["7 less than $m$", "$m - 7$"],
                  ],
                },
              ],
              caption:
                "The letter stands for the unknown number; the operation tells you what to do.",
            },
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for expressions, formulae and equations.",
          },
        ],
      },
      questions: [
        {
          id: "edpm6-u6-l1c1q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out 621 + 430.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1051 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Addition",
                statement: "Column method with carrying/borrowing.",
              },
            ],
            steps: [
              {
                reasoning: "Add, carrying where needed.",
                working: "1051",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1051",
          },
        },
        {
          id: "edpm6-u6-l1c1q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out 15 × 6.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 90 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiplication",
                statement: "Partition method.",
              },
            ],
            steps: [
              {
                reasoning: "Partition and multiply, or use a known fact.",
                working: "90",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90",
          },
        },
        {
          id: "edpm6-u6-l1c1q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 5/4 × 2/3. Give your answer in its simplest form.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6/6" },
              { id: "b", text: "10/12" },
              { id: "c", text: "5/7" },
              { id: "d", text: "5/6" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction multiplication",
                statement:
                  "Multiply numerators and denominators; simplify by common factors.",
              },
            ],
            steps: [
              {
                reasoning: "(5×2)/(4×3) = 10/12 = 5/6.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 5/6",
            commonErrors: ["Adding denominators instead of multiplying them."],
          },
        },
        {
          id: "edpm6-u6-l1c1q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A parcel weighs 8 kg 578 g. Write its mass in grams.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 8578, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Metric conversion",
                statement: "1 kg = 1000 g; 1 l = 1000 ml.",
              },
            ],
            steps: [
              {
                reasoning: "1 kg = 1000 g.",
                working: "8578",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8578 g",
          },
        },
        {
          id: "edpm6-u6-l1c1q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A square has side length 6 cm. Work out its area.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 36, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Area of square", statement: "A = s²." },
            ],
            steps: [
              {
                reasoning: "Area of square = side × side.",
                working: "6×6=36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "36 cm²",
          },
        },
        {
          id: "edpm6-u6-l1c1q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table pairs words with expressions. Which expression matches 'double $p$ plus 3'?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Words to expressions",
                columns: ["Words", "Expression"],
                rows: [
                  ["5 more than $n$", "$n + 5$"],
                  ["3 times $n$", "$3n$"],
                  ["half of $n$", "$\\frac{n}{2}$"],
                  ["$n$ decreased by 4", "$n - 4$"],
                ],
              },
            ],
            caption:
              "Use the pattern in the table to build the new expression.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2p + 3$" },
              { id: "b", text: "$p + 6$" },
              { id: "c", text: "$3p + 2$" },
              { id: "d", text: "$\\frac{p}{2} + 3$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Writing expressions",
                statement: "'Double $p$' = $2p$; 'plus 3' = $+3$.",
              },
            ],
            steps: [
              {
                reasoning: "Double $p$ is $2p$, and plus 3 gives $2p + 3$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $2p + 3$",
            commonErrors: [
              "Writing $p + 6$ — doubling applies to $p$, not to the 3.",
            ],
          },
        },
      ],
    },
    {
      id: "edpm6-u6-lesson-6-1-c2",
      title: "Expressions, Formulae and Equations — part 2",
      skill: "Apply expressions, formulae and equations skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore expressions, formulae and equations as part of algebra, ratio and examination skills. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Words to expressions",
                  columns: ["Words", "Expression"],
                  rows: [
                    ["5 more than $n$", "$n + 5$"],
                    ["3 times $n$", "$3n$"],
                    ["half of $n$", "$\\frac{n}{2}$"],
                    ["$n$ decreased by 4", "$n - 4$"],
                    ["7 less than $m$", "$m - 7$"],
                  ],
                },
              ],
              caption:
                "The letter stands for the unknown number; the operation tells you what to do.",
            },
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for expressions, formulae and equations.",
          },
        ],
      },
      questions: [
        {
          id: "edpm6-u6-l1c2q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out 13 × 4.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 52 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiplication",
                statement: "Partition method.",
              },
            ],
            steps: [
              {
                reasoning: "Partition and multiply, or use a known fact.",
                working: "52",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "52",
          },
        },
        {
          id: "edpm6-u6-l1c2q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 2/3 × 5/4. Give your answer in its simplest form.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5/7" },
              { id: "b", text: "10/12" },
              { id: "c", text: "5/6" },
              { id: "d", text: "11/6" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction multiplication",
                statement:
                  "Multiply numerators and denominators; simplify by common factors.",
              },
            ],
            steps: [
              {
                reasoning: "(2×5)/(3×4) = 10/12 = 5/6.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 5/6",
            commonErrors: ["Adding denominators instead of multiplying them."],
          },
        },
        {
          id: "edpm6-u6-l1c2q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A parcel weighs 3 kg 863 g. Write its mass in grams.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 3863, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Metric conversion",
                statement: "1 kg = 1000 g; 1 l = 1000 ml.",
              },
            ],
            steps: [
              {
                reasoning: "1 kg = 1000 g.",
                working: "3863",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3863 g",
          },
        },
        {
          id: "edpm6-u6-l1c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A square has side length 7 cm. Work out its area.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 49, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Area of square", statement: "A = s²." },
            ],
            steps: [
              {
                reasoning: "Area of square = side × side.",
                working: "7×7=49",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "49 cm²",
          },
        },
        {
          id: "edpm6-u6-l1c2q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why use a spreadsheet for data?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It can calculate and sort automatically" },
              { id: "b", text: "It looks nice" },
              { id: "c", text: "It is free" },
              { id: "d", text: "It is faster than paper" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Data",
                statement: "Spreadsheets automate calculations.",
              },
            ],
            steps: [
              {
                reasoning: "Spreadsheets automate calculations.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It can calculate and sort automatically",
          },
        },
        {
          id: "edpm6-u6-l1c2q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table pairs words with expressions. When $n = 6$, what is the value of the expression paired with '3 times $n$'?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Words to expressions",
                columns: ["Words", "Expression"],
                rows: [
                  ["5 more than $n$", "$n + 5$"],
                  ["3 times $n$", "$3n$"],
                  ["half of $n$", "$\\frac{n}{2}$"],
                ],
              },
            ],
            caption: "Find the expression, then substitute $n = 6$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 18 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Substitution",
                statement: "'3 times $n$' = $3n$; substitute $n = 6$.",
              },
            ],
            steps: [
              {
                reasoning: "The expression for '3 times $n$' is $3n$.",
                working: "$3n$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $n = 6$: $3 \\times 6 = 18$.",
                working: "18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "18",
            commonErrors: ["Adding instead of multiplying: $6 + 3 = 9$."],
          },
        },
      ],
    },
  ],
};
