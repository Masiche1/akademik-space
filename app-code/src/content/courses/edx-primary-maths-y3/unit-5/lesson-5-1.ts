import type { Lesson } from "../../../types.ts";

export const lesson51: Lesson = {
  id: "edpm3-u5-lesson-5-1",
  code: "5.1",
  title: "Times Tables to 12 and Division Facts",
  goal: "I can times Tables to 12 and Division Facts with confidence.",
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
      id: "edpm3-u5-lesson-5-1-c1",
      title: "Times Tables to 12 and Division Facts — part 1",
      skill:
        "Apply times tables to 12 and division facts skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore times tables to 12 and division facts as part of times tables and written methods. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "The 12 times table",
                  columns: ["n", "12 × n"],
                  rows: [
                    ["1", "12"],
                    ["2", "24"],
                    ["3", "36"],
                    ["4", "48"],
                    ["5", "60"],
                    ["6", "72"],
                  ],
                },
              ],
              caption:
                "Multiplying by 12 adds 12 each time — division facts are the same table read backwards.",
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
              "Apply the main methods and facts for times tables to 12 and division facts.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u5-l1c1q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 118 + 58.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 176 }],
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
                working: "176",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "176",
          },
        },
        {
          id: "edpm3-u5-l1c1q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 90 ÷ 9.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 10 }],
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
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "edpm3-u5-l1c1q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Write 2/4 as an equivalent fraction with denominator 8.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.5 }],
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
                working: "4/8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4/8",
          },
        },
        {
          id: "edpm3-u5-l1c1q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A ribbon is 10 m 1 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1001, unit: "cm" }],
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
                working: "1001",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1001 cm",
          },
        },
        {
          id: "edpm3-u5-l1c1q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "A pentagon has sides of length 12 cm each. Work out its perimeter.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1, 7] },
            elements: [
              {
                t: "polygon",
                points: [
                  [3.5, 0],
                  [7, 2.9],
                  [5.7, 6.5],
                  [1.3, 6.5],
                  [0, 2.9],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.5, -0.7], text: "12 cm", offset: [0, -0.3] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 60, unit: "cm" }],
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
                working: "12×5=60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 cm",
          },
        },
        {
          id: "edpm3-u5-l1c1q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows part of the 12 times table. What is the missing value?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "12 times table",
                columns: ["n", "12 × n"],
                rows: [
                  ["7", "84"],
                  ["8", "96"],
                  ["9", "?"],
                  ["10", "120"],
                  ["11", "132"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Missing value", answer: 108 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Times tables",
                statement: "12 × 9 = 108; each step adds 12.",
              },
            ],
            steps: [
              {
                reasoning: "96 + 12 = 108.",
                working: "108",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 108.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "108",
            commonErrors: ["Adding 9 instead of 12 to the previous term."],
          },
        },
      ],
    },
    {
      id: "edpm3-u5-lesson-5-1-c2",
      title: "Times Tables to 12 and Division Facts — part 2",
      skill:
        "Apply times tables to 12 and division facts skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore times tables to 12 and division facts as part of times tables and written methods. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Division facts from the 9 times table",
                  columns: ["Division", "Answer"],
                  rows: [
                    ["18 ÷ 9", "2"],
                    ["27 ÷ 9", "3"],
                    ["36 ÷ 9", "4"],
                    ["45 ÷ 9", "5"],
                    ["54 ÷ 9", "6"],
                  ],
                },
              ],
              caption:
                "Every division fact is a times-table fact read backwards.",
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
              "Apply the main methods and facts for times tables to 12 and division facts.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u5-l1c2q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 12 × 6.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 72 }],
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
                working: "72",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "72",
          },
        },
        {
          id: "edpm3-u5-l1c2q2",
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
          id: "edpm3-u5-l1c2q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A ribbon is 13 m 7 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1307, unit: "cm" }],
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
                working: "1307",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1307 cm",
          },
        },
        {
          id: "edpm3-u5-l1c2q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A octagon has sides of length 10 cm each. Work out its perimeter.",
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
              { t: "label", at: [4, -0.7], text: "10 cm", offset: [0, -0.3] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 80, unit: "cm" }],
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
                working: "10×8=80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80 cm",
          },
        },
        {
          id: "edpm3-u5-l1c2q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The bar chart shows how many goals four teams scored. How many goals were scored altogether?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 9], y: [-2, 9] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 8] },
              { t: "segment", from: [0, 0], to: [8, 0] },
              { t: "label", at: [-0.6, 0], text: "0", offset: [0, -0.3] },
              { t: "label", at: [-0.6, 8], text: "8", offset: [0, -0.3] },
              {
                t: "polygon",
                points: [
                  [1, 0],
                  [2, 0],
                  [2, 5],
                  [1, 5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.5, 5.6], text: "A 5", offset: [0, 0] },
              {
                t: "polygon",
                points: [
                  [3.5, 0],
                  [4.5, 0],
                  [4.5, 7],
                  [3.5, 7],
                ],
                fill: "url(#g-green)",
              },
              { t: "label", at: [4, 7.6], text: "B 7", offset: [0, 0] },
              {
                t: "polygon",
                points: [
                  [6, 0],
                  [7, 0],
                  [7, 3],
                  [6, 3],
                ],
                fill: "url(#g-amber)",
              },
              { t: "label", at: [6.5, 3.6], text: "C 3", offset: [0, 0] },
              {
                t: "polygon",
                points: [
                  [8, 0],
                  [9, 0],
                  [9, 6],
                  [8, 6],
                ],
                fill: "url(#g-violet)",
              },
              { t: "label", at: [8.5, 6.6], text: "D 6", offset: [0, 0] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Total goals", answer: 21 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Data totals",
                statement: "5 + 7 + 3 + 6 = 21.",
              },
            ],
            steps: [
              {
                reasoning: "Add all four bar values.",
                working: "5+7+3+6=21",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 21 goals.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "21",
            commonErrors: ["Missing one bar when adding."],
          },
        },
        {
          id: "edpm3-u5-l1c2q7",
          difficulty: "challenge",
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
