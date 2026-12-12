import type { Lesson } from "../../../types.ts";

export const lesson85: Lesson = {
  id: "mpk-u8-lesson-8-5",
  code: "8-5",
  title: "Math in the Real World",
  goal: "I CAN use math to solve everyday problems.",
  standards: ["ELOF-PK.MATH.APPLY.1"],
  vocabulary: [
    { term: "Real world", definition: "Everyday situations outside school." },
    { term: "Problem", definition: "Something to solve." },
    { term: "Solve", definition: "Find the answer." },
    { term: "Apply", definition: "Use math in real situations." },
    { term: "Everyday", definition: "Happening every day." },
  ],
  concepts: [
    {
      id: "mpk-u8-review-real-world",
      title: "Math everywhere",
      skill:
        "Apply counting, comparing, adding and patterns to real situations.",
      lesson: {
        sections: [
          {
            heading: "Math is everywhere",
            body: "Counting toys, sharing snacks, comparing heights, spotting patterns in tiles — math is in **everyday life**. Pre-K math builds the foundation for all of it.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                {
                  t: "rect",
                  x: 20,
                  y: 20,
                  w: 60,
                  h: 60,
                  rx: 10,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 100,
                  y: 20,
                  w: 60,
                  h: 60,
                  rx: 10,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 180,
                  y: 20,
                  w: 60,
                  h: 60,
                  rx: 10,
                  fill: "url(#g-amber)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 260,
                  y: 20,
                  w: 60,
                  h: 60,
                  rx: 10,
                  fill: "url(#g-lime)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 60,
                  cy: 115,
                  r: 18,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 130,
                  cy: 115,
                  r: 18,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 200,
                  cy: 115,
                  r: 18,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 270,
                  cy: 115,
                  r: 18,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 340,
                  cy: 115,
                  r: 18,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "tiles: a pattern", at: [170, 105], anchor: "middle" },
                { text: "toys: count them", at: [200, 145], anchor: "middle" },
              ],
              caption: "Math shows up in tiles, toys, snacks and more.",
            },
          },
          {
            heading: "Solve real problems",
            body: "Ask: 'How many?' (count), 'Which has more?' (compare), 'How many in all?' (add), 'How many left?' (subtract). Then act it out or count.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                { t: "circle", cx: 55, cy: 55, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 100, cy: 55, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 145, cy: 55, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 190, cy: 55, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 235, cy: 55, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 55, cy: 110, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 100, cy: 110, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 145, cy: 110, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 190, cy: 110, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 235, cy: 110, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 280, cy: 110, r: 13, fill: "url(#g-cyan)" },
              ],
              labels: [
                { text: "5 apples", at: [145, 30], anchor: "middle" },
                { text: "6 bananas", at: [180, 140], anchor: "middle" },
                { text: "which has more?", at: [370, 80], anchor: "middle" },
              ],
              caption:
                "Compare two groups: count or match to see which has more.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Apply",
            statement:
              "Identify the question type: count, compare, add, subtract, pattern.",
          },
        ],
        workedExample: {
          problem: "You have 4 grapes. You eat 1. How many grapes are left?",
          solution: "4 - 1 = **3 grapes left**.",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 140 },
            shapes: [
              {
                t: "circle",
                cx: 70,
                cy: 60,
                r: 16,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 140,
                cy: 60,
                r: 16,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 210,
                cy: 60,
                r: 16,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 280,
                cy: 60,
                r: 16,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 140,
                cy: 60,
                r: 20,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
            ],
            labels: [
              { text: "4 grapes", at: [175, 30], anchor: "middle" },
              { text: "eat 1", at: [140, 105], anchor: "middle" },
              { text: "3 left", at: [340, 65], anchor: "middle" },
            ],
            caption: "Start with 4 grapes and take away 1.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u8-review-real-world-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "There are 5 birds on a fence. 2 fly away. How many birds are left?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7",
              },
              {
                id: "b",
                text: "3",
              },
              {
                id: "c",
                text: "2",
              },
              {
                id: "d",
                text: "5",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Take away: 5 - 2 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Take away: 5 - 2 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**3**",
            commonErrors: ["Adds instead of subtracts."],
          },
        },
        {
          id: "mpk-u8-review-real-world-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "You want to know if you have more crayons than your friend. What should you do?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Guess",
              },
              {
                id: "b",
                text: "Count or match both sets",
              },
              {
                id: "c",
                text: "Ask your friend",
              },
              {
                id: "d",
                text: "Look at colors",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count or match to compare fairly.",
              },
            ],
            steps: [
              {
                reasoning: "Count or match to compare fairly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Count or match**",
            commonErrors: ["Guesses instead of counting."],
          },
        },
        {
          id: "mpk-u8-review-real-world-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "3 red balls + 2 blue balls = ? balls in all",
          response: {
            type: "numeric",
            parts: [
              {
                label: "In all",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Join: 3 + 2 = 5.",
              },
            ],
            steps: [
              {
                reasoning: "Join: 3 + 2 = 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Counts only one color."],
          },
        },
        {
          id: "mpk-u8-review-real-world-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Tiles on the floor go: square, triangle, square, triangle... What comes next?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "square",
              },
              {
                id: "b",
                text: "triangle",
              },
              {
                id: "c",
                text: "circle",
              },
              {
                id: "d",
                text: "rectangle",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "AB pattern: after triangle comes square.",
              },
            ],
            steps: [
              {
                reasoning: "AB pattern: after triangle comes square.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Square**",
            commonErrors: ["Repeats triangle."],
          },
        },
        {
          id: "mpk-u8-review-real-world-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Describe a real situation where you would use counting, comparing, adding or subtracting. Solve it.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Identify question type",
                statement: "Count/compare/add/subtract based on the situation.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Describes a real situation.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Solves it correctly with reasoning.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**e.g., 'I have 3 cookies and get 2 more: 3 + 2 = 5.'**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Situation is not real.",
              "Wrong operation or answer.",
            ],
          },
        },
        {
          id: "mpk-u8-review-real-world-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Real world" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Something to solve.",
              },
              {
                id: "b",
                text: "Everyday situations outside school.",
              },
              {
                id: "c",
                text: "Find the answer.",
              },
              {
                id: "d",
                text: "Use math in real situations.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  '"Real world" means Everyday situations outside school.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Real world" means Everyday situations outside school.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Real world** = Everyday situations outside school.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-real-world-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Problem" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Find the answer.",
              },
              {
                id: "b",
                text: "Use math in real situations.",
              },
              {
                id: "c",
                text: "Happening every day.",
              },
              {
                id: "d",
                text: "Something to solve.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Problem" means Something to solve.',
              },
            ],
            steps: [
              {
                reasoning: '"Problem" means Something to solve.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Problem** = Something to solve.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-real-world-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Solve" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use math in real situations.",
              },
              {
                id: "b",
                text: "Find the answer.",
              },
              {
                id: "c",
                text: "Happening every day.",
              },
              {
                id: "d",
                text: "Everyday situations outside school.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Solve" means Find the answer.',
              },
            ],
            steps: [
              {
                reasoning: '"Solve" means Find the answer.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Solve** = Find the answer.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-real-world-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the picture. Mia has 3 cookies and gets 2 more. How many cookies does she have in all?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 140 },
            shapes: [
              {
                t: "rect",
                x: 55,
                y: 45,
                w: 30,
                h: 30,
                rx: 8,
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 95,
                y: 45,
                w: 30,
                h: 30,
                rx: 8,
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 135,
                y: 45,
                w: 30,
                h: 30,
                rx: 8,
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 215,
                y: 45,
                w: 30,
                h: 30,
                rx: 8,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 255,
                y: 45,
                w: 30,
                h: 30,
                rx: 8,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "3 + 2 = ?", at: [160, 25], anchor: "middle" },
              { text: "in all", at: [160, 115], anchor: "middle" },
            ],
            caption: "Three cookies plus two more cookies.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "In all", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Add on",
                statement: "Join the two groups and count all of them.",
              },
            ],
            steps: [
              {
                reasoning: "3 + 2 = 5 cookies in all.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**5**",
            commonErrors: ["Counting only one group of cookies."],
          },
        },
        {
          id: "mpk-u8-review-real-world-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows the floor tiles: square, triangle, square, triangle, square. What tile comes next?",
          figure: {
            kind: "labeled",
            view: { width: 480, height: 120 },
            shapes: [
              {
                t: "rect",
                x: 35,
                y: 30,
                w: 40,
                h: 40,
                rx: 4,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 115 70 L 140 30 L 165 70 Z",
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 195,
                y: 30,
                w: 40,
                h: 40,
                rx: 4,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 275 70 L 300 30 L 325 70 Z",
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 355,
                y: 30,
                w: 40,
                h: 40,
                rx: 4,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 425 70 L 450 30 L 475 70 Z",
                fill: "none",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "?", at: [450, 95], anchor: "middle" },
              { text: "AB tile pattern", at: [230, 15], anchor: "middle" },
            ],
            caption: "Square and triangle tiles repeat.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A square" },
              { id: "b", text: "A triangle" },
              { id: "c", text: "A circle" },
              { id: "d", text: "A rectangle" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Repeat the core",
                statement:
                  "The square-triangle core repeats; after square comes triangle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The tiles go square, triangle, square, triangle, square. Next is a triangle.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**A triangle**",
            commonErrors: ["Repeating the square instead of alternating."],
          },
        },
      ],
    },
  ],
};
