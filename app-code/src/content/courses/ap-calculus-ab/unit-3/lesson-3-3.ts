import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "apcab-u3-lesson-3-3",
  code: "3-3",
  title: "Introduction to Integration",
  goal: "I CAN interpret the definite integral as accumulation and apply the Fundamental Theorem.",
  standards: ["INT-1"],
  vocabulary: [
    {
      term: "Antiderivative",
      definition:
        "A function $F$ with $F' = f$; the general antiderivative is $F + C$.",
    },
    {
      term: "Definite integral",
      definition:
        "$\\int_a^b f(x)\\,dx$ — signed area under $f$ from $a$ to $b$.",
    },
    {
      term: "Riemann sum",
      definition:
        "Approximation of area by rectangles; the integral is the limit as widths shrink.",
    },
    {
      term: "Fundamental Theorem of Calculus",
      definition: "$\\int_a^b f(x)\\,dx = F(b) - F(a)$ where $F' = f$.",
    },
    {
      term: "Accumulation",
      definition: "The integral sums up a rate of change to give total change.",
    },
  ],
  concepts: [
    {
      id: "apcab-u3-integral-intro",
      title: "Integrals as accumulation",
      skill: "Connect the definite integral to area and net change.",
      lesson: {
        sections: [
          {
            heading: "From derivative to integral",
            body: "Integration reverses differentiation. The definite integral $\\int_a^b f(x)\\,dx$ measures the net signed area between $f$ and the $x$-axis — positive where $f > 0$, negative where $f < 0$. It also answers 'total change': if $v(t)$ is velocity, $\\int_a^b v(t)\\,dt$ is displacement.",
            figure: {
              kind: "geometry",
              view: { x: [-0.5, 4.5], y: [-1, 6] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "curve",
                  points: [
                    [0, 0],
                    [0.5, 0.25],
                    [1, 1],
                    [1.5, 2.25],
                    [2, 4],
                    [2.5, 6.25],
                    [3, 9],
                    [3.5, 12.25],
                    [4, 16],
                  ],
                },
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1],
                  ],
                },
                {
                  t: "polygon",
                  points: [
                    [1, 0],
                    [2, 0],
                    [2, 4],
                    [1, 4],
                  ],
                },
                {
                  t: "polygon",
                  points: [
                    [2, 0],
                    [3, 0],
                    [3, 9],
                    [2, 9],
                  ],
                },
                {
                  t: "polygon",
                  points: [
                    [3, 0],
                    [4, 0],
                    [4, 16],
                    [3, 16],
                  ],
                },
              ],
              caption:
                "Right-endpoint rectangles approximating $\\int_0^4 x^2\\,dx$; the integral is the limit as widths shrink.",
            },
          },
          {
            heading: "Fundamental Theorem",
            body: "Part 1: $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$. Part 2: $\\int_a^b f(x)\\,dx = F(b) - F(a)$ for any antiderivative $F$. This turns area problems into antidifferentiation — the computational heart of integral calculus.",
          },
        ],
        keyFormulas: [
          {
            name: "FTC Part 2",
            statement: "$\\int_a^b f(x)\\,dx = F(b) - F(a)$",
          },
          {
            name: "FTC Part 1",
            statement: "$\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$",
          },
        ],
        workedExample: {
          problem: "Evaluate $\\int_0^2 3x^2\\,dx$.",
          solution:
            "An antiderivative of $3x^2$ is $x^3$. So $\\int_0^2 3x^2\\,dx = 2^3 - 0^3 = 8$ — the net area under $y = 3x^2$ from $0$ to $2$.",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 2.5], y: [-1, 13] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "curve",
                points: [
                  [0, 0],
                  [0.5, 0.75],
                  [1, 3],
                  [1.5, 6.75],
                  [2, 12],
                ],
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [0.5, 0],
                  [0.5, 0.75],
                  [0, 0.75],
                ],
              },
              {
                t: "polygon",
                points: [
                  [0.5, 0],
                  [1, 0],
                  [1, 3],
                  [0.5, 3],
                ],
              },
              {
                t: "polygon",
                points: [
                  [1, 0],
                  [1.5, 0],
                  [1.5, 6.75],
                  [1, 6.75],
                ],
              },
              {
                t: "polygon",
                points: [
                  [1.5, 0],
                  [2, 0],
                  [2, 12],
                  [1.5, 12],
                ],
              },
              {
                t: "label",
                at: [1, -0.6],
                text: "$\\int_0^2 3x^2\\,dx = 8$",
                offset: [0, 0],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "apcab-u3-integral-intro-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\int_a^b f(x)\\,dx$ represents ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the slope of $f$",
              },
              {
                id: "b",
                text: "the net signed area under $f$ from $a$ to $b$",
              },
              {
                id: "c",
                text: "$f(b) - f(a)$ always",
              },
              {
                id: "d",
                text: "the maximum of $f$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Definite integral",
                statement: "Accumulated signed area / net change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The integral sums $f$ over $[a,b]$ — area above the axis minus area below.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(b)",
            commonErrors: [
              "Confusing the integral with a derivative or endpoint difference.",
            ],
          },
        },
        {
          id: "apcab-u3-integral-intro-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is $\\frac{d}{dx}\\int_3^x (t^2 + 1)\\,dt$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$x^2 + 1$",
              },
              {
                id: "b",
                text: "$\\frac{x^3}{3} + x$",
              },
              {
                id: "c",
                text: "$x^2$",
              },
              {
                id: "d",
                text: "$2x$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "FTC Part 1",
                statement:
                  "Derivative of integral with variable upper limit is the integrand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{d}{dx}\\int_3^x f(t)\\,dt = f(x) = x^2 + 1$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$x^2 + 1$",
            commonErrors: [
              "Differentiating the antiderivative instead of reading off the integrand.",
            ],
          },
        },
        {
          id: "apcab-u3-integral-intro-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Evaluate $\\int_1^3 (2x + 1)\\,dx$. Enter the value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Integral",
                answer: 14,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "FTC Part 2",
                statement: "Antiderivative $x^2 + x$; evaluate $F(3) - F(1)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Antiderivative is $x^2 + x$; $F(3) = 12$ and $F(1) = 2$, so $12 - 2 = 10$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Value $10$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$10$",
            commonErrors: ["Arithmetic error in $F(b) - F(a)$."],
          },
        },
        {
          id: "apcab-u3-integral-intro-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A particle moves with velocity $v(t) = 6t$ m/s for $0 \\le t \\le 4$. (a) Write the integral for displacement. (b) Evaluate it. (c) Interpret the result.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Integral as accumulation",
                statement: "Displacement = $\\int v\\,dt$.",
              },
            ],
            steps: [
              {
                reasoning: "(a) Displacement $= \\int_0^4 6t\\,dt$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) Antiderivative $3t^2$; $3(16) - 0 = 48$ m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) The particle travels $48$ meters in $4$ seconds; since $v \\ge 0$ throughout, distance equals displacement.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$48$ m",
            commonErrors: ["Using $v^2$ or forgetting units."],
          },
        },
        {
          id: "apcab-u3-integral-intro-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The figure shows left-endpoint rectangles under $y = x$ on $[0, 4]$ with width $1$. What is the value of this left Riemann sum?",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 4.5], y: [-0.5, 4.5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [4, 4],
                ],
              },
              {
                t: "polygon",
                points: [
                  [1, 0],
                  [2, 0],
                  [2, 1],
                  [1, 1],
                ],
              },
              {
                t: "polygon",
                points: [
                  [2, 0],
                  [3, 0],
                  [3, 2],
                  [2, 2],
                ],
              },
              {
                t: "polygon",
                points: [
                  [3, 0],
                  [4, 0],
                  [4, 3],
                  [3, 3],
                ],
              },
              { t: "label", at: [0.5, 0.4], text: "h$=0$", offset: [0, 0] },
              { t: "label", at: [1.5, 0.5], text: "$1$", offset: [0, 0] },
              { t: "label", at: [2.5, 1], text: "$2$", offset: [0, 0] },
              { t: "label", at: [3.5, 1.5], text: "$3$", offset: [0, 0] },
            ],
            caption:
              "Heights are $f(0)=0$, $f(1)=1$, $f(2)=2$, $f(3)=3$ at the left endpoints.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Riemann sum", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Left Riemann sum",
                statement:
                  "$\\sum f(x_i^*) \\Delta x$ with left endpoints $0,1,2,3$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sum $= 1\\cdot(0 + 1 + 2 + 3) = 6$ — an underestimate since $y=x$ is increasing.",
                working: "0+1+2+3=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Riemann sum value: $6$ (the exact integral $\\int_0^4 x\\,dx = 8$).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: [
              "Using right endpoints ($1+2+3+4=10$) instead of left endpoints.",
            ],
          },
        },
        {
          id: "apcab-u3-integral-intro-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The graph shows $f(x) = x - 2$ on $[0, 4]$, crossing the $x$-axis at $x = 2$. What is $\\int_0^4 (x - 2)\\,dx$?",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 4.5], y: [-2.5, 2.5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "line",
                through: [
                  [0, -2],
                  [4, 2],
                ],
              },
              {
                t: "polygon",
                points: [
                  [2, 0],
                  [4, 0],
                  [4, 2],
                ],
                dashed: true,
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [2, 0],
                  [2, -2],
                  [0, -2],
                ],
                dashed: true,
              },
              {
                t: "point",
                at: [2, 0],
                label: "$(2,0)$",
                labelOffset: [0.5, -0.8],
              },
              {
                t: "label",
                at: [3.3, 0.9],
                text: "above: $+2$",
                offset: [0, 0],
              },
              { t: "label", at: [1, -1], text: "below: $-2$", offset: [0, 0] },
            ],
            caption:
              "Signed area: the part above the axis counts positive, the part below counts negative.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4$" },
              { id: "b", text: "$0$" },
              { id: "c", text: "$-4$" },
              { id: "d", text: "$8$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Signed area",
                statement:
                  "Area above the $x$-axis is positive; area below is negative.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The two triangles are congruent: area above $= \\frac12\\cdot2\\cdot2 = 2$ and area below $= -2$, so the net integral is $2 + (-2) = 0$.",
                working: "2 - 2 = 0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** $0$",
            commonErrors: [
              "Adding the absolute areas to get $4$ — the lower region counts negatively.",
            ],
          },
        },
      ],
    },
  ],
};
