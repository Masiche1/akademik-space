import type { Lesson } from "../../../types.ts";
import { clockFigure, fractionBarFigure } from "../figures.ts";

export const lesson63: Lesson = {
  id: "edpm1-u6-lesson-6-3",
  code: "6.3",
  title: "Time, Money and Simple Problems",
  goal: "I can time, Money and Simple Problems with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Shape, Measure and Real-Life Problems",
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
      term: "Factor",
      definition: "A number that divides exactly into another number.",
    },
    {
      term: "Multiple",
      definition: "The result of multiplying a number by an integer.",
    },
  ],
  concepts: [
    {
      id: "edpm1-u6-lesson-6-3-c1",
      title: "Time, Money and Simple Problems — part 1",
      skill: "Apply time, money and simple problems skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore time, money and simple problems as part of shape, measure and real-life problems. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: clockFigure(3, 0, {
              caption:
                "Time is read from an analogue clock: the short hour hand and the long minute hand.",
            }),
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for time, money and simple problems.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u6-l3c1q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "14 − 13 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1 }],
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
                working: "1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "edpm1-u6-l3c1q2",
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
          id: "edpm1-u6-l3c1q3",
          difficulty: "core",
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
          id: "edpm1-u6-l3c1q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A pencil is 3 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 30, unit: "mm" }],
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
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 mm",
          },
        },
        {
          id: "edpm1-u6-l3c1q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a square have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "3" },
              { id: "c", text: "7" },
              { id: "d", text: "5" },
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
          id: "edpm1-u6-l3c1q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The clock shows the time. What time is it?",
          figure: clockFigure(3, 0, {
            caption:
              "The minute hand points to 12 and the hour hand points to 3.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3:00" },
              { id: "b", text: "12:15" },
              { id: "c", text: "3:30" },
              { id: "d", text: "6:00" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Reading a clock",
                statement:
                  "Minute hand on 12 means o'clock; hour hand on 3 means 3 o'clock.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The minute hand is on 12, so it is o'clock. The hour hand points to 3, so the time is 3:00.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 3:00",
            commonErrors: ["Swapping the hands and reading 12:15."],
          },
        },
      ],
    },
    {
      id: "edpm1-u6-lesson-6-3-c2",
      title: "Time, Money and Simple Problems — part 2",
      skill: "Apply time, money and simple problems skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore time, money and simple problems as part of shape, measure and real-life problems. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: clockFigure(3, 0, {
              caption:
                "Time is read from an analogue clock: the short hour hand and the long minute hand.",
            }),
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for time, money and simple problems.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u6-l3c2q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 6 × 8?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 48 }],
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
                working: "48",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "48",
          },
        },
        {
          id: "edpm1-u6-l3c2q2",
          difficulty: "core",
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
          id: "edpm1-u6-l3c2q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A pencil is 15 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 150, unit: "mm" }],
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
                working: "150",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "150 mm",
          },
        },
        {
          id: "edpm1-u6-l3c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many sides does a square have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "5" },
              { id: "c", text: "4" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** 4",
          },
        },
        {
          id: "edpm1-u6-l3c2q5",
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
          id: "edpm1-u6-l3c2q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The diagram shows a fraction bar. What fraction of the bar is shaded?",
          figure: fractionBarFigure({
            parts: 4,
            shaded: 1,
            caption: "The bar is split into 4 equal parts.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1/2" },
              { id: "b", text: "3/4" },
              { id: "c", text: "1/4" },
              { id: "d", text: "2/4" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fraction",
                statement: "Count equal parts shaded out of all equal parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "4 equal parts in total and 1 part is shaded, so the fraction is 1/4.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 1/4",
            commonErrors: [
              "Counting the unshaded parts instead of the shaded ones.",
            ],
          },
        },
      ],
    },
  ],
};
