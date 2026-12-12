import type { Lesson } from "../../../types.ts";

export const lesson42: Lesson = {
  id: "m6-u4-lesson-4-2",
  code: "4-2",
  title: "Surface Area",
  goal: "I CAN find the surface area of prisms and pyramids.",
  standards: ["6.G.A.4"],
  vocabulary: [
    { term: "Surface area", definition: "Total outside area." },
    { term: "Net", definition: "Flattened shape." },
    { term: "Face", definition: "Flat side." },
    { term: "Prism", definition: "Two congruent bases." },
    { term: "Pyramid", definition: "One base, triangular sides." },
    { term: "Lateral", definition: "Side faces." },
    { term: "Total", definition: "All faces." },
    { term: "Formula", definition: "Math rule." },
  ],
  concepts: [
    {
      id: "m6-u4-surface-area",
      title: "Surface area",
      skill: "Find surface area of rectangular prisms and pyramids.",
      lesson: {
        sections: [
          {
            heading: "Unfold",
            body: "A **net** is the **flattened** shape. **Surface area** = sum of all face areas.",
            figure: {
              kind: "geometry",
              view: { x: [-4.5, 12], y: [-3.5, 8.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [7, 0],
                    [7, 3],
                    [0, 3],
                  ],
                  fill: "url(#g-blue)",
                  label: "front",
                  labelAt: [3.5, 1.5],
                },
                {
                  t: "polygon",
                  points: [
                    [0, 3],
                    [7, 3],
                    [7, 5],
                    [0, 5],
                  ],
                  fill: "url(#g-green)",
                  label: "top",
                  labelAt: [3.5, 4],
                },
                {
                  t: "polygon",
                  points: [
                    [0, -2],
                    [7, -2],
                    [7, 0],
                    [0, 0],
                  ],
                  fill: "url(#g-amber)",
                  label: "bottom",
                  labelAt: [3.5, -1],
                },
                {
                  t: "polygon",
                  points: [
                    [-3, 0],
                    [0, 0],
                    [0, 3],
                    [-3, 3],
                  ],
                  fill: "url(#g-violet)",
                  label: "left",
                  labelAt: [-1.5, 1.5],
                },
                {
                  t: "polygon",
                  points: [
                    [7, 0],
                    [10, 0],
                    [10, 3],
                    [7, 3],
                  ],
                  fill: "url(#g-slate)",
                  label: "right",
                  labelAt: [8.5, 1.5],
                },
                {
                  t: "polygon",
                  points: [
                    [2, 5],
                    [5, 5],
                    [5, 7],
                    [2, 7],
                  ],
                  fill: "url(#g-blue)",
                  label: "back",
                  labelAt: [3.5, 6],
                },
              ],
              caption:
                "A net unfolds the solid into its six flat faces; surface area is the sum of all face areas.",
            },
          },
          {
            heading: "Prism",
            body: "Rectangular prism: $SA = 2(lw + lh + wh)$. **Pyramid**: $SA = $ base area + sum of triangular face areas.",
          },
        ],
        keyFormulas: [
          { name: "Prism", statement: "SA = 2(lw+lh+wh)." },
          { name: "Pyramid", statement: "SA = base + triangles." },
        ],
        workedExample: {
          problem: "Find SA of a box 3x4x5.",
          solution:
            "$SA = 2(3x4 + 3x5 + 4x5) = 2(12+15+20) = 2(47) = 94$ sq units.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Faces of a $3\\times4\\times5$ box",
                columns: ["Face pair", "Dimensions", "Area each", "Total"],
                rows: [
                  ["top + bottom", "$3\\times4$", "12", "24"],
                  ["front + back", "$3\\times5$", "15", "30"],
                  ["left + right", "$4\\times5$", "20", "40"],
                ],
              },
            ],
            caption: "$SA=2(12+15+20)=94$ square units.",
          },
        },
      },
      questions: [
        {
          id: "m6-u4-surface-area-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Surface area is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "inside space",
              },
              {
                id: "b",
                text: "total outside area",
              },
              {
                id: "c",
                text: "one face",
              },
              {
                id: "d",
                text: "volume",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Total outside area.",
              },
            ],
            steps: [
              {
                reasoning: "Total outside area.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "total outside area",
            commonErrors: ["Confuses with volume."],
          },
        },
        {
          id: "m6-u4-surface-area-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'net' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3D shape",
              },
              {
                id: "b",
                text: "flattened 2D version",
              },
              {
                id: "c",
                text: "formula",
              },
              {
                id: "d",
                text: "measurement",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Flattened version.",
              },
            ],
            steps: [
              {
                reasoning: "Flattened version.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "flattened 2D version",
            commonErrors: ["Wrong meaning."],
          },
        },
        {
          id: "m6-u4-surface-area-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Find the surface area of a rectangular prism 4x3x2 using a net.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Surface area",
                statement: "52 sq units.",
              },
            ],
            steps: [
              {
                reasoning: "Finds SA.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**SA = 2(4x3 + 4x2 + 3x2) = 2(12+8+6) = 2(26) = 52 sq units.**",
            commonErrors: ["Wrong SA.", "Missing net."],
          },
        },
        {
          id: "m6-u4-surface-area-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For a prism, surface area includes...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only top",
              },
              {
                id: "b",
                text: "all faces",
              },
              {
                id: "c",
                text: "only sides",
              },
              {
                id: "d",
                text: "only bottom",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All faces.",
              },
            ],
            steps: [
              {
                reasoning: "All faces.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "all faces",
            commonErrors: ["Missing faces."],
          },
        },
        {
          id: "m6-u4-surface-area-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the surface area of a pyramid with a square base and explain how you found the triangular faces.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Surface area",
                statement: "SA + triangles.",
              },
            ],
            steps: [
              {
                reasoning: "Finds SA.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains triangles.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**SA = base area + 4 triangular faces; each triangle = 1/2 x base x slant height.**",
            commonErrors: ["Cannot find.", "No explanation."],
          },
        },
        {
          id: "m6-u4-surface-area-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Surface area" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Flattened shape.",
              },
              {
                id: "b",
                text: "Total outside area.",
              },
              {
                id: "c",
                text: "Flat side.",
              },
              {
                id: "d",
                text: "Two congruent bases.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Surface area" means Total outside area.',
              },
            ],
            steps: [
              {
                reasoning: '"Surface area" means Total outside area.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Surface area** = Total outside area.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-surface-area-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Net" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Flat side.",
              },
              {
                id: "b",
                text: "Two congruent bases.",
              },
              {
                id: "c",
                text: "One base, triangular sides.",
              },
              {
                id: "d",
                text: "Flattened shape.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Net" means Flattened shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Net" means Flattened shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Net** = Flattened shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-surface-area-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Face" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Two congruent bases.",
              },
              {
                id: "b",
                text: "Flat side.",
              },
              {
                id: "c",
                text: "One base, triangular sides.",
              },
              {
                id: "d",
                text: "Side faces.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Face" means Flat side.',
              },
            ],
            steps: [
              {
                reasoning: '"Face" means Flat side.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Face** = Flat side.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-surface-area-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The diagram shows the net of a rectangular prism with the area of each face labelled. What is the surface area of the prism?",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 12], y: [-3.5, 8.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [7, 0],
                  [7, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
                label: "21",
                labelAt: [3.5, 1.5],
              },
              {
                t: "polygon",
                points: [
                  [0, 3],
                  [7, 3],
                  [7, 5],
                  [0, 5],
                ],
                fill: "url(#g-green)",
                label: "14",
                labelAt: [3.5, 4],
              },
              {
                t: "polygon",
                points: [
                  [0, -2],
                  [7, -2],
                  [7, 0],
                  [0, 0],
                ],
                fill: "url(#g-amber)",
                label: "14",
                labelAt: [3.5, -1],
              },
              {
                t: "polygon",
                points: [
                  [-3, 0],
                  [0, 0],
                  [0, 3],
                  [-3, 3],
                ],
                fill: "url(#g-violet)",
                label: "6",
                labelAt: [-1.5, 1.5],
              },
              {
                t: "polygon",
                points: [
                  [7, 0],
                  [10, 0],
                  [10, 3],
                  [7, 3],
                ],
                fill: "url(#g-slate)",
                label: "6",
                labelAt: [8.5, 1.5],
              },
              {
                t: "polygon",
                points: [
                  [2, 5],
                  [5, 5],
                  [5, 7],
                  [2, 7],
                ],
                fill: "url(#g-blue)",
                label: "21",
                labelAt: [3.5, 6],
              },
            ],
            caption: "Add the areas of all six faces.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Surface area", answer: 82, unit: "square units" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Surface area from a net",
                statement:
                  "Surface area is the sum of the areas of all faces in the net.",
              },
            ],
            steps: [
              {
                reasoning: "Add the six face areas: $6+6+14+14+21+21=82$.",
                working: "$6+6+14+14+21+21=82$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$82$ square units",
            commonErrors: [
              "Adding each distinct value once instead of counting both copies of each face.",
            ],
          },
        },
      ],
    },
  ],
};
