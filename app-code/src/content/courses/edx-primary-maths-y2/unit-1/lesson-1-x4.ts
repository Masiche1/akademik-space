import type { Lesson } from "../../../types.ts";

export const exam14: Lesson = {
  id: "edpm2-u1-exam4",
  code: "1-X4",
  title: "Exam Practice 4: Number: Place Value and Addition/Subtraction",
  goal: "I CAN answer number: place value and addition/subtraction exam-style questions under timed conditions.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Number: Place Value and Addition/Subtraction",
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
      term: "Mean",
      definition:
        "The average: sum of all values divided by how many there are.",
    },
    {
      term: "Perimeter",
      definition: "The total distance around the edge of a shape.",
    },
  ],
  concepts: [
    {
      id: "edpm2-u1-exam4-concept",
      title: "Number: Place Value and Addition/Subtraction — exam practice",
      skill:
        "Apply number: place value and addition/subtraction techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Practice technique",
            body: "These questions practise number: place value and addition/subtraction in the style of the Pearson Edexcel International Primary Curriculum. Read each question carefully, show your working where needed, and check your answer makes sense. For English answers, write in full sentences with correct punctuation; for maths, give exact answers unless told otherwise.",
          },
        ],
        keyFormulas: [
          {
            name: "Key ideas",
            statement:
              "Apply the main methods and facts for number: place value and addition/subtraction.",
          },
        ],
      },
      questions: [
        {
          id: "edpm2-u1-x4-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "19 + 5 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 24 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Addition",
                statement: "Combine or find the difference.",
              },
            ],
            steps: [
              {
                reasoning: "Add the two numbers.",
                working: "24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "24",
          },
        },
        {
          id: "edpm2-u1-x4-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 9 × 4?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 36 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiplication",
                statement: "Repeated addition / times-table fact.",
              },
            ],
            steps: [
              {
                reasoning: "Count in steps or use a known times-table fact.",
                working: "36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "36",
          },
        },
        {
          id: "edpm2-u1-x4-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which fraction shows one half?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1/2" },
              { id: "b", text: "1/3" },
              { id: "c", text: "2/3" },
              { id: "d", text: "1/4" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fraction",
                statement: "Part of a whole.",
              },
            ],
            steps: [
              {
                reasoning: "Half means split into 2 equal parts, take 1.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 1/2",
          },
        },
        {
          id: "edpm2-u1-x4-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A pencil is 16 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 160, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Metric units",
                statement: "1 cm = 10 mm; 1 m = 100 cm.",
              },
            ],
            steps: [
              {
                reasoning: "1 cm = 10 mm, so multiply by 10.",
                working: "160",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "160 mm",
          },
        },
        {
          id: "edpm2-u1-x4-q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many sides does a triangle have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "5" },
              { id: "c", text: "3" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "triangle",
                statement: "3 straight sides.",
              },
            ],
            steps: [
              { reasoning: "A triangle has 3 sides.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(c)** 3",
          },
        },
        {
          id: "edpm2-u1-x4-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is an example of data?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A list of names" },
              { id: "b", text: "A computer" },
              { id: "c", text: "A cable" },
              { id: "d", text: "A screen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Data",
                statement: "Data = information.",
              },
            ],
            steps: [
              { reasoning: "Data = information.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** A list of names",
          },
        },
        {
          id: "edpm2-u1-x4-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What number is hidden? 8 − ? = 4",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Missing number",
                statement: "Use the inverse operation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subtract: hidden number = 12 − answer? No — rearrange: ? = first number − result.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "edpm2-u1-x4-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "16 + 7 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 23 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Addition",
                statement: "Combine or find the difference.",
              },
            ],
            steps: [
              {
                reasoning: "Add the two numbers.",
                working: "23",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "23",
          },
        },
        {
          id: "edpm2-u1-x4-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 9 × 5?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 45 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiplication",
                statement: "Repeated addition / times-table fact.",
              },
            ],
            steps: [
              {
                reasoning: "Count in steps or use a known times-table fact.",
                working: "45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "45",
          },
        },
        {
          id: "edpm2-u1-x4-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which fraction shows one half?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1/2" },
              { id: "b", text: "1/3" },
              { id: "c", text: "2/3" },
              { id: "d", text: "1/4" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fraction",
                statement: "Part of a whole.",
              },
            ],
            steps: [
              {
                reasoning: "Half means split into 2 equal parts, take 1.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 1/2",
          },
        },
        {
          id: "edpm2-u1-x4-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "The number line shows a jump of −7 starting at 15. What number does the jump land on?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 17], y: [-2, 3] },
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [16, 0],
                ],
              },
              { t: "label", at: [0, 0], text: "0", offset: [0, -0.8] },
              { t: "label", at: [5, 0], text: "5", offset: [0, -0.8] },
              { t: "label", at: [10, 0], text: "10", offset: [0, -0.8] },
              { t: "label", at: [15, 0], text: "15", offset: [0, -0.8] },
              {
                t: "point",
                at: [15, 0],
                label: "15",
                labelOffset: [0, -0.9],
              },
              { t: "point", at: [8, 0], label: "?", labelOffset: [0, -0.9] },
              {
                t: "curve",
                points: [
                  [15, 0.5],
                  [11.5, 1.5],
                  [8, 0.5],
                ],
                label: "−7",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Landing number", answer: 8, tolerance: 0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Counting back",
                statement: "15 − 7 = 8.",
              },
            ],
            steps: [
              {
                reasoning: "Count back 7 from 15: 14, 13, 12, 11, 10, 9, 8.",
                working: "8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 8.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8",
            commonErrors: ["Landing on 9 — miscounting the jump."],
          },
        },
      ],
    },
  ],
};
