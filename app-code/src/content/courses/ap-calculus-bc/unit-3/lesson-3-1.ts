import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "apcbc-u3-lesson-3-1",
  code: "3-1",
  title: "Integration Techniques",
  goal: "I CAN integrate using substitution, parts, and partial fractions.",
  standards: ["INT-2"],
  vocabulary: [
    {
      term: "Integration by substitution",
      definition:
        "Reverse chain rule: $\\int f(g(x))g'(x)\\,dx = \\int f(u)\\,du$ with $u = g(x)$.",
    },
    {
      term: "Integration by parts",
      definition:
        "$\\int u\\,dv = uv - \\int v\\,du$ — the product rule in reverse.",
    },
    {
      term: "LIATE",
      definition:
        "Choosing $u$ in parts: Log, Inverse trig, Algebraic, Trig, Exponential (earlier = $u$).",
    },
    {
      term: "Partial fractions",
      definition:
        "Decompose $\\frac{P(x)}{(x-a)(x-b)}$ into simpler fractions to integrate.",
    },
    {
      term: "Trigonometric integrals",
      definition:
        "Use identities like $\\sin^2 x = \\frac{1-\\cos 2x}{2}$ to simplify powers.",
    },
  ],
  concepts: [
    {
      id: "apcbc-u3-integration-techniques",
      title: "Advanced integration",
      skill: "Select and apply substitution, parts, and partial fractions.",
      lesson: {
        sections: [
          {
            heading: "Integration by parts",
            body: "From the product rule: $\\int u\\,dv = uv - \\int v\\,du$. Choose $u$ by LIATE (Log before Inverse trig before Algebraic before Trig before Exponential). For $\\int x e^x\\,dx$: $u = x$, $dv = e^x dx$, giving $xe^x - e^x + C$.",
            figure: {
              kind: "geometry",
              view: { x: [-0.2, 1.3], y: [-0.3, 3] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "curve",
                  points: [
                    [0, 0],
                    [0.2, 0.244],
                    [0.4, 0.596],
                    [0.6, 1.093],
                    [0.8, 1.781],
                    [1, 2.718],
                    [1.2, 3.32],
                  ],
                  smooth: true,
                },
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [0.4, 0],
                    [0.4, 0.596],
                    [0.2, 0.244],
                    [0.1, 0.11],
                    [0, 0],
                  ],
                  fill: "var(--chart-2)",
                  label: "$\\int_0^1 xe^x\\,dx$",
                  labelAt: [0.2, 1.2],
                },
              ],
              caption:
                "The area under $y = xe^x$ on $[0,1]$ equals $xe^x - e^x \\big|_0^1 = 1$ — found via parts, not a basic rule.",
            },
          },
          {
            heading: "Partial fractions",
            body: "For rational functions with factorable denominators, split $\\frac{1}{(x-1)(x+2)} = \\frac{A}{x-1} + \\frac{B}{x+2}$ and solve for $A, B$. Each piece integrates to a logarithm. Improper integrals with infinite bounds are evaluated as limits.",
            figure: {
              kind: "geometry",
              view: { x: [-4, 4], y: [-1.6, 1.6] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "curve",
                  points: [
                    [-3.9, 0.107],
                    [-3, 0.25],
                    [-2.5, 0.571],
                    [-2.1, 3.2],
                  ],
                  smooth: true,
                },
                {
                  t: "curve",
                  points: [
                    [-1.9, -3.4],
                    [-1, -0.5],
                    [0, -0.5],
                    [0.5, -0.8],
                    [0.9, -3.4],
                  ],
                  smooth: true,
                },
                {
                  t: "curve",
                  points: [
                    [1.1, 3.2],
                    [1.5, 0.571],
                    [2, 0.25],
                    [3, 0.1],
                    [3.9, 0.058],
                  ],
                  smooth: true,
                },
                { t: "segment", from: [-2, -1.5], to: [-2, 1.5], dashed: true },
                { t: "segment", from: [1, -1.5], to: [1, 1.5], dashed: true },
                { t: "label", at: [-2, 1.3], text: "$x=-2$", offset: [0, 0] },
                { t: "label", at: [1, 1.3], text: "$x=1$", offset: [0, 0] },
              ],
              caption:
                "$y = \\frac{1}{(x-1)(x+2)}$ blows up at the zeros of the denominator; partial fractions split it into integrable pieces.",
            },
          },
        ],
        keyFormulas: [
          { name: "By parts", statement: "$\\int u\\,dv = uv - \\int v\\,du$" },
          {
            name: "Partial fractions",
            statement:
              "$\\frac{1}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}$",
          },
        ],
        workedExample: {
          problem: "Evaluate $\\int x \\cos x\\,dx$.",
          solution:
            "Parts with $u = x$, $dv = \\cos x\\,dx$: $du = dx$, $v = \\sin x$. Result: $x\\sin x - \\int \\sin x\\,dx = x\\sin x + \\cos x + C$.",
          figure: {
            kind: "graph",
            x: [0, 1.8],
            y: [-0.2, 1.2],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [0.3, 0.287],
                  [0.6, 0.495],
                  [0.9, 0.559],
                  [1.2, 0.435],
                  [1.5, 0.106],
                  [1.57, 0],
                ],
                label: "$y = x\\cos x$",
              },
            ],
            points: [
              { at: [0.9, 0.559], label: "peak", labelOffset: [0.4, 0.7] },
            ],
          },
        },
      },
      questions: [
        {
          id: "apcbc-u3-integration-techniques-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In $\\int x e^x\\,dx$ by parts, the better choice for $u$ is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$e^x$",
              },
              {
                id: "b",
                text: "$x$",
              },
              {
                id: "c",
                text: "either works equally",
              },
              {
                id: "d",
                text: "neither — use substitution",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "LIATE",
                statement:
                  "Algebraic ($x$) comes before Exponential ($e^x$) — $u = x$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "LIATE picks $u = x$ since algebraic precedes exponential.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$u = x$",
            commonErrors: ["Choosing $u = e^x$ leads to a circular integral."],
          },
        },
        {
          id: "apcbc-u3-integration-techniques-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\int \\frac{dx}{x^2 - 1}$ equals ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\ln|x-1| - \\ln|x+1| + C$",
              },
              {
                id: "b",
                text: "$\\ln|x^2 - 1| + C$",
              },
              {
                id: "c",
                text: "$-\\frac{1}{x} + C$",
              },
              {
                id: "d",
                text: "$\\arctan x + C$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Partial fractions",
                statement:
                  "$\\frac{1}{(x-1)(x+1)} = \\frac{1/2}{x-1} - \\frac{1/2}{x+1}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Integrates to $\\frac{1}{2}\\ln|x-1| - \\frac{1}{2}\\ln|x+1| + C$ — equivalent to (a) up to constant.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "$\\frac{1}{2}\\ln\\left|\\frac{x-1}{x+1}\\right| + C$",
            commonErrors: [
              "Forgetting partial fractions and trying $u$-substitution directly.",
            ],
          },
        },
        {
          id: "apcbc-u3-integration-techniques-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Evaluate $\\int_0^1 x e^x\\,dx$. Enter the value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Integral",
                answer: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Parts + evaluate",
                statement:
                  "$\\int x e^x = xe^x - e^x = e^x(x-1)$; evaluate $0$ to $1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$F(1) = e(0) = 0$; $F(0) = 1(-1) = -1$; $0 - (-1) = 1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Value $1$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$1$",
            commonErrors: ["Sign error in $F(b) - F(a)$."],
          },
        },
        {
          id: "apcbc-u3-integration-techniques-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Determine whether $\\int_1^\\infty \\frac{dx}{x^2}$ converges, and if so find its value.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Improper integral",
                statement: "Evaluate as $\\lim_{b\\to\\infty}\\int_1^b$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\int_1^b x^{-2}\\,dx = [-x^{-1}]_1^b = -\\frac{1}{b} + 1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\lim_{b\\to\\infty}(1 - \\frac{1}{b}) = 1$ — converges to $1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convergent with value $1$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$1$ (converges)",
            commonErrors: ["Treating the infinite bound as a regular number."],
          },
        },
        {
          id: "apcbc-u3-integration-techniques-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The figure shows the region under $y = x\\cos x$ from $x = 0$ to $x = \\frac{\\pi}{2}$. Using integration by parts, what is $\\int_0^{\\pi/2} x\\cos x\\,dx$? Enter the exact value.",
          figure: {
            kind: "graph",
            x: [0, 1.8],
            y: [-0.2, 1.2],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [0.3, 0.287],
                  [0.6, 0.495],
                  [0.9, 0.559],
                  [1.2, 0.435],
                  [1.5, 0.106],
                  [1.57, 0],
                ],
                label: "$y=x\\cos x$",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1.57, 0],
                  [1.57, 0.001],
                  [0.9, 0.559],
                  [0.6, 0.495],
                  [0.3, 0.287],
                  [0, 0],
                ],
                label: "region",
                dashed: true,
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Integral", answer: 0.5708, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Parts",
                statement:
                  "$u = x$, $dv = \\cos x\\,dx$ → $x\\sin x + \\cos x + C$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\left[x\\sin x + \\cos x\\right]_0^{\\pi/2} = (\\frac{\\pi}{2}\\cdot 1 + 0) - (0 + 1) = \\frac{\\pi}{2} - 1 \\approx 0.5708$.",
                working: "\\pi/2 - 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Value $\\frac{\\pi}{2} - 1 \\approx 0.5708$ — the shaded region's area.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\frac{\\pi}{2} - 1 \\approx 0.571$",
            commonErrors: ["Evaluating $\\cos(\\pi/2)$ as $1$ instead of $0$."],
          },
        },
        {
          id: "apcbc-u3-integration-techniques-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The figure shows $y = \\frac{1}{(x-1)(x+2)}$ with vertical asymptotes at $x = -2$ and $x = 1$. At which $x$-value does the graph have a vertical asymptote to the right of the $y$-axis?",
          figure: {
            kind: "geometry",
            view: { x: [-4, 4], y: [-1.6, 1.6] },
            grid: true,
            axes: true,
            elements: [
              { t: "segment", from: [-2, -1.5], to: [-2, 1.5], dashed: true },
              { t: "segment", from: [1, -1.5], to: [1, 1.5], dashed: true },
              {
                t: "curve",
                points: [
                  [1.1, 3.2],
                  [1.5, 0.571],
                  [2, 0.25],
                  [3, 0.1],
                  [3.9, 0.058],
                ],
                smooth: true,
              },
              { t: "point", at: [1, 0], label: "?", labelOffset: [0.4, -0.6] },
              { t: "label", at: [-2, -1.3], text: "$x=-2$", offset: [0, 0] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-2$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$0$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Vertical asymptotes",
                statement:
                  "Asymptotes occur where the denominator $(x-1)(x+2) = 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The denominator vanishes at $x = 1$ and $x = -2$; to the right of the $y$-axis ($x > 0$) the asymptote is at $x = 1$, as marked in the figure.",
                working: "x = 1",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** $x = 1$",
            commonErrors: [
              "Reading the left asymptote $x=-2$ instead of the one right of the axis.",
            ],
          },
        },
      ],
    },
  ],
};
