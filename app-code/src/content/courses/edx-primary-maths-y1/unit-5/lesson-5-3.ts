import type { Lesson } from "../../../types.ts";
import { objectGroupsFigure, tenFrameFigure } from "../figures.ts";

export const lesson53: Lesson = {
  id: "edpm1-u5-lesson-5-3",
  code: "5.3",
  title: "Quick Recall and Missing Number Problems",
  goal: "I can quick Recall and Missing Number Problems with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Number Bonds and Quick Recall",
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
      id: "edpm1-u5-lesson-5-3-c1",
      title: "Quick Recall and Missing Number Problems — part 1",
      skill:
        "Apply quick recall and missing number problems skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore quick recall and missing number problems as part of number bonds and quick recall. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: tenFrameFigure({
              filled: 6,
              caption: "Missing number: 6 + ? = 10. The answer is 4.",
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
              "Apply the main methods and facts for quick recall and missing number problems.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u5-l3c1q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "14 − 11 = ?",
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
          id: "edpm1-u5-l3c1q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 8 × 4?",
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
          id: "edpm1-u5-l3c1q3",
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
          id: "edpm1-u5-l3c1q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "A pencil is 7 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 70, unit: "mm" }],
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
                working: "70",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "70 mm",
          },
        },
        {
          id: "edpm1-u5-l3c1q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a octagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5" },
              { id: "b", text: "8" },
              { id: "c", text: "4" },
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
          id: "edpm1-u5-l3c1q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the missing number: ? + 6 = 12?",
          figure: objectGroupsFigure({
            groups: [
              { count: 6, label: "6" },
              { count: 6, label: "?" },
            ],
            perRow: 10,
            caption: "? + 6 = 12. The two groups are equal.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Missing number", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Missing numbers",
                statement: "12 - 6 = 6.",
              },
            ],
            steps: [
              {
                reasoning:
                  "6 + 6 = 12, so the missing number is 6. Check: 6 + 6 = 12.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6",
          },
        },
      ],
    },
    {
      id: "edpm1-u5-lesson-5-3-c2",
      title: "Quick Recall and Missing Number Problems — part 2",
      skill:
        "Apply quick recall and missing number problems skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore quick recall and missing number problems as part of number bonds and quick recall. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: tenFrameFigure({
              filled: 6,
              caption: "Missing number: 6 + ? = 10. The answer is 4.",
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
              "Apply the main methods and facts for quick recall and missing number problems.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u5-l3c2q1",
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
          id: "edpm1-u5-l3c2q2",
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
          id: "edpm1-u5-l3c2q3",
          difficulty: "challenge",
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
          id: "edpm1-u5-l3c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many sides does a square have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "5" },
              { id: "c", text: "7" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** 4",
          },
        },
        {
          id: "edpm1-u5-l3c2q5",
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
          id: "edpm1-u5-l3c2q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the missing number: 20 - ? = 13?",
          figure: objectGroupsFigure({
            groups: [
              { count: 13, label: "13" },
              { count: 7, label: "?" },
            ],
            perRow: 10,
            caption: "13 + ? = 20, so 20 - ? = 13.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Missing number", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Missing numbers",
                statement: "13 + 7 = 20.",
              },
            ],
            steps: [
              {
                reasoning:
                  "13 + 7 = 20, so the missing number is 7. Check: 20 - 7 = 13.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "7",
          },
        },
      ],
    },
  ],
};
