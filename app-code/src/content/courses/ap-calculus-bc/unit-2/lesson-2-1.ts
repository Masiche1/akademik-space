import type { Lesson } from "../../../types.ts";

export const lesson21: Lesson = {
  id: "apcbc-u2-lesson-2-1",
  code: "2-1",
  title: "Parametric Equations and Motion",
  goal: "I CAN eliminate the parameter, find derivatives, and analyze parametric motion.",
  standards: ["PAR-1"],
  vocabulary: [
    {
      term: "Parametric equations",
      definition:
        "$x = x(t)$, $y = y(t)$ — both coordinates functions of a parameter $t$.",
    },
    {
      term: "Eliminating the parameter",
      definition:
        "Solve one equation for $t$ and substitute into the other to get $y(x)$.",
    },
    {
      term: "Parametric derivative",
      definition:
        "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$ — the chain rule in parametric form.",
    },
    {
      term: "Speed",
      definition:
        "$\\sqrt{(dx/dt)^2 + (dy/dt)^2}$ — magnitude of the velocity vector.",
    },
    {
      term: "Particle motion",
      definition:
        "Position $(x(t), y(t))$ traces a path; velocity is $(x'(t), y'(t))$.",
    },
  ],
  concepts: [
    {
      id: "apcbc-u2-parametric",
      title: "Parametric equations",
      skill:
        "Convert between parametric and Cartesian forms and compute motion quantities.",
      lesson: {
        sections: [
          {
            heading: "Eliminating $t$",
            body: "From $x = t^2$ and $y = t^3$, solve $t = \\sqrt{x}$ (for $t \\ge 0$) and substitute: $y = x^{3/2}$. Not every parametrization eliminates cleanly — try solving the simpler equation for $t$.",
            figure: {
              kind: "geometry",
              view: { x: [-0.5, 2.5], y: [-2, 2] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "curve",
                  points: [
                    [2.25, -1.875],
                    [1, 0],
                    [0.25, 0.375],
                    [0, 0],
                    [0.25, -0.375],
                    [1, 0],
                    [2.25, 1.875],
                  ],
                  smooth: true,
                },
                {
                  t: "point",
                  at: [1, 0],
                  label: "$t=-1$ and $t=1$ meet",
                  labelOffset: [0, -0.6],
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "$t=0$",
                  labelOffset: [0.5, 0.5],
                },
              ],
              caption:
                "The path $x = t^2$, $y = t^3 - t$ retraces — different $t$ values can give the same point.",
            },
          },
          {
            heading: "Derivatives and motion",
            body: "$\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$ gives the slope of the path. Speed is $\\sqrt{x'(t)^2 + y'(t)^2}$, and acceleration is $(x''(t), y''(t))$. For $x = \\cos t$, $y = \\sin t$ (the unit circle), $\\frac{dy}{dx} = \\frac{\\cos t}{-\\sin t} = -\\cot t$.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 1.5], y: [-1.5, 1.5] },
              grid: true,
              axes: true,
              elements: [
                { t: "circle", center: [0, 0], r: 1 },
                {
                  t: "point",
                  at: [0.707, 0.707],
                  label: "$t = \\frac{\\pi}{4}$",
                  labelOffset: [0.4, 0.5],
                },
                { t: "segment", from: [0.25, 1.17], to: [1.17, 0.25] },
                {
                  t: "label",
                  at: [0, -1.2],
                  text: "tangent slope $= -\\cot t$",
                  offset: [0, 0],
                },
              ],
              caption:
                "On the unit circle the tangent at $t=\\frac{\\pi}{4}$ has slope $-\\cot\\frac{\\pi}{4} = -1$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Parametric derivative",
            statement: "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$",
          },
          {
            name: "Speed",
            statement:
              "$v = \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}$",
          },
        ],
        workedExample: {
          problem:
            "For $x = t^2$, $y = t^3 - t$, find $\\frac{dy}{dx}$ at $t = 1$.",
          solution:
            "$\\frac{dx}{dt} = 2t$, $\\frac{dy}{dt} = 3t^2 - 1$. At $t=1$: $\\frac{dy}{dx} = \\frac{3 - 1}{2} = 1$.",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 2.5], y: [-2, 2] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "curve",
                points: [
                  [2.25, -1.875],
                  [1, 0],
                  [0.25, 0.375],
                  [0, 0],
                  [0.25, -0.375],
                  [1, 0],
                  [2.25, 1.875],
                ],
                smooth: true,
              },
              {
                t: "point",
                at: [1, 0],
                label: "$(1,0)$ at $t=1$",
                labelOffset: [0, -0.7],
              },
              { t: "segment", from: [0.3, -0.7], to: [1.7, 0.7] },
            ],
          },
        },
      },
      questions: [
        {
          id: "apcbc-u2-parametric-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $x = t$, $y = t^2$, eliminating $t$ gives ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$y = x$",
              },
              {
                id: "b",
                text: "$y = x^2$",
              },
              {
                id: "c",
                text: "$y = x^3$",
              },
              {
                id: "d",
                text: "$x = y^2$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Substitute",
                statement: "$t = x$, so $y = x^2$.",
              },
            ],
            steps: [
              {
                reasoning: "Direct substitution since $x = t$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$y = x^2$",
            commonErrors: ["Squaring the wrong variable or keeping $t$."],
          },
        },
        {
          id: "apcbc-u2-parametric-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $x = \\cos t$, $y = \\sin t$, what is $\\frac{dy}{dx}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\tan t$",
              },
              {
                id: "b",
                text: "$-\\cot t$",
              },
              {
                id: "c",
                text: "$-\\tan t$",
              },
              {
                id: "d",
                text: "$\\cot t$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Parametric derivative",
                statement: "$\\frac{\\cos t}{-\\sin t} = -\\cot t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy/dt}{dx/dt} = \\frac{\\cos t}{-\\sin t} = -\\cot t$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$-\\cot t$",
            commonErrors: [
              "Sign error from $\\frac{d}{dt}\\cos t = -\\sin t$.",
            ],
          },
        },
        {
          id: "apcbc-u2-parametric-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "A particle has $x(t) = t^2$, $y(t) = 2t$. Find its speed at $t = 3$. Enter the value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Speed",
                answer: 6.325,
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Speed formula",
                statement: "$x'=2t$, $y'=2$; $v = \\sqrt{(2t)^2 + 4}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At $t=3$: $v = \\sqrt{36 + 4} = \\sqrt{40} \\approx 6.32$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed $\\approx 6.32$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$6.32$",
            commonErrors: [
              "Adding components instead of using the Pythagorean form.",
            ],
          },
        },
        {
          id: "apcbc-u2-parametric-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For the curve $x = e^t \\cos t$, $y = e^t \\sin t$ (a spiral), find $\\frac{dy}{dx}$ in terms of $t$.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Parametric derivative",
                statement: "Compute $x'(t)$ and $y'(t)$ via product rule.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x' = e^t(\\cos t - \\sin t)$, $y' = e^t(\\sin t + \\cos t)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{\\sin t + \\cos t}{\\cos t - \\sin t}$ — the $e^t$ factors cancel.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct simplified expression.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\frac{\\sin t + \\cos t}{\\cos t - \\sin t}$",
            commonErrors: ["Not canceling the common $e^t$ factor."],
          },
        },
        {
          id: "apcbc-u2-parametric-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The figure shows the path traced by $x = \\cos t$, $y = \\sin t$ with a tangent drawn at $t = \\frac{\\pi}{4}$. What is $\\frac{dy}{dx}$ at that point?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 1.5], y: [-1.5, 1.5] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [0, 0], r: 1 },
              {
                t: "point",
                at: [0.707, 0.707],
                label: "$t=\\frac{\\pi}{4}$",
                labelOffset: [0.4, 0.5],
              },
              { t: "segment", from: [0.2, 1.2], to: [1.2, 0.2] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-1$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$0$" },
              { id: "d", text: "undefined" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Parametric derivative",
                statement:
                  "$\\frac{dy}{dx} = \\frac{\\cos t}{-\\sin t} = -\\cot t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At $t = \\frac{\\pi}{4}$: $\\frac{dy}{dx} = -\\cot\\frac{\\pi}{4} = -1$, matching the tangent drawn with slope $-1$ in the figure.",
                working: "-\\cot(\\pi/4) = -1",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $-1$",
            commonErrors: ["Dropping the minus sign from $x'(t) = -\\sin t$."],
          },
        },
        {
          id: "apcbc-u2-parametric-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A particle travels along the parabolic path shown ($x = t$, $y = t^2 - 1$). At which point is $\\frac{dy}{dx} = 0$?",
          figure: {
            kind: "geometry",
            view: { x: [-2, 2], y: [-1.5, 3] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "curve",
                points: [
                  [-1.7, 1.89],
                  [-1.2, 0.44],
                  [-0.7, -0.51],
                  [-0.3, -0.91],
                  [0, -1],
                  [0.3, -0.91],
                  [0.7, -0.51],
                  [1.2, 0.44],
                  [1.7, 1.89],
                ],
                smooth: true,
              },
              {
                t: "point",
                at: [0, -1],
                label: "vertex",
                labelOffset: [0.5, -0.6],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(0, -1)$" },
              { id: "b", text: "$(1, 0)$" },
              { id: "c", text: "$(0, 0)$" },
              { id: "d", text: "$(2, 3)$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Parametric derivative",
                statement:
                  "$\\frac{dy}{dx} = \\frac{2t}{1} = 2t = 0 \\Rightarrow t = 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{2t}{1} = 0$ when $t = 0$, giving the point $(x(0), y(0)) = (0, -1)$ — the vertex where the tangent is horizontal, as shown.",
                working: "t = 0 \\Rightarrow (0,-1)",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $(0, -1)$",
            commonErrors: [
              "Setting $y'(t) = 0$ but forgetting to find the corresponding $x(t)$ and $y(t)$.",
            ],
          },
        },
      ],
    },
  ],
};
