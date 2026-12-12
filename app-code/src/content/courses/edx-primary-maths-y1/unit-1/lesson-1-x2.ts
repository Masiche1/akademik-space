import type { Lesson } from "../../../types.ts";
import { fractionBarFigure, objectGroupsFigure } from "../figures.ts";

export const exam12: Lesson = {
  id: "edpm1-u1-exam2",
  code: "1-X2",
  title: "Exam Practice 2: Number: Counting, Place Value and Bonds",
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
      id: "edpm1-u1-exam2-concept",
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
          id: "edpm1-u1-x2-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "16 − 8 = ?",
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
          id: "edpm1-u1-x2-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 7 × 3?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 21 }],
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
                working: "21",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "21",
          },
        },
        {
          id: "edpm1-u1-x2-q3",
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
          id: "edpm1-u1-x2-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A pencil is 10 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 100, unit: "mm" }],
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
                working: "100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100 mm",
          },
        },
        {
          id: "edpm1-u1-x2-q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many sides does a square have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "5" },
              { id: "c", text: "3" },
              { id: "d", text: "7" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "square",
                statement: "4 straight sides.",
              },
            ],
            steps: [
              { reasoning: "A square has 4 sides.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** 4",
          },
        },
        {
          id: "edpm1-u1-x2-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "How do you sort data?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Put it in order" },
              { id: "b", text: "Delete it" },
              { id: "c", text: "Hide it" },
              { id: "d", text: "Copy it" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Data",
                statement: "Sort = arrange in order.",
              },
            ],
            steps: [
              {
                reasoning: "Sort = arrange in order.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Put it in order",
          },
        },
        {
          id: "edpm1-u1-x2-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What number is hidden? 13 − ? = 5",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 8 }],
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
                working: "8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8",
          },
        },
        {
          id: "edpm1-u1-x2-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "17 − 3 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 14 }],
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
                working: "14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14",
          },
        },
        {
          id: "edpm1-u1-x2-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 9 × 6?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 54 }],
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
                working: "54",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "54",
          },
        },
        {
          id: "edpm1-u1-x2-q10",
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
          id: "edpm1-u1-x2-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows two groups of counters. How many counters are there altogether?",
          figure: objectGroupsFigure({
            groups: [
              { count: 5, label: "group 1" },
              { count: 5, label: "group 2" },
            ],
            perRow: 10,
            caption: "Count all the counters.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Altogether", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Addition",
                statement: "5 + 5 = 10.",
              },
            ],
            steps: [
              {
                reasoning: "Two groups of 5 make 10.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "edpm1-u1-x2-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bar is split into 4 equal parts and 1 part is shaded. What fraction of the bar is shaded?",
          figure: fractionBarFigure({
            parts: 4,
            shaded: 1,
            caption: "4 equal parts; 1 is shaded.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1/4" },
              { id: "b", text: "1/2" },
              { id: "c", text: "3/4" },
              { id: "d", text: "1/3" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fraction",
                statement: "1 shaded part out of 4 equal parts = 1/4.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count the equal parts (4) and the shaded parts (1).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 1/4",
          },
        },
      ],
    },
  ],
};
