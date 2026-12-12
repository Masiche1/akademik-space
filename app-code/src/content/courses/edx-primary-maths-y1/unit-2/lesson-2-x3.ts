import type { Lesson } from "../../../types.ts";
import { clockFigure, polygonFigure } from "../figures.ts";

export const exam23: Lesson = {
  id: "edpm1-u2-exam3",
  code: "2-X3",
  title: "Exam Practice 3: Fractions, Shape, Measure, Time and Money",
  goal: "I CAN answer fractions, shape, measure, time and money exam-style questions under timed conditions.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Fractions, Shape, Measure, Time and Money",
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
      id: "edpm1-u2-exam3-concept",
      title: "Fractions, Shape, Measure, Time and Money — exam practice",
      skill:
        "Apply fractions, shape, measure, time and money techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Practice technique",
            body: "These questions practise fractions, shape, measure, time and money in the style of the Pearson Edexcel International Primary Curriculum. Read each question carefully, show your working where needed, and check your answer makes sense. For English answers, write in full sentences with correct punctuation; for maths, give exact answers unless told otherwise.",
          },
        ],
        keyFormulas: [
          {
            name: "Key ideas",
            statement:
              "Apply the main methods and facts for fractions, shape, measure, time and money.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u2-x3-q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "15 + 4 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 19 }],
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
                working: "19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "19",
          },
        },
        {
          id: "edpm1-u2-x3-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 8 × 9?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 72 }],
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
                working: "72",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "72",
          },
        },
        {
          id: "edpm1-u2-x3-q3",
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
          id: "edpm1-u2-x3-q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A pencil is 19 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 190, unit: "mm" }],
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
                working: "190",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "190 mm",
          },
        },
        {
          id: "edpm1-u2-x3-q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many sides does a pentagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "4" },
              { id: "c", text: "6" },
              { id: "d", text: "5" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** 5",
          },
        },
        {
          id: "edpm1-u2-x3-q6",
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
          id: "edpm1-u2-x3-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What number is hidden? 5 − ? = 2",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 3 }],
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
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "edpm1-u2-x3-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "10 − 7 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 3 }],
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
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "edpm1-u2-x3-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 10 × 5?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 50 }],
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
                working: "50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50",
          },
        },
        {
          id: "edpm1-u2-x3-q10",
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
          id: "edpm1-u2-x3-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many sides does the shape in the picture have?",
          figure: polygonFigure({
            points: [
              [0, 0],
              [3, 0],
              [4.4, 2.6],
              [3.2, 4.4],
              [0.8, 4.4],
              [-1.2, 2.2],
            ],
            caption: "Count the sides.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Sides", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hexagon",
                statement: "A hexagon has 6 straight sides.",
              },
            ],
            steps: [
              {
                reasoning: "Count the sides in the figure: 6.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6 sides",
          },
        },
        {
          id: "edpm1-u2-x3-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What time does the clock show?",
          figure: clockFigure(12, 30, { label: "" }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "12 o'clock" },
              { id: "b", text: "half past 12" },
              { id: "c", text: "half past 6" },
              { id: "d", text: "6 o'clock" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Half past",
                statement:
                  "Minute hand on 6 = half past; hour hand past 12 → half past 12.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Minute hand points to 6 (30 minutes); hour hand is just past 12 → half past 12.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** half past 12",
          },
        },
      ],
    },
  ],
};
