import type { Lesson } from "../../../types.ts";
import {
  coordFigure,
  coordPoint,
  coordSegment,
  processFigure,
} from "../../cie-igcse-maths/figures.ts";

export const lesson43: Lesson = {
  id: "edpm5-u4-lesson-4-3",
  code: "4-3",
  title: "Geometry and Angles",
  goal: "I CAN work with angles, shapes and their properties.",
  standards: ["Year 5 Geometry"],
  vocabulary: [
    { term: "Angle", definition: "The amount of turn between two directions." },
    { term: "Complementary angles", definition: "Two angles that add to 90°." },
    {
      term: "Symmetry",
      definition: "A line dividing a shape into matching halves.",
    },
    {
      term: "Coordinates",
      definition: "Numbers that describe a position on a grid.",
    },
  ],
  concepts: [
    {
      id: "edpm5-u4-angles",
      title: "Angles and Properties",
      skill: "Calculate missing angles using angle rules.",
      lesson: {
        sections: [
          {
            heading: "Angle rules",
            body: "Angles around a point = 360°. Angles on a straight line = 180°. Triangle angles = 180°. Complementary = sum to 90°. Adjacent angles share a side. Year 5 introduces acute (<90°), right (=90°), obtuse (90-180°), reflex (>180°).",
            figure: {
              kind: "geometry",
              view: { x: [-1, 9], y: [-1, 8] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [8, 0],
                    [2.5, 6],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [8, 0],
                  to: [2.5, 6],
                  radius: 1.2,
                  label: "?",
                },
                {
                  t: "angle",
                  at: [8, 0],
                  from: [0, 0],
                  to: [2.5, 6],
                  radius: 1.2,
                  label: "?",
                },
                {
                  t: "angle",
                  at: [2.5, 6],
                  from: [0, 0],
                  to: [8, 0],
                  radius: 1.2,
                  label: "?",
                },
              ],
              caption:
                "The three angles of any triangle add up to $180^\\circ$.",
            },
          },
          {
            heading: "Missing angles",
            body: "Find missing angle by subtracting known angles from the total. Triangle: 180° - other two angles. Around a point: 360° - others. On a line: 180° - others. Always state the angle rule used.",
          },
        ],
        keyFormulas: [
          { name: "Triangle", statement: "Angles sum to 180°" },
          { name: "Around a point", statement: "Angles sum to 360°" },
        ],
        workedExample: {
          problem: "A triangle has angles 50° and 70°. Find the third.",
          solution: "180 - 50 - 70 = 60°.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1, 7] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [7, 0],
                  [4.9, 5.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [7, 0],
                to: [4.9, 5.8],
                radius: 1.3,
                label: "$50^\\circ$",
              },
              {
                t: "angle",
                at: [7, 0],
                from: [0, 0],
                to: [4.9, 5.8],
                radius: 1.3,
                label: "$70^\\circ$",
              },
              {
                t: "angle",
                at: [4.9, 5.8],
                from: [0, 0],
                to: [7, 0],
                radius: 1.3,
                label: "$x^\\circ$",
              },
            ],
            caption: "$180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$",
          },
        },
      },
      questions: [
        {
          id: "edpm5-u4-an-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two angles on a straight line are 110° and x°. Find x.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "70°" },
              { id: "b", text: "80°" },
              { id: "c", text: "60°" },
              { id: "d", text: "90°" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Angles on line",
                statement: "180 - 110 = 70°.",
              },
            ],
            steps: [{ reasoning: "180 - 110 = 70°.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** 70°",
            commonErrors: ["Wrong subtraction."],
          },
        },
        {
          id: "edpm5-u4-an-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An angle is 35°. What is its complementary angle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "55°" },
              { id: "b", text: "65°" },
              { id: "c", text: "145°" },
              { id: "d", text: "125°" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Complementary",
                statement: "90 - 35 = 55°.",
              },
            ],
            steps: [
              {
                reasoning: "Complementary angles sum to 90°.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 55°",
            commonErrors: ["Wrong total."],
          },
        },
        {
          id: "edpm5-u4-an-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "A triangle has angles 65°, 55° and x°. Find x.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Triangle angles",
                statement: "180 - 120 = 60°.",
              },
            ],
            steps: [
              { reasoning: "65 + 55 = 120°.", marks: 1, markCode: "M" },
              { reasoning: "x = 180 - 120.", marks: 1, markCode: "M" },
              { reasoning: "x = 60°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "60°",
            commonErrors: ["Wrong total."],
          },
        },
        {
          id: "edpm5-u4-an-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Three angles around a point are 80°, 140° and x°. Find x, then classify it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Angles around point",
                statement: "360 - 220 = 140°; obtuse.",
              },
            ],
            steps: [
              { reasoning: "80 + 140 = 220°.", marks: 1, markCode: "M" },
              { reasoning: "x = 360 - 220 = 140°.", marks: 1, markCode: "M" },
              {
                reasoning: "140° is obtuse (between 90° and 180°).",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "140°, obtuse",
            commonErrors: ["Wrong calculation."],
          },
        },
        {
          id: "edpm5-u4-an-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows three angles around a point. Two are labelled 100° and 150°. What is the size of the angle marked x?",
          figure: {
            kind: "geometry",
            view: { x: [-5.5, 5.5], y: [-5.5, 5.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [4, 0] },
              { t: "segment", from: [0, 0], to: [-0.7, 3.9] },
              { t: "segment", from: [0, 0], to: [-1.4, -3.8] },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 0],
                to: [-0.7, 3.9],
                radius: 1.5,
                label: "$100^\\circ$",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-0.7, 3.9],
                to: [-1.4, -3.8],
                radius: 1.5,
                label: "$150^\\circ$",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-1.4, -3.8],
                to: [4, 0],
                radius: 1.5,
                label: "$x^\\circ$",
              },
            ],
            caption: "Angles around a point add to $360^\\circ$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 110, tolerance: 0, unit: "°" }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Angles around a point",
                statement: "$x = 360 - 100 - 150 = 110^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Angles around a point sum to $360^\\circ$: $100 + 150 + x = 360$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$x = 360 - 250 = 110^\\circ$.",
                working: "360 − 100 − 150 = 110",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x = 110^\\circ$",
            commonErrors: ["Subtracting from 180° instead of 360°."],
          },
        },
      ],
    },
    {
      id: "edpm5-u4-coords",
      title: "Coordinates and Position",
      skill: "Use coordinates to describe positions on a grid.",
      lesson: {
        sections: [
          {
            heading: "Coordinate grids",
            body: "A coordinate grid has x-axis (horizontal) and y-axis (vertical), meeting at origin (0,0). A point is written (x, y): go across then up. (3, 2) means 3 right, 2 up. Negative coordinates go left/down from origin.",
            figure: coordFigure({
              view: { x: [-3, 6], y: [-3, 6] },
              elements: [
                coordPoint([0, 0], "O", [0.3, -0.4]),
                coordPoint([2, 3]),
                coordPoint([-1, -2]),
                coordPoint([4, -1]),
                ...coordSegment([0, 0], [2, 3], "across 2, up 3"),
              ],
              caption: "Each point is written $(x, y)$: across first, then up.",
            }),
          },
          {
            heading: "Describing shapes",
            body: "Plot points to form shapes: a square needs 4 points with equal sides; a triangle needs 3 non-collinear points. Find missing coordinates by counting grid squares. Use symmetry lines to find mirror points.",
            figure: coordFigure({
              view: { x: [-1, 6], y: [-1, 6] },
              elements: [
                {
                  t: "polygon",
                  points: [
                    [1, 1],
                    [4, 1],
                    [4, 4],
                    [1, 4],
                  ],
                  fill: "url(#g-blue)",
                },
                coordPoint([1, 1]),
                coordPoint([4, 1]),
                coordPoint([4, 4]),
                coordPoint([1, 4]),
              ],
              caption: "A square drawn on the coordinate grid.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Coordinate order",
            statement: "(x, y) = across first, then up",
          },
        ],
        workedExample: {
          problem: "What point is 4 right and 3 up from origin?",
          solution: "(4, 3).",
          figure: coordFigure({
            view: { x: [-1, 6], y: [-1, 6] },
            elements: [
              coordPoint([0, 0], "O", [0.3, -0.4]),
              { t: "segment", from: [0, 0], to: [4, 0], dashed: true },
              { t: "segment", from: [4, 0], to: [4, 3], dashed: true },
              coordPoint([4, 3], "(4, 3)", [0.3, 0.3]),
            ],
            caption: "Across 4, then up 3 gives the point $(4, 3)$.",
          }),
        },
      },
      questions: [
        {
          id: "edpm5-u4-co-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In coordinates (x, y), which number comes first?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "y" },
              { id: "b", text: "x" },
              { id: "c", text: "Either" },
              { id: "d", text: "Origin" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Coordinates",
                statement: "x first.",
              },
            ],
            steps: [{ reasoning: "Order is (x, y).", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** x",
            commonErrors: ["Wrong order."],
          },
        },
        {
          id: "edpm5-u4-co-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What are the coordinates of a point 5 units right and 2 units up from origin?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "(2, 5)" },
              { id: "b", text: "(5, 2)" },
              { id: "c", text: "(5, 0)" },
              { id: "d", text: "(0, 5)" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coordinates",
                statement: "Across then up = (5, 2).",
              },
            ],
            steps: [{ reasoning: "x = 5, y = 2.", marks: 2, markCode: "B" }],
            finalAnswer: "**(b)** (5, 2)",
            commonErrors: ["Reversed."],
          },
        },
        {
          id: "edpm5-u4-co-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "A square has corners at (1,1), (4,1), (4,4) and (1,4). What is the length of each side?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coordinates",
                statement: "Side = 3 units.",
              },
            ],
            steps: [
              {
                reasoning: "From (1,1) to (4,1): 3 units across.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "From (1,1) to (1,4): 3 units up.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Side length = 3 units.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3 units",
            commonErrors: ["Wrong counting."],
          },
        },
        {
          id: "edpm5-u4-co-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Point A is at (3, 5). Point B is the reflection of A in the x-axis. What are B's coordinates?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reflection",
                statement: "Reflect in x-axis: (3, -5).",
              },
            ],
            steps: [
              { reasoning: "x stays the same.", marks: 1, markCode: "M" },
              { reasoning: "y changes sign: 5 → -5.", marks: 1, markCode: "M" },
              { reasoning: "B = (3, -5).", marks: 2, markCode: "A" },
            ],
            finalAnswer: "(3, -5)",
            commonErrors: ["Wrong reflection."],
          },
        },
        {
          id: "edpm5-u4-co-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows three corners of a square. What are the coordinates of the fourth corner?",
          figure: coordFigure({
            view: { x: [-1, 7], y: [-1, 7] },
            elements: [
              {
                t: "polygon",
                points: [
                  [2, 1],
                  [5, 1],
                  [5, 4],
                  [2, 4],
                ],
                fill: "url(#g-blue)",
                dashed: true,
              },
              coordPoint([2, 1], "A", [0.3, -0.4]),
              coordPoint([5, 1], "B", [0.3, -0.4]),
              coordPoint([5, 4], "C", [0.3, 0.3]),
              { t: "point", at: [2, 4], label: "?", labelOffset: [0.4, 0.4] },
            ],
            caption: "Three corners of a square are plotted; find the fourth.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "(2, 4)" },
              { id: "b", text: "(4, 1)" },
              { id: "c", text: "(5, 4)" },
              { id: "d", text: "(1, 4)" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coordinates",
                statement:
                  "A square has equal sides: from C go 3 left and 1 down to match B→A.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The square is 3 units wide and 3 units tall, so the missing corner is directly above A.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It is 3 units above A $(2, 1)$, giving $(2, 4)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** (2, 4)",
            commonErrors: [
              "Reading coordinates in the wrong order or miscounting grid squares.",
            ],
          },
        },
      ],
    },
    {
      id: "edpm5-u4-symmetry",
      title: "Symmetry and Transformations",
      skill: "Identify symmetry and describe transformations.",
      lesson: {
        sections: [
          {
            heading: "Lines of symmetry",
            body: "A line of symmetry divides a shape into two mirror-image halves. Count lines by testing fold lines. Square = 4, rectangle = 2, equilateral triangle = 3, circle = infinite. Some shapes have no symmetry (scalene triangle).",
            figure: {
              kind: "geometry",
              view: { x: [-5.5, 5.5], y: [-3.5, 3.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [-4, -2],
                    [4, -2],
                    [4, 2],
                    [-4, 2],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "segment", from: [0, -2], to: [0, 2], dashed: true },
                { t: "segment", from: [-4, 0], to: [4, 0], dashed: true },
                {
                  t: "label",
                  at: [0, 2.6],
                  text: "line of symmetry",
                  offset: [0, 0],
                },
              ],
              caption:
                "A rectangle has 2 lines of symmetry: one vertical and one horizontal.",
            },
          },
          {
            heading: "Transformations",
            body: "Translation = slide (no turn); reflection = flip over a mirror line; rotation = turn around a point. Describe transformations by direction and amount: 'rotate 90° clockwise about the origin'.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How many lines of symmetry does a regular hexagon have?",
          solution: "6.",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-4.5, 4.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [3, 0],
                  [1.5, 2.6],
                  [-1.5, 2.6],
                  [-3, 0],
                  [-1.5, -2.6],
                  [1.5, -2.6],
                ],
                fill: "url(#g-blue)",
              },
              { t: "segment", from: [-3.4, 0], to: [3.4, 0], dashed: true },
              {
                t: "segment",
                from: [-1.7, -2.94],
                to: [1.7, 2.94],
                dashed: true,
              },
              {
                t: "segment",
                from: [1.7, -2.94],
                to: [-1.7, 2.94],
                dashed: true,
              },
            ],
            caption: "A regular hexagon has 6 lines of symmetry (3 shown).",
          },
        },
      },
      questions: [
        {
          id: "edpm5-u4-sy-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many lines of symmetry does a rectangle have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1" },
              { id: "b", text: "2" },
              { id: "c", text: "4" },
              { id: "d", text: "0" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symmetry",
                statement: "Rectangle = 2.",
              },
            ],
            steps: [
              {
                reasoning: "Rectangle has 2 lines of symmetry.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 2",
            commonErrors: ["Wrong count."],
          },
        },
        {
          id: "edpm5-u4-sy-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Which transformation is a 'flip'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Translation" },
              { id: "b", text: "Reflection" },
              { id: "c", text: "Rotation" },
              { id: "d", text: "Enlargement" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reflection",
                statement: "Flip over a line.",
              },
            ],
            steps: [
              { reasoning: "Reflection = flip.", marks: 2, markCode: "B" },
            ],
            finalAnswer: "**(b)** Reflection",
            commonErrors: ["Wrong term."],
          },
        },
        {
          id: "edpm5-u4-sy-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Draw or describe how many lines of symmetry an isosceles triangle has.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symmetry",
                statement: "Isosceles triangle = 1 line of symmetry.",
              },
            ],
            steps: [
              {
                reasoning: "Isosceles has two equal sides.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One line through apex to base midpoint.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: 1 line of symmetry.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 line",
            commonErrors: ["Wrong count."],
          },
        },
        {
          id: "edpm5-u4-sy-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A shape at (2, 3) is translated 4 units right and 1 unit down. What are its new coordinates?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Translation",
                statement: "(2+4, 3-1) = (6, 2).",
              },
            ],
            steps: [
              {
                reasoning: "Right = x increases: 2 + 4 = 6.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Down = y decreases: 3 - 1 = 2.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "New position = (6, 2).", marks: 2, markCode: "A" },
            ],
            finalAnswer: "(6, 2)",
            commonErrors: ["Wrong direction."],
          },
        },
        {
          id: "edpm5-u4-sy-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows a rhombus with its two diagonals drawn as dashed lines. How many lines of symmetry does this rhombus have?",
          figure: {
            kind: "geometry",
            view: { x: [-5.5, 5.5], y: [-4.5, 4.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 3.5],
                  [2.5, 0],
                  [0, -3.5],
                  [-2.5, 0],
                ],
                fill: "url(#g-blue)",
              },
              { t: "segment", from: [0, -3.5], to: [0, 3.5], dashed: true },
              { t: "segment", from: [-2.5, 0], to: [2.5, 0], dashed: true },
            ],
            caption: "The dashed lines are the rhombus's two diagonals.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1" },
              { id: "b", text: "2" },
              { id: "c", text: "4" },
              { id: "d", text: "0" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symmetry",
                statement:
                  "A rhombus has 2 lines of symmetry: its two diagonals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Folding along either diagonal gives two matching halves, so there are 2 lines of symmetry.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 2",
            commonErrors: [
              "Counting 4 (confusing with a square) — this rhombus is not a square.",
            ],
          },
        },
      ],
    },
    {
      id: "edpm5-u4-problem-solving",
      title: "Problem Solving",
      skill: "Solve complex problems using reasoning and strategy.",
      lesson: {
        sections: [
          {
            heading: "Problem-solving approach",
            body: "Read twice. Identify given and required information. Choose a strategy: draw a diagram, work backwards, find a pattern, or break into steps. Estimate first. Check the answer is sensible and units are correct.",
            figure: processFigure(
              [
                {
                  title: "Read",
                  subtitle: "Understand the question",
                  icon: "book-open",
                },
                {
                  title: "Identify",
                  subtitle: "Given and required info",
                  icon: "brain",
                },
                {
                  title: "Plan",
                  subtitle: "Choose a strategy",
                  icon: "git-branch",
                },
                {
                  title: "Calculate",
                  subtitle: "Work step by step",
                  icon: "calculator",
                },
                {
                  title: "Check",
                  subtitle: "Sensible answer?",
                  icon: "check-circle",
                },
              ],
              { caption: "A reliable problem-solving routine." },
            ),
          },
          {
            heading: "Reasoning words",
            body: "Use 'because', 'so', 'therefore', 'which means'. Explain each step. For multi-step problems, show all working — method marks are awarded for correct steps even if the final answer is wrong.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A rectangle has perimeter 30 cm. Its length is 3 cm more than its width. Find the width.",
          solution: "2(w + w + 3) = 30 → 4w + 6 = 30 → w = 6 cm.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 12], y: [-1, 7] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [1, 1],
                  [10, 1],
                  [10, 5],
                  [1, 5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.5, 0.4], text: "width $w$", offset: [0, 0] },
              {
                t: "label",
                at: [10.9, 3],
                text: "length $w + 3$",
                offset: [0.8, 0],
              },
              {
                t: "label",
                at: [5.5, 6],
                text: "perimeter $= 30$ cm",
                offset: [0, 0],
              },
            ],
            caption: "Let the width be $w$; the length is $w + 3$.",
          },
        },
      },
      questions: [
        {
          id: "edpm5-u4-pz-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the best first step for a word problem?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Calculate immediately" },
              { id: "b", text: "Read and underline key information" },
              { id: "c", text: "Guess" },
              { id: "d", text: "Skip" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Problem solving",
                statement: "Read first.",
              },
            ],
            steps: [
              {
                reasoning: "Understand before calculating.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Read first",
            commonErrors: ["Wrong approach."],
          },
        },
        {
          id: "edpm5-u4-pz-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Solve: 4x = 36",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "9" },
              { id: "c", text: "7" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Equations", statement: "x = 9." },
            ],
            steps: [{ reasoning: "36 ÷ 4 = 9.", marks: 2, markCode: "B" }],
            finalAnswer: "**(b)** 9",
            commonErrors: ["Wrong division."],
          },
        },
        {
          id: "edpm5-u4-pz-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "A rectangle's length is 3 times its width. Its perimeter is 48 cm. Find the width.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Algebra",
                statement: "2(w + 3w) = 48; w = 6.",
              },
            ],
            steps: [
              {
                reasoning: "Perimeter = 2(w + 3w) = 8w.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "8w = 48 → w = 6.", marks: 1, markCode: "M" },
              { reasoning: "Width = 6 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 cm",
            commonErrors: ["Wrong equation."],
          },
        },
        {
          id: "edpm5-u4-pz-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A shop sells a shirt for £25. It is reduced by 20%, then the reduced price is increased by 10%. What is the final price?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Percentage change",
                statement: "£20 then £22.",
              },
            ],
            steps: [
              {
                reasoning: "20% of £25 = £5; reduced = £20.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "10% of £20 = £2; final = £22.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Final price = £22.", marks: 2, markCode: "A" },
            ],
            finalAnswer: "£22",
            commonErrors: ["Wrong order or percentage."],
          },
        },
        {
          id: "edpm5-u4-pz-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the perimeters of three rectangles. Rectangle B's perimeter is missing. What is it?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Rectangles",
                columns: [
                  "Rectangle",
                  "Length (cm)",
                  "Width (cm)",
                  "Perimeter (cm)",
                ],
                rows: [
                  ["A", "7", "3", "20"],
                  ["B", "6", "4", "?"],
                  ["C", "8", "2", "20"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Perimeter", answer: 20, tolerance: 0, unit: "cm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Perimeter",
                statement: "$P = 2(l + w) = 2(6 + 4) = 20$ cm.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read B's dimensions from the table: length 6 cm, width 4 cm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$P = 2(6 + 4) = 2 \\times 10 = 20$ cm.",
                working: "2(6 + 4) = 20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 cm",
            commonErrors: [
              "Multiplying 6 × 4 = 24 (that's area, not perimeter).",
            ],
          },
        },
      ],
    },
  ],
};
