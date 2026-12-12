import type { Lesson } from "../../../types.ts";

export const exam51: Lesson = {
  id: "cilm-u5-exam1",
  code: "5-X1",
  title: "Exam Practice 1: Angles, Shapes and Symmetry",
  goal: "I CAN answer angles, shapes and symmetry exam-style questions under timed conditions.",
  standards: ["0862: Angles, Shapes and Symmetry"],

  vocabulary: [
    {
      term: "Place value",
      definition: "The value of a digit depends on its position in the number.",
    },
    {
      term: "Perimeter",
      definition: "The total distance around the edge of a shape.",
    },
    {
      term: "Mean",
      definition: "The average: sum of values divided by how many there are.",
    },
  ],
  concepts: [
    {
      id: "cilm-u5-exam1-concept",
      title: "Angles, Shapes and Symmetry — exam practice",
      skill:
        "Apply angles, shapes and symmetry techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on angles, shapes and symmetry. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "geometry",
              view: { x: [-4, 4], y: [-3, 3] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "line",
                  through: [
                    [-3, -2],
                    [3, 2],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [-3, 2],
                    [3, -2],
                  ],
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-1, 0.67],
                  to: [1, 0.67],
                  radius: 0.7,
                  label: "equal",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-1, -0.67],
                  to: [1, -0.67],
                  radius: 0.7,
                  label: "equal",
                },
              ],
              caption:
                "Key facts: angles on a line sum to $180°$, around a point to $360°$, and vertically opposite angles are equal.",
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u5-x1-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows a triangle with angles $58°$ and $x$ marked. Find $x$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 5], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [1.5, 3],
                ],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [3, 0],
                to: [1.5, 3],
                radius: 0.7,
                label: "$58°$",
              },
              {
                t: "angle",
                at: [4, 0],
                from: [1, 0],
                to: [1.5, 3],
                radius: 0.7,
                label: "$67°$",
              },
              {
                t: "angle",
                at: [1.5, 3],
                from: [0.5, 1.5],
                to: [3, 1],
                radius: 0.7,
                label: "$x$",
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "x", answer: 55 }] },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Triangle sum",
                statement: "Interior angles sum to $180°$.",
              },
            ],
            steps: [
              {
                reasoning: "$x = 180 - 58 - 67 = 55°$.",
                working: "180-58-67=55",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$x = 55°$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$55°$",
            commonErrors: [
              "Adding the known angles without subtracting from $180°$.",
            ],
          },
        },
        {
          id: "cilm-u5-x1-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows a circle with a line touching it at exactly one point. What is the name of this line, and how many lines of symmetry does a circle have?",
          figure: {
            kind: "geometry",
            view: { x: [-4, 4], y: [-3, 3] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 2 },
              {
                t: "line",
                through: [
                  [-3, 2],
                  [3, 2],
                ],
              },
              { t: "point", at: [0, 2], label: "touch point" },
            ],
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tangent and circle symmetry",
                statement:
                  "A tangent touches at one point; a circle has infinitely many lines of symmetry.",
              },
            ],
            steps: [
              {
                reasoning: "The line is a tangent (one contact point).",
                working: "tangent",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "A circle has infinitely many lines of symmetry (every diameter).",
                working: "infinite",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Tangent; infinitely many",
            commonErrors: [
              "Calling it a chord — a chord needs TWO contact points.",
            ],
          },
        },
        {
          id: "cilm-u5-x1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A car travels at a steady 60 km/h for 3 hours. Work out the distance travelled.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 180 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$d=st$",
              },
            ],
            steps: [
              {
                reasoning: "Distance = speed x time.",
                working: "60\\times3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "180 km",
          },
        },
        {
          id: "cilm-u5-x1-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fair 4-sided dice is rolled once. Work out the probability of rolling a number greater than 2. Give your answer as a fraction in its lowest terms.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.5, tolerance: 0.0001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement: "$P=\\frac{\\text{favourable}}{\\text{total}}$",
              },
            ],
            steps: [
              {
                reasoning: "Count outcomes $>2$: 2 of 4.",
                working: "2/4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/4",
          },
        },
        {
          id: "cilm-u5-x1-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The following numbers are the scores in a game: 10, 10, 12, 19, 22, 22, 28. Work out the mode.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mode",
                statement: "Mode = most frequent value.",
              },
            ],
            steps: [
              {
                reasoning: "Find the most frequent value.",
                working: "frequency",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "cilm-u5-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two angles on a straight line are $130°$ and $x$. Work out $x$.",
          response: { type: "numeric", parts: [{ label: "x", answer: 50 }] },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Straight line",
                statement: "Angles sum to $180°$.",
              },
            ],
            steps: [
              {
                reasoning: "$x = 180-130 = 50$.",
                working: "180-130=50",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "50°",
            commonErrors: ["Adding instead of subtracting."],
          },
        },
        {
          id: "cilm-u5-x1-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The interior angles of any triangle always sum to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$90°$" },
              { id: "b", text: "$270°$" },
              { id: "c", text: "$360°$" },
              { id: "d", text: "$180°$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Triangle sum",
                statement: "Interior angles sum to $180°$.",
              },
            ],
            steps: [
              {
                reasoning: "Triangle angle sum is $180°$.",
                working: "180°",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $180°$",
            commonErrors: ["Choosing (d) — $360°$ is angles around a point."],
          },
        },
        {
          id: "cilm-u5-x1-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An isosceles triangle has a vertex angle of $50°$. Find each base angle.",
          response: {
            type: "numeric",
            parts: [{ label: "base angle", answer: 65 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Isosceles angles",
                statement: "Base angles equal: $2b = 180-50 = 130$.",
              },
            ],
            steps: [
              {
                reasoning: "$2b = 130$ so $b = 65°$.",
                working: "b=65",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each base angle is $65°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$65°$ each",
            commonErrors: ["Giving $130°$ — must divide by 2."],
          },
        },
        {
          id: "cilm-u5-x1-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Find the exterior angle of a regular hexagon.",
          response: {
            type: "numeric",
            parts: [{ label: "exterior angle", answer: 60 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Exterior angle",
                statement: "$360\\div6 = 60°$.",
              },
            ],
            steps: [
              {
                reasoning: "Exterior $=360\\div n = 360\\div6 = 60°$.",
                working: "360\\div6=60",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$60°$",
            commonErrors: ["Giving the interior angle $120°$."],
          },
        },
        {
          id: "cilm-u5-x1-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A circle has diameter $18$ cm. What is its radius?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$18$ cm" },
              { id: "b", text: "$9$ cm" },
              { id: "c", text: "$4.5$ cm" },
              { id: "d", text: "$36$ cm" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "convention", name: "Radius", statement: "$r = d/2$." },
            ],
            steps: [
              {
                reasoning: "$r = 18\\div2 = 9$ cm.",
                working: "r=9",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $9$ cm",
            commonErrors: ["Choosing (b) — radius is half the diameter."],
          },
        },
        {
          id: "cilm-u5-x1-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many lines of symmetry does a square have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4$" },
              { id: "b", text: "$8$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Symmetry",
                statement: "Square: 2 midlines + 2 diagonals = 4.",
              },
            ],
            steps: [
              {
                reasoning: "Square has $4$ lines of symmetry.",
                working: "4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $4$",
            commonErrors: ["Missing the diagonal lines."],
          },
        },
        {
          id: "cilm-u5-x1-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two parallel lines are cut by a transversal, forming an angle of $75°$. Find the co-interior angle on the same side.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Co-interior",
                statement: "Co-interior angles sum to $180°$.",
              },
            ],
            steps: [
              {
                reasoning: "Co-interior $=180-75 = 105°$.",
                working: "180-75=105",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $105°$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$105°$",
            commonErrors: ["Answering $75°$ — co-interior is supplementary."],
          },
        },
        {
          id: "cilm-u5-x1-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A regular polygon has interior angles of $120°$. How many sides does it have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$10$" },
              { id: "b", text: "$6$" },
              { id: "c", text: "$8$" },
              { id: "d", text: "$5$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reverse polygon",
                statement: "Exterior $=60°$; $n=360\\div60=6$.",
              },
            ],
            steps: [
              {
                reasoning: "Exterior $=180-120=60$; $n=360\\div60=6$.",
                working: "n=6",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $6$ sides",
            commonErrors: ["Choosing (a) — pentagon interior is $108°$."],
          },
        },
        {
          id: "cilm-u5-x1-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A circle has radius $7$ cm. Find its circumference using $\\pi \\approx \\frac{22}{7}$.",
          response: {
            type: "numeric",
            parts: [{ label: "circumference (cm)", answer: 44 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Circumference",
                statement:
                  "$C = 2\\pi r = 2\\times\\frac{22}{7}\\times7 = 44$.",
              },
            ],
            steps: [
              {
                reasoning: "$C = 2\\times\\frac{22}{7}\\times7 = 44$ cm.",
                working: "C=44",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$44$ cm",
            commonErrors: ["Using diameter formula incorrectly — $C=2\\pi r$."],
          },
        },
        {
          id: "cilm-u5-x1-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When two straight lines cross, vertically opposite angles are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sum to $180°$" },
              { id: "b", text: "Equal" },
              { id: "c", text: "Sum to $360°$" },
              { id: "d", text: "Always $90°$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Vertically opposite",
                statement: "Vertically opposite angles are equal.",
              },
            ],
            steps: [
              {
                reasoning: "Vertically opposite angles are equal.",
                working: "equal",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Equal",
            commonErrors: ["Choosing (b) — that's adjacent angles on a line."],
          },
        },
        {
          id: "cilm-u5-x1-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Three angles around a point are $60°$, $x$ and $2x$. Find $x$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Angles around a point",
                statement: "$60+x+2x=360$ → $3x=300$.",
              },
            ],
            steps: [
              {
                reasoning: "$60+3x=360$ → $3x=300$.",
                working: "3x=300",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$x=100$; the angles are $100°$ and $200°$.",
                working: "x=100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$x=100°$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x = 100°$",
            commonErrors: ["Using $180°$ instead of $360°$."],
          },
        },
        {
          id: "cilm-u5-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The angles of a triangle are in the ratio $2:3:4$. What is the smallest angle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$40°$" },
              { id: "b", text: "$60°$" },
              { id: "c", text: "$20°$" },
              { id: "d", text: "$80°$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ratio angles",
                statement:
                  "$9$ parts $=180°$ → each $20°$; smallest $2\\times20=40°$.",
              },
            ],
            steps: [
              {
                reasoning: "$180\\div9=20$ per part; smallest $=40°$.",
                working: "40°",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $40°$",
            commonErrors: ["Choosing (c) — that's the middle angle."],
          },
        },
        {
          id: "cilm-u5-x1-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A circular badge has radius $3.5$ cm ($\\pi \\approx \\frac{22}{7}$). Find its circumference and its area.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Circle measures",
                statement: "$C=2\\pi r$; $A=\\pi r^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$C = 2\\times\\frac{22}{7}\\times3.5 = 22$ cm.",
                working: "C=22",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$A = \\frac{22}{7}\\times3.5^2 = \\frac{22}{7}\\times12.25 = 38.5$ cm².",
                working: "A=38.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Circumference $=22$ cm.", marks: 1, markCode: "M" },
              {
                reasoning: "Area $=38.5$ cm² — both correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$C = 22$ cm, $A = 38.5$ cm²",
            commonErrors: ["Area using $r$ not $r^2$."],
          },
        },
      ],
    },
  ],
};
