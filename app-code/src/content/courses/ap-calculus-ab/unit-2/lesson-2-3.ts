import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "apcab-u2-lesson-2-3",
  code: "2-3",
  title: "Chain Rule and Implicit Differentiation",
  goal: "I CAN apply the chain rule and differentiate implicitly defined relations.",
  standards: ["DER-3", "DER-4"],
  vocabulary: [
    {
      term: "Chain rule",
      definition:
        "$\\frac{d}{dx} f(g(x)) = f'(g(x)) \\cdot g'(x)$ — derivative of outside times derivative of inside.",
    },
    {
      term: "Nested chain",
      definition:
        "Apply repeatedly: $\\frac{d}{dx}\\sin(x^2) = \\cos(x^2) \\cdot 2x$.",
    },
    {
      term: "Implicit function",
      definition: "A relation like $x^2 + y^2 = 25$ where $y$ is not isolated.",
    },
    {
      term: "Implicit differentiation",
      definition:
        "Differentiate both sides with respect to $x$, treating $y$ as a function of $x$ and multiplying $y$-terms by $\\frac{dy}{dx}$.",
    },
    {
      term: "$\\frac{dy}{dx}$",
      definition:
        "The derivative of an implicitly defined $y$ with respect to $x$.",
    },
  ],
  concepts: [
    {
      id: "apcab-u2-chain-implicit",
      title: "Chain rule and implicit differentiation",
      skill:
        "Differentiate composite functions and relations defined implicitly.",
      lesson: {
        sections: [
          {
            heading: "Chain rule",
            body: "For a composite $f(g(x))$, differentiate the outer function, keep the inner function unchanged, then multiply by the inner derivative: $\\frac{d}{dx}\\sin(x^2) = \\cos(x^2) \\cdot 2x$. Every 'inside' function — parentheses, powers of expressions — triggers another factor.",
          },
          {
            heading: "Implicit differentiation",
            body: "When $y$ is defined by an equation like $x^2 + y^2 = 25$, differentiate both sides w.r.t. $x$. Every $y$-term picks up a factor of $\\frac{dy}{dx}$ (since $\\frac{d}{dx}y^2 = 2y\\frac{dy}{dx}$), then solve for $\\frac{dy}{dx}$.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-6, 6] },
              grid: true,
              axes: true,
              elements: [
                { t: "circle", center: [0, 0], r: 5 },
                { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
                {
                  t: "point",
                  at: [3, 4],
                  label: "$(3,4)$",
                  labelOffset: [0.4, 0.4],
                },
                { t: "segment", from: [0, 0], to: [3, 4] },
              ],
              caption:
                "$x^2 + y^2 = 25$ defines $y$ implicitly — no single $y = f(x)$ formula.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Chain rule",
            statement: "$\\frac{d}{dx}f(g(x)) = f'(g(x))\\,g'(x)$",
          },
          {
            name: "Implicit",
            statement:
              "$\\frac{d}{dx}y^n = ny^{n-1}\\frac{dy}{dx}$; solve for $\\frac{dy}{dx}$",
          },
        ],
        workedExample: {
          problem: "Find $\\frac{dy}{dx}$ for $x^2 + y^2 = 25$.",
          solution:
            "Differentiate: $2x + 2y\\frac{dy}{dx} = 0$. Solve: $\\frac{dy}{dx} = -\\frac{x}{y}$. At $(3,4)$ the slope is $-\\frac{3}{4}$.",
          figure: {
            kind: "geometry",
            view: { x: [-6, 8], y: [-6, 8] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [0, 0], r: 5 },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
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
                  [1, 5.5],
                  [7, 1],
                ],
              },
            ],
            caption:
              "Tangent at $(3,4)$ has slope $-\\frac{x}{y} = -\\frac{3}{4}$.",
          },
        },
      },
      questions: [
        {
          id: "apcab-u2-chain-implicit-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $\\frac{d}{dx}\\sin(3x)$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\cos(3x)$",
              },
              {
                id: "b",
                text: "$3\\cos(3x)$",
              },
              {
                id: "c",
                text: "$-3\\cos(3x)$",
              },
              {
                id: "d",
                text: "$3\\sin(3x)$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Chain rule",
                statement:
                  "Outer derivative $\\cos(3x)$ times inner derivative $3$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos(3x) \\cdot 3 = 3\\cos(3x)$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$3\\cos(3x)$",
            commonErrors: ["Dropping the inner derivative factor of $3$."],
          },
        },
        {
          id: "apcab-u2-chain-implicit-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $y^2 = x^3 + 1$, what is $\\frac{dy}{dx}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\frac{3x^2}{2y}$",
              },
              {
                id: "b",
                text: "$\\frac{2y}{3x^2}$",
              },
              {
                id: "c",
                text: "$3x^2$",
              },
              {
                id: "d",
                text: "$\\frac{3x^2}{y}$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Implicit differentiation",
                statement: "$2y\\frac{dy}{dx} = 3x^2$.",
              },
            ],
            steps: [
              {
                reasoning: "Solve: $\\frac{dy}{dx} = \\frac{3x^2}{2y}$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$\\frac{3x^2}{2y}$",
            commonErrors: ["Forgetting the factor $2y$ on the left side."],
          },
        },
        {
          id: "apcab-u2-chain-implicit-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $xy + y^2 = 6$ at the point $(2, 1)$. Enter the slope value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Slope",
                answer: -0.8,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Implicit + product",
                statement: "$y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate: $y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$, so $(x + 2y)\\frac{dy}{dx} = -y$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At $(2,1)$: $(2 + 2)\\frac{dy}{dx} = -1$, giving slope $-0.25$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$-0.25$",
            commonErrors: ["Sign error collecting $y'$ terms."],
          },
        },
        {
          id: "apcab-u2-chain-implicit-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ for $\\sin y = x^2 + y$ using implicit differentiation.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Implicit differentiation",
                statement: "Left side: $\\cos y \\cdot \\frac{dy}{dx}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate: $\\cos y \\cdot y' = 2x + y'$. Group $y'$ terms: $y'(\\cos y - 1) = 2x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve: $\\frac{dy}{dx} = \\frac{2x}{\\cos y - 1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct expression stated.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\frac{dy}{dx} = \\frac{2x}{\\cos y - 1}$",
            commonErrors: [
              "Treating $\\sin y$ derivative as $\\cos y$ without the $y'$ factor.",
            ],
          },
        },
        {
          id: "apcab-u2-chain-implicit-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph shows the circle $x^2 + y^2 = 25$ with the point $(-4, 3)$ marked. Using implicit differentiation of $x^2 + y^2 = 25$, what is $\\frac{dy}{dx}$ at $(-4, 3)$?",
          figure: {
            kind: "geometry",
            view: { x: [-6, 6], y: [-6, 6] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [0, 0], r: 5 },
              {
                t: "point",
                at: [-4, 3],
                label: "$(-4,3)$",
                labelOffset: [-1.2, 0.4],
              },
              { t: "segment", from: [0, 0], to: [-4, 3] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{4}{3}$" },
              { id: "b", text: "$-\\frac{4}{3}$" },
              { id: "c", text: "$\\frac{3}{4}$" },
              { id: "d", text: "$-\\frac{3}{4}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Implicit differentiation",
                statement:
                  "$2x + 2y\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{x}{y}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At $(-4,3)$: $\\frac{dy}{dx} = -\\frac{-4}{3} = \\frac{4}{3}$.",
                working: "-\\frac{-4}{3}=\\frac43",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $\\frac{4}{3}$",
            commonErrors: [
              "Dropping the negative sign — $-\\frac{x}{y}$ at $x=-4$ is positive.",
            ],
          },
        },
        {
          id: "apcab-u2-chain-implicit-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The graph shows $y = \\sin(x^2)$. Near $x = 1$, is the function increasing or decreasing?",
          figure: {
            kind: "graph",
            x: [0, 3.2],
            y: [-1, 1],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [0.4, 0.159],
                  [0.8, 0.597],
                  [1.0, 0.841],
                  [1.2, 0.991],
                  [1.4, 0.924],
                  [1.6, 0.545],
                  [1.8, -0.098],
                  [2.0, -0.757],
                  [2.2, -0.992],
                  [2.4, -0.496],
                  [2.6, 0.447],
                  [2.8, 1.0],
                  [3.0, 0.412],
                  [3.2, -0.727],
                ],
                label: "$y=\\sin(x^2)$",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing" },
              { id: "b", text: "Decreasing" },
              { id: "c", text: "Constant" },
              { id: "d", text: "Cannot be determined from the graph" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Chain rule",
                statement:
                  "$\\frac{dy}{dx} = 2x\\cos(x^2)$; at $x=1$: $2\\cos(1) \\approx 1.08 > 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Near $x = 1$ the curve is still rising toward its peak near $x \\approx 1.25$, so the derivative is positive — the function is increasing.",
                working: "2\\cos(1)>0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Increasing",
            commonErrors: [
              "Confusing the oscillation of $\\sin(x^2)$ with its local trend at $x=1$.",
            ],
          },
        },
      ],
    },
  ],
};
