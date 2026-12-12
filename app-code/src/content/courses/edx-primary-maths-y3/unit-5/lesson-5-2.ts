import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "edpm3-u5-lesson-5-2",
  code: "5.2",
  title: "Short Multiplication and Division",
  goal: "I can short Multiplication and Division with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Times Tables and Written Methods",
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
      id: "edpm3-u5-lesson-5-2-c1",
      title: "Short Multiplication and Division — part 1",
      skill: "Apply short multiplication and division skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore short multiplication and division as part of times tables and written methods. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Short multiplication: 34 × 6",
                  columns: ["Step", "Working"],
                  rows: [
                    ["Ones", "6 × 4 = 24 — write 4, carry 2"],
                    ["Tens", "6 × 3 = 18, + 2 carried = 20"],
                    ["Answer", "204"],
                  ],
                  strongRows: [2],
                },
              ],
              caption:
                "Multiply the ones first, then the tens, carrying where needed.",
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
              "Apply the main methods and facts for short multiplication and division.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u5-l2c1q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 119 − 4.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 115 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Subtraction",
                statement: "Column method with carrying/borrowing.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract, borrowing where needed.",
                working: "115",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "115",
          },
        },
        {
          id: "edpm3-u5-l2c1q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out 72 ÷ 6.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 12 }],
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
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
          },
        },
        {
          id: "edpm3-u5-l2c1q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Write 6/8 as an equivalent fraction with denominator 16.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.75 }],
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
                working: "12/16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12/16",
          },
        },
        {
          id: "edpm3-u5-l2c1q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A ribbon is 4 m 4 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 404, unit: "cm" }],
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
                working: "404",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "404 cm",
          },
        },
        {
          id: "edpm3-u5-l2c1q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A rectangle has sides of length 11 cm each. Work out its perimeter.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1, 7] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [5, 0],
                  [5, 5],
                  [0, 5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [2.5, -0.7], text: "11 cm", offset: [0, -0.3] },
              { t: "label", at: [5.6, 2.5], text: "11 cm", offset: [0, 0] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 44, unit: "cm" }],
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
                working: "11×4=44",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "44 cm",
          },
        },
        {
          id: "edpm3-u5-l2c1q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows a multiplication grid. What is the missing value?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Multiplication grid",
                columns: ["", "4", "5", "6"],
                rows: [
                  ["3", "12", "15", "18"],
                  ["4", "16", "20", "24"],
                  ["5", "20", "?", "30"],
                  ["6", "24", "30", "36"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Missing value", answer: 25 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiplication grid",
                statement: "5 × 5 = 25.",
              },
            ],
            steps: [
              {
                reasoning: "The missing cell is row 5, column 5: 5 × 5 = 25.",
                working: "25",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 25.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "25",
            commonErrors: ["Reading the wrong row or column."],
          },
        },
      ],
    },
    {
      id: "edpm3-u5-lesson-5-2-c2",
      title: "Short Multiplication and Division — part 2",
      skill: "Apply short multiplication and division skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore short multiplication and division as part of times tables and written methods. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Short division: 96 ÷ 4",
                  columns: ["Step", "Working"],
                  rows: [
                    ["9 ÷ 4", "2 remainder 1 — write 2"],
                    ["Bring down 6", "16 ÷ 4 = 4"],
                    ["Answer", "24"],
                  ],
                  strongRows: [2],
                },
              ],
              caption:
                "Divide each place value in turn, bringing down the next digit.",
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
              "Apply the main methods and facts for short multiplication and division.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u5-l2c2q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 8 × 12.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 96 }],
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
                working: "96",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "96",
          },
        },
        {
          id: "edpm3-u5-l2c2q2",
          difficulty: "challenge",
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
          id: "edpm3-u5-l2c2q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A ribbon is 4 m 9 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 409, unit: "cm" }],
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
                working: "409",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "409 cm",
          },
        },
        {
          id: "edpm3-u5-l2c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A octagon has sides of length 8 cm each. Work out its perimeter.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1, 7] },
            elements: [
              {
                t: "polygon",
                points: [
                  [2, 0],
                  [6, 0],
                  [7.5, 2.9],
                  [6.2, 6],
                  [3.8, 6],
                  [2.5, 2.9],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [4, -0.7], text: "8 cm", offset: [0, -0.3] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 64, unit: "cm" }],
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
                working: "8×8=64",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "64 cm",
          },
        },
        {
          id: "edpm3-u5-l2c2q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The bar shows 12 counters split into 4 equal groups. How many counters are in each group?",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 10.5], y: [-1.5, 3] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [2.5, 0],
                  [2.5, 1],
                  [0, 1],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [2.5, 0],
                  [5, 0],
                  [5, 1],
                  [2.5, 1],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [5, 0],
                  [7.5, 0],
                  [7.5, 1],
                  [5, 1],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [7.5, 0],
                  [10, 0],
                  [10, 1],
                  [7.5, 1],
                ],
                fill: "url(#g-blue)",
              },
              { t: "segment", from: [0, 0], to: [10, 0] },
              { t: "segment", from: [0, 1], to: [10, 1] },
              { t: "segment", from: [2.5, 0], to: [2.5, 1] },
              { t: "segment", from: [5, 0], to: [5, 1] },
              { t: "segment", from: [7.5, 0], to: [7.5, 1] },
              { t: "label", at: [5, 1.7], text: "12 ÷ 4 = ?", offset: [0, 0] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Each group", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Division as sharing",
                statement: "12 ÷ 4 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Share 12 counters into 4 equal groups: 12 ÷ 4 = 3.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 3 counters.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Counting the groups instead of the counters in one group.",
            ],
          },
        },
        {
          id: "edpm3-u5-l2c2q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'filter' do to data?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shows only matching items" },
              { id: "b", text: "Deletes all data" },
              { id: "c", text: "Sorts alphabetically" },
              { id: "d", text: "Prints data" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Data",
                statement: "Filter = select subset.",
              },
            ],
            steps: [
              { reasoning: "Filter = select subset.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** Shows only matching items",
          },
        },
      ],
    },
  ],
};
