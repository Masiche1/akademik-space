import type { Lesson } from "../../../types.ts";
import { objectGroupsFigure } from "../figures.ts";

export const lesson53: Lesson = {
  id: "edpm2-u5-lesson-5-3",
  code: "5.3",
  title: "Arrays, Groups and Two-Step Problems",
  goal: "I can arrays, Groups and Two-Step Problems with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Multiplication and Division Facts",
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
      id: "edpm2-u5-lesson-5-3-c1",
      title: "Arrays, Groups and Two-Step Problems — part 1",
      skill: "Apply arrays, groups and two-step problems skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore arrays, groups and two-step problems as part of multiplication and division facts. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: objectGroupsFigure({
              groups: [
                { count: 4, label: "Row 1" },
                { count: 4, label: "Row 2" },
                { count: 4, label: "Row 3" },
              ],
              perRow: 4,
              shape: "square",
              caption:
                "An array is equal rows and columns — 3 rows of 4 makes 12.",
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
              "Apply the main methods and facts for arrays, groups and two-step problems.",
          },
        ],
      },
      questions: [
        {
          id: "edpm2-u5-l3c1q1",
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
          id: "edpm2-u5-l3c1q2",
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
          id: "edpm2-u5-l3c1q3",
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
          id: "edpm2-u5-l3c1q4",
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
          id: "edpm2-u5-l3c1q5",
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
          id: "edpm2-u5-l3c1q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The picture shows counters in equal rows. How many counters are there altogether, and which multiplication does it show?",
          figure: objectGroupsFigure({
            groups: [
              { count: 5, label: "Row 1" },
              { count: 5, label: "Row 2" },
              { count: 5, label: "Row 3" },
              { count: 5, label: "Row 4" },
            ],
            perRow: 5,
            caption: "4 equal rows of counters.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Arrays",
                statement: "4 rows of 5 → 4 × 5 = 20.",
              },
            ],
            steps: [
              {
                reasoning: "Count rows and columns: 4 rows, 5 in each.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "4 × 5 = 20 counters.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 × 5 = 20",
            commonErrors: ["Counting columns as 4 instead of rows."],
          },
        },
      ],
    },
    {
      id: "edpm2-u5-lesson-5-3-c2",
      title: "Arrays, Groups and Two-Step Problems — part 2",
      skill: "Apply arrays, groups and two-step problems skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore arrays, groups and two-step problems as part of multiplication and division facts. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Two-step problems",
                  columns: ["Step", "Working", "Result"],
                  rows: [
                    ["1", "3 bags × 4 pens", "12 pens"],
                    ["2", "12 pens + 6 pens", "18 pens"],
                  ],
                },
              ],
              caption:
                "Two-step problems need two calculations — do them in order.",
            },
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
              "Apply the main methods and facts for arrays, groups and two-step problems.",
          },
        ],
      },
      questions: [
        {
          id: "edpm2-u5-l3c2q1",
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
          id: "edpm2-u5-l3c2q2",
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
          id: "edpm2-u5-l3c2q3",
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
          id: "edpm2-u5-l3c2q4",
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
          id: "edpm2-u5-l3c2q5",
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
          id: "edpm2-u5-l3c2q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "The picture shows Amara's 3 packs of biscuits, 8 in each pack. She eats 5 biscuits. How many biscuits does she have left?",
          figure: objectGroupsFigure({
            groups: [
              { count: 8, label: "Pack 1" },
              { count: 8, label: "Pack 2" },
              { count: 8, label: "Pack 3" },
            ],
            perRow: 8,
            caption: "3 packs with 8 biscuits in each.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Biscuits left", answer: 19 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Two-step problem",
                statement: "Step 1: 3 × 8 = 24. Step 2: 24 − 5 = 19.",
              },
            ],
            steps: [
              {
                reasoning: "First find the total: 3 × 8 = 24.",
                working: "24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Then subtract: 24 − 5 = 19.",
                working: "19",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 19 biscuits.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "19",
            commonErrors: ["Doing 3 − 5 first — the steps must be in order."],
          },
        },
      ],
    },
  ],
};
