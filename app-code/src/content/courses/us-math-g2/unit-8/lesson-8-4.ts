import type { Lesson } from "../../../types.ts";

export const lesson84: Lesson = {
  id: "m2-u8-lesson-8-4",
  code: "8-4",
  title: "Geometry Review",
  goal: "I CAN identify shapes, count sides/faces and partition.",
  standards: ["2.G.A.1", "2.G.A.3"],
  vocabulary: [
    { term: "Shape", definition: "Closed figure." },
    { term: "2D", definition: "Flat shape." },
    { term: "3D", definition: "Solid shape." },
    { term: "Sides", definition: "Edges of 2D." },
    { term: "Faces", definition: "Surfaces of 3D." },
    { term: "Vertices", definition: "Corners." },
    { term: "Partition", definition: "Divide into parts." },
    { term: "Equal", definition: "Same size." },
  ],
  concepts: [
    {
      id: "m2-u8-review-geometry",
      title: "Geometry review",
      skill: "Combine 2D shapes, 3D shapes and partitioning.",
      lesson: {
        sections: [
          {
            heading: "All geometry",
            body: "We **identify** **2D** and **3D** shapes and **partition** shapes into equal parts.",
            figure: {
              kind: "labeled",
              view: { width: 340, height: 190 },
              shapes: [
                {
                  t: "path",
                  d: "M30 140 L115 40 L200 140 Z",
                  fill: "url(#g-blue)",
                  stroke: "#1e3a8a",
                },
                {
                  t: "path",
                  d: "M240 85 L280 55 L350 55 L310 85 Z",
                  fill: "url(#g-slate)",
                  stroke: "#334155",
                },
                {
                  t: "path",
                  d: "M310 85 L350 55 L350 125 L310 155 Z",
                  fill: "url(#g-slate)",
                  stroke: "#334155",
                },
                {
                  t: "rect",
                  x: 240,
                  y: 85,
                  w: 70,
                  h: 70,
                  fill: "url(#g-blue)",
                  stroke: "#1e3a8a",
                },
              ],
              labels: [
                { text: "2D: flat shape", at: [115, 170], anchor: "middle" },
                { text: "3D: solid shape", at: [295, 170], anchor: "middle" },
              ],
              caption: "2D shapes are flat; 3D shapes are solid.",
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
            statement: "2D + 3D + partition = geometry mastery.",
          },
        ],
        workedExample: {
          problem: "Identify 2D/3D shapes and partition.",
          solution: "All geometry skills demonstrated.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 7], y: [-1.8, 4.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [3, 0],
                  [3, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
              },
              { t: "segment", from: [1.5, 0], to: [1.5, 3] },
              { t: "label", at: [1.5, -1], text: "halves", anchor: "middle" },
            ],
            caption: "Partition a shape into equal parts.",
          },
        },
      },
      questions: [
        {
          id: "m2-u8-review-geometry-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Geometry skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only 2D",
              },
              {
                id: "b",
                text: "2D shapes, 3D shapes, partitioning",
              },
              {
                id: "c",
                text: "only 3D",
              },
              {
                id: "d",
                text: "only measuring",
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
            finalAnswer: "All geometry skills.",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m2-u8-review-geometry-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Identify a 2D shape, a 3D shape, and partition a shape.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["geometry", "All skills", "2D + 3D + partition."]],
              },
            ],
            steps: [
              {
                reasoning: [["geometry", "All skills", "2D + 3D + partition."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Identifies 2D + 3D.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Partitions correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            commonErrors: ["e.g., Triangle; Cube; 4 equal parts"],
          },
        },
        {
          id: "m2-u8-review-geometry-q3",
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
          id: "m2-u8-review-geometry-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Shape" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Flat shape.",
              },
              {
                id: "b",
                text: "Closed figure.",
              },
              {
                id: "c",
                text: "Solid shape.",
              },
              {
                id: "d",
                text: "Edges of 2D.",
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
          id: "m2-u8-review-geometry-q5",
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
                text: "Edges of 2D.",
              },
              {
                id: "c",
                text: "Surfaces of 3D.",
              },
              {
                id: "d",
                text: "Flat shape.",
              },
            ],
            correctChoiceId: "d",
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
          id: "m2-u8-review-geometry-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "3D" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Edges of 2D.",
              },
              {
                id: "b",
                text: "Solid shape.",
              },
              {
                id: "c",
                text: "Surfaces of 3D.",
              },
              {
                id: "d",
                text: "Corners.",
              },
            ],
            correctChoiceId: "b",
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
          id: "m2-u8-review-geometry-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sides" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Surfaces of 3D.",
              },
              {
                id: "b",
                text: "Corners.",
              },
              {
                id: "c",
                text: "Divide into parts.",
              },
              {
                id: "d",
                text: "Edges of 2D.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sides" means Edges of 2D.',
              },
            ],
            steps: [
              {
                reasoning: '"Sides" means Edges of 2D.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sides** = Edges of 2D.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-geometry-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Faces" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Corners.",
              },
              {
                id: "b",
                text: "Surfaces of 3D.",
              },
              {
                id: "c",
                text: "Divide into parts.",
              },
              {
                id: "d",
                text: "Same size.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Faces" means Surfaces of 3D.',
              },
            ],
            steps: [
              {
                reasoning: '"Faces" means Surfaces of 3D.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Faces** = Surfaces of 3D.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-geometry-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many sides does the 2D shape in the figure have?",
          figure: {
            kind: "geometry",
            view: { x: [-2, 7], y: [-2, 7] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, -1],
                  [7, 2],
                  [4.5, 6],
                  [0.5, 5],
                  [-2, 2],
                ],
                fill: "url(#g-blue)",
              },
              { t: "point", at: [0, 0] },
              { t: "point", at: [4, -1] },
              { t: "point", at: [7, 2] },
              { t: "point", at: [4.5, 6] },
              { t: "point", at: [0.5, 5] },
              { t: "point", at: [-2, 2] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "5" },
              { id: "c", text: "6" },
              { id: "d", text: "3" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "shape",
                name: "2D shapes",
                statement: "Count the sides/vertices around the shape.",
              },
            ],
            steps: [
              {
                reasoning: "The hexagon has 6 sides and 6 vertices.",
                working: "Count sides = 6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 6",
            commonErrors: ["Missing a vertex or counting an extra one."],
          },
        },
      ],
    },
  ],
};
