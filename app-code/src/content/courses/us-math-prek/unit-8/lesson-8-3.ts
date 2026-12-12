import type { Lesson } from "../../../types.ts";

export const lesson83: Lesson = {
  id: "mpk-u8-lesson-8-3",
  code: "8-3",
  title: "Review: Measure and Shapes",
  goal: "I CAN compare, measure and name shapes.",
  standards: ["ELOF-PK.MATH.REVIEW.3"],
  vocabulary: [
    { term: "Measure", definition: "Find out how long, heavy or much." },
    { term: "Shape", definition: "A flat or solid form." },
    { term: "Compare", definition: "See how things are alike or different." },
    { term: "Attribute", definition: "A feature like length or color." },
    { term: "Describe", definition: "Say what something is like." },
  ],
  concepts: [
    {
      id: "mpk-u8-review-measure-shapes",
      title: "Measure and shapes review",
      skill: "Apply measurement and geometry concepts.",
      lesson: {
        sections: [
          {
            heading: "Measure",
            body: "Compare **length** (line up ends), **weight** (lift or balance), and **amount** (count). Use the right tool or strategy for each.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                {
                  t: "rect",
                  x: 40,
                  y: 45,
                  w: 220,
                  h: 14,
                  rx: 7,
                  fill: "url(#g-cyan)",
                },
                {
                  t: "rect",
                  x: 40,
                  y: 95,
                  w: 150,
                  h: 14,
                  rx: 7,
                  fill: "url(#g-rose)",
                },
                {
                  t: "line",
                  x1: 40,
                  y1: 30,
                  x2: 40,
                  y2: 125,
                  stroke: "#64748b",
                  strokeWidth: 3,
                  dashed: true,
                },
              ],
              labels: [
                { text: "stick A", at: [150, 30], anchor: "middle" },
                { text: "stick B", at: [115, 130], anchor: "middle" },
                { text: "lined-up ends", at: [320, 80], anchor: "middle" },
                { text: "A is longer", at: [320, 45], anchor: "middle" },
              ],
              caption: "Line up one end; the part that sticks out is longer.",
            },
          },
          {
            heading: "Shapes",
            body: "Name 2D shapes (circle, square, triangle, rectangle) and 3D solids (sphere, cube, cylinder, cone). Describe features: sides, corners, faces.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                {
                  t: "circle",
                  cx: 60,
                  cy: 75,
                  r: 30,
                  fill: "url(#g-cyan)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 120,
                  y: 45,
                  w: 55,
                  h: 55,
                  rx: 4,
                  fill: "url(#g-rose)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 225 105 L 255 45 L 285 105 Z",
                  fill: "url(#g-amber)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 320,
                  y: 55,
                  w: 80,
                  h: 40,
                  rx: 4,
                  fill: "url(#g-lime)",
                  stroke: "#64748b",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "circle", at: [60, 120], anchor: "middle" },
                { text: "square", at: [147, 120], anchor: "middle" },
                { text: "triangle", at: [255, 120], anchor: "middle" },
                { text: "rectangle", at: [360, 120], anchor: "middle" },
              ],
              caption: "Four 2D shapes: circle, square, triangle, rectangle.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Measure",
            statement:
              "Length: line up ends. Weight: lift/balance. Amount: count.",
          },
          { name: "Shapes", statement: "2D: sides/corners. 3D: faces/edges." },
        ],
        workedExample: {
          problem:
            "A shape has 3 sides and 3 corners. Name it and say if it is 2D or 3D.",
          solution: "**Triangle** — it is 2D (flat).",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              {
                t: "path",
                d: "M 215 110 L 120 110 L 167 40 Z",
                fill: "url(#g-amber)",
                stroke: "#64748b",
                strokeWidth: 3,
              },
            ],
            labels: [
              { text: "3 sides", at: [167, 125], anchor: "middle" },
              { text: "3 corners", at: [90, 60], anchor: "middle" },
              { text: "triangle = 2D", at: [320, 75], anchor: "middle" },
            ],
            caption: "A flat shape with 3 sides and 3 corners is a triangle.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u8-review-measure-shapes-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "To compare which stick is longer, you should...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "guess",
              },
              {
                id: "b",
                text: "line up one end and see which sticks out",
              },
              {
                id: "c",
                text: "weigh them",
              },
              {
                id: "d",
                text: "count them",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Lining up ends is the fair way to compare length.",
              },
            ],
            steps: [
              {
                reasoning: "Lining up ends is the fair way to compare length.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Line up ends**",
            commonErrors: ["Compares without lining up."],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A soup can is a...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sphere",
              },
              {
                id: "b",
                text: "cube",
              },
              {
                id: "c",
                text: "cylinder",
              },
              {
                id: "d",
                text: "cone",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Can = cylinder.",
              },
            ],
            steps: [
              {
                reasoning: "Can = cylinder.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cylinder**",
            commonErrors: ["Thinks cans are spheres."],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A ribbon is 7 cubes long. A string is 4 cubes long. How many cubes longer is the ribbon?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Longer by",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7 - 4 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "7 - 4 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Adds 7 + 4."],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which shape has 4 equal sides and 4 corners?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "triangle",
              },
              {
                id: "b",
                text: "circle",
              },
              {
                id: "c",
                text: "square",
              },
              {
                id: "d",
                text: "rectangle",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "4 equal sides + 4 corners = square.",
              },
            ],
            steps: [
              {
                reasoning: "4 equal sides + 4 corners = square.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Square**",
            commonErrors: ["Says rectangle because it has 4 sides."],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Name two ways to compare objects (length and weight) and describe how to do each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Length: line up ends. Weight: lift or balance.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Describes length comparison.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Describes weight comparison.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**Length: line up ends; Weight: lift or balance scale.**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: ["Only describes one way.", "Wrong methods."],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Measure" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A flat or solid form.",
              },
              {
                id: "b",
                text: "Find out how long, heavy or much.",
              },
              {
                id: "c",
                text: "See how things are alike or different.",
              },
              {
                id: "d",
                text: "A feature like length or color.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Measure" means Find out how long, heavy or much.',
              },
            ],
            steps: [
              {
                reasoning: '"Measure" means Find out how long, heavy or much.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Measure** = Find out how long, heavy or much.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Shape" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "See how things are alike or different.",
              },
              {
                id: "b",
                text: "A feature like length or color.",
              },
              {
                id: "c",
                text: "Say what something is like.",
              },
              {
                id: "d",
                text: "A flat or solid form.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Shape" means A flat or solid form.',
              },
            ],
            steps: [
              {
                reasoning: '"Shape" means A flat or solid form.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Shape** = A flat or solid form.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Compare" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A feature like length or color.",
              },
              {
                id: "b",
                text: "See how things are alike or different.",
              },
              {
                id: "c",
                text: "Say what something is like.",
              },
              {
                id: "d",
                text: "Find out how long, heavy or much.",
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
                  '"Compare" means See how things are alike or different.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Compare" means See how things are alike or different.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Compare** = See how things are alike or different.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the shape in the picture. How many sides and corners does it have?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              {
                t: "path",
                d: "M 120 110 L 120 50 L 300 50 L 300 110 Z",
                fill: "url(#g-cyan)",
                stroke: "#64748b",
                strokeWidth: 3,
              },
            ],
            labels: [
              { text: "?", at: [210, 80], anchor: "middle" },
              { text: "count the sides", at: [210, 130], anchor: "middle" },
            ],
            caption: "A flat shape with straight sides.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3 sides, 3 corners" },
              { id: "b", text: "4 sides, 4 corners" },
              { id: "c", text: "5 sides, 5 corners" },
              { id: "d", text: "0 sides, 0 corners" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count features",
                statement: "Count each side and each corner of the flat shape.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The shape has 4 straight sides and 4 corners (it is a rectangle).",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**4 sides, 4 corners**",
            commonErrors: ["Forgetting to count the bottom side."],
          },
        },
        {
          id: "mpk-u8-review-measure-shapes-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows a ribbon and a string lined up at one end, measured in cubes. How many cubes longer is the ribbon than the string?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 12, fill: "url(#g-cyan)" },
              { t: "circle", cx: 100, cy: 45, r: 12, fill: "url(#g-cyan)" },
              { t: "circle", cx: 140, cy: 45, r: 12, fill: "url(#g-cyan)" },
              { t: "circle", cx: 180, cy: 45, r: 12, fill: "url(#g-cyan)" },
              { t: "circle", cx: 220, cy: 45, r: 12, fill: "url(#g-cyan)" },
              { t: "circle", cx: 260, cy: 45, r: 12, fill: "url(#g-cyan)" },
              { t: "circle", cx: 60, cy: 105, r: 12, fill: "url(#g-rose)" },
              { t: "circle", cx: 100, cy: 105, r: 12, fill: "url(#g-rose)" },
              { t: "circle", cx: 140, cy: 105, r: 12, fill: "url(#g-rose)" },
              { t: "circle", cx: 180, cy: 105, r: 12, fill: "url(#g-rose)" },
              { t: "circle", cx: 220, cy: 105, r: 12, fill: "url(#g-rose)" },
            ],
            labels: [
              { text: "ribbon: 6", at: [160, 25], anchor: "middle" },
              { text: "string: 5", at: [140, 135], anchor: "middle" },
              { text: "1 cube longer", at: [330, 75], anchor: "middle" },
            ],
            caption:
              "The ribbon is 6 cubes long and the string is 5 cubes long.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Cubes longer", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Compare length",
                statement: "Subtract the smaller count from the larger count.",
              },
            ],
            steps: [
              {
                reasoning: "Ribbon = 6 cubes, string = 5 cubes. 6 - 5 = 1.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**1**",
            commonErrors: ["Adding the two counts instead of subtracting."],
          },
        },
      ],
    },
  ],
};
