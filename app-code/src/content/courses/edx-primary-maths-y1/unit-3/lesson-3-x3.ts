import type { Lesson } from "../../../types.ts";
import { numberLineFigure } from "../figures.ts";

export const exam33: Lesson = {
  id: "edpm1-u3-exam3",
  code: "3-X3",
  title: "Exam Practice 3: Multiplication, Division and Data",
  goal: "I CAN answer multiplication, division and data exam-style questions under timed conditions.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Multiplication, Division and Data",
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
      id: "edpm1-u3-exam3-concept",
      title: "Multiplication, Division and Data — exam practice",
      skill:
        "Apply multiplication, division and data techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Practice technique",
            body: "These questions practise multiplication, division and data in the style of the Pearson Edexcel International Primary Curriculum. Read each question carefully, show your working where needed, and check your answer makes sense. For English answers, write in full sentences with correct punctuation; for maths, give exact answers unless told otherwise.",
          },
        ],
        keyFormulas: [
          {
            name: "Key ideas",
            statement:
              "Apply the main methods and facts for multiplication, division and data.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u3-x3-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "16 + 12 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 28 }],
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
                working: "28",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "28",
          },
        },
        {
          id: "edpm1-u3-x3-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 3 × 3?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 9 }],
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
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9",
          },
        },
        {
          id: "edpm1-u3-x3-q3",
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
          id: "edpm1-u3-x3-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "A pencil is 11 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 110, unit: "mm" }],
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
                working: "110",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "110 mm",
          },
        },
        {
          id: "edpm1-u3-x3-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a triangle have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "7" },
              { id: "c", text: "4" },
              { id: "d", text: "3" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** 3",
          },
        },
        {
          id: "edpm1-u3-x3-q6",
          difficulty: "challenge",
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
          id: "edpm1-u3-x3-q7",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What number is hidden? 11 − ? = 4",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 7 }],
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
                working: "7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "7",
          },
        },
        {
          id: "edpm1-u3-x3-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "18 − 8 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 10 }],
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
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "edpm1-u3-x3-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 5 × 10?",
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
          id: "edpm1-u3-x3-q10",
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
          id: "edpm1-u3-x3-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The number line counts in 5s but one number is missing. What number is missing?",
          figure: numberLineFigure({
            from: 5,
            to: 30,
            step: 5,
            labels: { 20: "?" },
            caption: "5, 10, 15, ?, 25, 30",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Missing number", answer: 20 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "5 times table",
                statement: "Counting in 5s: 15 + 5 = 20.",
              },
            ],
            steps: [
              {
                reasoning: "Each jump is +5: 15, then 20, then 25.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "20",
          },
        },
        {
          id: "edpm1-u3-x3-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The pictogram shows favourite pets. The key says 1 paw = 2 children. How many children chose Cats?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Favourite pets",
                columns: ["Pet", "Paws"],
                rows: [
                  ["Cats", "5"],
                  ["Dogs", "3"],
                  ["Fish", "2"],
                ],
              },
            ],
            caption: "Key: 1 paw = 2 children.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Children choosing cats", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pictogram key",
                statement: "Cats have 5 paws; 5 × 2 = 10.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find Cats in the table (5 paws) and multiply by the key: 5 × 2 = 10.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "10 children",
          },
        },
      ],
    },
  ],
};
