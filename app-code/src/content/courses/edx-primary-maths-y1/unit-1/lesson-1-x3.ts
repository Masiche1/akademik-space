import type { Lesson } from "../../../types.ts";
import { clockFigure, numberLineFigure } from "../figures.ts";

export const exam13: Lesson = {
  id: "edpm1-u1-exam3",
  code: "1-X3",
  title: "Exam Practice 3: Number: Counting, Place Value and Bonds",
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
      id: "edpm1-u1-exam3-concept",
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
          id: "edpm1-u1-x3-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "19 + 7 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 26 }],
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
                working: "26",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "26",
          },
        },
        {
          id: "edpm1-u1-x3-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 6 × 2?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 12 }],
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
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
          },
        },
        {
          id: "edpm1-u1-x3-q3",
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
          id: "edpm1-u1-x3-q4",
          difficulty: "foundation",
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
          id: "edpm1-u1-x3-q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many sides does a octagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5" },
              { id: "b", text: "8" },
              { id: "c", text: "6" },
              { id: "d", text: "7" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "octagon",
                statement: "8 straight sides.",
              },
            ],
            steps: [
              { reasoning: "A octagon has 8 sides.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** 8",
          },
        },
        {
          id: "edpm1-u1-x3-q6",
          difficulty: "foundation",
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
          id: "edpm1-u1-x3-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What number is hidden? 10 − ? = 3",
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
          id: "edpm1-u1-x3-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "11 − 8 = ?",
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
          id: "edpm1-u1-x3-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 4 × 10?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 40 }],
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
                working: "40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40",
          },
        },
        {
          id: "edpm1-u1-x3-q10",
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
          id: "edpm1-u1-x3-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What time does the clock show?",
          figure: clockFigure(3, 0, { label: "o'clock" }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6 o'clock" },
              { id: "b", text: "3 o'clock" },
              { id: "c", text: "12 o'clock" },
              { id: "d", text: "9 o'clock" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Telling the time",
                statement:
                  "The hour hand points to 3 and the minute hand points to 12: 3 o'clock.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Minute hand on 12 means o'clock; hour hand on 3 → 3 o'clock.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 3 o'clock",
          },
        },
        {
          id: "edpm1-u1-x3-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the number line. Which number comes two steps after 46?",
          figure: numberLineFigure({
            from: 44,
            to: 52,
            labels: { 46: "46", 48: "48" },
            caption: "Count on two steps from 46.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Number", answer: 48 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Counting on",
                statement: "Two steps after 46: 47 then 48.",
              },
            ],
            steps: [
              {
                reasoning: "46 → 47 → 48.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "48",
          },
        },
      ],
    },
  ],
};
