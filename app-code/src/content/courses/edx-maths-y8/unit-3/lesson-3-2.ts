import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "edm8-u3-lesson-3-2",
  code: "3-2",
  title: "Area and Volume",
  goal: "I CAN calculate areas of 2D shapes, circles, and the volume and surface area of cuboids and prisms.",
  standards: ["Y8 Geometry and Measures"],
  vocabulary: [
    {
      term: "Perpendicular height",
      definition: "The height of a shape measured at right angles to its base.",
    },
    {
      term: "Trapezium",
      definition: "A quadrilateral with exactly one pair of parallel sides.",
    },
    {
      term: "Circumference",
      definition:
        "The distance around the edge of a circle, $C=\\pi d=2\\pi r$.",
    },
    {
      term: "Prism",
      definition:
        "A 3D solid with the same cross-section all the way through its length.",
    },
    {
      term: "Volume",
      definition:
        "The amount of space inside a 3D solid, measured in cubic units such as cm$^3$.",
    },
    {
      term: "Surface area",
      definition: "The total area of all the faces of a 3D solid.",
    },
    {
      term: "Cross-section",
      definition:
        "The 2D shape you see when a solid is cut at right angles to its length.",
    },
  ],
  concepts: [
    {
      id: "edm8-u3-area-circles",
      title: "Area of 2D shapes and circles",
      skill:
        "Calculate the area of triangles, parallelograms, trapezia and circles, and the circumference of circles.",
      lesson: {
        sections: [
          {
            heading: "Straight-sided shapes",
            body: "Area of a triangle $=\\frac12\\times\\text{base}\\times\\text{perpendicular height}$. Area of a parallelogram $=\\text{base}\\times\\text{perpendicular height}$. Area of a trapezium $=\\frac12(a+b)h$ where $a$ and $b$ are the parallel sides and $h$ is the distance between them. Always use the perpendicular height, not the slanting side.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 9], y: [-1.5, 5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [8, 0],
                    [6, 3.5],
                    [2, 3.5],
                  ],
                  fill: "url(#g-amber)",
                },
                { t: "segment", from: [2, 3.5], to: [2, 0], dashed: true },
                { t: "rightAngle", at: [2, 0], from: [0, 0], to: [2, 3.5] },
                { t: "label", at: [4, -0.7], text: "$a$", anchor: "middle" },
                { t: "label", at: [4, 3.95], text: "$b$", anchor: "middle" },
                { t: "label", at: [1.3, 1.6], text: "$h$", anchor: "middle" },
              ],
              caption:
                "Trapezium: $A=\\frac12(a+b)h$ — $h$ is the perpendicular distance between the parallel sides.",
            },
          },
          {
            heading: "Circles",
            body: "For a circle with radius $r$ and diameter $d=2r$: circumference $C=\\pi d=2\\pi r$ and area $A=\\pi r^2$. Remember to square only the radius, not $\\pi$. If asked for an answer 'in terms of $\\pi$', leave $\\pi$ in your answer.",
            figure: {
              kind: "geometry",
              view: { x: [-5.5, 5.5], y: [-5.5, 5.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "circle", center: [0, 0], r: 3.5, fill: "url(#g-violet)" },
                { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
                { t: "segment", from: [0, 0], to: [3.5, 0] },
                { t: "label", at: [1.75, 0.5], text: "$r$", anchor: "middle" },
                { t: "segment", from: [0, 0], to: [-3.5, 0] },
                { t: "label", at: [-1.75, 0.5], text: "$r$", anchor: "middle" },
                { t: "label", at: [0, -4.3], text: "$d=2r$", anchor: "middle" },
              ],
              caption:
                "$C=2\\pi r=\\pi d$ and $A=\\pi r^2$ — square the radius only.",
            },
          },
          {
            heading: "Compound shapes",
            body: "Split a compound shape into simpler shapes, find each area, then add or subtract. A semicircle has half the area of the full circle. Include units: square units for area.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 12], y: [-1.5, 10] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [10, 0],
                    [10, 6],
                    [0, 6],
                  ],
                  fill: "url(#g-slate)",
                },
                {
                  t: "region",
                  points: [
                    [2, 6],
                    [8, 6],
                    [7.6, 7.4],
                    [6.1, 8.6],
                    [5, 9],
                    [3.9, 8.6],
                    [2.4, 7.4],
                    [2, 6],
                  ],
                  fill: "url(#g-violet)",
                },
                {
                  t: "curve",
                  points: [
                    [8, 6],
                    [7.6, 7.4],
                    [6.1, 8.6],
                    [5, 9],
                    [3.9, 8.6],
                    [2.4, 7.4],
                    [2, 6],
                  ],
                },
                { t: "segment", from: [2, 6], to: [8, 6], dashed: true },
                {
                  t: "label",
                  at: [5, 3],
                  text: "rectangle $10\\times6$",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [5, 7.8],
                  text: "semicircle, $d=6$",
                  anchor: "middle",
                },
              ],
              caption:
                "Area $=10\\times6+\\tfrac12\\pi(3)^2=60+14.1\\ldots\\approx74.1$ cm$^2$.",
            },
          },
        ],
        keyFormulas: [
          { name: "Triangle", statement: "$A=\\frac12bh$" },
          { name: "Trapezium", statement: "$A=\\frac12(a+b)h$" },
          { name: "Circle", statement: "$C=2\\pi r,\\quad A=\\pi r^2$" },
        ],
        workedExample: {
          problem:
            "A circle has radius $5$ cm. Work out its area in terms of $\\pi$.",
          solution: "$A=\\pi r^2=\\pi\\times5^2=25\\pi$ cm$^2$.",
          figure: {
            kind: "geometry",
            view: { x: [-7, 7], y: [-7, 7] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 5, fill: "url(#g-violet)" },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
              { t: "segment", from: [0, 0], to: [5, 0] },
              {
                t: "label",
                at: [2.4, 0.5],
                text: "$r=5$ cm",
                anchor: "middle",
              },
            ],
            caption: "$A=\\pi r^2=\\pi\\times5^2=25\\pi$ cm$^2$.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u3-area-circles-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A triangle has a base of $8$ cm and a perpendicular height of $5$ cm. Work out its area.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$26$ cm$^2$" },
              { id: "b", text: "$20$ cm$^2$" },
              { id: "c", text: "$40$ cm$^2$" },
              { id: "d", text: "$13$ cm$^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of a triangle",
                statement:
                  "$A=\\frac12\\times\\text{base}\\times\\text{height}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the formula.",
                working: "\\tfrac12\\times8\\times5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $20$ cm$^2$",
            commonErrors: [
              "Forgetting the half, giving $40$ cm$^2$.",
              "Adding the base and height.",
            ],
          },
        },
        {
          id: "edm8-u3-area-circles-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A trapezium has parallel sides of length $7$ cm and $11$ cm. The perpendicular distance between the parallel sides is $6$ cm. Work out the area of the trapezium.",
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 54, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of a trapezium",
                statement: "$A=\\frac12(a+b)h$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute the values.",
                working: "\\tfrac12(7+11)\\times6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the parallel sides.",
                working: "\\tfrac12\\times18\\times6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "54",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$54$ cm$^2$",
            commonErrors: [
              "Using the slanting side as the height.",
              "Forgetting to halve.",
            ],
          },
        },
        {
          id: "edm8-u3-area-circles-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A shape is made from a rectangle measuring $10$ cm by $6$ cm with a semicircle attached to one of the $6$ cm sides. The diameter of the semicircle is that $6$ cm side. Work out the total area of the shape. Give your answer correct to 1 decimal place.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Total area",
                answer: 74.1,
                tolerance: 0.1,
                unit: "cm²",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of a circle",
                statement: "$A=\\pi r^2$",
              },
              {
                kind: "principle",
                name: "Compound shapes",
                statement: "Total area is the sum of the areas of the parts.",
              },
            ],
            steps: [
              {
                reasoning: "Area of the rectangle.",
                working: "10\\times6=60",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The semicircle has radius $3$ cm, so its area is half of $\\pi r^2$.",
                working: "\\tfrac12\\times\\pi\\times3^2=14.137\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the two areas.",
                working: "60+14.137\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round to 1 decimal place.",
                working: "74.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$74.1$ cm$^2$",
            commonErrors: [
              "Using the diameter $6$ as the radius.",
              "Forgetting to halve the circle area.",
            ],
          },
        },
        {
          id: "edm8-u3-area-circles-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A circular pond has radius $3$ m. It is surrounded by a path of constant width $1$ m, so the outer edge of the path is a circle of radius $4$ m. Give answers to 1 decimal place where rounding is needed.",
          figure: {
            kind: "geometry",
            view: { x: [-6, 6], y: [-6, 6] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 3, fill: "url(#g-blue)" },
              { t: "circle", center: [0, 0], r: 4.5, dashed: true },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
              { t: "segment", from: [0, 0], to: [3, 0] },
              { t: "label", at: [1.5, 0.5], text: "$r=3$ m", anchor: "middle" },
              { t: "segment", from: [0, 0], to: [4.5, 0] },
              { t: "label", at: [3.6, 0.5], text: "$r=4$ m", anchor: "middle" },
              {
                t: "label",
                at: [0, -5.3],
                text: "pond + $1$ m path",
                anchor: "middle",
              },
            ],
            caption: "The path is the ring between the two circles.",
          },
          parts: [
            { label: "a", prompt: "Work out the area of the pond.", marks: 2 },
            { label: "b", prompt: "Work out the area of the path.", marks: 3 },
            {
              label: "c",
              prompt: "Work out the length of the outer edge of the path.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The path is to be covered with paving costing £12 per square metre. Work out the total cost to the nearest pound.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Area of pond (m²)", answer: 28.3, tolerance: 0.1 },
              { label: "(b) Area of path (m²)", answer: 22, tolerance: 0.1 },
              {
                label: "(c) Outer edge length (m)",
                answer: 25.1,
                tolerance: 0.1,
              },
              { label: "(d) Cost (£)", answer: 264, tolerance: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Circle formulae",
                statement: "$A=\\pi r^2$ and $C=2\\pi r$",
              },
              {
                kind: "principle",
                name: "Area of a ring",
                statement: "Area of outer circle minus area of inner circle.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use $A=\\pi r^2$ with $r=3$.",
                working: "\\pi\\times3^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate and round.",
                working: "28.3\\text{ m}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Area of the larger circle with $r=4$.",
                working: "\\pi\\times4^2=50.265\\ldots",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Subtract the pond area (from $9\\pi=28.274\\ldots$).",
                working: "16\\pi-9\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate: $7\\pi=21.99\\ldots$.",
                working: "22.0\\text{ m}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Circumference with $r=4$.",
                working: "2\\times\\pi\\times4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate: $8\\pi=25.13\\ldots$.",
                working: "25.1\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Multiply the unrounded area by the cost per square metre.",
                working: "7\\pi\\times12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate: $263.89\\ldots$.",
                working: "263.89\\ldots",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Round to the nearest pound.",
                working: "£264",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $28.3$ m$^2$ (b) $22.0$ m$^2$ (c) $25.1$ m (d) £264",
            commonErrors: [
              "Using the width of the path as the radius.",
              "Finding the area of a circle of radius $1$.",
              "Using the diameter in place of the radius.",
            ],
            examinerNote:
              "Accept £264 from rounded intermediate values, 22.0 × 12 = 264 (oe).",
          },
        },
        {
          id: "edm8-u3-area-circles-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows a trapezium with parallel sides $9$ cm and $5$ cm and perpendicular height $4$ cm. Work out its area.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 11], y: [-1.5, 5.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [9, 0],
                  [7, 4],
                  [2, 4],
                ],
                fill: "url(#g-amber)",
              },
              { t: "segment", from: [2, 4], to: [2, 0], dashed: true },
              { t: "rightAngle", at: [2, 0], from: [0, 0], to: [2, 4] },
              { t: "label", at: [4.5, -0.7], text: "$9$ cm", anchor: "middle" },
              { t: "label", at: [4.5, 4.5], text: "$5$ cm", anchor: "middle" },
              { t: "label", at: [1.2, 1.8], text: "$4$ cm", anchor: "middle" },
            ],
            caption: "$A=\\frac12(a+b)h$",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 28, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of a trapezium",
                statement: "$A=\\frac12(a+b)h$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add the parallel sides, halve, then multiply by the height.",
                working: "\\tfrac12(9+5)\\times4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "28\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$28$ cm$^2$",
            commonErrors: [
              "Forgetting the factor of a half, giving $56$.",
              "Using a slanted side as the height.",
            ],
          },
        },
        {
          id: "edm8-u3-area-circles-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The circle shown has radius $7$ cm. What is its circumference, in terms of $\\pi$?",
          figure: {
            kind: "geometry",
            view: { x: [-8, 8], y: [-8, 8] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 5, fill: "url(#g-violet)" },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
              { t: "segment", from: [0, 0], to: [5, 0] },
              {
                t: "label",
                at: [2.5, 0.5],
                text: "$r=7$ cm",
                anchor: "middle",
              },
            ],
            caption: "$C=2\\pi r$",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$14\\pi$ cm" },
              { id: "b", text: "$7\\pi$ cm" },
              { id: "c", text: "$49\\pi$ cm" },
              { id: "d", text: "$28\\pi$ cm" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Circumference",
                statement: "$C=2\\pi r=\\pi d$",
              },
            ],
            steps: [
              {
                reasoning: "$C=2\\pi\\times7=14\\pi$ cm.",
                working: "14\\pi",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $14\\pi$ cm",
            commonErrors: [
              "Using $\\pi r^2$ (the area formula) to get $49\\pi$.",
              "Multiplying by the diameter instead of twice the radius.",
            ],
          },
        },
      ],
    },
    {
      id: "edm8-u3-volume-surface-area",
      title: "Volume and surface area of cuboids and prisms",
      skill: "Calculate the volume and surface area of cuboids and prisms.",
      lesson: {
        sections: [
          {
            heading: "Volume",
            body: "The volume of a cuboid is length $\\times$ width $\\times$ height. For any prism, volume $=$ area of cross-section $\\times$ length. Volume is measured in cubic units, for example cm$^3$ or m$^3$. Also $1000$ cm$^3=1$ litre.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 9], y: [-1.5, 6] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [5, 0],
                    [5, 3.5],
                    [0, 3.5],
                  ],
                  fill: "url(#g-blue)",
                  dashed: true,
                },
                {
                  t: "polygon",
                  points: [
                    [5, 0],
                    [6.8, 1],
                    [6.8, 4.5],
                    [5, 3.5],
                  ],
                  fill: "url(#g-slate)",
                },
                {
                  t: "polygon",
                  points: [
                    [0, 3.5],
                    [1.8, 4.5],
                    [6.8, 4.5],
                    [5, 3.5],
                  ],
                  fill: "url(#g-green)",
                },
                { t: "segment", from: [0, 0], to: [1.8, 1] },
                { t: "segment", from: [1.8, 1], to: [1.8, 4.5] },
                { t: "segment", from: [1.8, 4.5], to: [6.8, 4.5] },
                { t: "segment", from: [6.8, 4.5], to: [6.8, 1] },
                { t: "segment", from: [6.8, 1], to: [5, 0], dashed: true },
                { t: "label", at: [2.5, -0.7], text: "$l$", anchor: "middle" },
                { t: "label", at: [-0.6, 1.7], text: "$w$", anchor: "middle" },
                { t: "label", at: [7.4, 2.8], text: "$h$", anchor: "middle" },
              ],
              caption:
                "Cuboid: $V=l\\times w\\times h$ (length × width × height).",
            },
          },
          {
            heading: "Surface area",
            body: "Surface area is the total area of all faces. For a cuboid, add the areas of the three different pairs of faces: $2(lw+lh+wh)$. For a prism, the surface area is $2\\times$ cross-section area plus the perimeter of the cross-section $\\times$ length.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Faces of a $5\\times4\\times3$ cuboid",
                  columns: [
                    "Face pair",
                    "Dimensions",
                    "Area each",
                    "Pair total",
                  ],
                  rows: [
                    [
                      "Front + back",
                      "$5\\times3$",
                      "$15$ cm$^2$",
                      "$30$ cm$^2$",
                    ],
                    [
                      "Top + bottom",
                      "$5\\times4$",
                      "$20$ cm$^2$",
                      "$40$ cm$^2$",
                    ],
                    ["Sides", "$4\\times3$", "$12$ cm$^2$", "$24$ cm$^2$"],
                    ["Total", "", "", "$94$ cm$^2$"],
                  ],
                  strongRows: [3],
                },
              ],
              caption: "Surface area $=2(lw+lh+wh)=2(20+15+12)=94$ cm$^2$.",
            },
          },
          {
            heading: "Strategy",
            body: "Sketch the solid and label every face you need. For an open-topped box, leave out the missing face. Check that your final answer has the right units: cm$^2$ for surface area, cm$^3$ for volume.",
          },
        ],
        keyFormulas: [
          { name: "Cuboid volume", statement: "$V=lwh$" },
          {
            name: "Prism volume",
            statement: "$V=\\text{cross-section area}\\times\\text{length}$",
          },
          { name: "Cuboid surface area", statement: "$2(lw+lh+wh)$" },
        ],
        workedExample: {
          problem:
            "A cuboid measures $5$ cm by $4$ cm by $3$ cm. Work out its surface area.",
          solution:
            "$2(5\\times4+5\\times3+4\\times3)=2(20+15+12)=2\\times47=94$ cm$^2$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 9], y: [-2, 6] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [5, 0],
                  [5, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
                dashed: true,
              },
              {
                t: "polygon",
                points: [
                  [5, 0],
                  [6.4, 0.8],
                  [6.4, 3.8],
                  [5, 3],
                ],
                fill: "url(#g-slate)",
              },
              {
                t: "polygon",
                points: [
                  [0, 3],
                  [1.4, 3.8],
                  [6.4, 3.8],
                  [5, 3],
                ],
                fill: "url(#g-green)",
              },
              { t: "segment", from: [0, 0], to: [1.4, 0.8] },
              { t: "segment", from: [1.4, 0.8], to: [1.4, 3.8] },
              { t: "segment", from: [1.4, 3.8], to: [6.4, 3.8] },
              { t: "segment", from: [6.4, 3.8], to: [6.4, 0.8] },
              { t: "segment", from: [6.4, 0.8], to: [5, 0], dashed: true },
              { t: "label", at: [2.5, -0.7], text: "$5$ cm", anchor: "middle" },
              { t: "label", at: [-0.6, 1.5], text: "$3$ cm", anchor: "middle" },
              { t: "label", at: [7.2, 2.3], text: "$4$ cm", anchor: "middle" },
            ],
            caption: "$2(20+15+12)=94$ cm$^2$.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u3-volume-surface-area-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A cuboid is $5$ cm long, $4$ cm wide and $3$ cm high. Work out its volume.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12$ cm$^3$" },
              { id: "b", text: "$47$ cm$^3$" },
              { id: "c", text: "$94$ cm$^3$" },
              { id: "d", text: "$60$ cm$^3$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of a cuboid",
                statement: "$V=lwh$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the three dimensions.",
                working: "5\\times4\\times3=60",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $60$ cm$^3$",
            commonErrors: [
              "Giving the surface area, $94$ cm$^2$.",
              "Adding the dimensions: $5+4+3=12$.",
            ],
          },
        },
        {
          id: "edm8-u3-volume-surface-area-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A cuboid measures $6$ cm by $4$ cm by $3$ cm. Work out its total surface area.",
          response: {
            type: "numeric",
            parts: [{ label: "Surface area", answer: 108, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Surface area of a cuboid",
                statement: "$2(lw+lh+wh)$",
              },
            ],
            steps: [
              {
                reasoning: "Find the areas of the three different faces.",
                working: "6\\times4=24,\\; 6\\times3=18,\\; 4\\times3=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Add and double, since each face has a matching opposite.",
                working: "2\\times(24+18+12)=2\\times54",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "108",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$108$ cm$^2$",
            commonErrors: [
              "Finding only three faces ($54$).",
              "Giving the volume ($72$).",
            ],
          },
        },
        {
          id: "edm8-u3-volume-surface-area-q3",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A prism has a cross-section that is a right-angled triangle with sides $6$ cm, $8$ cm and $10$ cm (the $10$ cm side is the hypotenuse). The length of the prism is $12$ cm. Work out (i) the volume and (ii) the total surface area of the prism.",
          response: {
            type: "numeric",
            parts: [
              { label: "(i) Volume (cm³)", answer: 288 },
              { label: "(ii) Surface area (cm²)", answer: 336 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of a prism",
                statement:
                  "$V=\\text{cross-section area}\\times\\text{length}$",
              },
              {
                kind: "formula",
                name: "Surface area of a prism",
                statement:
                  "$2\\times\\text{cross-section}+\\text{perimeter}\\times\\text{length}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cross-section area of the right-angled triangle, using the two shorter sides.",
                working: "\\tfrac12\\times6\\times8=24",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Volume $=24\\times12$.",
                working: "288\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Perimeter of the cross-section.",
                working: "6+8+10=24",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Rectangular faces have total area perimeter $\\times$ length; add the two triangular ends.",
                working: "24\\times12+2\\times24=288+48",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "336\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(i) $288$ cm$^3$ (ii) $336$ cm$^2$",
            commonErrors: [
              "Using the hypotenuse as the height of the triangle.",
              "Forgetting the two triangular ends.",
            ],
          },
        },
        {
          id: "edm8-u3-volume-surface-area-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A fish tank is a cuboid with an open top. Its inside dimensions are length $50$ cm, width $30$ cm and height $40$ cm. The glass is very thin, so ignore its thickness. $1000$ cm$^3=1$ litre.",
          figure: {
            kind: "geometry",
            view: { x: [-2, 15], y: [-2.5, 7] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [10, 0],
                  [10, 4],
                  [0, 4],
                ],
                fill: "url(#g-blue)",
                dashed: true,
              },
              {
                t: "polygon",
                points: [
                  [10, 0],
                  [13, 0.8],
                  [13, 4.8],
                  [10, 4],
                ],
                fill: "url(#g-slate)",
              },
              {
                t: "polygon",
                points: [
                  [0, 4],
                  [3, 4.8],
                  [13, 4.8],
                  [10, 4],
                ],
                fill: "none",
              },
              { t: "segment", from: [0, 0], to: [3, 0.8] },
              { t: "segment", from: [3, 0.8], to: [3, 4.8] },
              { t: "segment", from: [3, 4.8], to: [13, 4.8] },
              { t: "segment", from: [13, 4.8], to: [13, 0.8] },
              { t: "segment", from: [13, 0.8], to: [10, 0], dashed: true },
              { t: "label", at: [5, -0.8], text: "$50$ cm", anchor: "middle" },
              { t: "label", at: [-0.8, 2], text: "$40$ cm", anchor: "middle" },
              { t: "label", at: [14, 2.8], text: "$30$ cm", anchor: "middle" },
              { t: "label", at: [5, 4.3], text: "open top", anchor: "middle" },
            ],
            caption: "No top face — there are only 5 faces of glass.",
          },
          parts: [
            {
              label: "a",
              prompt: "Work out the volume of the tank in cm$^3$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The tank is filled with water to a depth of $32$ cm. Work out the volume of water in litres.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Work out the area of glass needed to make the tank (a base and four sides, no top).",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "A further $15$ litres of water is poured into the tank. Show that the water overflows and work out how many litres overflow.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Volume (cm³)", answer: 60000 },
              { label: "(b) Water (litres)", answer: 48 },
              { label: "(c) Glass area (cm²)", answer: 7900 },
              { label: "(d) Overflow (litres)", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of a cuboid",
                statement: "$V=lwh$",
              },
              {
                kind: "principle",
                name: "Units",
                statement: "$1000$ cm$^3=1$ litre.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Multiply the dimensions.",
                working: "50\\times30\\times40",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "60000\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Volume of water: length $\\times$ width $\\times$ depth.",
                working: "50\\times30\\times32=48000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Convert to litres.",
                working: "48000\\div1000=48",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Base area.",
                working: "50\\times30=1500",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Two long sides and two short sides.",
                working:
                  "2\\times(50\\times40)+2\\times(30\\times40)=4000+2400",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add the base.",
                working: "1500+4000+2400=7900\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Capacity of the tank in litres.",
                working: "60000\\div1000=60",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "Total water would be $48+15$.",
                working: "63>60",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The tank holds only $60$ litres, so $3$ litres overflow.",
                working: "63-60=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $60000$ cm$^3$ (b) $48$ litres (c) $7900$ cm$^2$ (d) $63>60$, so $3$ litres overflow",
            commonErrors: [
              "Including a top face in part (c).",
              "Dividing by $100$ instead of $1000$ when converting to litres.",
            ],
          },
        },
        {
          id: "edm8-u3-volume-surface-area-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "A rectangular prism (cuboid) has volume $120$ cm$^3$. Its length is $6$ cm and its width is $5$ cm. The diagram shows the front face.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 9], y: [-2, 6] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [5, 0],
                  [5, 3.5],
                  [0, 3.5],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [5, 0],
                  [6.8, 1],
                  [6.8, 4.5],
                  [5, 3.5],
                ],
                fill: "url(#g-slate)",
              },
              {
                t: "polygon",
                points: [
                  [0, 3.5],
                  [1.8, 4.5],
                  [6.8, 4.5],
                  [5, 3.5],
                ],
                fill: "url(#g-green)",
              },
              { t: "segment", from: [0, 0], to: [1.8, 1] },
              { t: "segment", from: [1.8, 1], to: [1.8, 4.5] },
              { t: "segment", from: [1.8, 4.5], to: [6.8, 4.5] },
              { t: "segment", from: [6.8, 4.5], to: [6.8, 1] },
              { t: "segment", from: [6.8, 1], to: [5, 0], dashed: true },
              { t: "label", at: [2.5, -0.7], text: "$6$ cm", anchor: "middle" },
              { t: "label", at: [-0.6, 1.7], text: "$h$", anchor: "middle" },
              { t: "label", at: [7.4, 2.8], text: "$5$ cm", anchor: "middle" },
            ],
            caption: "Volume $=6\\times5\\times h$",
          },
          parts: [
            {
              label: "a",
              prompt: "Work out the height $h$ of the cuboid.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Work out the total surface area of the cuboid.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Height (cm)", answer: 4 },
              { label: "(b) Surface area (cm²)", answer: 148 },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Cuboid volume", statement: "$V=lwh$" },
              {
                kind: "formula",
                name: "Cuboid surface area",
                statement: "$2(lw+lh+wh)$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Substitute the volume and the two known dimensions.",
                working: "120=6\\times5\\times h",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve for $h$.",
                working: "h=120\\div30=4\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply $2(lw+lh+wh)$ with $l=6,w=5,h=4$.",
                working: "2(30+24+20)=2\\times74",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "148\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $4$ cm (b) $148$ cm$^2$",
            commonErrors: [
              "Dividing $120$ by $6+5$ instead of $6\\times5$.",
              "Using the volume in place of a face area when finding the surface area.",
            ],
          },
        },
        {
          id: "edm8-u3-volume-surface-area-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The diagram shows a triangular prism. Its cross-section is a right-angled triangle with base $4$ cm and perpendicular height $3$ cm, and the length of the prism is $10$ cm. Work out its volume.",
          figure: {
            kind: "geometry",
            view: { x: [-2, 14], y: [-2, 8] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [8, 0.8],
                  [12, 0.8],
                  [8, 3.8],
                ],
                fill: "url(#g-blue)",
                dashed: true,
              },
              { t: "segment", from: [0, 0], to: [8, 0.8] },
              { t: "segment", from: [4, 0], to: [12, 0.8] },
              { t: "segment", from: [0, 3], to: [8, 3.8] },
              {
                t: "label",
                at: [4.5, -0.8],
                text: "$10$ cm",
                anchor: "middle",
              },
              { t: "label", at: [1.6, -0.5], text: "$4$ cm", anchor: "middle" },
              { t: "label", at: [-0.6, 1.6], text: "$3$ cm", anchor: "middle" },
            ],
            caption: "$V=(\\text{triangle area})\\times\\text{length}$",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 60, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Prism volume",
                statement:
                  "$V=\\text{cross-section area}\\times\\text{length}$",
              },
            ],
            steps: [
              {
                reasoning: "Area of the triangular cross-section.",
                working: "\\tfrac12\\times4\\times3=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by the length of the prism.",
                working: "6\\times10=60\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60$ cm$^3$",
            commonErrors: [
              "Using $4\\times3$ (forgetting the half) for the triangle area.",
              "Adding the cross-section and the length instead of multiplying.",
            ],
          },
        },
      ],
    },
  ],
};
