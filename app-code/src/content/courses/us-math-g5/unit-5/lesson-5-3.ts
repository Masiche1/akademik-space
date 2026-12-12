import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "m5-u5-lesson-5-3",
  code: "5-3",
  title: "Coordinate Plane",
  goal: "I CAN graph and interpret points on the coordinate plane.",
  standards: ["5.G.A.1", "5.G.A.2"],
  vocabulary: [
    { term: "Coordinate plane", definition: "Grid with x and y axes." },
    { term: "X-axis", definition: "Horizontal axis." },
    { term: "Y-axis", definition: "Vertical axis." },
    { term: "Origin", definition: "(0,0) point." },
    { term: "Ordered pair", definition: "(x, y) coordinates." },
    { term: "Point", definition: "Location on plane." },
    { term: "Quadrant", definition: "One of four sections." },
    { term: "Plot", definition: "Mark a point." },
  ],
  concepts: [
    {
      id: "m5-u5-coordinate-plane",
      title: "Coordinate plane",
      skill: "Graph and interpret ordered pairs on the coordinate plane.",
      lesson: {
        sections: [
          {
            heading: "The grid",
            body: "The **coordinate plane** has **x-axis** (horizontal) and **y-axis** (vertical) meeting at **origin** (0,0). Points are **ordered pairs** (x, y): x first, then y.",
            figure: {
              kind: "geometry",
              grid: true,
              axes: true,
              view: { x: [-2.9, 3.9], y: [-3.9, 2.9] },
              elements: [
                { t: "point", at: [3, 2], label: "A", labelOffset: [0.4, 0.4] },
                {
                  t: "point",
                  at: [-2, 1],
                  label: "B",
                  labelOffset: [0.4, 0.4],
                },
                {
                  t: "point",
                  at: [1, -3],
                  label: "C",
                  labelOffset: [0.4, 0.4],
                },
              ],
              caption:
                "The coordinate plane: x-axis horizontal, y-axis vertical, origin (0, 0).",
            },
          },
          {
            heading: "Plotting",
            body: "To **plot** (3, 2): start at origin, move 3 right, 2 up. The plane has four **quadrants**.",
          },
        ],
        keyFormulas: [
          {
            name: "Coordinate",
            statement: "(x, y): x = horizontal, y = vertical.",
          },
        ],
        workedExample: {
          problem: "Plot the point (4, -2).",
          solution:
            "Start at origin, move 4 right, 2 down (negative y = down).",
          figure: {
            kind: "geometry",
            grid: true,
            axes: true,
            view: { x: [-1.9, 4.9], y: [-2.9, 1.9] },
            elements: [
              { t: "point", at: [4, -2], label: "P", labelOffset: [0.4, 0.4] },
            ],
            caption:
              "Plot (4, -2): 4 right, 2 down — negative y goes below the x-axis.",
          },
        },
      },
      questions: [
        {
          id: "m5-u5-coordinate-plane-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the ordered pair (3, 5), 3 represents...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "y-coordinate",
              },
              {
                id: "b",
                text: "x-coordinate",
              },
              {
                id: "c",
                text: "origin",
              },
              {
                id: "d",
                text: "quadrant",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "First number = x.",
              },
            ],
            steps: [
              {
                reasoning: "First number = x.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x-coordinate",
            commonErrors: ["Wrong coordinate."],
          },
        },
        {
          id: "m5-u5-coordinate-plane-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The point (0, 0) is called...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the axis",
              },
              {
                id: "b",
                text: "the origin",
              },
              {
                id: "c",
                text: "a quadrant",
              },
              {
                id: "d",
                text: "the intercept",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Origin = (0,0).",
              },
            ],
            steps: [
              {
                reasoning: "Origin = (0,0).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "the origin",
            commonErrors: ["Wrong name."],
          },
        },
        {
          id: "m5-u5-coordinate-plane-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Plot these points: (2, 3), (-1, 4), (3, -2), (0, 0). Describe where each is.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coordinate",
                statement: "Four points plotted.",
              },
            ],
            steps: [
              {
                reasoning: "Plots all four.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**(2,3): right 2 up 3; (-1,4): left 1 up 4; (3,-2): right 3 down 2; (0,0): origin.**",
            commonErrors: ["Wrong positions.", "Missing points."],
          },
        },
        {
          id: "m5-u5-coordinate-plane-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Negative y-values are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "above the x-axis",
              },
              {
                id: "b",
                text: "below the x-axis",
              },
              {
                id: "c",
                text: "on the y-axis",
              },
              {
                id: "d",
                text: "at origin",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Negative y = below.",
              },
            ],
            steps: [
              {
                reasoning: "Negative y = below.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "below the x-axis",
            commonErrors: ["Wrong direction."],
          },
        },
        {
          id: "m5-u5-coordinate-plane-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Plot a triangle with vertices (1,1), (4,1), (2,4). What type of triangle is it?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coordinate",
                statement: "Triangle + type.",
              },
            ],
            steps: [
              {
                reasoning: "Plots vertices.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identifies triangle type.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**Vertices plotted; isosceles triangle (two equal sides).**",
            commonErrors: ["Cannot plot.", "Wrong type."],
          },
        },
        {
          id: "m5-u5-coordinate-plane-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Coordinate plane" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Horizontal axis.",
              },
              {
                id: "b",
                text: "Grid with x and y axes.",
              },
              {
                id: "c",
                text: "Vertical axis.",
              },
              {
                id: "d",
                text: "(0,0) point.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Coordinate plane" means Grid with x and y axes.',
              },
            ],
            steps: [
              {
                reasoning: '"Coordinate plane" means Grid with x and y axes.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Coordinate plane** = Grid with x and y axes.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u5-coordinate-plane-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "X-axis" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Vertical axis.",
              },
              {
                id: "b",
                text: "(0,0) point.",
              },
              {
                id: "c",
                text: "(x, y) coordinates.",
              },
              {
                id: "d",
                text: "Horizontal axis.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"X-axis" means Horizontal axis.',
              },
            ],
            steps: [
              {
                reasoning: '"X-axis" means Horizontal axis.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**X-axis** = Horizontal axis.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u5-coordinate-plane-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Y-axis" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "(0,0) point.",
              },
              {
                id: "b",
                text: "Vertical axis.",
              },
              {
                id: "c",
                text: "(x, y) coordinates.",
              },
              {
                id: "d",
                text: "Location on plane.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Y-axis" means Vertical axis.',
              },
            ],
            steps: [
              {
                reasoning: '"Y-axis" means Vertical axis.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Y-axis** = Vertical axis.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u5-coordinate-plane-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The plane shows point P. What are its coordinates?",
          figure: {
            kind: "geometry",
            grid: true,
            axes: true,
            view: { x: [-1.9, 3.9], y: [-1.9, 4.9] },
            elements: [
              { t: "point", at: [3, 4], label: "P", labelOffset: [-1.4, 0.4] },
            ],
            caption: "Count right/left for x, up/down for y.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "(3, 4)" },
              { id: "b", text: "(4, 3)" },
              { id: "c", text: "(-3, 4)" },
              { id: "d", text: "(3, -4)" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ordered pair",
                statement:
                  "$(x, y)$: x first (horizontal), y second (vertical).",
              },
            ],
            steps: [
              {
                reasoning: "P is 3 right and 4 up from the origin: $(3, 4)$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $(3, 4)$",
            commonErrors: ["Swapping the coordinates and reading $(4, 3)$."],
          },
        },
        {
          id: "m5-u5-coordinate-plane-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The plane shows a rectangle with vertices (1, 1), (4, 1), (4, 3) and (1, 3). What is its area?",
          figure: {
            kind: "geometry",
            grid: true,
            axes: true,
            view: { x: [-1.9, 4.9], y: [-1.9, 3.9] },
            elements: [
              {
                t: "polygon",
                points: [
                  [1, 1],
                  [4, 1],
                  [4, 3],
                  [1, 3],
                ],
                fill: "url(#g-blue)",
              },
            ],
            caption: "Count units along each side, then multiply.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 6, unit: "square units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Area on the coordinate plane",
                statement:
                  "Length $=4-1=3$, width $=3-1=2$; area $=3\\times2=6$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Length $=3$ units, width $=2$ units, area $=3\\times2=6$ square units.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6 square units",
            commonErrors: [
              "Multiplying $4\\times3$ using the coordinates instead of the side lengths.",
            ],
          },
        },
      ],
    },
  ],
};
