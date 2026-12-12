import type { Lesson } from "../../../types.ts";

export const lesson22: Lesson = {
  id: "apcbc-u2-lesson-2-2",
  code: "2-2",
  title: "Polar Coordinates and Curves",
  goal: "I CAN convert between polar and rectangular forms and find polar derivatives.",
  standards: ["POL-1"],
  vocabulary: [
    {
      term: "Polar coordinates",
      definition:
        "Point given by $(r, \\theta)$ — distance from origin and angle from positive $x$-axis.",
    },
    {
      term: "Conversion",
      definition:
        "$x = r\\cos\\theta$, $y = r\\sin\\theta$, $r = \\sqrt{x^2+y^2}$, $\\tan\\theta = \\frac{y}{x}$.",
    },
    {
      term: "Polar curve",
      definition:
        "Graph of $r = f(\\theta)$ — e.g., $r = 2$ is a circle, $r = 1 + \\cos\\theta$ a cardioid.",
    },
    {
      term: "Polar derivative",
      definition:
        "$\\frac{dy}{dx} = \\frac{r'\\sin\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\sin\\theta}$.",
    },
  ],
  concepts: [
    {
      id: "apcbc-u2-polar",
      title: "Polar coordinates",
      skill: "Convert representations and analyze polar curves.",
      lesson: {
        sections: [
          {
            heading: "Polar vs rectangular",
            body: "Polar $(r,\\theta)$ describes a point by distance and angle; rectangular $(x,y)$ by horizontal and vertical position. Convert with $x = r\\cos\\theta$ and $y = r\\sin\\theta$; the inverse uses $r = \\sqrt{x^2+y^2}$. A full circle is simply $r = \\text{constant}$.",
            figure: {
              kind: "geometry",
              view: { x: [-0.5, 2.5], y: [-0.5, 2.5] },
              grid: true,
              axes: true,
              elements: [
                { t: "ray", from: [0, 0], through: [1, 1.732] },
                {
                  t: "point",
                  at: [1, 1.732],
                  label: "$(1, \\sqrt{3})$",
                  labelOffset: [0.4, 0.6],
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [1, 0],
                  to: [1, 1.732],
                  label: "$\\theta = \\frac{\\pi}{3}$",
                },
                { t: "label", at: [1.4, 0.9], text: "$r = 2$", offset: [0, 0] },
                { t: "segment", from: [0, 0], to: [1, 1.732], dashed: true },
              ],
              caption:
                "Polar $(r,\\theta) = (2, \\frac{\\pi}{3})$ is rectangular $(x,y) = (1, \\sqrt{3})$.",
            },
          },
          {
            heading: "Slopes in polar",
            body: "Treat $x(\\theta) = r(\\theta)\\cos\\theta$ and $y(\\theta) = r(\\theta)\\sin\\theta$ as parametric equations in $\\theta$. Then $\\frac{dy}{dx} = \\frac{dy/d\\theta}{dx/d\\theta}$, computed with the product rule — messier than Cartesian but mechanical.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 1.5], y: [-0.5, 1.8] },
              grid: true,
              axes: true,
              elements: [
                { t: "circle", center: [1, 0], r: 1 },
                {
                  t: "point",
                  at: [1, 1],
                  label: "$\\theta = \\frac{\\pi}{4}$",
                  labelOffset: [0.4, 0.5],
                },
                { t: "segment", from: [-0.2, 1], to: [2.2, 1] },
                {
                  t: "point",
                  at: [0, 0],
                  label: "origin",
                  labelOffset: [0, -0.5],
                },
              ],
              caption:
                "The curve $r = 2\\cos\\theta$ is the circle $(x-1)^2 + y^2 = 1$; at $\\theta = \\frac{\\pi}{4}$ the tangent is horizontal.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Conversion",
            statement: "$x = r\\cos\\theta$, $y = r\\sin\\theta$",
          },
          {
            name: "Polar slope",
            statement:
              "$\\frac{dy}{dx} = \\frac{r'\\sin\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\sin\\theta}$",
          },
        ],
        workedExample: {
          problem:
            "Convert the polar point $(2, \\frac{\\pi}{3})$ to rectangular.",
          solution:
            "$x = 2\\cos\\frac{\\pi}{3} = 2 \\cdot \\frac{1}{2} = 1$; $y = 2\\sin\\frac{\\pi}{3} = 2 \\cdot \\frac{\\sqrt{3}}{2} = \\sqrt{3}$. Point: $(1, \\sqrt{3})$.",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 2.5], y: [-0.5, 2.5] },
            grid: true,
            axes: true,
            elements: [
              { t: "ray", from: [0, 0], through: [1, 1.732] },
              {
                t: "point",
                at: [1, 1.732],
                label: "$(x,y)$",
                labelOffset: [0.4, 0.6],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [1, 0],
                to: [1, 1.732],
                label: "$\\theta$",
              },
              { t: "segment", from: [0, 0], to: [1, 1.732], dashed: true },
            ],
          },
        },
      },
      questions: [
        {
          id: "apcbc-u2-polar-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The polar point $(3, 0)$ in rectangular coordinates is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$(0, 3)$",
              },
              {
                id: "b",
                text: "$(3, 0)$",
              },
              {
                id: "c",
                text: "$(3, 3)$",
              },
              {
                id: "d",
                text: "$(0, 0)$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Conversion",
                statement: "$x = 3\\cos 0 = 3$, $y = 3\\sin 0 = 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$(3,0)$ — on the positive $x$-axis at distance $3$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$(3, 0)$",
            commonErrors: ["Swapping $r$ and $\\theta$ roles."],
          },
        },
        {
          id: "apcbc-u2-polar-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The curve $r = 2$ is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a line",
              },
              {
                id: "b",
                text: "a circle of radius $2$",
              },
              {
                id: "c",
                text: "a cardioid",
              },
              {
                id: "d",
                text: "a spiral",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Polar curves",
                statement: "Constant $r$ means constant distance from origin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Every point is distance $2$ from the origin — a circle of radius $2$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Circle radius $2$",
            commonErrors: ["Thinking $r$ is like $y$ in Cartesian."],
          },
        },
        {
          id: "apcbc-u2-polar-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert rectangular point $(0, 4)$ to polar $(r, \\theta)$. Enter $r$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$r$",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Conversion",
                statement: "$r = \\sqrt{0^2 + 4^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "$r = 4$ (and $\\theta = \\frac{\\pi}{2}$).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$r = 4$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Forgetting $r$ is always non-negative distance."],
          },
        },
        {
          id: "apcbc-u2-polar-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For the circle $r = 2\\cos\\theta$, find $\\frac{dy}{dx}$ at $\\theta = \\frac{\\pi}{4}$.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Polar slope",
                statement: "$r = 2\\cos\\theta$, $r' = -2\\sin\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{r'\\sin\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\sin\\theta}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At $\\theta = \\frac{\\pi}{4}$: numerator $= -2(\\frac{\\sqrt2}{2})(\\frac{\\sqrt2}{2}) + 2(\\frac{\\sqrt2}{2})(\\frac{\\sqrt2}{2}) = 0$; denominator $= -2(\\frac{\\sqrt2}{2})(\\frac{\\sqrt2}{2}) - 2(\\frac{\\sqrt2}{2})(\\frac{\\sqrt2}{2}) = -2$. So $\\frac{dy}{dx} = \\frac{0}{-2} = 0$ — horizontal tangent at the top of the circle.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Slope $0$ with correct substitution.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$0$ (horizontal tangent)",
            commonErrors: [
              "Arithmetic slips with $\\frac{\\sqrt2}{2}$ values.",
            ],
          },
        },
        {
          id: "apcbc-u2-polar-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The figure shows a point at distance $r = 4$ and angle $\\theta = \\frac{\\pi}{6}$ from the positive $x$-axis. What are its rectangular coordinates?",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 4.5], y: [-0.5, 2.5] },
            grid: true,
            axes: true,
            elements: [
              { t: "ray", from: [0, 0], through: [3.464, 2] },
              {
                t: "point",
                at: [3.464, 2],
                label: "?",
                labelOffset: [0.4, 0.5],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [1, 0],
                to: [0.866, 0.5],
                label: "$\\theta=\\frac{\\pi}{6}$",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [3.464, 2],
                dashed: true,
                label: "$r=4$",
                labelOffset: [0.6, 0.6],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(2, 2\\sqrt{3})$" },
              { id: "b", text: "$(2\\sqrt{3}, 2)$" },
              { id: "c", text: "$(4, \\frac{\\pi}{6})$" },
              {
                id: "d",
                text: "$(\\frac{4\\sqrt3}{2}, \\frac{4}{2})$ — same as $(b)$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Conversion",
                statement:
                  "$x = r\\cos\\theta = 4 \\cdot \\frac{\\sqrt3}{2} = 2\\sqrt3$; $y = r\\sin\\theta = 4 \\cdot \\frac12 = 2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The point in the figure is $(2\\sqrt3, 2) \\approx (3.46, 2)$ — matching the marked position.",
                working: "x = 2\\sqrt3,\\ y = 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** $(2\\sqrt{3}, 2)$",
            commonErrors: [
              "Swapping $x$ and $y$ — $\\cos\\theta$ multiplies into $x$, not $y$.",
            ],
          },
        },
        {
          id: "apcbc-u2-polar-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The figure shows a closed polar curve symmetric about the $x$-axis with a cusp at the origin and maximum $r$-value $2$. Which equation produces it?",
          figure: {
            kind: "geometry",
            view: { x: [-2.5, 2.5], y: [-2.5, 2.5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "curve",
                points: [
                  [2, 0],
                  [1.616, 0.933],
                  [0.75, 1.299],
                  [0, 1],
                  [-0.25, 0.433],
                  [-0.116, 0.067],
                  [0, 0],
                  [0.116, -0.067],
                  [0.25, -0.433],
                  [0, -1],
                  [0.75, -1.299],
                  [1.616, -0.933],
                  [2, 0],
                ],
                smooth: true,
              },
              { t: "point", at: [0, 0], label: "cusp", labelOffset: [0, -0.5] },
              {
                t: "point",
                at: [2, 0],
                label: "$r_{\\max}=2$",
                labelOffset: [0, 0.5],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$r = 2$ (circle)" },
              { id: "b", text: "$r = \\cos\\theta$" },
              { id: "c", text: "$r = 1 + \\cos\\theta$ (cardioid)" },
              { id: "d", text: "$r = \\theta$ (spiral)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Polar curves",
                statement:
                  "$r = 1 + \\cos\\theta$ ranges from $0$ (cusp at origin) to $2$ at $\\theta = 0$ — a cardioid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The figure shows $r$ varying between $0$ and $2$ with a cusp at the origin — the signature of the cardioid $r = 1 + \\cos\\theta$, not a constant-radius circle or spiral.",
                working: "cardioid",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** $r = 1 + \\cos\\theta$",
            commonErrors: [
              "Confusing the cardioid with the smaller limaçon $r = \\cos\\theta$ (which has $r_{\\max} = 1$).",
            ],
          },
        },
      ],
    },
  ],
};
