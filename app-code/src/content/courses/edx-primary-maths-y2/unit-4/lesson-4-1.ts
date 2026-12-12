import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "edpm2-u4-lesson-4-1",
  code: "4-1",
  title: "Properties of Shapes",
  goal: "I CAN describe and sort shapes by their properties.",
  standards: ["Year 2 Properties of shape"],
  vocabulary: [
    {
      term: "Property",
      definition:
        "Something you can say about a shape — sides, corners, symmetry.",
    },
    {
      term: "Symmetry",
      definition: "When one half of a shape matches the other half.",
    },
    { term: "Right angle", definition: "A square corner, 90 degrees." },
    { term: "Vertex", definition: "A corner point where two sides meet." },
  ],
  concepts: [
    {
      id: "edpm2-u4-shape",
      title: "Describing Shapes",
      skill: "Describe shapes using sides, corners and symmetry.",
      lesson: {
        sections: [
          {
            heading: "Sides and corners",
            body: "Every shape has sides and corners (vertices). A triangle has 3 sides and 3 corners. A square has 4 equal sides and 4 corners. A rectangle has 2 long sides and 2 short sides. A pentagon has 5 sides; a hexagon has 6.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 16], y: [-1, 6] },
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [3, 0],
                    [1.5, 2.8],
                  ],
                  fill: "url(#g-blue)",
                  label: "triangle (3)",
                },
                {
                  t: "polygon",
                  points: [
                    [5, 0],
                    [8, 0],
                    [8, 3],
                    [5, 3],
                  ],
                  fill: "url(#g-green)",
                  label: "square (4)",
                },
                {
                  t: "polygon",
                  points: [
                    [10, 0.6],
                    [14, 0.6],
                    [14, 2.4],
                    [10, 2.4],
                  ],
                  fill: "url(#g-amber)",
                  label: "rectangle (4)",
                },
                {
                  t: "polygon",
                  points: [
                    [15.5, 0.6],
                    [17.5, 0.6],
                    [18.5, 1.7],
                    [17, 3.2],
                    [15.5, 3.2],
                    [14.5, 1.7],
                  ],
                  fill: "url(#g-rose)",
                  label: "hexagon (6)",
                },
              ],
              caption: "Count the sides (in brackets) to name each shape.",
            },
          },
          {
            heading: "Symmetry",
            body: "A shape has symmetry if a line splits it into two matching halves. A square has 4 lines of symmetry; a rectangle has 2; a triangle may have 0, 1 or 3 depending on the type. Circles have infinite lines of symmetry — any line through the centre works.",
          },
        ],
        keyFormulas: [
          { name: "Triangle", statement: "3 sides, 3 corners" },
          { name: "Square", statement: "4 equal sides, 4 right angles" },
        ],
        workedExample: {
          problem: "How many sides and corners does a pentagon have?",
          solution: "5 sides, 5 corners.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 7], y: [-1, 7] },
            elements: [
              {
                t: "polygon",
                points: [
                  [1, 1],
                  [5, 0.6],
                  [6.5, 3.5],
                  [4.5, 6],
                  [1.5, 5],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "label",
                at: [3.8, 3.2],
                text: "pentagon",
                anchor: "middle",
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "edpm2-u4-sh-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many sides does a hexagon have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "5" },
              { id: "c", text: "6" },
              { id: "d", text: "8" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Shapes", statement: "Hexagon = 6." },
            ],
            steps: [
              { reasoning: "Hexagon = 6 sides.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(c)** 6",
            commonErrors: ["Wrong count."],
          },
        },
        {
          id: "edpm2-u4-sh-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is a right angle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A wide angle" },
              { id: "b", text: "A square corner (90°)" },
              { id: "c", text: "A pointy angle" },
              { id: "d", text: "A straight line" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Right angle",
                statement: "90 degrees.",
              },
            ],
            steps: [
              { reasoning: "Right angle = 90°.", marks: 2, markCode: "B" },
            ],
            finalAnswer: "**(b)** 90°",
            commonErrors: ["Wrong definition."],
          },
        },
        {
          id: "edpm2-u4-sh-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Sort these shapes by number of sides: triangle, square, pentagon, hexagon.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Shape sorting",
                statement: "Count sides.",
              },
            ],
            steps: [
              {
                reasoning: "Triangle = 3, square = 4.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pentagon = 5, hexagon = 6.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct order given.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3,4,5,6",
            commonErrors: ["Wrong counts."],
          },
        },
        {
          id: "edpm2-u4-sh-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A shape has 4 sides, 4 right angles, but only 2 pairs of equal sides. What shape is it? Explain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Shape identification",
                statement: "Rectangle.",
              },
            ],
            steps: [
              {
                reasoning: "4 sides + 4 right angles = quadrilateral.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only 2 pairs equal = not square.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: rectangle.", marks: 2, markCode: "A" },
            ],
            finalAnswer: "Rectangle",
            commonErrors: ["Wrong shape."],
          },
        },
        {
          id: "edpm2-u4-sh-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The shape has been turned. How many corners does it have?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1, 7] },
            elements: [
              {
                t: "polygon",
                points: [
                  [1, 1],
                  [6, 1],
                  [6, 4],
                  [3.5, 6],
                  [1, 4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.5, 3], text: "?", anchor: "middle" },
            ],
            caption: "Count the corners (vertices) of the shape.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "5" },
              { id: "c", text: "6" },
              { id: "d", text: "3" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vertices",
                statement: "Count the corners.",
              },
            ],
            steps: [
              {
                reasoning: "The shape has 5 corners.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 5",
            commonErrors: [
              "Counting sides instead of corners — here they match, but check carefully.",
            ],
          },
        },
        {
          id: "edpm2-u4-sh-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table describes four shapes. Which one has exactly 2 lines of symmetry?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Shape", "Sides", "Lines of symmetry"],
                rows: [
                  ["Square", "4 equal", "4"],
                  ["Rectangle", "4 (2 long, 2 short)", "2"],
                  ["Equilateral triangle", "3 equal", "3"],
                  ["Circle", "curved", "many"],
                ],
              },
            ],
            caption: "Find the shape with 2 lines of symmetry.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Square" },
              { id: "b", text: "Rectangle" },
              { id: "c", text: "Equilateral triangle" },
              { id: "d", text: "Circle" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symmetry",
                statement: "Rectangle has 2 lines of symmetry.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rectangle = 2 lines (horizontal and vertical through the middle).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Square has 4, equilateral triangle 3, circle many.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Rectangle",
            commonErrors: ["Choosing square — it has 4 lines, not 2."],
          },
        },
      ],
    },
    {
      id: "edpm2-u4-position",
      title: "Position and Direction",
      skill: "Use position words and follow directions.",
      lesson: {
        sections: [
          {
            heading: "Position words",
            body: "Position words tell where things are: above, below, next to, between, left, right, in front of, behind, inside, outside. On a grid, position is given by coordinates — column (across) then row (up/down).",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-1, 6] },
              grid: true,
              elements: [
                { t: "point", at: [2, 1], label: "A", labelOffset: [0.4, 0.4] },
                { t: "point", at: [4, 3], label: "B", labelOffset: [0.4, 0.4] },
                {
                  t: "label",
                  at: [0.5, -0.6],
                  text: "columns →",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-0.8, 2.5],
                  text: "rows ↑",
                  anchor: "middle",
                },
              ],
              caption:
                "Point A is at column 2, row 1; point B is at column 4, row 3.",
            },
          },
          {
            heading: "Directions",
            body: "The four main directions are North, South, East, West. Turn instructions: left, right, straight on, quarter turn, half turn. A quarter turn is 90°, a half turn is 180°, a full turn is 360°. Compass directions help navigate.",
          },
        ],
        keyFormulas: [
          { name: "Quarter turn", statement: "90°" },
          { name: "Half turn", statement: "180°" },
        ],
        workedExample: {
          problem:
            "A shape is facing North. After a quarter turn clockwise, which way does it face?",
          solution: "East.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-5, 5] },
            elements: [
              { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.8] },
              { t: "ray", from: [0, 0], through: [0, 3] },
              { t: "label", at: [0, 3.6], text: "N", anchor: "middle" },
              { t: "ray", from: [0, 0], through: [3, 0] },
              { t: "label", at: [3.6, 0], text: "E", anchor: "middle" },
              { t: "ray", from: [0, 0], through: [0, -3] },
              { t: "label", at: [0, -3.6], text: "S", anchor: "middle" },
              { t: "ray", from: [0, 0], through: [-3, 0] },
              { t: "label", at: [-3.6, 0], text: "W", anchor: "middle" },
              {
                t: "angle",
                at: [0, 0],
                from: [0, 3],
                to: [3, 0],
                radius: 1.6,
                label: "90°",
              },
            ],
            caption: "A quarter turn clockwise from North faces East.",
          },
        },
      },
      questions: [
        {
          id: "edpm2-u4-pos-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which direction is opposite to North?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "East" },
              { id: "b", text: "South" },
              { id: "c", text: "West" },
              { id: "d", text: "North" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Directions",
                statement: "South = opposite North.",
              },
            ],
            steps: [
              { reasoning: "South = opposite.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** South",
            commonErrors: ["Wrong direction."],
          },
        },
        {
          id: "edpm2-u4-pos-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is a quarter turn?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "90°" },
              { id: "b", text: "45°" },
              { id: "c", text: "180°" },
              { id: "d", text: "360°" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Turns",
                statement: "Quarter = 90°.",
              },
            ],
            steps: [
              { reasoning: "Quarter turn = 90°.", marks: 2, markCode: "B" },
            ],
            finalAnswer: "**(a)** 90°",
            commonErrors: ["Wrong angle."],
          },
        },
        {
          id: "edpm2-u4-pos-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "On a grid, point A is at (3, 2). What does the '3' mean?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coordinates",
                statement: "First number = column.",
              },
            ],
            steps: [
              {
                reasoning: "First number = column across.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "3 means 3rd column.", marks: 1, markCode: "M" },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3rd column",
            commonErrors: ["Reversed order."],
          },
        },
        {
          id: "edpm2-u4-pos-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A robot faces East. It makes a half turn clockwise then a quarter turn anticlockwise. Which way does it face now?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Turns",
                statement: "Half=180°, quarter=90°.",
              },
            ],
            steps: [
              {
                reasoning: "East + half turn = West.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "West + quarter anticlockwise = South.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: South.", marks: 2, markCode: "A" },
            ],
            finalAnswer: "South",
            commonErrors: ["Wrong direction math."],
          },
        },
        {
          id: "edpm2-u4-pos-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On the grid, which point is at column 3, row 4?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-1, 6] },
            grid: true,
            elements: [
              { t: "point", at: [1, 2], label: "A", labelOffset: [0.3, 0.3] },
              { t: "point", at: [3, 4], label: "B", labelOffset: [0.3, 0.3] },
              { t: "point", at: [5, 1], label: "C", labelOffset: [0.3, 0.3] },
            ],
            caption: "Read column first, then row.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A" },
              { id: "b", text: "B" },
              { id: "c", text: "C" },
              { id: "d", text: "None" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coordinates",
                statement: "(column, row): B is at column 3, row 4.",
              },
            ],
            steps: [
              {
                reasoning: "Column 3, row 4 is point B.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** B",
            commonErrors: [
              "Reading row first — (3,4) means column 3 then row 4.",
            ],
          },
        },
        {
          id: "edpm2-u4-pos-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The arrow starts facing North (up). After the turn shown, which way does it face?",
          figure: {
            kind: "geometry",
            view: { x: [-4, 4], y: [-4, 4] },
            elements: [
              { t: "ray", from: [0, 0], through: [0, 3] },
              { t: "ray", from: [0, 0], through: [3, 0] },
              {
                t: "point",
                at: [0, 0],
                label: "start",
                labelOffset: [-1, -0.6],
              },
              { t: "label", at: [0, 3.6], text: "N", anchor: "middle" },
              { t: "label", at: [3.6, 0], text: "E", anchor: "middle" },
              {
                t: "angle",
                at: [0, 0],
                from: [0, 3],
                to: [3, 0],
                radius: 1.5,
                label: "quarter turn",
              },
            ],
            caption: "A quarter turn clockwise from North.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "East" },
              { id: "b", text: "South" },
              { id: "c", text: "West" },
              { id: "d", text: "Still North" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Turns",
                statement: "Quarter turn clockwise from North = East.",
              },
            ],
            steps: [
              {
                reasoning: "Clockwise quarter turn: N → E.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: East.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(a)** East",
            commonErrors: ["Turning anticlockwise — that would give West."],
          },
        },
      ],
    },
    {
      id: "edpm2-u4-problems",
      title: "Multi-Step Problems",
      skill: "Solve problems needing two or more steps.",
      lesson: {
        sections: [
          {
            heading: "Two-step problems",
            body: "Some problems need more than one calculation. 'A shop has 24 pencils. It sells 8 in the morning and 6 in the afternoon. How many are left?' Step 1: 8 + 6 = 14 sold. Step 2: 24 - 14 = 10 left. Always do the steps in a sensible order.",
          },
          {
            heading: "Choosing operations",
            body: "Decide which operation: 'total' or 'altogether' usually means add; 'left' or 'remaining' means subtract; 'equal groups' means multiply; 'share' means divide. Read the question carefully to spot the keywords.",
          },
        ],
        keyFormulas: [
          { name: "Keywords", statement: "total=+, left=-, groups=×, share=÷" },
        ],
        workedExample: {
          problem:
            "There are 15 red and 12 blue balloons. 9 pop. How many are left?",
          solution: "15 + 12 = 27. 27 - 9 = 18 left.",
          figure: {
            kind: "process",
            layout: "row",
            stages: [
              {
                title: "15 red + 12 blue",
                detail: "15 + 12 = 27",
                icon: "calculator",
              },
              { title: "− 9 popped", detail: "27 − 9", icon: "x-circle" },
              {
                title: "= 18 left",
                detail: "Balloons remaining",
                icon: "check-circle",
              },
            ],
            caption: "Add first, then subtract — two steps.",
          },
        },
      },
      questions: [
        {
          id: "edpm2-u4-mp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A box has 20 pencils. 5 are taken out. How many are left?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "15" },
              { id: "b", text: "25" },
              { id: "c", text: "20" },
              { id: "d", text: "5" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Subtraction", statement: "20 - 5 = 15." },
            ],
            steps: [{ reasoning: "20 - 5 = 15.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** 15",
            commonErrors: ["Wrong operation."],
          },
        },
        {
          id: "edpm2-u4-mp-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "There are 3 bags with 4 apples each. How many apples altogether?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "12" },
              { id: "c", text: "10" },
              { id: "d", text: "15" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Multiplication",
                statement: "3 × 4 = 12.",
              },
            ],
            steps: [{ reasoning: "3 × 4 = 12.", marks: 2, markCode: "B" }],
            finalAnswer: "**(b)** 12",
            commonErrors: ["Added instead of multiplied."],
          },
        },
        {
          id: "edpm2-u4-mp-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "There are 18 children. 7 leave. Then 5 more arrive. How many children are there now?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Two-step problems",
                statement: "18 - 7 + 5 = 16.",
              },
            ],
            steps: [
              { reasoning: "18 - 7 = 11.", marks: 1, markCode: "M" },
              { reasoning: "11 + 5 = 16.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 16.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "16",
            commonErrors: ["Wrong order."],
          },
        },
        {
          id: "edpm2-u4-mp-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A shop sells 6 pencils in the morning and 4 in the afternoon. It started with 20 pencils. How many are left? Show both steps.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Two-step problems",
                statement: "6+4=10 sold; 20-10=10 left.",
              },
            ],
            steps: [
              { reasoning: "Sold: 6 + 4 = 10.", marks: 1, markCode: "M" },
              { reasoning: "Left: 20 - 10 = 10.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 10 pencils.", marks: 2, markCode: "A" },
            ],
            finalAnswer: "10 pencils",
            commonErrors: ["Only one step."],
          },
        },
        {
          id: "edpm2-u4-mp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table shows the steps of a two-step problem. What is the final answer?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Working"],
                rows: [
                  ["Start", "30 stickers"],
                  ["Given away", "$30 - 12 = 18$"],
                  ["Bought more", "$18 + 5 = ?$"],
                ],
                strongRows: [2],
              },
            ],
            caption: "Follow each step in order.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "13" },
              { id: "b", text: "23" },
              { id: "c", text: "35" },
              { id: "d", text: "18" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Two-step problems",
                statement: "30 − 12 = 18, then 18 + 5 = 23.",
              },
            ],
            steps: [
              { reasoning: "18 + 5 = 23 stickers.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** 23",
            commonErrors: ["Stopping after the first step (18)."],
          },
        },
        {
          id: "edpm2-u4-mp-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The flow chart shows how to solve the problem. What is the answer to '4 bags of 5 pears, 3 pears eaten'?",
          figure: {
            kind: "process",
            layout: "row",
            stages: [
              { title: "4 × 5", detail: "= 20 pears", icon: "calculator" },
              { title: "− 3 eaten", detail: "20 − 3", icon: "arrow-right" },
              {
                title: "= 17 left",
                detail: "Pears remaining",
                icon: "check-circle",
              },
            ],
            caption: "Multiply for equal groups, then subtract.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Pears left", answer: 17, tolerance: 0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Two-step problems",
                statement: "4 × 5 = 20, 20 − 3 = 17.",
              },
            ],
            steps: [
              { reasoning: "Total pears = 20.", marks: 1, markCode: "M" },
              { reasoning: "20 − 3 = 17 left.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "17",
            commonErrors: ["Subtracting 3 from 4 or 5 instead of the total."],
          },
        },
      ],
    },
    {
      id: "edpm2-u4-data",
      title: "Data Handling",
      skill: "Collect, record and interpret data using charts.",
      lesson: {
        sections: [
          {
            heading: "Charts and graphs",
            body: "Data can be shown in different ways: tally charts (marks for counting), pictograms (pictures), block graphs (columns), and tables. Each has a purpose — tally is quick for counting, pictograms are visual, block graphs compare easily.",
          },
          {
            heading: "Interpreting data",
            body: "To read data: check the scale/key first, find the category, read the value. Questions to ask: which is most/least? How many more? What is the total? Always look at the chart carefully before answering.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A pictogram shows 5 stars for apples (each star = 2). How many apples?",
          solution: "5 × 2 = 10 apples.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Favourite fruit",
                columns: ["Fruit", "Stars", "Children"],
                rows: [
                  ["Apples", "★★★★★", "$5 \\times 2 = 10$"],
                  ["Pears", "★★★", "$3 \\times 2 = 6$"],
                ],
              },
            ],
            caption: "Key: 1 star = 2 children.",
          },
        },
      },
      questions: [
        {
          id: "edpm2-u4-dh-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does a tally chart use to count?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pictures" },
              { id: "b", text: "Marks" },
              { id: "c", text: "Numbers" },
              { id: "d", text: "Letters" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tally chart",
                statement: "Uses marks.",
              },
            ],
            steps: [{ reasoning: "Tally = marks.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Marks",
            commonErrors: ["Wrong answer."],
          },
        },
        {
          id: "edpm2-u4-dh-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "In a pictogram, what does the key tell you?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The colours" },
              { id: "b", text: "What each symbol represents" },
              { id: "c", text: "The title" },
              { id: "d", text: "Nothing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Pictograms",
                statement: "Key = symbol value.",
              },
            ],
            steps: [{ reasoning: "Key = value.", marks: 2, markCode: "B" }],
            finalAnswer: "**(b)** Symbol value",
            commonErrors: ["Wrong answer."],
          },
        },
        {
          id: "edpm2-u4-dh-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "A block graph shows: Monday = 4, Tuesday = 6, Wednesday = 5. Which day had the most? How many more than Monday?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Graph reading",
                statement: "Compare + difference.",
              },
            ],
            steps: [
              { reasoning: "Tuesday = 6 is most.", marks: 1, markCode: "M" },
              {
                reasoning: "6 - 4 = 2 more than Monday.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both answers given.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Tuesday; 2 more",
            commonErrors: ["Wrong day."],
          },
        },
        {
          id: "edpm2-u4-dh-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Design a survey question and explain how you would record and display the results.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Data collection",
                statement: "Question+method+display.",
              },
            ],
            steps: [
              {
                reasoning: "Clear survey question, e.g. favourite fruit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Record method — tally chart or table.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Display — pictogram or block graph with key.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "Question+record+display",
            commonErrors: ["Incomplete."],
          },
        },
        {
          id: "edpm2-u4-dh-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The block graph shows books read this week. How many books were read on Wednesday?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1, 9] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 8] },
              { t: "segment", from: [0, 0], to: [7.5, 0] },
              {
                t: "polygon",
                points: [
                  [1, 0],
                  [2, 0],
                  [2, 4],
                  [1, 4],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [3, 0],
                  [4, 0],
                  [4, 6],
                  [3, 6],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "polygon",
                points: [
                  [5, 0],
                  [6, 0],
                  [6, 5],
                  [5, 5],
                ],
                fill: "url(#g-amber)",
              },
              { t: "label", at: [1.5, -0.6], text: "Mon", anchor: "middle" },
              { t: "label", at: [3.5, -0.6], text: "Tue", anchor: "middle" },
              { t: "label", at: [5.5, -0.6], text: "Wed", anchor: "middle" },
              { t: "label", at: [0, 8.6], text: "books", anchor: "middle" },
              { t: "label", at: [-0.7, 4], text: "4", anchor: "end" },
              { t: "label", at: [-0.7, 6], text: "6", anchor: "end" },
              { t: "label", at: [-0.7, 5], text: "5", anchor: "end" },
            ],
            caption:
              "Each block stands for 1 book. Read the height of the Wednesday bar.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "5" },
              { id: "c", text: "6" },
              { id: "d", text: "15" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Graph reading",
                statement: "Wednesday bar reaches 5.",
              },
            ],
            steps: [
              {
                reasoning: "The Wednesday bar is 5 blocks high = 5 books.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 5",
            commonErrors: ["Reading Tuesday's bar (6) instead of Wednesday's."],
          },
        },
        {
          id: "edpm2-u4-dh-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The tally chart shows favourite colours. How many more children chose blue than green?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Colour", "Tally", "Total"],
                rows: [
                  ["Red", "||||| ||", "7"],
                  ["Blue", "||||| |||||", "10"],
                  ["Green", "||||| |||", "8"],
                ],
              },
            ],
            caption: "Blue = 10, Green = 8. Find the difference.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Difference", answer: 2, tolerance: 0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Data comparison",
                statement: "10 − 8 = 2 more chose blue.",
              },
            ],
            steps: [
              {
                reasoning: "Blue total = 10, Green total = 8.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "10 − 8 = 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Subtracting the tally marks instead of the totals.",
            ],
          },
        },
      ],
    },
  ],
};
