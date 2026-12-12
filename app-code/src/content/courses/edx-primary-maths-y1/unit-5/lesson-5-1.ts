import type { Lesson } from "../../../types.ts";
import { tenFrameFigure } from "../figures.ts";

export const lesson51: Lesson = {
  id: "edpm1-u5-lesson-5-1",
  code: "5.1",
  title: "Number Bonds to 10 and 20",
  goal: "I can number Bonds to 10 and 20 with confidence.",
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
      id: "edpm1-u5-lesson-5-1-c1",
      title: "Number Bonds to 10 and 20 — part 1",
      skill: "Apply number bonds to 10 and 20 skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore number bonds to 10 and 20 as part of number bonds and quick recall. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: tenFrameFigure({
              filled: 7,
              filled2: 3,
              caption:
                "Number bonds to 10: 7 + 3 = 10. Bonds to 20 work the same way.",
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
              "Apply the main methods and facts for number bonds to 10 and 20.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u5-l1c1q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "14 + 7 = ?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 21 }],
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
                working: "21",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "21",
          },
        },
        {
          id: "edpm1-u5-l1c1q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is 10 × 2?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 20 }],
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
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20",
          },
        },
        {
          id: "edpm1-u5-l1c1q3",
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
          id: "edpm1-u5-l1c1q4",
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
          id: "edpm1-u5-l1c1q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a hexagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "3" },
              { id: "c", text: "5" },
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
          id: "edpm1-u5-l1c1q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The ten-frame shows 8 filled squares out of 10. How many more counters are needed to make 10?",
          figure: tenFrameFigure({
            filled: 8,
            caption: "8 filled, 2 empty — a number bond to 10.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Counters needed", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Number bonds to 10",
                statement: "8 + 2 = 10.",
              },
            ],
            steps: [
              {
                reasoning: "Count the empty squares: 2. Check: 8 + 2 = 10.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
          },
        },
      ],
    },
    {
      id: "edpm1-u5-lesson-5-1-c2",
      title: "Number Bonds to 10 and 20 — part 2",
      skill: "Apply number bonds to 10 and 20 skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore number bonds to 10 and 20 as part of number bonds and quick recall. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: tenFrameFigure({
              filled: 7,
              filled2: 3,
              caption:
                "Number bonds to 10: 7 + 3 = 10. Bonds to 20 work the same way.",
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
              "Apply the main methods and facts for number bonds to 10 and 20.",
          },
        ],
      },
      questions: [
        {
          id: "edpm1-u5-l1c2q1",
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
          id: "edpm1-u5-l1c2q2",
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
          id: "edpm1-u5-l1c2q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A pencil is 8 cm long. How many millimetres is that?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 80, unit: "mm" }],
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
                working: "80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80 mm",
          },
        },
        {
          id: "edpm1-u5-l1c2q4",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many sides does a octagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "8" },
              { id: "c", text: "4" },
              { id: "d", text: "3" },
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
          id: "edpm1-u5-l1c2q5",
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
          id: "edpm1-u5-l1c2q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two ten-frames show 20 squares in total. 14 are filled. How many squares are empty?",
          figure: tenFrameFigure({
            filled: 10,
            filled2: 4,
            caption: "14 of the 20 squares are filled.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Empty squares", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Number bonds to 20",
                statement: "14 + 6 = 20.",
              },
            ],
            steps: [
              {
                reasoning: "20 - 14 = 6 empty squares. Check: 14 + 6 = 20.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6",
          },
        },
      ],
    },
  ],
};
