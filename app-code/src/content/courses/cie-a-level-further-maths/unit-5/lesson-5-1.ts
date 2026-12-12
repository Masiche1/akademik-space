import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson51: Lesson = {
  id: "cialfm-u5-lesson-5-1",
  code: "5-1",
  title: "Parametric and implicit differentiation",
  goal: "I CAN differentiate parametric and implicit curves.",
  standards: ["9231 P1: further calculus"],
  vocabulary: [
    {
      term: "Parametric equations",
      definition: "$x = f(t)$, $y = g(t)$ defining a curve via parameter $t$.",
    },
    {
      term: "Implicit curve",
      definition: "Curve defined by $F(x,y) = 0$ rather than $y = f(x)$.",
    },
    {
      term: "dy/dx",
      definition:
        "$\\frac{dy/dt}{dx/dt}$ for parametric; $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$ for implicit.",
    },
    {
      term: "Tangent",
      definition: "Line touching curve at a point; gradient = $dy/dx$.",
    },
  ],
  concepts: [
    {
      id: "cialfm-u5-s1-parametric",
      title: "Parametric differentiation",
      skill: "Find $\\frac{dy}{dx}$ for parametric curves.",
      lesson: {
        sections: [
          {
            heading: "Method",
            body: "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$. Differentiate both with respect to $t$, then divide.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Parametric differentiation recipe",
                  columns: ["Quantity", "Formula"],
                  rows: [
                    ["$\\frac{dy}{dx}$", "$\\frac{dy/dt}{dx/dt}$"],
                    [
                      "$\\frac{d^2y}{dx^2}$",
                      "$\\frac{1}{dx/dt}\\cdot\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)$",
                    ],
                    ["Point at $t=t_0$", "$(x(t_0),\\,y(t_0))$"],
                  ],
                },
              ],
              caption:
                "Always check $dx/dt \\neq 0$ — a zero denominator means a vertical tangent or singular point.",
            },
          },
          {
            heading: "Second derivative",
            body: "$\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\div \\frac{dx}{dt}$.",
          },
        ],
        keyFormulas: [
          {
            name: "Parametric dy/dx",
            statement: "$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$",
          },
        ],
        workedExample: {
          problem: "For $x=t^2$, $y=t^3$, find $\\frac{dy}{dx}$.",
          solution: "$\\frac{dy}{dx} = \\frac{3t^2}{2t} = \\frac{3t}{2}$.",
          figure: graphFigure({
            x: [-0.6, 2.8],
            y: [-3.6, 3.6],
            series: [
              {
                kind: "points",
                points: [
                  [2.25, -3.375],
                  [1, -1],
                  [0.25, -0.125],
                  [0, 0],
                  [0.25, 0.125],
                  [1, 1],
                  [2.25, 3.375],
                ],
                label: "$x=t^2,\\ y=t^3$ (i.e. $y^2=x^3$)",
              },
            ],
            points: [
              {
                at: [1, 1],
                label: "$(1,1)$ at $t=1$",
                labelOffset: [0.5, 0.5],
              },
            ],
            caption: "The parametric curve $y^2=x^3$ has a cusp at the origin.",
          }),
        },
      },
      questions: [
        {
          id: "cialfm-u5-s1-pa-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For parametric $x=f(t), y=g(t)$, $\\frac{dy}{dx}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{dx}{dy}$" },
              { id: "b", text: "$\\frac{dy/dt}{dx/dt}$" },
              { id: "c", text: "$\\frac{dy}{dt}$" },
              { id: "d", text: "$\\frac{dx/dt}{dy/dt}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Parametric", statement: "Chain rule." },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{dy/dt}{dx/dt}$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "For $x=t$, $y=t^2$, find $\\frac{dy}{dx}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Parametric",
                statement: "Apply formula.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{2t}{1} = 2t$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$2t$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "For $x=t^2+1$, $y=t^3$, find $\\frac{dy}{dx}$ at $t=1$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluate",
                statement: "Differentiate then substitute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{3t^2}{2t} = \\frac{3t}{2}$; at $t=1$: $1.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 1.5.", marks: 1, markCode: "M" },
              {
                reasoning: "Check $dx/dt = 2t \\neq 0$ at $t=1$. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1.5",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "For $x=e^t$, $y=e^{-t}$, find $\\frac{dy}{dx}$ and simplify.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Exponential parametric",
                statement: "Apply formula.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{-e^{-t}}{e^t} = -e^{-2t}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Simplify: $-e^{-2t}$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              {
                reasoning: "Could also write $-\\frac{1}{x^2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-e^{-2t}$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $x=t^3$, $y=t^2$, $\\frac{dy}{dx}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2t}{3}$" },
              { id: "b", text: "$6t$" },
              { id: "c", text: "$\\frac{2}{3t}$" },
              { id: "d", text: "$\\frac{3t}{2}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Parametric", statement: "Chain rule." },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{2t}{3t^2} = \\frac{2}{3t}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{2}{3t}$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "For $x=2t+1$, $y=t^2-3t$, find $\\frac{dy}{dx}$ at $t=2$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluate",
                statement: "Differentiate then substitute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{2t-3}{2}$; at $t=2$: $\\frac{1}{2} = 0.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 0.5.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.5",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "For $x=\cos t$, $y=\sin t$, find $\\frac{dy}{dx}$ in terms of $t$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Parametric trig",
                statement: "Apply formula.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dt}=\cos t$, $\\frac{dx}{dt}=-\sin t$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{\cos t}{-\sin t} = -\cot t$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-\cot t$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For a parametric curve, $\\frac{d^2y}{dx^2}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{d^2y/dt^2}{d^2x/dt^2}$" },
              { id: "b", text: "$\\frac{dy/dt}{dx/dt}$" },
              {
                id: "c",
                text: "$\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)$ only",
              },
              {
                id: "d",
                text: "$\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)\\Big/\\frac{dx}{dt}$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Second derivative",
                statement: "Divide by $dx/dt$ again.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate $dy/dx$ w.r.t. $t$, then divide by $dx/dt$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Option a",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "For $x=e^t$, $y=te^t$, find $\\frac{dy}{dx}$ at $t=0$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluate",
                statement: "Product rule then substitute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dt} = e^t + te^t = e^t(1+t)$, $\\frac{dx}{dt}=e^t$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = 1+t$; at $t=0$: $1$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 1.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $x=t^2-2t$, $y=t^3-3t^2$, find the values of $t$ at which $\\frac{dy}{dx}=0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Parametric",
                statement: "Set $dy/dt=0$ where $dx/dt\\neq0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{3t^2-6t}{2t-2} = \\frac{3t(t-2)}{2(t-1)}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Numerator zero: $t=0$ or $t=2$; denominator zero at $t=1$ excluded.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At $t=0$: $dx/dt=-2\\neq0$ ✓; at $t=2$: $dx/dt=2\\neq0$ ✓.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $t=0$ and $t=2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$t=0,\\ t=2$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $x=t^2+1$, $y=t^3-2t$, $\\frac{dy}{dx}$ at $t=1$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-0.5$" },
              { id: "b", text: "$0.5$" },
              { id: "c", text: "$1$" },
              { id: "d", text: "$1.5$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluate",
                statement: "Differentiate then substitute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=\\frac{3t^2-2}{2t}$; at $t=1$: $\\frac{1}{2}=0.5$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.5$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q12",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "For $x=t^2$, $y=t^3$, find $\\frac{dy}{dx}$ at $t=2$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluate",
                statement: "Differentiate then substitute.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{3t}{2}$; at $t=2$: $3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 3.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $x=t^2$, $y=t^3$, find the equation of the tangent at $t=1$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent",
                statement: "Gradient $dy/dx$, point $(x,y)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Point: $(1,1)$; $\\frac{dy}{dx}=\\frac{3t}{2}=1.5$ at $t=1$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$y-1 = 1.5(x-1)$.", marks: 1, markCode: "M" },
              { reasoning: "$y = 1.5x - 0.5$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y = 1.5x - 0.5$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $x=3t$, $y=2t^2$, $\\frac{dy}{dx}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{4t}{3}$" },
              { id: "b", text: "$\\frac{4t}{9}$" },
              { id: "c", text: "$4t$" },
              { id: "d", text: "$\\frac{3}{4t}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Parametric", statement: "Chain rule." },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{4t}{3}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{4t}{3}$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For $x=e^{2t}$, $y=e^t$, find $\\frac{dy}{dx}$ at $t=0$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluate",
                statement: "Exponential parametric.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{e^t}{2e^{2t}} = \\frac{1}{2e^t}$; at $t=0$: $0.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 0.5.", marks: 1, markCode: "M" },
              { reasoning: "Check $dx/dt\\neq0$. ✓", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.5",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $x=t^2-4$, $y=t^3-2t^2$, describe the behaviour of $\\frac{dy}{dx}$ at $t=0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Parametric",
                statement: "Check $dx/dt$ at the point.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{3t^2-4t}{2t}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At $t=0$, $dx/dt = 0$ and $dy/dt = 0$; gradient is undefined.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The tangent at $( -4, 0)$ is vertical (or the point is singular).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclusion stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Undefined gradient; vertical tangent at $(-4,0)$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows the curve $x=\\cos t$, $y=\\sin t$ (the unit circle) with point $P$ where $t=\\frac{\\pi}{4}$. Find $\\frac{dy}{dx}$ at $P$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.8, 1.8], y: [-1.8, 1.8] },
            elements: [
              { t: "circle", center: [0, 0], r: 1 },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, -0.4] },
              {
                t: "point",
                at: [0.71, 0.71],
                label: "$P$",
                labelOffset: [0.4, 0.3],
              },
              { t: "segment", from: [0, 0], to: [0.71, 0.71], dashed: true },
              {
                t: "angle",
                at: [0, 0],
                from: [1, 0],
                to: [0.71, 0.71],
                radius: 0.4,
                label: "$\\frac{\\pi}{4}$",
              },
              { t: "segment", from: [1, 0], to: [0, 0], dashed: true },
            ],
            caption:
              "$P=(\\cos\\frac{\\pi}{4},\\sin\\frac{\\pi}{4})=(\\frac{\\sqrt2}{2},\\frac{\\sqrt2}{2})$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Parametric trig",
                statement:
                  "$\\frac{dy}{dx}=\\frac{\\cos t}{-\\sin t}=-\\cot t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dt}=\\cos t$, $\\frac{dx}{dt}=-\\sin t$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{dy}{dx} = -\\cot t$; at $t=\\frac{\\pi}{4}$: $-\\cot\\frac{\\pi}{4}=-1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $-1$ (gradient of tangent at $P$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-1$",
          },
        },
        {
          id: "cialfm-u5-s1-pa-q18",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table shows values of the parametric curve $x=t^2$, $y=t^3-2t$ near $t=1$. Using the table, estimate $\\frac{dy}{dx}$ at $t=1$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$x=t^2$, $y=t^3-2t$",
                columns: ["$t$", "$0.9$", "$1.0$", "$1.1$"],
                rows: [
                  ["$x$", "$0.81$", "$1.00$", "$1.21$"],
                  ["$y$", "$-1.071$", "$-1.000$", "$-0.869$"],
                ],
              },
            ],
            caption:
              "Estimate $\\frac{dy}{dx} \\approx \\frac{\\Delta y}{\\Delta x}$ using the $t=0.9$ and $t=1.1$ rows.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.505, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Numerical estimate",
                statement:
                  "$\\frac{dy}{dx}\\approx\\frac{y(1.1)-y(0.9)}{x(1.1)-x(0.9)}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{-0.869-(-1.071)}{1.21-0.81} = \\frac{0.202}{0.40}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$= 0.505$ (exact value $0.5$).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $0.505$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.505",
          },
        },
      ],
    },
    {
      id: "cialfm-u5-s1-implicit",
      title: "Implicit differentiation",
      skill: "Differentiate implicit curves at A Level.",
      lesson: {
        sections: [
          {
            heading: "Method",
            body: "For $F(x,y)=0$, differentiate both sides w.r.t. $x$, treating $y$ as function of $x$. Use chain rule for $y$ terms: $\\frac{d}{dx}y^2 = 2y\\frac{dy}{dx}$.",
          },
          {
            heading: "Example",
            body: "$x^2+y^2=25$: $2x + 2y\\frac{dy}{dx}=0$ → $\\frac{dy}{dx}=-\\frac{x}{y}$.",
            figure: {
              kind: "geometry",
              view: { x: [-6.5, 8], y: [-1.5, 8] },
              grid: true,
              axes: true,
              elements: [
                { t: "circle", center: [0, 0], r: 5 },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, -0.4],
                },
                {
                  t: "point",
                  at: [3, 4],
                  label: "$(3,4)$",
                  labelOffset: [0.4, 0.4],
                },
                { t: "segment", from: [0, 0], to: [3, 4] },
                {
                  t: "line",
                  through: [
                    [-1, 7],
                    [7, 1],
                  ],
                },
                { t: "rightAngle", at: [3, 4], from: [0, 0], to: [6.2, 1.55] },
                {
                  t: "label",
                  at: [3.4, 2.6],
                  text: "tangent",
                  offset: [0.3, 0],
                },
              ],
              caption:
                "The tangent at $(3,4)$ is perpendicular to the radius $OP$; its gradient is $-\\frac{x}{y}=-\\frac34$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Implicit",
            statement: "Differentiate both sides; use chain rule on $y$",
          },
        ],
        workedExample: {
          problem: "Find $\\frac{dy}{dx}$ for $x^2 + xy = 6$.",
          solution:
            "$2x + y + x\\frac{dy}{dx} = 0$ → $\\frac{dy}{dx} = -\\frac{2x+y}{x}$.",
        },
      },
      questions: [
        {
          id: "cialfm-u5-s1-im-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For implicit curve $F(x,y)=0$, differentiate…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only $y$ terms" },
              { id: "b", text: "Nothing" },
              {
                id: "c",
                text: "Both sides w.r.t. $x$, treating $y$ as function of $x$",
              },
              { id: "d", text: "Only $x$ terms" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Chain rule on y.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate all terms; $y$ depends on $x$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Option a",
          },
        },
        {
          id: "cialfm-u5-s1-im-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $y^2 = x^3$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Differentiate both sides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2y\\frac{dy}{dx} = 3x^2$ → $\\frac{dy}{dx} = \\frac{3x^2}{2y}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{3x^2}{2y}$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ for $\\sin y = x$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit trig",
                statement: "Chain rule.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos y \\cdot \\frac{dy}{dx} = 1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{1}{\\cos y} = \\sec y$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\sec y$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find $\\frac{dy}{dx}$ for $x^2 + y^2 - 2xy = 0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Full differentiation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2x + 2y\\frac{dy}{dx} - 2y - 2x\\frac{dy}{dx} = 0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Collect: $(2y-2x)\\frac{dy}{dx} = 2y-2x$ → $\\frac{dy}{dx}=1$ (where $x\\neq y$).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $\\frac{dy}{dx}=1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Note $x=y$ is also a solution curve.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For the circle $x^2+y^2=25$, $\\frac{dy}{dx}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\frac{y}{x}$" },
              { id: "b", text: "$-2x$" },
              { id: "c", text: "$\\frac{x}{y}$" },
              { id: "d", text: "$-\\frac{x}{y}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Differentiate both sides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2x+2y\\frac{dy}{dx}=0$ → $\\frac{dy}{dx}=-\\frac{x}{y}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-\\frac{x}{y}$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $xy=4$ at the point $(2,2)$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -1 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit product",
                statement: "Product rule.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$y + x\\frac{dy}{dx} = 0$ → $\\frac{dy}{dx} = -\\frac{y}{x}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "At $(2,2)$: $-1$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-1",
          },
        },
        {
          id: "cialfm-u5-s1-im-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ for $y^3=x^2$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Chain rule on $y^3$.",
              },
            ],
            steps: [
              {
                reasoning: "$3y^2\\frac{dy}{dx} = 2x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{2x}{3y^2}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{2x}{3y^2}$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When implicitly differentiating $y^2$, the result is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y^2$" },
              { id: "b", text: "$2y$" },
              { id: "c", text: "$2\\frac{dy}{dx}$" },
              { id: "d", text: "$2y\\frac{dy}{dx}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Apply to $y$-terms.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{d}{dx}y^2 = 2y\\frac{dy}{dx}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Option a",
          },
        },
        {
          id: "cialfm-u5-s1-im-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $xy^2=8$ at $(2,2)$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit product",
                statement: "Product rule.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$y^2 + 2xy\\frac{dy}{dx} = 0$ → $\\frac{dy}{dx} = -\\frac{y}{2x} = -0.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: -0.5.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-0.5",
          },
        },
        {
          id: "cialfm-u5-s1-im-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find $\\frac{dy}{dx}$ for the folium $x^3+y^3=6xy$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Differentiate all terms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$3x^2 + 3y^2\\frac{dy}{dx} = 6y + 6x\\frac{dy}{dx}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Collect $y'$ terms: $(3y^2-6x)\\frac{dy}{dx} = 6y-3x^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{6y-3x^2}{3y^2-6x} = \\frac{2y-x^2}{y^2-2x}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{2y-x^2}{y^2-2x}$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "For a circle $x^2+y^2=r^2$, the tangent at $(a,b)$ has gradient…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{b}{a}$" },
              { id: "b", text: "$-\\frac{b}{a}$" },
              { id: "c", text: "$-\\frac{a}{b}$" },
              { id: "d", text: "$\\frac{a}{b}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Circle tangent",
                statement: "Perpendicular to radius.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=-\\frac{x}{y}$; at $(a,b)$: $-\\frac{a}{b}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Option a",
          },
        },
        {
          id: "cialfm-u5-s1-im-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $y^2=x^3+1$ at $(2,3)$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Chain rule then substitute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2y\\frac{dy}{dx} = 3x^2$ → $\\frac{dy}{dx}=\\frac{3x^2}{2y}=\\frac{12}{6}=2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cialfm-u5-s1-im-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $x^2+y^2=25$ at $(3,4)$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -0.75 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Substitute point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=-\\frac{x}{y}=-\\frac{3}{4}=-0.75$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: -0.75.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-0.75",
          },
        },
        {
          id: "cialfm-u5-s1-im-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For the curve $e^y=x^2$, $\\frac{dy}{dx}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2x}{e^y}$" },
              { id: "b", text: "$\\frac{x}{e^y}$" },
              { id: "c", text: "$\\frac{e^y}{2x}$" },
              { id: "d", text: "$2xe^y$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit exponential",
                statement: "Chain rule.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$e^y\\frac{dy}{dx}=2x$ → $\\frac{dy}{dx}=\\frac{2x}{e^y}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Option a",
          },
        },
        {
          id: "cialfm-u5-s1-im-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $x^2-y^2=4$ at $(\\sqrt{5},1)$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2.2360679, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Substitute point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2x-2y\\frac{dy}{dx}=0$ → $\\frac{dy}{dx}=\\frac{x}{y}=\\sqrt{5}\\approx2.236$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $\\sqrt{5}$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\sqrt{5}$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find $\\frac{dy}{dx}$ for $x^2-xy+y^2=1$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit",
                statement: "Product rule on $xy$.",
              },
            ],
            steps: [
              {
                reasoning: "$2x - y - x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collect: $(2y-x)\\frac{dy}{dx} = y-2x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{y-2x}{2y-x}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{y-2x}{2y-x}$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows the circle $x^2+y^2=25$ with point $P(3,4)$, the radius $OP$ and the tangent at $P$. Find the equation of the tangent.",
          figure: {
            kind: "geometry",
            view: { x: [-6.5, 8], y: [-1.5, 8] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [0, 0], r: 5 },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, -0.4] },
              {
                t: "point",
                at: [3, 4],
                label: "$P(3,4)$",
                labelOffset: [0.4, 0.4],
              },
              { t: "segment", from: [0, 0], to: [3, 4] },
              {
                t: "line",
                through: [
                  [-1, 7],
                  [7, 1],
                ],
              },
              { t: "rightAngle", at: [3, 4], from: [0, 0], to: [6.2, 1.55] },
            ],
            caption:
              "Implicit differentiation of $x^2+y^2=25$ gives $\\frac{dy}{dx}=-\\frac{x}{y}$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit + tangent",
                statement:
                  "$\\frac{dy}{dx}=-\\frac{x}{y}$; tangent: $y-y_1=m(x-x_1)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2x+2y\\frac{dy}{dx}=0$ → $\\frac{dy}{dx}=-\\frac{x}{y}$; at $(3,4)$: $-\\frac34$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$y-4 = -\\frac34(x-3)$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "$3x+4y = 25$ (or $y = -\\frac34x + \\frac{25}{4}$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3x+4y=25$",
          },
        },
        {
          id: "cialfm-u5-s1-im-q18",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The table lists points on the circle $x^2+y^2=25$. Using $\\frac{dy}{dx}=-\\frac{x}{y}$, find the point where the tangent has gradient $-\\frac{4}{3}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Points on $x^2+y^2=25$",
                columns: ["Point", "$(5,0)$", "$(3,4)$", "$(4,3)$", "$(0,5)$"],
                rows: [
                  [
                    "Coordinates $(x,y)$",
                    "$(5,0)$",
                    "$(3,4)$",
                    "$(4,3)$",
                    "$(0,5)$",
                  ],
                ],
              },
            ],
            caption:
              "Compute $\\frac{dy}{dx}=-\\frac{x}{y}$ at each point and match it to $-\\frac43$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(3,4)$" },
              { id: "b", text: "$(4,3)$" },
              { id: "c", text: "$(0,5)$" },
              { id: "d", text: "$(5,0)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit gradient",
                statement: "$\\frac{dy}{dx}=-\\frac{x}{y}$ on $x^2+y^2=25$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Need $-\\frac{x}{y}=-\\frac43$, i.e. $\\frac{x}{y}=\\frac43$; among the table's points only $(4,3)$ has $x:y=4:3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check: $-\\frac{4}{3}=-\\frac43$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(4,3)$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cialfm-u5-s1-param-imp-notes",
      title: "Parametric and implicit differentiation — revision notes",
      summary: "$dy/dx$ for non-explicit curves.",
      sections: [
        {
          heading: "Parametric",
          body: "$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}$. Second derivative needs another division by $dx/dt$.",
        },
        {
          heading: "Implicit",
          body: "Differentiate all terms; apply chain rule to $y$-terms. Solve for $dy/dx$.",
        },
      ],
    },
  ],
};
