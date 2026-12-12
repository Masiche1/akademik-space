import type { Lesson } from "../../../types.ts";

export const lesson72: Lesson = {
  id: "m2-u7-lesson-7-2",
  code: "7-2",
  title: "3D Shapes",
  goal: "I CAN identify and describe 3D shapes.",
  standards: ["2.G.A.1"],
  vocabulary: [
    { term: "Shape", definition: "Closed figure." },
    { term: "3D", definition: "Solid shape." },
    { term: "Cube", definition: "6 square faces." },
    { term: "Sphere", definition: "Round ball." },
    { term: "Cylinder", definition: "Two circular faces." },
    { term: "Cone", definition: "Pointy top." },
    { term: "Pyramid", definition: "Pointed top, flat base." },
    { term: "Face", definition: "Flat surface." },
  ],
  concepts: [
    {
      id: "m2-u7-3d-shapes",
      title: "3D shapes",
      skill: "Identify and describe 3D shapes by faces and features.",
      lesson: {
        sections: [
          {
            heading: "Solid shapes",
            body: "**3D shapes** are solid. A **cube** has 6 square faces; a **sphere** is round; a **cylinder** has 2 circular faces; a **cone** has a point; a **pyramid** has a pointed top.",
            figure: {
              kind: "labeled",
              view: { width: 340, height: 200 },
              shapes: [
                {
                  t: "path",
                  d: "M60 70 L100 45 L190 45 L150 70 Z",
                  fill: "url(#g-slate)",
                  stroke: "#334155",
                },
                {
                  t: "path",
                  d: "M150 70 L190 45 L190 135 L150 160 Z",
                  fill: "url(#g-slate)",
                  stroke: "#334155",
                },
                {
                  t: "rect",
                  x: 60,
                  y: 70,
                  w: 90,
                  h: 90,
                  fill: "url(#g-blue)",
                  stroke: "#1e3a8a",
                },
                {
                  t: "circle",
                  cx: 290,
                  cy: 115,
                  r: 55,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
              ],
              labels: [
                { text: "cube", at: [125, 185], anchor: "middle" },
                { text: "sphere", at: [290, 185], anchor: "middle" },
              ],
              caption: "Solid (3D) shapes you can hold.",
            },
          },
          {
            heading: "Faces and features",
            body: "Count **faces** (flat surfaces). A cube has 6 faces; a cylinder has 3 (2 circles + 1 rectangle).",
            figure: {
              kind: "labeled",
              view: { width: 340, height: 200 },
              shapes: [
                {
                  t: "ellipse",
                  cx: 170,
                  cy: 55,
                  rx: 55,
                  ry: 18,
                  fill: "url(#g-amber)",
                  stroke: "#92400e",
                },
                {
                  t: "rect",
                  x: 115,
                  y: 55,
                  w: 110,
                  h: 90,
                  fill: "url(#g-amber)",
                  stroke: "#92400e",
                },
                {
                  t: "ellipse",
                  cx: 170,
                  cy: 145,
                  rx: 55,
                  ry: 18,
                  fill: "url(#g-amber)",
                  stroke: "#92400e",
                },
              ],
              labels: [
                {
                  text: "flat circular face",
                  at: [30, 55],
                  target: [125, 55],
                  anchor: "end",
                },
                {
                  text: "curved surface",
                  at: [320, 100],
                  target: [225, 100],
                  anchor: "start",
                },
              ],
              caption: "A cylinder: 2 flat circle faces and 1 curved surface.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "3D shapes",
            statement:
              "Cube=6 faces, Sphere=0 faces, Cylinder=3, Cone=2, Pyramid=5.",
          },
        ],
        workedExample: {
          problem: "How many faces does a cube have?",
          solution: "A cube has **6 square faces**.",
          figure: {
            kind: "labeled",
            view: { width: 300, height: 220 },
            shapes: [
              {
                t: "path",
                d: "M70 80 L115 50 L215 50 L170 80 Z",
                fill: "url(#g-slate)",
                stroke: "#334155",
              },
              {
                t: "path",
                d: "M170 80 L215 50 L215 150 L170 180 Z",
                fill: "url(#g-slate)",
                stroke: "#334155",
              },
              {
                t: "rect",
                x: 70,
                y: 80,
                w: 100,
                h: 100,
                fill: "url(#g-blue)",
                stroke: "#1e3a8a",
              },
            ],
            labels: [
              {
                text: "top face",
                at: [140, 30],
                target: [140, 55],
                anchor: "middle",
              },
              {
                text: "front face",
                at: [45, 130],
                target: [75, 130],
                anchor: "end",
              },
              {
                text: "side face",
                at: [270, 115],
                target: [215, 115],
                anchor: "start",
              },
            ],
            caption: "Count all 6 square faces of the cube.",
          },
        },
      },
      questions: [
        {
          id: "m2-u7-3d-shapes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A cube has how many faces?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4",
              },
              {
                id: "b",
                text: "6",
              },
              {
                id: "c",
                text: "8",
              },
              {
                id: "d",
                text: "12",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Cube = 6 faces.",
              },
            ],
            steps: [
              {
                reasoning: "Cube = 6 faces.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6",
            commonErrors: ["Picks wrong count."],
          },
        },
        {
          id: "m2-u7-3d-shapes-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A sphere is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "flat",
              },
              {
                id: "b",
                text: "completely round",
              },
              {
                id: "c",
                text: "pointy",
              },
              {
                id: "d",
                text: "square",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Sphere = round ball.",
              },
            ],
            steps: [
              {
                reasoning: "Sphere = round ball.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "round ball",
            commonErrors: ["Picks wrong shape."],
          },
        },
        {
          id: "m2-u7-3d-shapes-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Identify the 3D shape: it has a pointed top and a flat base. How many faces does a cube have?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "shape",
                name: "3D",
                statement: "Identify + count faces.",
              },
            ],
            steps: [
              {
                reasoning: "Cone or pyramid (pointed top).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Cube: 6 faces.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cone or pyramid; cube has 6 faces",
            commonErrors: "Wrong shape.",
          },
        },
        {
          id: "m2-u7-3d-shapes-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many faces does a cylinder have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "Cylinder = 3 faces (2 circles + 1 rectangle).",
              },
            ],
            steps: [
              {
                reasoning: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Wrong count."],
          },
        },
        {
          id: "m2-u7-3d-shapes-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Identify three 3D shapes you can find in your classroom. For each, name the shape and describe its faces.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "shape",
                name: "3D shapes",
                statement: "3 shapes + faces.",
              },
            ],
            steps: [
              {
                reasoning: "Identifies 3 shapes.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Describes faces for each.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "e.g., Box: cube (6 faces); Can: cylinder (3); Ball: sphere (0)",
            commonErrors: "Wrong faces.",
          },
        },
        {
          id: "m2-u7-3d-shapes-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Shape" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Solid shape.",
              },
              {
                id: "b",
                text: "Closed figure.",
              },
              {
                id: "c",
                text: "6 square faces.",
              },
              {
                id: "d",
                text: "Round ball.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Shape" means Closed figure.',
              },
            ],
            steps: [
              {
                reasoning: '"Shape" means Closed figure.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Shape** = Closed figure.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u7-3d-shapes-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "3D" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "6 square faces.",
              },
              {
                id: "b",
                text: "Round ball.",
              },
              {
                id: "c",
                text: "Two circular faces.",
              },
              {
                id: "d",
                text: "Solid shape.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"3D" means Solid shape.',
              },
            ],
            steps: [
              {
                reasoning: '"3D" means Solid shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**3D** = Solid shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u7-3d-shapes-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Cube" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Round ball.",
              },
              {
                id: "b",
                text: "6 square faces.",
              },
              {
                id: "c",
                text: "Two circular faces.",
              },
              {
                id: "d",
                text: "Pointy top.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Cube" means 6 square faces.',
              },
            ],
            steps: [
              {
                reasoning: '"Cube" means 6 square faces.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cube** = 6 square faces.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u7-3d-shapes-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which 3D shape is shown in the figure?",
          figure: {
            kind: "labeled",
            view: { width: 200, height: 220 },
            shapes: [
              {
                t: "path",
                d: "M100 20 L180 180 L20 180 Z",
                fill: "url(#g-rose)",
                stroke: "#9f1239",
              },
              {
                t: "ellipse",
                cx: 100,
                cy: 182,
                rx: 82,
                ry: 16,
                fill: "url(#g-amber)",
                stroke: "#92400e",
              },
            ],
            labels: [{ text: "point", at: [100, 10], anchor: "middle" }],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cube" },
              { id: "b", text: "Cylinder" },
              { id: "c", text: "Sphere" },
              { id: "d", text: "Cone" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "shape",
                name: "3D shapes",
                statement: "A pointed top with a circular base is a cone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The figure has a point at the top and a round base: it is a cone.",
                working: "Point + round base = cone",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Cone",
            commonErrors: [
              "Confusing a cone with a pyramid (pyramids have a flat polygon base).",
            ],
          },
        },
      ],
    },
  ],
};
