import type { Lesson } from "../../../types.ts";
import { objectGroupsFigure } from "../figures.ts";

export const exam31: Lesson = {
  id: "edpm1-u3-exam1",
  code: "3-X1",
  title: "Exam Practice 1: Multiplication, Division and Data",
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
      id: "edpm1-u3-exam1-concept",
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
          id: "edpm1-u3-x1-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "17 − 5 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 12 }],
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
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
          },
        },
        {
          id: "edpm1-u3-x1-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 5 × 3?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 15 }],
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
                working: "15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15",
          },
        },
        {
          id: "edpm1-u3-x1-q3",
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
          id: "edpm1-u3-x1-q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A pencil is 20 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 200, unit: "mm" }],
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
                working: "200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 mm",
          },
        },
        {
          id: "edpm1-u3-x1-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a hexagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "8" },
              { id: "c", text: "3" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "hexagon",
                statement: "6 straight sides.",
              },
            ],
            steps: [
              { reasoning: "A hexagon has 6 sides.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(d)** 6",
          },
        },
        {
          id: "edpm1-u3-x1-q6",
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
          id: "edpm1-u3-x1-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What number is hidden? 9 − ? = 6",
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
          id: "edpm1-u3-x1-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "12 − 5 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 7 }],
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
                working: "7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "7",
          },
        },
        {
          id: "edpm1-u3-x1-q9",
          difficulty: "foundation",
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
          id: "edpm1-u3-x1-q10",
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
          id: "edpm1-u3-x1-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows equal groups of counters. How many counters are there altogether?",
          figure: objectGroupsFigure({
            groups: [
              { count: 4, label: "group 1" },
              { count: 4, label: "group 2" },
              { count: 4, label: "group 3" },
            ],
            perRow: 10,
            caption: "3 equal groups of 4.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Altogether", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiplication",
                statement: "3 × 4 = 12.",
              },
            ],
            steps: [
              {
                reasoning: "3 groups of 4: 4 + 4 + 4 = 12.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "12",
          },
        },
        {
          id: "edpm1-u3-x1-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the tally chart. How many children chose Red?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Colour", "Tally"],
                rows: [
                  ["Red", "||||| ||"],
                  ["Blue", "||||| |||||"],
                ],
              },
            ],
            caption: "A crossed group of 5 plus extra marks.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Children choosing red", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tally counting",
                statement: "Red: one group of 5 plus 2 = 7.",
              },
            ],
            steps: [
              {
                reasoning: "Red has ||||| || = 5 + 2 = 7.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "7 children",
          },
        },
      ],
    },
  ],
};
