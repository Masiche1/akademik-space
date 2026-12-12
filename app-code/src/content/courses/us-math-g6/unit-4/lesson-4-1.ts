import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "m6-u4-lesson-4-1",
  code: "4-1",
  title: "Area Basics",
  goal: "I CAN find the area of triangles, parallelograms and trapezoids.",
  standards: ["6.G.A.1"],
  vocabulary: [
    { term: "Area", definition: "Space inside 2D shape." },
    { term: "Triangle", definition: "3-sided." },
    { term: "Parallelogram", definition: "Slanted rectangle." },
    { term: "Trapezoid", definition: "One pair parallel." },
    { term: "Base", definition: "Bottom side." },
    { term: "Height", definition: "Perpendicular distance." },
    { term: "Formula", definition: "Math rule." },
    { term: "Square unit", definition: "Unit of area." },
  ],
  concepts: [
    {
      id: "m6-u4-area-basics",
      title: "Area basics",
      skill: "Find area of triangles, parallelograms and trapezoids.",
      lesson: {
        sections: [
          {
            heading: "Formulas",
            body: "**Triangle**: $A = \\frac{1}{2}bh$. **Parallelogram**: $A = bh$. **Trapezoid**: $A = \\frac{1}{2}(b_1 + b_2)h$ where $b_1, b_2$ are the two parallel sides.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 22], y: [-1.5, 5.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [5, 0],
                    [2.5, 3],
                  ],
                  fill: "url(#g-blue)",
                  label: "Triangle",
                  labelAt: [2.5, 1.4],
                },
                {
                  t: "label",
                  at: [2.5, -0.7],
                  text: "$A=\\frac12bh$",
                  offset: [0, 0],
                },
                {
                  t: "polygon",
                  points: [
                    [8, 0],
                    [13, 0],
                    [15, 3],
                    [10, 3],
                  ],
                  fill: "url(#g-green)",
                  label: "Parallelogram",
                  labelAt: [11.5, 1.5],
                },
                {
                  t: "label",
                  at: [11.5, -0.7],
                  text: "$A=bh$",
                  offset: [0, 0],
                },
                {
                  t: "polygon",
                  points: [
                    [17, 0],
                    [21.5, 0],
                    [20.5, 3],
                    [17.8, 3],
                  ],
                  fill: "url(#g-amber)",
                  label: "Trapezoid",
                  labelAt: [19.2, 1.4],
                },
                {
                  t: "label",
                  at: [19.2, -0.7],
                  text: "$A=\\frac12(b_1+b_2)h$",
                  offset: [0, 0],
                },
              ],
              caption:
                "Each formula uses base $b$ and perpendicular height $h$.",
            },
          },
          {
            heading: "Base and height",
            body: "**Base** = one side; **height** = perpendicular distance (not slanted side for triangle/parallelogram).",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 9.5], y: [-1.5, 5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [7, 0],
                    [9, 4],
                    [2, 4],
                  ],
                  fill: "url(#g-green)",
                },
                { t: "segment", from: [2, 4], to: [2, 0], dashed: true },
                { t: "rightAngle", at: [2, 0], from: [0, 0], to: [2, 4] },
                {
                  t: "label",
                  at: [3.5, -0.7],
                  text: "base $b$",
                  offset: [0, 0],
                },
                {
                  t: "label",
                  at: [1, 2],
                  text: "height $h$",
                  offset: [-0.9, 0],
                },
                {
                  t: "label",
                  at: [7.5, 2.5],
                  text: "slant side — NOT the height",
                  offset: [0.8, 0],
                },
              ],
              caption:
                "Height is measured **perpendicularly** from the base, not along the slanted side.",
            },
          },
        ],
        keyFormulas: [
          { name: "Triangle", statement: "A = 1/2 x b x h." },
          { name: "Parallelogram", statement: "A = b x h." },
          { name: "Trapezoid", statement: "A = 1/2 x (b1+b2) x h." },
        ],
        workedExample: {
          problem: "Find the area of a triangle with base 10 and height 6.",
          solution:
            "$A = \\frac{1}{2} \\times 10 \\times 6 = 30$ square units.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 12.5], y: [-1.5, 8] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [10, 0],
                  [10, 6],
                ],
                fill: "url(#g-blue)",
              },
              { t: "rightAngle", at: [10, 0], from: [0, 0], to: [10, 6] },
              { t: "label", at: [5, -0.7], text: "$b=10$", offset: [0, 0] },
              { t: "label", at: [10.9, 3], text: "$h=6$", offset: [0, 0] },
            ],
            caption: "$A=\\frac12\\times10\\times6=30$ square units.",
          },
        },
      },
      questions: [
        {
          id: "m6-u4-area-basics-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Area of a triangle with base 8, height 5 is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "20",
              },
              {
                id: "b",
                text: "40",
              },
              {
                id: "c",
                text: "13",
              },
              {
                id: "d",
                text: "80",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "1/2 x 8 x 5 = 20.",
              },
            ],
            steps: [
              {
                reasoning: "1/2 x 8 x 5 = 20.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20",
            commonErrors: ["Wrong formula."],
          },
        },
        {
          id: "m6-u4-area-basics-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Area of a parallelogram with base 12, height 7 is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "19",
              },
              {
                id: "b",
                text: "84",
              },
              {
                id: "c",
                text: "42",
              },
              {
                id: "d",
                text: "38",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "12 x 7 = 84.",
              },
            ],
            steps: [
              {
                reasoning: "12 x 7 = 84.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "84",
            commonErrors: ["Wrong formula."],
          },
        },
        {
          id: "m6-u4-area-basics-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Find the area of: triangle (b=9,h=4), parallelogram (b=11,h=6), trapezoid (b1=5,b2=9,h=4).",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Area",
                statement: "18, 66, 28.",
              },
            ],
            steps: [
              {
                reasoning: "Finds all three.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**Triangle: 1/2x9x4=18; Parallelogram: 11x6=66; Trapezoid: 1/2x(5+9)x4=28.**",
            commonErrors: ["Wrong areas.", "Missing shapes."],
          },
        },
        {
          id: "m6-u4-area-basics-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For a triangle, 'height' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "slanted side",
              },
              {
                id: "b",
                text: "perpendicular distance from base",
              },
              {
                id: "c",
                text: "longest side",
              },
              {
                id: "d",
                text: "any side",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Perpendicular distance.",
              },
            ],
            steps: [
              {
                reasoning: "Perpendicular distance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "perpendicular distance from base",
            commonErrors: ["Wrong height."],
          },
        },
        {
          id: "m6-u4-area-basics-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the area of a trapezoid and explain why the formula uses the average of the two bases.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Area",
                statement: "Area + explanation.",
              },
            ],
            steps: [
              {
                reasoning: "Finds area.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains formula.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**A = 1/2(b1+b2)h; average base because trapezoid is like rectangle with slanted sides cut.**",
            commonErrors: ["Cannot find.", "No explanation."],
          },
        },
        {
          id: "m6-u4-area-basics-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Area" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3-sided.",
              },
              {
                id: "b",
                text: "Space inside 2D shape.",
              },
              {
                id: "c",
                text: "Slanted rectangle.",
              },
              {
                id: "d",
                text: "One pair parallel.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Area" means Space inside 2D shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Area" means Space inside 2D shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Area** = Space inside 2D shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-area-basics-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Triangle" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Slanted rectangle.",
              },
              {
                id: "b",
                text: "One pair parallel.",
              },
              {
                id: "c",
                text: "Bottom side.",
              },
              {
                id: "d",
                text: "3-sided.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Triangle" means 3-sided.',
              },
            ],
            steps: [
              {
                reasoning: '"Triangle" means 3-sided.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Triangle** = 3-sided.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-area-basics-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Parallelogram" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "One pair parallel.",
              },
              {
                id: "b",
                text: "Slanted rectangle.",
              },
              {
                id: "c",
                text: "Bottom side.",
              },
              {
                id: "d",
                text: "Perpendicular distance.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Parallelogram" means Slanted rectangle.',
              },
            ],
            steps: [
              {
                reasoning: '"Parallelogram" means Slanted rectangle.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Parallelogram** = Slanted rectangle.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u4-area-basics-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The diagram shows a trapezoid with parallel sides $10$ and $6$ and height $5$. What is its area?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 11.5], y: [-1.5, 7] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [10, 0],
                  [8, 5],
                  [2, 5],
                ],
                fill: "url(#g-amber)",
              },
              { t: "segment", from: [2, 5], to: [2, 0], dashed: true },
              { t: "rightAngle", at: [2, 0], from: [0, 0], to: [2, 5] },
              { t: "label", at: [5, -0.7], text: "$b_1=10$", offset: [0, 0] },
              { t: "label", at: [5, 5.6], text: "$b_2=6$", offset: [0, 0] },
              { t: "label", at: [0.8, 2.5], text: "$h=5$", offset: [-0.8, 0] },
            ],
            caption: "The parallel sides are the top and bottom.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 40, unit: "square units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoid area",
                statement:
                  "$A=\\frac12(b_1+b_2)h$ with $b_1,b_2$ the two parallel sides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add the parallel sides, halve, then multiply by height.",
                working:
                  "$A=\\frac12(10+6)\\times5=\\frac12\\times16\\times5=40$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40$ square units",
            commonErrors: [
              "Multiplying $10\\times6\\times5$ or forgetting the $\\frac12$.",
            ],
          },
        },
      ],
    },
  ],
};
