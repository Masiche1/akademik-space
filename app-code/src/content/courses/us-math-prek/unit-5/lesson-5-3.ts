import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "mpk-u5-lesson-5-3",
  code: "5-3",
  title: "3D Shapes",
  goal: "I CAN name balls, boxes, cans and cones.",
  standards: ["ELOF-PK.MATH.GEO.3"],
  vocabulary: [
    {
      term: "3D shape",
      definition: "A solid shape you can hold, like a ball or box.",
    },
    { term: "Sphere", definition: "A perfectly round ball shape." },
    { term: "Cube", definition: "A box with 6 square faces." },
    {
      term: "Cylinder",
      definition: "A can shape — round with flat top and bottom.",
    },
    {
      term: "Cone",
      definition: "An ice-cream cone shape — pointy top, round bottom.",
    },
  ],
  concepts: [
    {
      id: "mpk-u5-shapes-3d",
      title: "Solid (3D) shapes",
      skill: "Recognize spheres, cubes, cylinders and cones in the world.",
      lesson: {
        sections: [
          {
            heading: "Solid shapes",
            body: "Unlike flat 2D shapes, **3D shapes** are solids you can hold. A ball is a **sphere**, a box is a **cube**, a can is a **cylinder**, an ice-cream cone is a **cone**.",
            figure: {
              kind: "labeled",
              view: { width: 460, height: 190 },
              shapes: [
                { t: "circle", cx: 55, cy: 85, r: 45, fill: "url(#g-rose)" },
                {
                  t: "rect",
                  x: 140,
                  y: 80,
                  w: 80,
                  h: 80,
                  fill: "url(#g-blue)",
                },
                {
                  t: "path",
                  d: "M140 80 L165 55 L245 55 L220 80 Z",
                  fill: "url(#g-blue)",
                  opacity: 0.7,
                },
                {
                  t: "path",
                  d: "M220 80 L245 55 L245 135 L220 160 Z",
                  fill: "url(#g-blue)",
                  opacity: 0.5,
                },
                {
                  t: "ellipse",
                  cx: 345,
                  cy: 60,
                  rx: 42,
                  ry: 12,
                  fill: "url(#g-green)",
                },
                {
                  t: "rect",
                  x: 303,
                  y: 60,
                  w: 84,
                  h: 95,
                  fill: "url(#g-green)",
                },
                {
                  t: "path",
                  d: "M415 45 L435 100 L395 100 Z",
                  fill: "url(#g-amber)",
                },
                {
                  t: "ellipse",
                  cx: 415,
                  cy: 102,
                  rx: 22,
                  ry: 8,
                  fill: "url(#g-amber)",
                },
              ],
              labels: [
                { text: "sphere", at: [55, 155], anchor: "middle" },
                { text: "cube", at: [192, 175], anchor: "middle" },
                { text: "cylinder", at: [345, 175], anchor: "middle" },
                { text: "cone", at: [415, 130], anchor: "middle" },
              ],
              caption: "Sphere, cube, cylinder and cone — solids you can hold.",
            },
          },
          {
            heading: "Find them around you",
            body: "Look for solids: basketball (sphere), dice (cube), soup can (cylinder), party hat (cone). Naming them helps you describe the world.",
          },
        ],
        keyFormulas: [
          { name: "Sphere", statement: "Perfectly round ball" },
          { name: "Cube", statement: "6 square faces" },
          { name: "Cylinder", statement: "Round can shape" },
          { name: "Cone", statement: "Pointy top, round base" },
        ],
        workedExample: {
          problem: "What 3D shape is a soup can?",
          solution: "A can is round with flat top and bottom = **cylinder**.",
          figure: {
            kind: "labeled",
            view: { width: 220, height: 170 },
            shapes: [
              {
                t: "ellipse",
                cx: 110,
                cy: 45,
                rx: 45,
                ry: 13,
                fill: "url(#g-green)",
              },
              { t: "rect", x: 65, y: 45, w: 90, h: 100, fill: "url(#g-green)" },
              {
                t: "ellipse",
                cx: 110,
                cy: 148,
                rx: 45,
                ry: 10,
                fill: "url(#g-green)",
                opacity: 0.6,
              },
            ],
            labels: [{ text: "cylinder", at: [110, 20], anchor: "middle" }],
            caption: "Round with a flat top and bottom — a cylinder.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u5-shapes-3d-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A basketball is shaped like a...",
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
                statement: "A basketball is a sphere.",
              },
            ],
            steps: [
              {
                reasoning: "A basketball is a sphere.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sphere**",
            commonErrors: ["Calls every round thing a circle (2D)."],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A dice is shaped like a...",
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
                statement: "A dice has 6 square faces = cube.",
              },
            ],
            steps: [
              {
                reasoning: "A dice has 6 square faces = cube.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cube**",
            commonErrors: ["Thinks dice are spheres."],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "An ice-cream cone (the cone part) is shaped like a...",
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
                text: "cone",
              },
              {
                id: "d",
                text: "cylinder",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Pointy top + round base = cone.",
              },
            ],
            steps: [
              {
                reasoning: "Pointy top + round base = cone.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cone**",
            commonErrors: ["Confuses cone with cylinder."],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many flat faces does a cube have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Faces",
                answer: 6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "A cube has 6 square faces.",
              },
            ],
            steps: [
              {
                reasoning: "A cube has 6 square faces.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: ["Says 4 or 5."],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Name two 3D shapes you can find in your house. Describe what each looks like.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Match objects to shapes",
                statement: "Can = cylinder, ball = sphere, box = cube.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Names 2 real objects with correct 3D shapes.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning:
                      "Descriptions match (e.g., 'soup can is a cylinder').",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "**e.g., soup can = cylinder, ball = sphere**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Names 2D shapes instead.",
              "Mismatches object and shape.",
            ],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "3D shape" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A perfectly round ball shape.",
              },
              {
                id: "b",
                text: "A solid shape you can hold, like a ball or box.",
              },
              {
                id: "c",
                text: "A box with 6 square faces.",
              },
              {
                id: "d",
                text: "A can shape — round with flat top and bottom.",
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
                  '"3D shape" means A solid shape you can hold, like a ball or box.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"3D shape" means A solid shape you can hold, like a ball or box.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**3D shape** = A solid shape you can hold, like a ball or box.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sphere" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A box with 6 square faces.",
              },
              {
                id: "b",
                text: "A can shape — round with flat top and bottom.",
              },
              {
                id: "c",
                text: "An ice-cream cone shape — pointy top, round bottom.",
              },
              {
                id: "d",
                text: "A perfectly round ball shape.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sphere" means A perfectly round ball shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Sphere" means A perfectly round ball shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sphere** = A perfectly round ball shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Cube" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A can shape — round with flat top and bottom.",
              },
              {
                id: "b",
                text: "A box with 6 square faces.",
              },
              {
                id: "c",
                text: "An ice-cream cone shape — pointy top, round bottom.",
              },
              {
                id: "d",
                text: "A solid shape you can hold, like a ball or box.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Cube" means A box with 6 square faces.',
              },
            ],
            steps: [
              {
                reasoning: '"Cube" means A box with 6 square faces.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cube** = A box with 6 square faces.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Look at the four solids in the picture. Which one is shaped like a ball?",
          figure: {
            kind: "labeled",
            view: { width: 460, height: 190 },
            shapes: [
              { t: "circle", cx: 55, cy: 85, r: 45, fill: "url(#g-rose)" },
              { t: "rect", x: 140, y: 80, w: 80, h: 80, fill: "url(#g-blue)" },
              {
                t: "path",
                d: "M140 80 L165 55 L245 55 L220 80 Z",
                fill: "url(#g-blue)",
                opacity: 0.7,
              },
              {
                t: "path",
                d: "M220 80 L245 55 L245 135 L220 160 Z",
                fill: "url(#g-blue)",
                opacity: 0.5,
              },
              {
                t: "ellipse",
                cx: 345,
                cy: 60,
                rx: 42,
                ry: 12,
                fill: "url(#g-green)",
              },
              { t: "rect", x: 303, y: 60, w: 84, h: 95, fill: "url(#g-green)" },
              {
                t: "path",
                d: "M415 45 L435 100 L395 100 Z",
                fill: "url(#g-amber)",
              },
              {
                t: "ellipse",
                cx: 415,
                cy: 102,
                rx: 22,
                ry: 8,
                fill: "url(#g-amber)",
              },
            ],
            labels: [
              { text: "A", at: [55, 20], anchor: "middle" },
              { text: "B", at: [180, 20], anchor: "middle" },
              { text: "C", at: [345, 20], anchor: "middle" },
              { text: "D", at: [415, 20], anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shape A" },
              { id: "b", text: "Shape B" },
              { id: "c", text: "Shape C" },
              { id: "d", text: "Shape D" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sphere",
                statement: "A sphere is a perfectly round ball shape.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Shape A is perfectly round — it is the sphere (ball shape).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Shape A**",
            commonErrors: [
              "Picks the cone because it is pointy like a ball might be.",
            ],
          },
        },
        {
          id: "mpk-u5-shapes-3d-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows some objects. How many of them are cylinders (can shapes)?",
          figure: {
            kind: "labeled",
            view: { width: 460, height: 180 },
            shapes: [
              {
                t: "ellipse",
                cx: 60,
                cy: 55,
                rx: 38,
                ry: 11,
                fill: "url(#g-green)",
              },
              { t: "rect", x: 22, y: 55, w: 76, h: 85, fill: "url(#g-green)" },
              { t: "circle", cx: 190, cy: 95, r: 40, fill: "url(#g-rose)" },
              {
                t: "ellipse",
                cx: 300,
                cy: 55,
                rx: 38,
                ry: 11,
                fill: "url(#g-green)",
              },
              { t: "rect", x: 262, y: 55, w: 76, h: 85, fill: "url(#g-green)" },
              {
                t: "path",
                d: "M400 40 L420 105 L380 105 Z",
                fill: "url(#g-amber)",
              },
              {
                t: "ellipse",
                cx: 400,
                cy: 107,
                rx: 20,
                ry: 7,
                fill: "url(#g-amber)",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Cylinders", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cylinder",
                statement:
                  "A cylinder is round with a flat top and bottom, like a can.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count the can shapes: there are 2 cylinders (the green ones); the ball and cone are different.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Counts the sphere because it is also round."],
          },
        },
      ],
    },
  ],
};
