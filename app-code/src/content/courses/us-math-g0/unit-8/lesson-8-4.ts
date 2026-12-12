import type { Lesson } from "../../../types.ts";

export const lesson84: Lesson = {
  id: "m0-u8-lesson-8-4",
  code: "8-4",
  title: "Review: Measurement and Geometry",
  goal: "I CAN measure, classify, collect data and identify shapes.",
  standards: ["K.MD.A.1", "K.MD.A.2", "K.MD.B.3", "K.G.A.1", "K.G.A.2"],
  vocabulary: [
    { term: "Length", definition: "How long." },
    { term: "Weight", definition: "How heavy." },
    { term: "Classify", definition: "Sort by feature." },
    { term: "Data", definition: "Collected info." },
    { term: "2D shape", definition: "Flat shape." },
    { term: "3D shape", definition: "Solid shape." },
    { term: "Side", definition: "Edge." },
    { term: "Face", definition: "Flat surface." },
  ],
  concepts: [
    {
      id: "m0-u8-review-measure-geometry",
      title: "Measurement and geometry review",
      skill: "Combine measuring, classifying, data and shapes.",
      lesson: {
        sections: [
          {
            heading: "Measure + shapes",
            body: "**Measurement** compares length/weight; **data** is counted categories; **geometry** identifies 2D/3D shapes by sides, corners and faces.",
          },
          {
            heading: "Put it together",
            body: "Compare objects, sort into groups, count data, and name shapes.",
          },
        ],
        keyFormulas: [
          {
            name: "Review",
            statement: "Measure + data + geometry = full kindergarten math.",
          },
        ],
        workedExample: {
          problem:
            "Compare two objects by length, sort shapes into groups, count them.",
          solution: "Pencil longer; triangles=3, squares=2, total=5.",
          figure: {
            kind: "geometry",
            view: { x: [-8.399999999999999, 8.399999999999999], y: [-3.4, 3] },
            elements: [
              {
                t: "polygon",
                points: [
                  [-6.05, -0.435],
                  [-3.1499999999999995, -0.435],
                  [-4.6, 1.3775],
                ],
                fill: "#fde68a",
              },
              {
                t: "polygon",
                points: [
                  [-1.45, -1.45],
                  [1.45, -1.45],
                  [1.45, 1.45],
                  [-1.45, 1.45],
                ],
                fill: "#bfdbfe",
              },
              { t: "circle", center: [4.6, 0], r: 1.45 },
            ],
            caption: "Review shapes",
          },
        },
      },
      questions: [
        {
          id: "m0-u8-review-measure-geometry-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Kindergarten geometry includes...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only circles",
              },
              {
                id: "b",
                text: "2D and 3D shapes by attributes",
              },
              {
                id: "c",
                text: "only squares",
              },
              {
                id: "d",
                text: "only counting",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "2D + 3D shapes.",
              },
            ],
            steps: [
              {
                reasoning: "2D + 3D shapes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**2D + 3D**",
            commonErrors: ["Lists one type."],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Compare two objects by length AND weight. Then identify two shapes and their attributes.",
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
                    "skill",
                    "Measure + geometry",
                    "Compare + shape attributes.",
                  ],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  [
                    "skill",
                    "Measure + geometry",
                    "Compare + shape attributes.",
                  ],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all tasks.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            commonErrors: [
              "**e.g., 'Ruler longer, book heavier; triangle=3 sides, cube=6 faces.'**",
            ],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'face' belongs to which type of shape?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2D",
              },
              {
                id: "b",
                text: "3D",
              },
              {
                id: "c",
                text: "both",
              },
              {
                id: "d",
                text: "neither",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Faces are on 3D shapes.",
              },
            ],
            steps: [
              {
                reasoning: "Faces are on 3D shapes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**3D**",
            commonErrors: ["Confuses 2D/3D."],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Length" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How heavy.",
              },
              {
                id: "b",
                text: "How long.",
              },
              {
                id: "c",
                text: "Sort by feature.",
              },
              {
                id: "d",
                text: "Collected info.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Length" means How long.',
              },
            ],
            steps: [
              {
                reasoning: '"Length" means How long.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Length** = How long.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Weight" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Sort by feature.",
              },
              {
                id: "b",
                text: "Collected info.",
              },
              {
                id: "c",
                text: "Flat shape.",
              },
              {
                id: "d",
                text: "How heavy.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Weight" means How heavy.',
              },
            ],
            steps: [
              {
                reasoning: '"Weight" means How heavy.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Weight** = How heavy.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Classify" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Collected info.",
              },
              {
                id: "b",
                text: "Sort by feature.",
              },
              {
                id: "c",
                text: "Flat shape.",
              },
              {
                id: "d",
                text: "Solid shape.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Classify" means Sort by feature.',
              },
            ],
            steps: [
              {
                reasoning: '"Classify" means Sort by feature.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Classify** = Sort by feature.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Data" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Flat shape.",
              },
              {
                id: "b",
                text: "Solid shape.",
              },
              {
                id: "c",
                text: "Edge.",
              },
              {
                id: "d",
                text: "Collected info.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Data" means Collected info.',
              },
            ],
            steps: [
              {
                reasoning: '"Data" means Collected info.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Data** = Collected info.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "2D shape" mean?',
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
                text: "Edge.",
              },
              {
                id: "d",
                text: "Flat surface.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"2D shape" means Flat shape.',
              },
            ],
            steps: [
              {
                reasoning: '"2D shape" means Flat shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**2D shape** = Flat shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows two ribbons measured in paper clips. How many clips longer is ribbon A?",
          figure: {
            kind: "labeled",
            view: {
              width: 424,
              height: 156,
            },
            shapes: [
              {
                t: "rect",
                x: 110,
                y: 40,
                w: 270,
                h: 22,
                rx: 4,
                fill: "#e05252",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 140,
                y1: 40,
                x2: 140,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 170,
                y1: 40,
                x2: 170,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 200,
                y1: 40,
                x2: 200,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 230,
                y1: 40,
                x2: 230,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 260,
                y1: 40,
                x2: 260,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 290,
                y1: 40,
                x2: 290,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 320,
                y1: 40,
                x2: 320,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 350,
                y1: 40,
                x2: 350,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "rect",
                x: 110,
                y: 86,
                w: 180,
                h: 22,
                rx: 4,
                fill: "#3e7cb1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 140,
                y1: 86,
                x2: 140,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 170,
                y1: 86,
                x2: 170,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 200,
                y1: 86,
                x2: 200,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 230,
                y1: 86,
                x2: 230,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 260,
                y1: 86,
                x2: 260,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "A",
                at: [98, 52],
                anchor: "end",
              },
              {
                text: "9",
                at: [390, 52],
                anchor: "start",
              },
              {
                text: "B",
                at: [98, 98],
                anchor: "end",
              },
              {
                text: "6",
                at: [300, 98],
                anchor: "start",
              },
            ],
            caption: "Ribbon lengths",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Longer by",
                answer: 3,
                unit: "clips",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "9 - 6 = 3, so ribbon A is 3 clips longer.",
              },
            ],
            steps: [
              {
                reasoning: "Read the lengths: 9 and 6. 9 - 6 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$ clips",
          },
        },
        {
          id: "m0-u8-review-measure-geometry-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows different shapes. How many shapes have 3 sides?",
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
                  [-1.45, -0.435],
                  [1.45, -0.435],
                  [0, 1.3775],
                ],
                fill: "#fde68a",
              },
              {
                t: "circle",
                center: [4.6, 0],
                r: 1.45,
              },
              {
                t: "polygon",
                points: [
                  [7.749999999999999, -0.435],
                  [10.649999999999999, -0.435],
                  [9.2, 1.3775],
                ],
                fill: "#fde68a",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "With 3 sides",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Three triangles each have 3 sides.",
              },
            ],
            steps: [
              {
                reasoning: "Find the triangles. There are 3 triangles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
          },
        },
      ],
    },
  ],
};
