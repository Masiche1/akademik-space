import type { Lesson } from "../../../types.ts";
import { numberLineFigure, tenFrameFigure } from "../figures.ts";

export const exam11: Lesson = {
  id: "edpm1-u1-exam1",
  code: "1-X1",
  title: "Exam Practice 1: Number: Counting, Place Value and Bonds",
  goal: "I CAN answer number: counting, place value and bonds exam-style questions under timed conditions.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Number: Counting, Place Value and Bonds",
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
      id: "edpm1-u1-exam1-concept",
      title: "Number: Counting, Place Value and Bonds — exam practice",
      skill:
        "Apply number: counting, place value and bonds techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Practice technique",
            body: "These questions practise number: counting, place value and bonds in the style of the Pearson Edexcel International Primary Curriculum. Read each question carefully, show your working where needed, and check your answer makes sense. For English answers, write in full sentences with correct punctuation; for maths, give exact answers unless told otherwise.",
          },
        ],
        keyFormulas: [
          {
            name: "Key ideas",
            statement:
              "Apply the main methods and facts for number: counting, place value and bonds.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u1-x1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "7 + 4 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 11 }],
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
                working: "11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "11",
          },
        },
        {
          id: "edpm1-u1-x1-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 5 × 7?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 35 }],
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
                working: "35",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "35",
          },
        },
        {
          id: "edpm1-u1-x1-q3",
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
          id: "edpm1-u1-x1-q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A pencil is 13 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 130, unit: "mm" }],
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
                working: "130",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "130 mm",
          },
        },
        {
          id: "edpm1-u1-x1-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a pentagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5" },
              { id: "b", text: "6" },
              { id: "c", text: "4" },
              { id: "d", text: "3" },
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
          id: "edpm1-u1-x1-q6",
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
          id: "edpm1-u1-x1-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What number is hidden? 9 − ? = 3",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 6 }],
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
                working: "6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6",
          },
        },
        {
          id: "edpm1-u1-x1-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "6 + 4 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 10 }],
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
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "edpm1-u1-x1-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 5 × 5?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 25 }],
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
                working: "25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25",
          },
        },
        {
          id: "edpm1-u1-x1-q10",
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
          id: "edpm1-u1-x1-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many counters are in the ten frame?",
          figure: tenFrameFigure({
            filled: 7,
            caption: "Count the shaded counters.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Counters", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting",
                statement: "Count each shaded counter once.",
              },
            ],
            steps: [
              {
                reasoning: "Count the shaded cells: 7.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "7",
          },
        },
        {
          id: "edpm1-u1-x1-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line is missing one number. What number goes where the ? is?",
          figure: numberLineFigure({
            from: 20,
            to: 30,
            labels: { 25: "?" },
            caption: "20, 21, 22, 23, 24, ?, 26, 27, 28, 29, 30",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Missing number", answer: 25 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Missing number",
                statement: "Count on from 24: the next number is 25.",
              },
            ],
            steps: [
              {
                reasoning: "24 then 25 then 26 — the missing number is 25.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "25",
          },
        },
      ],
    },
  ],
};
