import type { Lesson } from "../../../types.ts";

export const lesson45: Lesson = {
  id: "m6-u4-lesson-4-5",
  code: "4-5",
  title: "Geometry Review",
  goal: "I CAN use all geometry skills.",
  standards: ["6.G.A.1", "6.G.A.2", "6.G.A.3", "6.G.A.4"],
  vocabulary: [
    { term: "Area", definition: "2D space." },
    { term: "Surface area", definition: "3D outside." },
    { term: "Volume", definition: "3D inside." },
    { term: "Coordinate", definition: "Grid." },
    { term: "Distance", definition: "How far." },
    { term: "Prism", definition: "V=Bh." },
    { term: "Pyramid", definition: "V=1/3Bh." },
    { term: "Formula", definition: "Math rule." },
  ],
  concepts: [
    {
      id: "m6-u4-geometry-review",
      title: "Geometry review",
      skill: "Combine area, surface area, volume and coordinate geometry.",
      lesson: {
        sections: [
          {
            heading: "All geometry skills",
            body: "Find **area** (2D), **surface area** and **volume** (3D), and use **coordinates** for distance/area.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Geometry skills at a glance",
                  columns: ["Skill", "Formula / method", "Example"],
                  rows: [
                    [
                      "Area (2D)",
                      "$A=\\frac12bh$, $bh$, $\\frac12(b_1+b_2)h$",
                      "Triangle $b=10,h=6 \\Rightarrow 30$",
                    ],
                    [
                      "Surface area",
                      "Sum of face areas",
                      "Box $3\\times4\\times5 \\Rightarrow 94$",
                    ],
                    [
                      "Volume",
                      "$V=Bh$; pyramid $\\frac13Bh$",
                      "Prism $B=20,h=5 \\Rightarrow 100$",
                    ],
                    [
                      "Coordinates",
                      "$|x_2-x_1|$, $|y_2-y_1|$",
                      "$(2,3)$ to $(7,3) \\Rightarrow 5$",
                    ],
                  ],
                },
              ],
            },
          },
          {
            heading: "Put it together",
            body: "Use all geometry skills.",
          },
        ],
        keyFormulas: [
          {
            name: "Geometry",
            statement: "Area + surface + volume + coordinates = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all geometry skills.",
          solution: "All skills = complete understanding.",
        },
      },
      questions: [
        {
          id: "m6-u4-geometry-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Geometry skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only area",
              },
              {
                id: "b",
                text: "area, surface area, volume, coordinates",
              },
              {
                id: "c",
                text: "only volume",
              },
              {
                id: "d",
                text: "only coordinates",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All skills.",
              },
            ],
            steps: [
              {
                reasoning: "All skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "area, surface area, volume, coordinates",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m6-u4-geometry-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Find a 2D area, a 3D volume, a surface area, and a coordinate distance.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All geometry", "All four skills."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All geometry", "All four skills."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all four.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., 'Triangle A=1/2bh=18; Prism V=Bh=60; Box SA=2(lw+lh+wh)=94; Distance=|7-2|=5.'**",
            ],
          },
        },
        {
          id: "m6-u4-geometry-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Geometry is important because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "it's math",
              },
              {
                id: "b",
                text: "it describes and measures shapes and space",
              },
              {
                id: "c",
                text: "it's required",
              },
              {
                id: "d",
                text: "it's easy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Describes/measures space.",
              },
            ],
            steps: [
              {
                reasoning: "Describes/measures space.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "it describes and measures shapes and space",
            commonErrors: ["Thinks it's just math."],
          },
        },
        {
          id: "m6-u4-geometry-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Area" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3D outside.",
              },
              {
                id: "b",
                text: "2D space.",
              },
              {
                id: "c",
                text: "3D inside.",
              },
              {
                id: "d",
                text: "Grid.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Area" means 2D space.',
              },
            ],
            steps: [
              {
                reasoning: '"Area" means 2D space.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Area** = 2D space.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-geometry-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Surface area" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3D inside.",
              },
              {
                id: "b",
                text: "Grid.",
              },
              {
                id: "c",
                text: "How far.",
              },
              {
                id: "d",
                text: "3D outside.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Surface area" means 3D outside.',
              },
            ],
            steps: [
              {
                reasoning: '"Surface area" means 3D outside.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Surface area** = 3D outside.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-geometry-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Volume" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Grid.",
              },
              {
                id: "b",
                text: "3D inside.",
              },
              {
                id: "c",
                text: "How far.",
              },
              {
                id: "d",
                text: "V=Bh.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Volume" means 3D inside.',
              },
            ],
            steps: [
              {
                reasoning: '"Volume" means 3D inside.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Volume** = 3D inside.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-geometry-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Coordinate" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How far.",
              },
              {
                id: "b",
                text: "V=Bh.",
              },
              {
                id: "c",
                text: "V=1/3Bh.",
              },
              {
                id: "d",
                text: "Grid.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Coordinate" means Grid.',
              },
            ],
            steps: [
              {
                reasoning: '"Coordinate" means Grid.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Coordinate** = Grid.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-geometry-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Distance" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "V=Bh.",
              },
              {
                id: "b",
                text: "How far.",
              },
              {
                id: "c",
                text: "V=1/3Bh.",
              },
              {
                id: "d",
                text: "Math rule.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Distance" means How far.',
              },
            ],
            steps: [
              {
                reasoning: '"Distance" means How far.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Distance** = How far.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-geometry-review-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The grid shows a rectangle with vertices at $(2,1)$, $(6,1)$, $(6,4)$ and $(2,4)$. What is the area of the rectangle?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1, 6] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "polygon",
                points: [
                  [2, 1],
                  [6, 1],
                  [6, 4],
                  [2, 4],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "point",
                at: [2, 1],
                label: "$(2,1)$",
                labelOffset: [0, -0.7],
              },
              {
                t: "point",
                at: [6, 4],
                label: "$(6,4)$",
                labelOffset: [0, 0.7],
              },
            ],
            caption:
              "Find the side lengths from the coordinates, then multiply.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 12, unit: "square units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Area on a grid",
                statement:
                  "Length $=|6-2|=4$, width $=|4-1|=3$; area $=4\\times3=12$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the side lengths from the coordinates and multiply.",
                working: "$A=4\\times3=12$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12$ square units",
            commonErrors: ["Adding the side lengths instead of multiplying."],
          },
        },
      ],
    },
  ],
};
