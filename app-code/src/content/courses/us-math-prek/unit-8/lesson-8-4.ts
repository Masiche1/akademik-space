import type { Lesson } from "../../../types.ts";

export const lesson84: Lesson = {
  id: "mpk-u8-lesson-8-4",
  code: "8-4",
  title: "Review: Patterns",
  goal: "I CAN recognize, continue and create patterns.",
  standards: ["ELOF-PK.MATH.REVIEW.4"],
  vocabulary: [
    { term: "Pattern", definition: "Something that repeats." },
    { term: "Core", definition: "The smallest repeating part." },
    { term: "AB", definition: "Two items alternating." },
    { term: "ABC", definition: "Three items repeating." },
    { term: "Extend", definition: "Make a pattern longer." },
  ],
  concepts: [
    {
      id: "mpk-u8-review-patterns",
      title: "Patterns review",
      skill: "Work with AB and ABC patterns confidently.",
      lesson: {
        sections: [
          {
            heading: "Find the core",
            body: "Every pattern has a **core** — the smallest part that repeats. AB = two items, ABC = three items, AAB = two then one.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 165 },
              shapes: [
                {
                  t: "circle",
                  cx: 40,
                  cy: 40,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 95,
                  y: 26,
                  w: 28,
                  h: 28,
                  rx: 3,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 150,
                  cy: 40,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 205,
                  y: 26,
                  w: 28,
                  h: 28,
                  rx: 3,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 260,
                  cy: 40,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 315,
                  y: 26,
                  w: 28,
                  h: 28,
                  rx: 3,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 370,
                  cy: 40,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 40,
                  cy: 110,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 95,
                  y: 96,
                  w: 28,
                  h: 28,
                  rx: 3,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 150 138 L 165 108 L 180 138 Z",
                  fill: "url(#g-amber)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 215,
                  cy: 110,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 270,
                  y: 96,
                  w: 28,
                  h: 28,
                  rx: 3,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 325 138 L 340 108 L 355 138 Z",
                  fill: "url(#g-amber)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 390,
                  cy: 110,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "AB: circle, square", at: [205, 20], anchor: "middle" },
                {
                  text: "ABC: circle, square, triangle",
                  at: [205, 160],
                  anchor: "middle",
                },
              ],
              caption: "AB has a 2-item core; ABC has a 3-item core.",
            },
          },
          {
            heading: "Continue and create",
            body: "To continue, repeat the core. To create, choose a core and repeat it. Describe your pattern by naming its core.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 120 },
              shapes: [
                {
                  t: "circle",
                  cx: 45,
                  cy: 60,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 80,
                  y: 46,
                  w: 30,
                  h: 30,
                  rx: 3,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 140 80 L 170 36 L 200 80 Z",
                  fill: "url(#g-amber)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 240,
                  cy: 60,
                  r: 14,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 275,
                  y: 46,
                  w: 30,
                  h: 30,
                  rx: 3,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 335 80 L 365 36 L 395 80 Z",
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "circle", at: [45, 95], anchor: "middle" },
                { text: "square", at: [95, 95], anchor: "middle" },
                { text: "triangle", at: [170, 98], anchor: "middle" },
                { text: "circle", at: [240, 95], anchor: "middle" },
                { text: "square", at: [290, 95], anchor: "middle" },
                { text: "?", at: [365, 25], anchor: "middle" },
                { text: "next: triangle", at: [215, 18], anchor: "middle" },
              ],
              caption:
                "Repeat the core circle-square-triangle; the next shape is a triangle.",
            },
          },
        ],
        keyFormulas: [
          { name: "Core", statement: "Smallest repeating unit" },
          { name: "AB", statement: "A B A B" },
          { name: "ABC", statement: "A B C A B C" },
          { name: "AAB", statement: "A A B A A B" },
        ],
        workedExample: {
          problem:
            "Continue: circle, triangle, square, circle, triangle, square, __",
          solution: "Core circle-triangle-square repeats: next is **circle**.",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 110 },
            shapes: [
              {
                t: "circle",
                cx: 50,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 100 75 L 130 31 L 160 75 Z",
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 180,
                y: 40,
                w: 30,
                h: 30,
                rx: 3,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 250,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 300 75 L 330 31 L 360 75 Z",
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 380,
                y: 40,
                w: 30,
                h: 30,
                rx: 3,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 415,
                cy: 55,
                r: 15,
                fill: "none",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "circle", at: [50, 90], anchor: "middle" },
              { text: "triangle", at: [130, 95], anchor: "middle" },
              { text: "square", at: [195, 90], anchor: "middle" },
              { text: "circle", at: [250, 90], anchor: "middle" },
              { text: "triangle", at: [330, 95], anchor: "middle" },
              { text: "square", at: [395, 90], anchor: "middle" },
              { text: "?", at: [415, 95], anchor: "middle" },
            ],
            caption:
              "The core circle-triangle-square repeats; next is a circle.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u8-review-patterns-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Continue: red, blue, red, blue, __",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "red",
              },
              {
                id: "b",
                text: "blue",
              },
              {
                id: "c",
                text: "green",
              },
              {
                id: "d",
                text: "red blue",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "AB repeats: after blue comes red.",
              },
            ],
            steps: [
              {
                reasoning: "AB repeats: after blue comes red.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Red**",
            commonErrors: ["Repeats last item."],
          },
        },
        {
          id: "mpk-u8-review-patterns-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The core of circle, circle, triangle, circle, circle, triangle is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "circle",
              },
              {
                id: "b",
                text: "circle triangle",
              },
              {
                id: "c",
                text: "circle circle triangle",
              },
              {
                id: "d",
                text: "the whole pattern",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Core = circle-circle-triangle.",
              },
            ],
            steps: [
              {
                reasoning: "Core = circle-circle-triangle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Circle circle triangle**",
            commonErrors: ["Picks wrong core."],
          },
        },
        {
          id: "mpk-u8-review-patterns-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Pattern: A B C A B C A B C. How many C's?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "C's",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count C: positions 3,6,9 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Count C: positions 3,6,9 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Counts all items."],
          },
        },
        {
          id: "mpk-u8-review-patterns-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is an ABC pattern?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "circle triangle circle triangle",
              },
              {
                id: "b",
                text: "circle triangle square circle triangle square",
              },
              {
                id: "c",
                text: "circle circle triangle circle circle triangle",
              },
              {
                id: "d",
                text: "circle circle circle triangle triangle triangle",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Circle-triangle-square repeats = ABC.",
              },
            ],
            steps: [
              {
                reasoning: "Circle-triangle-square repeats = ABC.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Circle triangle square**",
            commonErrors: ["Picks AB or AAB."],
          },
        },
        {
          id: "mpk-u8-review-patterns-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Create an AAB pattern and explain its core. Then say what comes next after the last item.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "AAB core",
                statement: "Two of one, then one of another.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Creates valid AAB pattern.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Correctly names core and next item.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**e.g., circle circle triangle -> core circle-circle-triangle, next circle**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: ["Makes AB instead.", "Wrong next item."],
          },
        },
        {
          id: "mpk-u8-review-patterns-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Pattern" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The smallest repeating part.",
              },
              {
                id: "b",
                text: "Something that repeats.",
              },
              {
                id: "c",
                text: "Two items alternating.",
              },
              {
                id: "d",
                text: "Three items repeating.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Pattern" means Something that repeats.',
              },
            ],
            steps: [
              {
                reasoning: '"Pattern" means Something that repeats.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Pattern** = Something that repeats.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-patterns-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Core" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Two items alternating.",
              },
              {
                id: "b",
                text: "Three items repeating.",
              },
              {
                id: "c",
                text: "Make a pattern longer.",
              },
              {
                id: "d",
                text: "The smallest repeating part.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Core" means The smallest repeating part.',
              },
            ],
            steps: [
              {
                reasoning: '"Core" means The smallest repeating part.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Core** = The smallest repeating part.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-patterns-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "AB" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Three items repeating.",
              },
              {
                id: "b",
                text: "Two items alternating.",
              },
              {
                id: "c",
                text: "Make a pattern longer.",
              },
              {
                id: "d",
                text: "Something that repeats.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"AB" means Two items alternating.',
              },
            ],
            steps: [
              {
                reasoning: '"AB" means Two items alternating.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**AB** = Two items alternating.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-patterns-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the picture. The pattern is circle, square, circle, square, circle, square. What shape comes next?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 110 },
            shapes: [
              {
                t: "circle",
                cx: 45,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 80,
                y: 40,
                w: 30,
                h: 30,
                rx: 3,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 145,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 180,
                y: 40,
                w: 30,
                h: 30,
                rx: 3,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 245,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 280,
                y: 40,
                w: 30,
                h: 30,
                rx: 3,
                fill: "url(#g-rose)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 345,
                cy: 55,
                r: 15,
                fill: "none",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "?", at: [345, 95], anchor: "middle" },
              { text: "AB pattern", at: [215, 18], anchor: "middle" },
            ],
            caption: "The circle-square core repeats; what comes next?",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A circle" },
              { id: "b", text: "A square" },
              { id: "c", text: "A triangle" },
              { id: "d", text: "A circle and a square" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Repeat the core",
                statement:
                  "The core circle-square repeats, so after a square comes a circle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pattern goes circle, square, circle, square... After square comes circle.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**A circle**",
            commonErrors: [
              "Repeating the square instead of starting the core again.",
            ],
          },
        },
        {
          id: "mpk-u8-review-patterns-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows an AAB pattern: circle, circle, triangle, circle, circle, ?. What comes in the empty spot?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 110 },
            shapes: [
              {
                t: "circle",
                cx: 45,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 105,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 150 78 L 180 34 L 210 78 Z",
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 255,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 315,
                cy: 55,
                r: 15,
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 360 78 L 390 34 L 420 78 Z",
                fill: "none",
                stroke: "#64748b",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "A", at: [75, 90], anchor: "middle" },
              { text: "A", at: [135, 90], anchor: "middle" },
              { text: "B", at: [180, 98], anchor: "middle" },
              { text: "A", at: [285, 90], anchor: "middle" },
              { text: "A", at: [345, 90], anchor: "middle" },
              { text: "?", at: [390, 98], anchor: "middle" },
            ],
            caption:
              "The core is circle-circle-triangle; after two circles comes a triangle.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A circle" },
              { id: "b", text: "A triangle" },
              { id: "c", text: "A square" },
              { id: "d", text: "Two circles" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Repeat the AAB core",
                statement:
                  "AAB means two circles then one triangle; the core restarts with a circle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After circle, circle comes triangle. The empty spot is a triangle.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**A triangle**",
            commonErrors: [
              "Putting another circle because two circles appear in a row.",
            ],
          },
        },
      ],
    },
  ],
};
