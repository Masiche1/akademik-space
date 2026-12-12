import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "edpm3-u6-lesson-6-1",
  code: "6.1",
  title: "Equivalent Fractions and Fractions of Amounts",
  goal: "I can equivalent Fractions and Fractions of Amounts with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Fractions, Measure and Problem Solving",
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
      id: "edpm3-u6-lesson-6-1-c1",
      title: "Equivalent Fractions and Fractions of Amounts — part 1",
      skill:
        "Apply equivalent fractions and fractions of amounts skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore equivalent fractions and fractions of amounts as part of fractions, measure and problem solving. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 6.5], y: [-1.4, 2.2] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [2, 0],
                    [2, 1],
                    [0, 1],
                  ],
                  fill: "none",
                },
                {
                  t: "segment",
                  from: [1, 0],
                  to: [1, 1],
                },
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1],
                  ],
                  fill: "url(#g-amber)",
                },
                {
                  t: "label",
                  at: [1, -0.45],
                  text: "1/2",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [3.5, 0],
                    [5.5, 0],
                    [5.5, 1],
                    [3.5, 1],
                  ],
                  fill: "none",
                },
                {
                  t: "segment",
                  from: [4.25, 0],
                  to: [4.25, 1],
                },
                {
                  t: "segment",
                  from: [5, 0],
                  to: [5, 1],
                },
                {
                  t: "region",
                  points: [
                    [3.5, 0],
                    [4.25, 0],
                    [4.25, 1],
                    [3.5, 1],
                  ],
                  fill: "url(#g-amber)",
                },
                {
                  t: "region",
                  points: [
                    [4.25, 0],
                    [5, 0],
                    [5, 1],
                    [4.25, 1],
                  ],
                  fill: "url(#g-amber)",
                },
                {
                  t: "label",
                  at: [4.5, -0.45],
                  text: "2/4",
                  anchor: "middle",
                },
              ],
              caption:
                "1/2 and 2/4 shade the same amount — they are equivalent fractions.",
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
              "Apply the main methods and facts for equivalent fractions and fractions of amounts.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u6-l1c1q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out 126 + 82.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 208 }],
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
                working: "208",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "208",
          },
        },
        {
          id: "edpm3-u6-l1c1q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out 12 × 5.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 60 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiplication",
                statement: "Inverse operations.",
              },
            ],
            steps: [
              {
                reasoning: "Use the times-table fact.",
                working: "60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60",
          },
        },
        {
          id: "edpm3-u6-l1c1q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Write 2/6 as an equivalent fraction with denominator 12.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.3333333333333333 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Equivalent fractions",
                statement: "Multiply top and bottom by the same number.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply numerator and denominator by 2.",
                working: "4/12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4/12",
          },
        },
        {
          id: "edpm3-u6-l1c1q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ribbon is 9 m 2 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 902, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Metric conversion",
                statement: "1 m = 100 cm = 1000 mm.",
              },
            ],
            steps: [
              {
                reasoning: "1 m = 100 cm.",
                working: "902",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "902 cm",
          },
        },
        {
          id: "edpm3-u6-l1c1q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "A hexagon has sides of length 9 cm each. Work out its perimeter.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 54, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Perimeter",
                statement: "Total distance around the edge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add all the side lengths (or multiply side length by number of sides).",
                working: "9×6=54",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "54 cm",
          },
        },
        {
          id: "edpm3-u6-l1c1q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The diagram shows a fraction bar. What fraction is shaded? Give your answer in its simplest form.",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 4.8], y: [-1.4, 2] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 1],
                  [0, 1],
                ],
                fill: "none",
              },
              { t: "segment", from: [1, 0], to: [1, 1] },
              { t: "segment", from: [2, 0], to: [2, 1] },
              { t: "segment", from: [3, 0], to: [3, 1] },
              {
                t: "region",
                points: [
                  [0, 0],
                  [1, 0],
                  [1, 1],
                  [0, 1],
                ],
                fill: "url(#g-amber)",
              },
              {
                t: "region",
                points: [
                  [1, 0],
                  [2, 0],
                  [2, 1],
                  [1, 1],
                ],
                fill: "url(#g-amber)",
              },
            ],
            caption: "The bar is split into 4 equal parts.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2/4" },
              { id: "b", text: "1/2" },
              { id: "c", text: "1/4" },
              { id: "d", text: "3/4" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fraction",
                statement:
                  "Shaded parts out of equal parts; simplify by common factors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "2 of 4 parts are shaded: 2/4, which simplifies to 1/2.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 1/2",
            commonErrors: [
              "Choosing 2/4 — the question asks for the simplest form.",
            ],
          },
        },
      ],
    },
    {
      id: "edpm3-u6-lesson-6-1-c2",
      title: "Equivalent Fractions and Fractions of Amounts — part 2",
      skill:
        "Apply equivalent fractions and fractions of amounts skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore equivalent fractions and fractions of amounts as part of fractions, measure and problem solving. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 6.5], y: [-1.4, 2.2] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [2, 0],
                    [2, 1],
                    [0, 1],
                  ],
                  fill: "none",
                },
                {
                  t: "segment",
                  from: [1, 0],
                  to: [1, 1],
                },
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1],
                  ],
                  fill: "url(#g-amber)",
                },
                {
                  t: "label",
                  at: [1, -0.45],
                  text: "1/2",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [3.5, 0],
                    [5.5, 0],
                    [5.5, 1],
                    [3.5, 1],
                  ],
                  fill: "none",
                },
                {
                  t: "segment",
                  from: [4.25, 0],
                  to: [4.25, 1],
                },
                {
                  t: "segment",
                  from: [5, 0],
                  to: [5, 1],
                },
                {
                  t: "region",
                  points: [
                    [3.5, 0],
                    [4.25, 0],
                    [4.25, 1],
                    [3.5, 1],
                  ],
                  fill: "url(#g-amber)",
                },
                {
                  t: "region",
                  points: [
                    [4.25, 0],
                    [5, 0],
                    [5, 1],
                    [4.25, 1],
                  ],
                  fill: "url(#g-amber)",
                },
                {
                  t: "label",
                  at: [4.5, -0.45],
                  text: "2/4",
                  anchor: "middle",
                },
              ],
              caption:
                "1/2 and 2/4 shade the same amount — they are equivalent fractions.",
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
              "Apply the main methods and facts for equivalent fractions and fractions of amounts.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u6-l1c2q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 9 ÷ 3.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Division",
                statement: "Inverse operations.",
              },
            ],
            steps: [
              {
                reasoning: "Think of the times-table fact.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "edpm3-u6-l1c2q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Write 3/8 as an equivalent fraction with denominator 16.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.375 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Equivalent fractions",
                statement: "Multiply top and bottom by the same number.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply numerator and denominator by 2.",
                working: "6/16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6/16",
          },
        },
        {
          id: "edpm3-u6-l1c2q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ribbon is 5 m 4 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 504, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Metric conversion",
                statement: "1 m = 100 cm = 1000 mm.",
              },
            ],
            steps: [
              {
                reasoning: "1 m = 100 cm.",
                working: "504",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "504 cm",
          },
        },
        {
          id: "edpm3-u6-l1c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A octagon has sides of length 9 cm each. Work out its perimeter.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 72, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Perimeter",
                statement: "Total distance around the edge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add all the side lengths (or multiply side length by number of sides).",
                working: "9×8=72",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "72 cm",
          },
        },
        {
          id: "edpm3-u6-l1c2q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is a database?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An organised collection of data" },
              { id: "b", text: "A computer game" },
              { id: "c", text: "A type of cable" },
              { id: "d", text: "A screen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Data",
                statement: "Database = organised data.",
              },
            ],
            steps: [
              {
                reasoning: "Database = organised data.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** An organised collection of data",
          },
        },
        {
          id: "edpm3-u6-l1c2q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows fractions of 24. Which fraction of 24 gives 8?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Fractions of 24",
                columns: ["Fraction", "Amount"],
                rows: [
                  ["1/2 of 24", "12"],
                  ["1/4 of 24", "6"],
                  ["1/3 of 24", "8"],
                  ["1/6 of 24", "4"],
                ],
              },
            ],
            caption: "Find the row where the amount is 8.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1/4" },
              { id: "b", text: "1/3" },
              { id: "c", text: "1/6" },
              { id: "d", text: "1/2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction of an amount",
                statement:
                  "Read the table to match the fraction to its amount.",
              },
            ],
            steps: [
              {
                reasoning: "The row with amount 8 is 1/3 of 24.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 1/3",
            commonErrors: [
              "Reading the wrong column — match the amount, not the fraction column.",
            ],
          },
        },
      ],
    },
  ],
};
