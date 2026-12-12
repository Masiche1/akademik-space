import type { Lesson } from "../../../types.ts";

export const exam32: Lesson = {
  id: "edpm6-u3-exam2",
  code: "3-X2",
  title: "Exam Practice 2: Measurement, Statistics and Problem Solving",
  goal: "I CAN answer measurement, statistics and problem solving exam-style questions under timed conditions.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Measurement, Statistics and Problem Solving",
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
      id: "edpm6-u3-exam2-concept",
      title: "Measurement, Statistics and Problem Solving — exam practice",
      skill:
        "Apply measurement, statistics and problem solving techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Practice technique",
            body: "These questions practise measurement, statistics and problem solving in the style of the Pearson Edexcel International Primary Curriculum. Read each question carefully, show your working where needed, and check your answer makes sense. For English answers, write in full sentences with correct punctuation; for maths, give exact answers unless told otherwise.",
          },
        ],
        keyFormulas: [
          {
            name: "Key ideas",
            statement:
              "Apply the main methods and facts for measurement, statistics and problem solving.",
          },
        ],
      },
      questions: [
        {
          id: "edpm6-u3-x2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work out 33 + 281.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 314 }],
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
                working: "314",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "314",
          },
        },
        {
          id: "edpm6-u3-x2-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 120 ÷ 12.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Division",
                statement: "Inverse of multiplication.",
              },
            ],
            steps: [
              {
                reasoning: "Use the times-table fact or short division.",
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "edpm6-u3-x2-q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 6/6 × 4/2. Give your answer in its simplest form.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3/1" },
              { id: "b", text: "2/1" },
              { id: "c", text: "2/2" },
              { id: "d", text: "24/12" },
            ],
            correctChoiceId: "b",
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
                reasoning: "(6×4)/(6×2) = 24/12 = 2/1.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 2/1",
            commonErrors: ["Adding denominators instead of multiplying them."],
          },
        },
        {
          id: "edpm6-u3-x2-q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A parcel weighs 16 kg 710 g. Write its mass in grams.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 16710, unit: "g" }],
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
                working: "16710",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16710 g",
          },
        },
        {
          id: "edpm6-u3-x2-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A square has side length 10 cm. Work out its area.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 100, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Area of square", statement: "A = s²." },
            ],
            steps: [
              {
                reasoning: "Area of square = side × side.",
                working: "10×10=100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100 cm²",
          },
        },
        {
          id: "edpm6-u3-x2-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the difference between data and information?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Information is data with meaning/context" },
              { id: "b", text: "They are the same" },
              { id: "c", text: "Data is always numbers" },
              { id: "d", text: "Information is always text" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Data",
                statement: "Data → processed → information.",
              },
            ],
            steps: [
              {
                reasoning: "Data → processed → information.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Information is data with meaning/context",
          },
        },
        {
          id: "edpm6-u3-x2-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Solve: 9x + 4 = 94",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Linear equation",
                statement: "Inverse operations in reverse order.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract 4, then divide by 9.",
                working: "(94-4)÷9=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 10",
          },
        },
        {
          id: "edpm6-u3-x2-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work out 633 + 361.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 994 }],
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
                working: "994",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "994",
          },
        },
        {
          id: "edpm6-u3-x2-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work out 60 ÷ 15.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Division",
                statement: "Inverse of multiplication.",
              },
            ],
            steps: [
              {
                reasoning: "Use the times-table fact or short division.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "edpm6-u3-x2-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out 2/5 × 6/4. Give your answer in its simplest form.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3/6" },
              { id: "b", text: "8/5" },
              { id: "c", text: "3/5" },
              { id: "d", text: "4/5" },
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
                reasoning: "(2×6)/(5×4) = 12/20 = 3/5.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 3/5",
            commonErrors: ["Adding denominators instead of multiplying them."],
          },
        },
        {
          id: "edpm6-u3-x2-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table shows journey times for six trips. What is the range of the journey times?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Journey times (minutes)",
                columns: ["Trip", "Time (minutes)"],
                rows: [
                  ["1", "25"],
                  ["2", "40"],
                  ["3", "35"],
                  ["4", "30"],
                  ["5", "45"],
                  ["6", "50"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Range", answer: 25, unit: "minutes" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Range",
                statement: "Range = largest − smallest = 50 − 25.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Largest = 50, smallest = 25; range = 50 − 25 = 25 minutes.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "25 minutes",
            commonErrors: [
              "Answering 50 (the largest value) instead of the difference.",
            ],
          },
        },
      ],
    },
  ],
};
