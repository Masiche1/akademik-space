import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "edpm3-u5-lesson-5-3",
  code: "5.3",
  title: "Formal Addition and Subtraction Methods",
  goal: "I can formal Addition and Subtraction Methods with confidence.",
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
      id: "edpm3-u5-lesson-5-3-c1",
      title: "Formal Addition and Subtraction Methods — part 1",
      skill:
        "Apply formal addition and subtraction methods skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore formal addition and subtraction methods as part of times tables and written methods. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Column addition: 456 + 278",
                  columns: ["", "H", "T", "O"],
                  rows: [
                    ["", "4", "5", "6"],
                    ["+", "2", "7", "8"],
                    ["", "7", "3", "4"],
                  ],
                  strongRows: [2],
                },
              ],
              caption:
                "Line up the place values, add the ones first, then carry.",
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
              "Apply the main methods and facts for formal addition and subtraction methods.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u5-l3c1q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work out 119 − 98.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 21 }],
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
                working: "21",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "21",
          },
        },
        {
          id: "edpm3-u5-l3c1q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 48 ÷ 12.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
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
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "edpm3-u5-l3c1q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Write 1/5 as an equivalent fraction with denominator 10.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.2 }],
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
                working: "2/10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/10",
          },
        },
        {
          id: "edpm3-u5-l3c1q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "A ribbon is 15 m 2 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1502, unit: "cm" }],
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
                working: "1502",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1502 cm",
          },
        },
        {
          id: "edpm3-u5-l3c1q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A octagon has sides of length 4 cm each. Work out its perimeter.",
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
              { t: "label", at: [4, -0.7], text: "4 cm", offset: [0, -0.3] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 32, unit: "cm" }],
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
                working: "4×8=32",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "32 cm",
          },
        },
        {
          id: "edpm3-u5-l3c1q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The timeline shows a train journey. How long does the journey take?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 13], y: [-2, 4] },
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [12, 0],
                ],
              },
              { t: "label", at: [0, -0.8], text: "9:00", offset: [0, -0.3] },
              { t: "label", at: [6, -0.8], text: "10:00", offset: [0, -0.3] },
              { t: "label", at: [12, -0.8], text: "11:00", offset: [0, -0.3] },
              { t: "point", at: [4, 0], label: "9:40", labelOffset: [0, -0.9] },
              {
                t: "point",
                at: [11, 0],
                label: "10:50",
                labelOffset: [0, -0.9],
              },
              {
                t: "curve",
                points: [
                  [4, 0.5],
                  [7.5, 1.5],
                  [11, 0.5],
                ],
                label: "?",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Duration (minutes)", answer: 70 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Elapsed time",
                statement: "9:40 → 10:00 = 20 min; 10:00 → 10:50 = 50 min.",
              },
            ],
            steps: [
              {
                reasoning: "20 + 50 = 70 minutes.",
                working: "70",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 70 minutes.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "70 minutes",
            commonErrors: [
              "Subtracting the clock readings directly without bridging the hour.",
            ],
          },
        },
      ],
    },
    {
      id: "edpm3-u5-lesson-5-3-c2",
      title: "Formal Addition and Subtraction Methods — part 2",
      skill:
        "Apply formal addition and subtraction methods skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore formal addition and subtraction methods as part of times tables and written methods. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Column subtraction: 503 − 178",
                  columns: ["", "H", "T", "O"],
                  rows: [
                    ["", "5", "0", "3"],
                    ["−", "1", "7", "8"],
                    ["", "3", "2", "5"],
                  ],
                  strongRows: [2],
                },
              ],
              caption:
                "Exchange across the zeros before subtracting — check by adding back.",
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
              "Apply the main methods and facts for formal addition and subtraction methods.",
          },
        ],
      },
      questions: [
        {
          id: "edpm3-u5-l3c2q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 27 ÷ 9.",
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
          id: "edpm3-u5-l3c2q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Write 1/8 as an equivalent fraction with denominator 16.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.125 }],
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
                working: "2/16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/16",
          },
        },
        {
          id: "edpm3-u5-l3c2q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ribbon is 2 m 0 cm long. Write its length in centimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 200, unit: "cm" }],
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
                working: "200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 cm",
          },
        },
        {
          id: "edpm3-u5-l3c2q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "A rectangle has sides of length 5 cm each. Work out its perimeter.",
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
              { t: "label", at: [2.5, -0.7], text: "5 cm", offset: [0, -0.3] },
              { t: "label", at: [5.6, 2.5], text: "5 cm", offset: [0, 0] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 20, unit: "cm" }],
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
                working: "5×4=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 cm",
          },
        },
        {
          id: "edpm3-u5-l3c2q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The pictogram shows how many books four children read. Each symbol stands for 2 books. How many books did Mo read?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Books read",
                columns: ["Child", "Symbols", "Books"],
                rows: [
                  ["Ali", "★★★★", "8"],
                  ["Bo", "★★★", "6"],
                  ["Cy", "★★½", "5"],
                  ["Mo", "★★★★★", "?"],
                ],
              },
            ],
            caption: "Key: each ★ = 2 books.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Mo's books", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Pictogram scale",
                statement: "5 symbols × 2 books = 10.",
              },
            ],
            steps: [
              {
                reasoning: "Mo has 5 symbols; each is worth 2 books.",
                working: "5 × 2 = 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 10 books.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10",
            commonErrors: ["Counting symbols without multiplying by the key."],
          },
        },
        {
          id: "edpm3-u5-l3c2q7",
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
