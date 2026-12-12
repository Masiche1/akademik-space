import type { Lesson } from "../../../types.ts";
import { clockFigure } from "../figures.ts";

export const exam42: Lesson = {
  id: "edpm1-u4-exam2",
  code: "4-X2",
  title: "Exam Practice 2: Patterns, Problem Solving and Data",
  goal: "I CAN answer patterns, problem solving and data exam-style questions under timed conditions.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Patterns, Problem Solving and Data",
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
      id: "edpm1-u4-exam2-concept",
      title: "Patterns, Problem Solving and Data — exam practice",
      skill:
        "Apply patterns, problem solving and data techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Practice technique",
            body: "These questions practise patterns, problem solving and data in the style of the Pearson Edexcel International Primary Curriculum. Read each question carefully, show your working where needed, and check your answer makes sense. For English answers, write in full sentences with correct punctuation; for maths, give exact answers unless told otherwise.",
          },
        ],
        keyFormulas: [
          {
            name: "Key ideas",
            statement:
              "Apply the main methods and facts for patterns, problem solving and data.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u4-x2-q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "16 − 14 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 2 }],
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
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "edpm1-u4-x2-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 5 × 6?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 30 }],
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
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30",
          },
        },
        {
          id: "edpm1-u4-x2-q3",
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
          id: "edpm1-u4-x2-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A pencil is 4 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 40, unit: "mm" }],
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
                working: "40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 mm",
          },
        },
        {
          id: "edpm1-u4-x2-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a square have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "4" },
              { id: "c", text: "3" },
              { id: "d", text: "5" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** 4",
          },
        },
        {
          id: "edpm1-u4-x2-q6",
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
          id: "edpm1-u4-x2-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What number is hidden? 17 − ? = 9",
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
          id: "edpm1-u4-x2-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "18 + 5 = ?",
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
          id: "edpm1-u4-x2-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 2 × 2?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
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
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "edpm1-u4-x2-q10",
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
          id: "edpm1-u4-x2-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What time does the clock show?",
          figure: clockFigure(6, 30, {
            caption: "The minute hand points to 6.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Half past 6" },
              { id: "b", text: "6 o'clock" },
              { id: "c", text: "Quarter to 7" },
              { id: "d", text: "6:15" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Time",
                statement: "Minute hand on 6 = half past.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The minute hand points to 6 (30 minutes) and the hour hand is between 6 and 7: half past 6.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Half past 6",
          },
        },
        {
          id: "edpm1-u4-x2-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The pictogram shows favourite animals. The key says 1 picture = 2 children. How many children chose Dogs?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Favourite animals",
                columns: ["Animal", "Pictures"],
                rows: [
                  ["Cats", "5"],
                  ["Dogs", "4"],
                  ["Birds", "2"],
                ],
              },
            ],
            caption: "Key: 1 picture = 2 children.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Children choosing dogs", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pictogram key",
                statement: "Dogs have 4 pictures; 4 × 2 = 8.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find Dogs (4 pictures) and multiply by the key: 4 × 2 = 8.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "8 children",
          },
        },
      ],
    },
  ],
};
