import type { Lesson } from "../../../types.ts";

export const exam31: Lesson = {
  id: "edpm2-u3-exam1",
  code: "3-X1",
  title: "Exam Practice 1: Shape, Measure, Time, Money and Data",
  goal: "I CAN answer shape, measure, time, money and data exam-style questions under timed conditions.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Shape, Measure, Time, Money and Data",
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
      id: "edpm2-u3-exam1-concept",
      title: "Shape, Measure, Time, Money and Data — exam practice",
      skill:
        "Apply shape, measure, time, money and data techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Practice technique",
            body: "These questions practise shape, measure, time, money and data in the style of the Pearson Edexcel International Primary Curriculum. Read each question carefully, show your working where needed, and check your answer makes sense. For English answers, write in full sentences with correct punctuation; for maths, give exact answers unless told otherwise.",
          },
        ],
        keyFormulas: [
          {
            name: "Key ideas",
            statement:
              "Apply the main methods and facts for shape, measure, time, money and data.",
          },
        ],
      },
      questions: [
        {
          id: "edpm2-u3-x1-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "18 + 11 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 29 }],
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
                working: "29",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "29",
          },
        },
        {
          id: "edpm2-u3-x1-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 7 × 7?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 49 }],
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
                working: "49",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "49",
          },
        },
        {
          id: "edpm2-u3-x1-q3",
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
          id: "edpm2-u3-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A pencil is 18 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 180, unit: "mm" }],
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
                working: "180",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "180 mm",
          },
        },
        {
          id: "edpm2-u3-x1-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many sides does a pentagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5" },
              { id: "b", text: "6" },
              { id: "c", text: "8" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "pentagon",
                statement: "5 straight sides.",
              },
            ],
            steps: [
              { reasoning: "A pentagon has 5 sides.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** 5",
          },
        },
        {
          id: "edpm2-u3-x1-q6",
          difficulty: "core",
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
          id: "edpm2-u3-x1-q7",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What number is hidden? 9 − ? = 5",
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
          id: "edpm2-u3-x1-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "14 − 6 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Subtraction",
                statement: "Combine or find the difference.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the smaller from the larger.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8",
          },
        },
        {
          id: "edpm2-u3-x1-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 4 × 8?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 32 }],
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
                working: "32",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "32",
          },
        },
        {
          id: "edpm2-u3-x1-q10",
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
          id: "edpm2-u3-x1-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The clock shows a time. What time is it?",
          figure: {
            kind: "geometry",
            view: { x: [-4.4, 4.4], y: [-5.2, 4.4] },
            elements: [
              { t: "circle", center: [0, 0], r: 3.1 },
              { t: "label", at: [0, 3.75], text: "12", anchor: "middle" },
              { t: "label", at: [3.75, 0], text: "3", anchor: "middle" },
              { t: "label", at: [0, -3.75], text: "6", anchor: "middle" },
              { t: "label", at: [-3.75, 0], text: "9", anchor: "middle" },
              { t: "segment", from: [0, 0], to: [1.7, 0] },
              { t: "segment", from: [0, 0], to: [0, 2.5] },
              { t: "point", at: [0, 0] },
            ],
            caption:
              "The short hand is the hour hand; the long hand is the minute hand.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3 o'clock" },
              { id: "b", text: "12 o'clock" },
              { id: "c", text: "6 o'clock" },
              { id: "d", text: "9 o'clock" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "O'clock",
                statement:
                  "Minute hand on 12 means o'clock; hour hand on 3 → 3 o'clock.",
              },
            ],
            steps: [
              {
                reasoning: "Minute hand points to 12; hour hand points to 3.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 3 o'clock",
            commonErrors: ["Reading the minute hand position as the hour."],
          },
        },
      ],
    },
  ],
};
