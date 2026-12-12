import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "edpm4-u5-lesson-5-2",
  code: "5.2",
  title: "Negative Numbers and Roman Numerals",
  goal: "I can negative Numbers and Roman Numerals with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Number, Factors and Multiples",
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
      id: "edpm4-u5-lesson-5-2-c1",
      title: "Negative Numbers and Roman Numerals — part 1",
      skill: "Apply negative numbers and roman numerals skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore negative numbers and roman numerals as part of number, factors and multiples. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "geometry",
              view: { x: [-6.4, 6.4], y: [-1.8, 1.6] },
              elements: [
                {
                  t: "line",
                  through: [
                    [-5, 0],
                    [5, 0],
                  ],
                },
                ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((x) => ({
                  t: "segment" as const,
                  from: [x, -0.18] as [number, number],
                  to: [x, 0.18] as [number, number],
                })),
                {
                  t: "label",
                  at: [-5, -0.55],
                  text: "−5",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-3, -0.55],
                  text: "−3",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-1, -0.55],
                  text: "−1",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [0, -0.55],
                  text: "0",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [2, -0.55],
                  text: "2",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [5, -0.55],
                  text: "5",
                  anchor: "middle",
                },
              ],
              caption: "Negative numbers sit to the left of zero.",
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
              "Apply the main methods and facts for negative numbers and roman numerals.",
          },
        ],
      },
      questions: [
        {
          id: "edpm4-u5-l2c1q1",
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
          id: "edpm4-u5-l2c1q2",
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
          id: "edpm4-u5-l2c1q3",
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
          id: "edpm4-u5-l2c1q4",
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
          id: "edpm4-u5-l2c1q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A rectangle has sides of length 11 cm each. Work out its perimeter.",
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
          id: "edpm4-u5-l2c1q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows the temperature each morning. What is the lowest temperature recorded?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Morning temperatures",
                columns: ["Day", "Temperature"],
                rows: [
                  ["Monday", "−2°C"],
                  ["Tuesday", "−5°C"],
                  ["Wednesday", "0°C"],
                  ["Thursday", "3°C"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Lowest", answer: -5, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative numbers",
                statement: "More negative = colder.",
              },
            ],
            steps: [
              {
                reasoning: "Compare: −5 < −2 < 0 < 3.",
                working: "-5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "−5°C",
          },
        },
      ],
    },
    {
      id: "edpm4-u5-lesson-5-2-c2",
      title: "Negative Numbers and Roman Numerals — part 2",
      skill: "Apply negative numbers and roman numerals skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore negative numbers and roman numerals as part of number, factors and multiples. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Roman numerals",
                  columns: ["Roman", "Value"],
                  rows: [
                    ["IV", "4"],
                    ["IX", "9"],
                    ["XIV", "14"],
                    ["XL", "40"],
                    ["XC", "90"],
                  ],
                },
              ],
              caption: "A smaller numeral before a larger one subtracts.",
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
              "Apply the main methods and facts for negative numbers and roman numerals.",
          },
        ],
      },
      questions: [
        {
          id: "edpm4-u5-l2c2q1",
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
          id: "edpm4-u5-l2c2q2",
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
          id: "edpm4-u5-l2c2q3",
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
          id: "edpm4-u5-l2c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A octagon has sides of length 8 cm each. Work out its perimeter.",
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
          id: "edpm4-u5-l2c2q5",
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
        {
          id: "edpm4-u5-l2c2q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The table shows some Roman numerals and their values. What number does the Roman numeral in the missing row represent?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Roman numerals",
                columns: ["Roman", "Value"],
                rows: [
                  ["VI", "6"],
                  ["IX", "9"],
                  ["XIV", "14"],
                  ["XIX", "?"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 19 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Roman numerals",
                statement: "XIX = 10 + 9 = 19.",
              },
            ],
            steps: [
              {
                reasoning: "X = 10 and IX = 9, so XIX = 19.",
                working: "19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "19",
          },
        },
      ],
    },
  ],
};
