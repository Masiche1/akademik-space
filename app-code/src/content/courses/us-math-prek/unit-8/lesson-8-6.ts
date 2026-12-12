import type { Lesson } from "../../../types.ts";

export const lesson86: Lesson = {
  id: "mpk-u8-lesson-8-6",
  code: "8-6",
  title: "Money and Shape Review",
  goal: "I CAN identify coins and review shape names.",
  standards: ["ELOF-PK.MATH.APPLY.2"],
  vocabulary: [
    { term: "Coin", definition: "A small round piece of money." },
    { term: "Penny", definition: "A copper-colored coin worth 1 cent." },
    { term: "Nickel", definition: "A larger coin worth 5 cents." },
    {
      term: "Dollar",
      definition: "Paper money or a large coin worth 100 cents.",
    },
    { term: "Value", definition: "What something is worth." },
    { term: "Sort", definition: "Group objects by a feature." },
  ],
  concepts: [
    {
      id: "mpk-u8-money-shapes-review",
      title: "Coins and shapes",
      skill: "Recognize common coins and review 2D/3D shape names.",
      lesson: {
        sections: [
          {
            heading: "Coins",
            body: "A **penny** is copper and small (1 cent). A **nickel** is bigger and silver (5 cents). A **dime** is small and silver (10 cents). A **quarter** is large (25 cents).",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 170 },
              shapes: [
                {
                  t: "circle",
                  cx: 55,
                  cy: 60,
                  r: 22,
                  fill: "url(#g-amber)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 155,
                  cy: 60,
                  r: 27,
                  fill: "url(#g-slate)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 245,
                  cy: 60,
                  r: 20,
                  fill: "url(#g-slate)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 340,
                  cy: 60,
                  r: 32,
                  fill: "url(#g-slate)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "penny 1c", at: [55, 105], anchor: "middle" },
                { text: "nickel 5c", at: [155, 105], anchor: "middle" },
                { text: "dime 10c", at: [245, 105], anchor: "middle" },
                { text: "quarter 25c", at: [340, 105], anchor: "middle" },
                { text: "smallest", at: [55, 135], anchor: "middle" },
                { text: "largest", at: [340, 135], anchor: "middle" },
              ],
              caption: "Four coins: penny, nickel, dime and quarter.",
            },
          },
          {
            heading: "Shapes again",
            body: "Review: circle (round), square (4 equal sides), triangle (3 sides), rectangle (4 sides). Solids: sphere (ball), cube (box), cylinder (can), cone (ice-cream cone).",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                {
                  t: "circle",
                  cx: 55,
                  cy: 55,
                  r: 28,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 115,
                  y: 27,
                  w: 56,
                  h: 56,
                  rx: 4,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 215 83 L 245 27 L 275 83 Z",
                  fill: "url(#g-amber)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 310,
                  y: 37,
                  w: 80,
                  h: 36,
                  rx: 4,
                  fill: "url(#g-lime)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "circle", at: [55, 100], anchor: "middle" },
                { text: "square", at: [143, 100], anchor: "middle" },
                { text: "triangle", at: [245, 100], anchor: "middle" },
                { text: "rectangle", at: [350, 100], anchor: "middle" },
              ],
              caption: "Four flat 2D shapes to review.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Coins",
            statement: "Penny=1c, Nickel=5c, Dime=10c, Quarter=25c",
          },
          {
            name: "Shapes",
            statement:
              "Circle/Square/Triangle/Rectangle; Sphere/Cube/Cylinder/Cone",
          },
        ],
        workedExample: {
          problem: "Name the coin worth 5 cents.",
          solution: "5 cents = **nickel**.",
          figure: {
            kind: "labeled",
            view: { width: 300, height: 140 },
            shapes: [
              {
                t: "circle",
                cx: 80,
                cy: 60,
                r: 26,
                fill: "url(#g-slate)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 80,
                cy: 60,
                r: 18,
                fill: "none",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 80,
                cy: 60,
                r: 8,
                fill: "none",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "5 cents", at: [80, 30], anchor: "middle" },
              { text: "nickel", at: [80, 110], anchor: "middle" },
            ],
            caption: "A nickel is worth 5 cents.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u8-money-shapes-review-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which coin is worth 5 cents?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Penny",
              },
              {
                id: "b",
                text: "Nickel",
              },
              {
                id: "c",
                text: "Dime",
              },
              {
                id: "d",
                text: "Quarter",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Nickel = 5 cents.",
              },
            ],
            steps: [
              {
                reasoning: "Nickel = 5 cents.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Nickel**",
            commonErrors: ["Confuses nickel with dime."],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A basketball is a...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "cube",
              },
              {
                id: "b",
                text: "sphere",
              },
              {
                id: "c",
                text: "cone",
              },
              {
                id: "d",
                text: "cylinder",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Basketball = sphere.",
              },
            ],
            steps: [
              {
                reasoning: "Basketball = sphere.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sphere**",
            commonErrors: ["Calls it a circle (2D)."],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does a triangle have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sides",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Triangle = 3 sides.",
              },
            ],
            steps: [
              {
                reasoning: "Triangle = 3 sides.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Says 4."],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a cylinder?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A ball",
              },
              {
                id: "b",
                text: "A soup can",
              },
              {
                id: "c",
                text: "A dice",
              },
              {
                id: "d",
                text: "An ice-cream cone",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Soup can = cylinder.",
              },
            ],
            steps: [
              {
                reasoning: "Soup can = cylinder.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Soup can**",
            commonErrors: ["Confuses cylinder with cone."],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Sort these coins by value: penny, nickel, dime, quarter. Then name one 3D shape and one 2D shape you know.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Order by value",
                statement: "Penny=1, Nickel=5, Dime=10, Quarter=25.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Orders coins correctly.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Names one 3D and one 2D shape correctly.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**Penny, Nickel, Dime, Quarter; e.g., sphere + circle**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: ["Wrong coin order.", "Cannot name shapes."],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Coin" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A copper-colored coin worth 1 cent.",
              },
              {
                id: "b",
                text: "A small round piece of money.",
              },
              {
                id: "c",
                text: "A larger coin worth 5 cents.",
              },
              {
                id: "d",
                text: "Paper money or a large coin worth 100 cents.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Coin" means A small round piece of money.',
              },
            ],
            steps: [
              {
                reasoning: '"Coin" means A small round piece of money.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Coin** = A small round piece of money.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Penny" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A larger coin worth 5 cents.",
              },
              {
                id: "b",
                text: "Paper money or a large coin worth 100 cents.",
              },
              {
                id: "c",
                text: "What something is worth.",
              },
              {
                id: "d",
                text: "A copper-colored coin worth 1 cent.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Penny" means A copper-colored coin worth 1 cent.',
              },
            ],
            steps: [
              {
                reasoning: '"Penny" means A copper-colored coin worth 1 cent.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Penny** = A copper-colored coin worth 1 cent.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Nickel" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Paper money or a large coin worth 100 cents.",
              },
              {
                id: "b",
                text: "A larger coin worth 5 cents.",
              },
              {
                id: "c",
                text: "What something is worth.",
              },
              {
                id: "d",
                text: "Group objects by a feature.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Nickel" means A larger coin worth 5 cents.',
              },
            ],
            steps: [
              {
                reasoning: '"Nickel" means A larger coin worth 5 cents.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Nickel** = A larger coin worth 5 cents.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Count the coins in the picture. How many cents are they worth in all?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 140 },
            shapes: [
              {
                t: "circle",
                cx: 80,
                cy: 60,
                r: 20,
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 180,
                cy: 60,
                r: 26,
                fill: "url(#g-slate)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 290,
                cy: 60,
                r: 17,
                fill: "url(#g-slate)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "penny", at: [80, 100], anchor: "middle" },
              { text: "nickel", at: [180, 100], anchor: "middle" },
              { text: "dime", at: [290, 100], anchor: "middle" },
              { text: "1c + 5c + 10c = ?", at: [215, 30], anchor: "middle" },
            ],
            caption: "One penny, one nickel and one dime.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Cents", answer: 16 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Add values",
                statement: "Penny = 1c, nickel = 5c, dime = 10c; add them.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 5 + 10 = 16 cents.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**16 cents**",
            commonErrors: ["Counting the coins (3) instead of their values."],
          },
        },
        {
          id: "mpk-u8-money-shapes-review-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the solid shape in the picture. What is it called?",
          figure: {
            kind: "labeled",
            view: { width: 300, height: 150 },
            shapes: [
              {
                t: "path",
                d: "M 110 120 L 150 50 L 190 120 Z",
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 3,
              },
              {
                t: "ellipse",
                cx: 150,
                cy: 120,
                rx: 40,
                ry: 10,
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "pointy top", at: [150, 25], anchor: "middle" },
              { text: "round bottom", at: [150, 142], anchor: "middle" },
            ],
            caption: "A solid with a pointy top and a round bottom.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sphere" },
              { id: "b", text: "Cube" },
              { id: "c", text: "Cylinder" },
              { id: "d", text: "Cone" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Name the solid",
                statement: "A pointy top with a round base is a cone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The shape has a point and a round base — it is a cone.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**Cone**",
            commonErrors: [
              "Calling it a cylinder because of the round bottom.",
            ],
          },
        },
      ],
    },
  ],
};
