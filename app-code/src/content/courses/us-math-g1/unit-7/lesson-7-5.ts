import type { Lesson } from "../../../types.ts";

export const lesson75: Lesson = {
  id: "m1-u7-lesson-7-5",
  code: "7-5",
  title: "Geometry Review",
  goal: "I CAN identify 2D/3D shapes and compose/decompose them.",
  standards: ["1.G.A.1", "1.G.A.2"],
  vocabulary: [
    { term: "2D", definition: "Flat shape." },
    { term: "3D", definition: "Solid shape." },
    { term: "Circle", definition: "Round, no corners." },
    { term: "Square", definition: "4 equal sides." },
    { term: "Triangle", definition: "3 sides." },
    { term: "Cube", definition: "6 faces." },
    { term: "Compose", definition: "Put together." },
    { term: "Decompose", definition: "Break apart." },
  ],
  concepts: [
    {
      id: "m1-u7-geometry-review",
      title: "Geometry review",
      skill: "Combine 2D/3D shape identification and composition.",
      lesson: {
        sections: [
          {
            heading: "All geometry skills",
            body: "We can identify **2D** and **3D** shapes, count their **sides/faces/corners**, and **compose** or **decompose** shapes.",
          },
          {
            heading: "Put it together",
            body: "Use all geometry skills to work with shapes.",
          },
        ],
        keyFormulas: [
          {
            name: "Geometry",
            statement: "2D + 3D + compose + decompose = shape skills.",
          },
        ],
        workedExample: {
          problem:
            "Identify a shape, count its parts, and compose or decompose it.",
          solution: "Square: 4 sides, 4 corners; two triangles -> square.",
          figure: {
            kind: "geometry",
            view: { x: [-10.7, 10.7], y: [-3.4, 3] },
            elements: [
              {
                t: "polygon",
                points: [
                  [-8.35, -1.45],
                  [-5.449999999999999, -1.45],
                  [-5.449999999999999, 1.45],
                  [-8.35, 1.45],
                ],
                fill: "#bfdbfe",
              },
              {
                t: "polygon",
                points: [
                  [-3.75, -0.435],
                  [-0.8499999999999999, -0.435],
                  [-2.3, 1.3775],
                ],
                fill: "#fde68a",
              },
              { t: "circle", center: [2.3, 0], r: 1.45 },
              {
                t: "polygon",
                points: [
                  [4.725, -1.015],
                  [9.075, -1.015],
                  [9.075, 1.015],
                  [4.725, 1.015],
                ],
                fill: "#bbf7d0",
              },
            ],
            caption: "Review shapes",
          },
        },
      },
      questions: [
        {
          id: "m1-u7-geometry-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Geometry skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only counting",
              },
              {
                id: "b",
                text: "2D/3D shapes, compose, decompose",
              },
              {
                id: "c",
                text: "only addition",
              },
              {
                id: "d",
                text: "only time",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All geometry skills.",
              },
            ],
            steps: [
              {
                reasoning: "All geometry skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all skills**",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m1-u7-geometry-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose a shape. Identify it (2D or 3D), count its sides/faces/corners, and describe how you could compose or decompose it.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  [
                    "method",
                    "All geometry",
                    "Identify + count + compose/decompose.",
                  ],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  [
                    "method",
                    "All geometry",
                    "Identify + count + compose/decompose.",
                  ],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Identifies shape.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Counts + describes compose/decompose.",
                marks: 1,
                markCode: "B",
              },
            ],
            commonErrors: [
              "**e.g., 'Triangle: 3 sides; two triangles -> square'**",
            ],
          },
        },
        {
          id: "m1-u7-geometry-review-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many vertices does a cube have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Vertices",
                answer: 8,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Cube = 8 vertices.",
              },
            ],
            steps: [
              {
                reasoning: "Cube = 8 vertices.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(8)**",
            commonErrors: ["Counts wrong."],
          },
        },
        {
          id: "m1-u7-geometry-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "2D" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Solid shape.",
              },
              {
                id: "b",
                text: "Flat shape.",
              },
              {
                id: "c",
                text: "Round, no corners.",
              },
              {
                id: "d",
                text: "4 equal sides.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"2D" means Flat shape.',
              },
            ],
            steps: [
              {
                reasoning: '"2D" means Flat shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**2D** = Flat shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u7-geometry-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "3D" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Round, no corners.",
              },
              {
                id: "b",
                text: "4 equal sides.",
              },
              {
                id: "c",
                text: "3 sides.",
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
          id: "m1-u7-geometry-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Circle" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4 equal sides.",
              },
              {
                id: "b",
                text: "Round, no corners.",
              },
              {
                id: "c",
                text: "3 sides.",
              },
              {
                id: "d",
                text: "6 faces.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Circle" means Round, no corners.',
              },
            ],
            steps: [
              {
                reasoning: '"Circle" means Round, no corners.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Circle** = Round, no corners.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u7-geometry-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Square" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3 sides.",
              },
              {
                id: "b",
                text: "6 faces.",
              },
              {
                id: "c",
                text: "Put together.",
              },
              {
                id: "d",
                text: "4 equal sides.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Square" means 4 equal sides.',
              },
            ],
            steps: [
              {
                reasoning: '"Square" means 4 equal sides.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Square** = 4 equal sides.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u7-geometry-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Triangle" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "6 faces.",
              },
              {
                id: "b",
                text: "3 sides.",
              },
              {
                id: "c",
                text: "Put together.",
              },
              {
                id: "d",
                text: "Break apart.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Triangle" means 3 sides.',
              },
            ],
            steps: [
              {
                reasoning: '"Triangle" means 3 sides.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Triangle** = 3 sides.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u7-geometry-review-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows different shapes. How many shapes have 4 sides?",
          figure: {
            kind: "geometry",
            view: {
              x: [-13, 13],
              y: [-3.4, 3],
            },
            elements: [
              {
                t: "polygon",
                points: [
                  [-10.649999999999999, -0.435],
                  [-7.749999999999999, -0.435],
                  [-9.2, 1.3775],
                ],
                fill: "#fde68a",
              },
              {
                t: "polygon",
                points: [
                  [-6.05, -1.45],
                  [-3.1499999999999995, -1.45],
                  [-3.1499999999999995, 1.45],
                  [-6.05, 1.45],
                ],
                fill: "#bfdbfe",
              },
              {
                t: "polygon",
                points: [
                  [-2.175, -1.015],
                  [2.175, -1.015],
                  [2.175, 1.015],
                  [-2.175, 1.015],
                ],
                fill: "#bbf7d0",
              },
              {
                t: "circle",
                center: [4.6, 0],
                r: 1.45,
              },
              {
                t: "polygon",
                points: [
                  [7.749999999999999, -1.45],
                  [10.649999999999999, -1.45],
                  [10.649999999999999, 1.45],
                  [7.749999999999999, 1.45],
                ],
                fill: "#bfdbfe",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "With 4 sides",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "Two squares and one rectangle have 4 sides: 3 shapes.",
              },
            ],
            steps: [
              {
                reasoning: "Find the 4-sided shapes. There are 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
          },
        },
        {
          id: "m1-u7-geometry-review-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows a 3-D shape. What is its name?",
          figure: {
            kind: "labeled",
            view: {
              width: 250,
              height: 200,
            },
            shapes: [
              {
                t: "path",
                d: "M120 35 L185 150 L55 150 Z",
                fill: "#bbf7d0",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "ellipse",
                cx: 120,
                cy: 150,
                rx: 65,
                ry: 18,
                fill: "#d1fae5",
                stroke: "#334155",
                strokeWidth: 2,
              },
            ],
            labels: [],
            caption: "A cone",
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Cone",
              },
              {
                id: "b",
                text: "Sphere",
              },
              {
                id: "c",
                text: "Cube",
              },
              {
                id: "d",
                text: "Cylinder",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "A shape with a round base and a point on top is a cone.",
              },
            ],
            steps: [
              {
                reasoning: "Look for the pointy top. That is a cone.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Cone",
          },
        },
      ],
    },
  ],
};
