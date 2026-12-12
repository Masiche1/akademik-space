import type { Lesson } from "../../../types.ts";

export const lesson62: Lesson = {
  id: "mpk-u6-lesson-6-2",
  code: "6-2",
  title: "ABC and AAB Patterns",
  goal: "I CAN spot patterns with three items or repeated pairs.",
  standards: ["ELOF-PK.MATH.PAT.2"],
  vocabulary: [
    {
      term: "ABC pattern",
      definition: "Three different things repeating: A B C A B C.",
    },
    {
      term: "AAB pattern",
      definition: "Two of one, then one of another: A A B A A B.",
    },
    { term: "Core", definition: "The smallest repeating part." },
    { term: "Unit", definition: "One full repeat of the pattern." },
    { term: "Sequence", definition: "Items in a set order." },
  ],
  concepts: [
    {
      id: "mpk-u6-abc-patterns",
      title: "More pattern types",
      skill: "Recognize ABC and AAB patterns.",
      lesson: {
        sections: [
          {
            heading: "ABC patterns",
            body: "Three different items repeat: red, blue, green, red, blue, green. The **core** is red-blue-green and it repeats.",
            figure: {
              kind: "labeled",
              view: { width: 460, height: 110 },
              shapes: [
                { t: "circle", cx: 55, cy: 55, r: 22, fill: "url(#g-rose)" },
                {
                  t: "rect",
                  x: 105,
                  y: 33,
                  w: 44,
                  h: 44,
                  rx: 6,
                  fill: "url(#g-blue)",
                },
                {
                  t: "path",
                  d: "M190 90 L225 30 L260 90 Z",
                  fill: "url(#g-green)",
                },
                { t: "circle", cx: 325, cy: 55, r: 22, fill: "url(#g-rose)" },
                {
                  t: "rect",
                  x: 375,
                  y: 33,
                  w: 44,
                  h: 44,
                  rx: 6,
                  fill: "url(#g-blue)",
                },
                {
                  t: "path",
                  d: "M420 30 L430 55 L455 57 L437 72 L443 98 L420 84 L397 98 L403 72 L385 57 L410 55 Z",
                  fill: "url(#g-green)",
                },
              ],
              labels: [
                { text: "A", at: [55, 15], anchor: "middle" },
                { text: "B", at: [127, 15], anchor: "middle" },
                { text: "C", at: [225, 15], anchor: "middle" },
                { text: "A", at: [325, 15], anchor: "middle" },
                { text: "B", at: [397, 15], anchor: "middle" },
                { text: "C", at: [420, 115], anchor: "middle" },
              ],
              caption: "Circle, square, triangle repeat: A B C A B C.",
            },
          },
          {
            heading: "AAB patterns",
            body: "Two of one item, then one of another: circle, circle, triangle, circle, circle, triangle. The core is circle-circle-triangle.",
            figure: {
              kind: "labeled",
              view: { width: 460, height: 110 },
              shapes: [
                { t: "circle", cx: 55, cy: 55, r: 20, fill: "url(#g-blue)" },
                { t: "circle", cx: 110, cy: 55, r: 20, fill: "url(#g-blue)" },
                {
                  t: "path",
                  d: "M175 90 L205 35 L235 90 Z",
                  fill: "url(#g-rose)",
                },
                { t: "circle", cx: 290, cy: 55, r: 20, fill: "url(#g-blue)" },
                { t: "circle", cx: 345, cy: 55, r: 20, fill: "url(#g-blue)" },
                {
                  t: "path",
                  d: "M410 90 L440 35 L470 90 Z",
                  fill: "url(#g-rose)",
                },
              ],
              labels: [
                { text: "A", at: [82, 15], anchor: "middle" },
                { text: "A", at: [317, 15], anchor: "middle" },
                { text: "B", at: [205, 15], anchor: "middle" },
                { text: "B", at: [440, 15], anchor: "middle" },
              ],
              caption: "Circle, circle, triangle repeat: A A B A A B.",
            },
          },
        ],
        keyFormulas: [
          { name: "ABC", statement: "A B C A B C" },
          { name: "AAB", statement: "A A B A A B" },
        ],
        workedExample: {
          problem:
            "Continue: circle, circle, triangle, circle, circle, triangle, circle, __",
          solution:
            "Core is circle-circle-triangle; after triangle comes circle-circle, so next two are **circle, circle** then triangle.",
          figure: {
            kind: "labeled",
            view: { width: 460, height: 120 },
            shapes: [
              { t: "circle", cx: 50, cy: 60, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 100, cy: 60, r: 18, fill: "url(#g-blue)" },
              {
                t: "path",
                d: "M150 95 L178 40 L206 95 Z",
                fill: "url(#g-rose)",
              },
              { t: "circle", cx: 255, cy: 60, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 305, cy: 60, r: 18, fill: "url(#g-blue)" },
              {
                t: "path",
                d: "M355 95 L383 40 L411 95 Z",
                fill: "url(#g-rose)",
              },
              {
                t: "circle",
                cx: 455,
                cy: 60,
                r: 18,
                fill: "none",
                stroke: "#94a3b8",
                strokeWidth: 3,
                strokeDasharray: "6 4",
              },
            ],
            labels: [{ text: "?", at: [455, 100], anchor: "middle" }],
            caption: "Circle, circle, triangle — the pattern keeps repeating.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u6-abc-patterns-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Continue: red, blue, green, red, blue, green, __",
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
                statement: "ABC repeats: after green comes red.",
              },
            ],
            steps: [
              {
                reasoning: "ABC repeats: after green comes red.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Red**",
            commonErrors: ["Thinks the pattern is AB."],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is an AAB pattern?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "circle triangle circle triangle",
              },
              {
                id: "b",
                text: "circle circle triangle circle circle triangle",
              },
              {
                id: "c",
                text: "circle triangle square circle triangle square",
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
                statement: "Circle-circle-triangle repeats = AAB.",
              },
            ],
            steps: [
              {
                reasoning: "Circle-circle-triangle repeats = AAB.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Circle circle triangle**",
            commonErrors: ["Picks ABC or AB instead."],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "In circle, circle, triangle, circle, circle, triangle, how many circles are there?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Circles",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count circles: 4.",
              },
            ],
            steps: [
              {
                reasoning: "Count circles: 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Counts triangles too."],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "The core of red, blue, green, red, blue, green is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "red",
              },
              {
                id: "b",
                text: "red blue",
              },
              {
                id: "c",
                text: "red blue green",
              },
              {
                id: "d",
                text: "the whole thing",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Core = smallest repeating unit = red-blue-green.",
              },
            ],
            steps: [
              {
                reasoning: "Core = smallest repeating unit = red-blue-green.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Red blue green**",
            commonErrors: ["Picks only part of the core."],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Create an ABC pattern with three different objects. Say the core and what comes after the last item.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Three items repeating",
                statement: "A B C A B C — three different items.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Creates valid ABC pattern.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Identifies core and next item correctly.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**e.g., circle-triangle-square repeating; next circle**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Makes an AB pattern instead.",
              "Wrong core or next item.",
            ],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "ABC pattern" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Two of one, then one of another: A A B A A B.",
              },
              {
                id: "b",
                text: "Three different things repeating: A B C A B C.",
              },
              {
                id: "c",
                text: "The smallest repeating part.",
              },
              {
                id: "d",
                text: "One full repeat of the pattern.",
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
                  '"ABC pattern" means Three different things repeating: A B C A B C.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"ABC pattern" means Three different things repeating: A B C A B C.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**ABC pattern** = Three different things repeating: A B C A B C.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "AAB pattern" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The smallest repeating part.",
              },
              {
                id: "b",
                text: "One full repeat of the pattern.",
              },
              {
                id: "c",
                text: "Items in a set order.",
              },
              {
                id: "d",
                text: "Two of one, then one of another: A A B A A B.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  '"AAB pattern" means Two of one, then one of another: A A B A A B.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"AAB pattern" means Two of one, then one of another: A A B A A B.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**AAB pattern** = Two of one, then one of another: A A B A A B.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Core" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "One full repeat of the pattern.",
              },
              {
                id: "b",
                text: "The smallest repeating part.",
              },
              {
                id: "c",
                text: "Items in a set order.",
              },
              {
                id: "d",
                text: "Three different things repeating: A B C A B C.",
              },
            ],
            correctChoiceId: "b",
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
          id: "mpk-u6-abc-patterns-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Look at the pattern in the picture. What shape comes in the empty box?",
          figure: {
            kind: "labeled",
            view: { width: 460, height: 120 },
            shapes: [
              { t: "circle", cx: 55, cy: 60, r: 20, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 100,
                y: 40,
                w: 40,
                h: 40,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "path",
                d: "M190 95 L218 40 L246 95 Z",
                fill: "url(#g-rose)",
              },
              { t: "circle", cx: 295, cy: 60, r: 20, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 340,
                y: 40,
                w: 40,
                h: 40,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "circle",
                cx: 430,
                cy: 60,
                r: 20,
                fill: "none",
                stroke: "#94a3b8",
                strokeWidth: 3,
                strokeDasharray: "6 4",
              },
            ],
            labels: [{ text: "?", at: [430, 100], anchor: "middle" }],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A circle" },
              { id: "b", text: "A square" },
              { id: "c", text: "A triangle" },
              { id: "d", text: "A star" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "ABC pattern",
                statement:
                  "Circle-square-triangle repeats: after square comes triangle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pattern is circle, square, triangle, circle, square — so next is a triangle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**A triangle**",
            commonErrors: [
              "Repeats the square because it is the shape just before the gap.",
            ],
          },
        },
        {
          id: "mpk-u6-abc-patterns-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows an AAB pattern with one shape missing. Which shape is missing?",
          figure: {
            kind: "labeled",
            view: { width: 460, height: 120 },
            shapes: [
              { t: "circle", cx: 55, cy: 60, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 105, cy: 60, r: 18, fill: "url(#g-blue)" },
              {
                t: "path",
                d: "M160 95 L188 40 L216 95 Z",
                fill: "url(#g-rose)",
              },
              { t: "circle", cx: 265, cy: 60, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 315, cy: 60, r: 18, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 375,
                y: 40,
                w: 36,
                h: 36,
                rx: 5,
                fill: "none",
                stroke: "#94a3b8",
                strokeWidth: 3,
                strokeDasharray: "6 4",
              },
            ],
            labels: [{ text: "?", at: [393, 95], anchor: "middle" }],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A circle" },
              { id: "b", text: "A triangle" },
              { id: "c", text: "A square" },
              { id: "d", text: "A star" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "AAB pattern",
                statement:
                  "The core circle-circle-triangle repeats: after circle-circle comes the triangle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pattern is circle, circle, triangle, circle, circle — the repeating unit is A A B, so the missing third item is a triangle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**A triangle**",
            commonErrors: [
              "Picks a circle because two circles came before the gap.",
            ],
          },
        },
      ],
    },
  ],
};
