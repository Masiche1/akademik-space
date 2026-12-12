import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "edpm2-u6-lesson-6-3",
  code: "6.3",
  title: "Reading and Drawing Simple Graphs",
  goal: "I can reading and Drawing Simple Graphs with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Fractions, Position and Data",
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
      id: "edpm2-u6-lesson-6-3-c1",
      title: "Reading and Drawing Simple Graphs — part 1",
      skill: "Apply reading and drawing simple graphs skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore reading and drawing simple graphs as part of fractions, position and data. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 9], y: [-2, 9] },
              elements: [
                { t: "segment", from: [0, 0], to: [0, 8] },
                { t: "segment", from: [0, 0], to: [8, 0] },
                { t: "label", at: [-0.6, 0], text: "0", offset: [0, -0.3] },
                { t: "label", at: [-0.6, 8], text: "8", offset: [0, -0.3] },
                {
                  t: "polygon",
                  points: [
                    [1, 0],
                    [2, 0],
                    [2, 5],
                    [1, 5],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "label",
                  at: [1.5, 5.6],
                  text: "Apples 5",
                  offset: [0, 0],
                },
                {
                  t: "polygon",
                  points: [
                    [3.5, 0],
                    [4.5, 0],
                    [4.5, 7],
                    [3.5, 7],
                  ],
                  fill: "url(#g-green)",
                },
                {
                  t: "label",
                  at: [4, 7.6],
                  text: "Bananas 7",
                  offset: [0, 0],
                },
                {
                  t: "polygon",
                  points: [
                    [6, 0],
                    [7, 0],
                    [7, 3],
                    [6, 3],
                  ],
                  fill: "url(#g-amber)",
                },
                {
                  t: "label",
                  at: [6.5, 3.6],
                  text: "Oranges 3",
                  offset: [0, 0],
                },
                {
                  t: "polygon",
                  points: [
                    [8, 0],
                    [9, 0],
                    [9, 6],
                    [8, 6],
                  ],
                  fill: "url(#g-violet)",
                },
                {
                  t: "label",
                  at: [8.5, 6.6],
                  text: "Grapes 6",
                  offset: [0, 0],
                },
              ],
              caption:
                "A bar chart shows data — the taller the bar, the bigger the number.",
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
              "Apply the main methods and facts for reading and drawing simple graphs.",
          },
        ],
      },
      questions: [
        {
          id: "edpm2-u6-l3c1q1",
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
          id: "edpm2-u6-l3c1q2",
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
          id: "edpm2-u6-l3c1q3",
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
          id: "edpm2-u6-l3c1q4",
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
          id: "edpm2-u6-l3c1q5",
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
          id: "edpm2-u6-l3c1q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The bar chart shows children’s favourite fruits. How many more children chose bananas than oranges?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 9], y: [-2, 9] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 8] },
              { t: "segment", from: [0, 0], to: [8, 0] },
              { t: "label", at: [-0.6, 0], text: "0", offset: [0, -0.3] },
              { t: "label", at: [-0.6, 8], text: "8", offset: [0, -0.3] },
              {
                t: "polygon",
                points: [
                  [1, 0],
                  [2, 0],
                  [2, 5],
                  [1, 5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.5, 5.6], text: "Apples 5", offset: [0, 0] },
              {
                t: "polygon",
                points: [
                  [3.5, 0],
                  [4.5, 0],
                  [4.5, 7],
                  [3.5, 7],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "label",
                at: [4, 7.6],
                text: "Bananas 7",
                offset: [0, 0],
              },
              {
                t: "polygon",
                points: [
                  [6, 0],
                  [7, 0],
                  [7, 3],
                  [6, 3],
                ],
                fill: "url(#g-amber)",
              },
              {
                t: "label",
                at: [6.5, 3.6],
                text: "Oranges 3",
                offset: [0, 0],
              },
              {
                t: "polygon",
                points: [
                  [8, 0],
                  [9, 0],
                  [9, 6],
                  [8, 6],
                ],
                fill: "url(#g-violet)",
              },
              { t: "label", at: [8.5, 6.6], text: "Grapes 6", offset: [0, 0] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Difference", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Reading a bar chart",
                statement: "Bananas 7, Oranges 3 → 7 − 3 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "Read the two bars: 7 and 3.",
                working: "7 − 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "7 − 3 = 4 more children chose bananas.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Adding 7 + 3 instead of subtracting."],
          },
        },
      ],
    },
    {
      id: "edpm2-u6-lesson-6-3-c2",
      title: "Reading and Drawing Simple Graphs — part 2",
      skill: "Apply reading and drawing simple graphs skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore reading and drawing simple graphs as part of fractions, position and data. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 9], y: [-2, 9] },
              elements: [
                { t: "segment", from: [0, 0], to: [0, 8] },
                { t: "segment", from: [0, 0], to: [8, 0] },
                { t: "label", at: [-0.6, 0], text: "0", offset: [0, -0.3] },
                { t: "label", at: [-0.6, 8], text: "8", offset: [0, -0.3] },
                {
                  t: "polygon",
                  points: [
                    [1, 0],
                    [2, 0],
                    [2, 8],
                    [1, 8],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [1.5, 8.6], text: "Dogs 8", offset: [0, 0] },
                {
                  t: "polygon",
                  points: [
                    [3.5, 0],
                    [4.5, 0],
                    [4.5, 6],
                    [3.5, 6],
                  ],
                  fill: "url(#g-green)",
                },
                { t: "label", at: [4, 6.6], text: "Cats 6", offset: [0, 0] },
                {
                  t: "polygon",
                  points: [
                    [6, 0],
                    [7, 0],
                    [7, 4],
                    [6, 4],
                  ],
                  fill: "url(#g-amber)",
                },
                { t: "label", at: [6.5, 4.6], text: "Fish 4", offset: [0, 0] },
                {
                  t: "polygon",
                  points: [
                    [8, 0],
                    [9, 0],
                    [9, 2],
                    [8, 2],
                  ],
                  fill: "url(#g-violet)",
                },
                {
                  t: "label",
                  at: [8.5, 2.6],
                  text: "Rabbits 2",
                  offset: [0, 0],
                },
              ],
              caption:
                "Compare bar heights to see which is most and least popular.",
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
              "Apply the main methods and facts for reading and drawing simple graphs.",
          },
        ],
      },
      questions: [
        {
          id: "edpm2-u6-l3c2q1",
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
          id: "edpm2-u6-l3c2q2",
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
          id: "edpm2-u6-l3c2q3",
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
          id: "edpm2-u6-l3c2q4",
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
          id: "edpm2-u6-l3c2q5",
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
          id: "edpm2-u6-l3c2q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The bar chart shows children’s favourite pets. How many children chose dogs or cats altogether?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 9], y: [-2, 9] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 8] },
              { t: "segment", from: [0, 0], to: [8, 0] },
              { t: "label", at: [-0.6, 0], text: "0", offset: [0, -0.3] },
              { t: "label", at: [-0.6, 8], text: "8", offset: [0, -0.3] },
              {
                t: "polygon",
                points: [
                  [1, 0],
                  [2, 0],
                  [2, 8],
                  [1, 8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.5, 8.6], text: "Dogs 8", offset: [0, 0] },
              {
                t: "polygon",
                points: [
                  [3.5, 0],
                  [4.5, 0],
                  [4.5, 6],
                  [3.5, 6],
                ],
                fill: "url(#g-green)",
              },
              { t: "label", at: [4, 6.6], text: "Cats 6", offset: [0, 0] },
              {
                t: "polygon",
                points: [
                  [6, 0],
                  [7, 0],
                  [7, 4],
                  [6, 4],
                ],
                fill: "url(#g-amber)",
              },
              { t: "label", at: [6.5, 4.6], text: "Fish 4", offset: [0, 0] },
              {
                t: "polygon",
                points: [
                  [8, 0],
                  [9, 0],
                  [9, 2],
                  [8, 2],
                ],
                fill: "url(#g-violet)",
              },
              {
                t: "label",
                at: [8.5, 2.6],
                text: "Rabbits 2",
                offset: [0, 0],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Total", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Reading a bar chart",
                statement: "Dogs 8 + Cats 6 = 14.",
              },
            ],
            steps: [
              {
                reasoning: "Read the two bars: 8 and 6.",
                working: "8 + 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "8 + 6 = 14 children.",
                working: "14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14",
            commonErrors: [
              "Adding all four bars instead of just dogs and cats.",
            ],
          },
        },
      ],
    },
  ],
};
