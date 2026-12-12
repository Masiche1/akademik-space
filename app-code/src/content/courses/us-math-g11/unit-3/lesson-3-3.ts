import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "m11-u3-lesson-3-3",
  code: "3-3",
  title: "Rational Functions and Asymptotes",
  goal: "I CAN graph rational functions and identify their asymptotes and discontinuities.",
  standards: ["F-IF.7", "F-BF.3", "A-APR.6"],
  vocabulary: [
    {
      term: "Rational function",
      definition:
        "A ratio of polynomials $f(x) = \\frac{P(x)}{Q(x)}$ with $Q(x) \\ne 0$.",
    },
    {
      term: "Vertical asymptote",
      definition:
        "A vertical line $x = c$ where the denominator is zero (and numerator isn't).",
    },
    {
      term: "Horizontal asymptote",
      definition:
        "The end behavior line: compare degrees of numerator and denominator.",
    },
    {
      term: "Hole / removable discontinuity",
      definition:
        "A missing point where numerator and denominator share a factor.",
    },
    {
      term: "Degree comparison",
      definition:
        "$\\deg P < \\deg Q$: asymptote $y=0$; equal: ratio of leading coefficients; $\\deg P > \\deg Q$: no horizontal asymptote.",
    },
  ],
  concepts: [
    {
      id: "m11-u3-rational-functions",
      title: "Rational functions",
      skill: "Find asymptotes, holes and end behavior of $\\frac{P(x)}{Q(x)}$.",
      lesson: {
        sections: [
          {
            heading: "Vertical asymptotes and holes",
            body: "Factor numerator and denominator. Zeros of the denominator that do **not** cancel give **vertical asymptotes**. Zeros that cancel with numerator factors give **holes** — removable points, not asymptotes. For $\\frac{x^2-4}{x-2}$, the $(x-2)$ cancels leaving $x+2$ with a hole at $x = 2$.",
            figure: {
              kind: "graph",
              x: [-5, 5],
              y: [-3, 5],
              asymptotes: [
                { axis: "y", at: -2 },
                { axis: "y", at: 2 },
                { axis: "x", at: 0 },
              ],
              series: [
                {
                  kind: "points",
                  label: "$f(x) = \\frac{x+1}{x^2-4}$ (left of $x=-2$)",
                  points: [
                    [-8, -0.12],
                    [-6, -0.16],
                    [-4, -0.25],
                    [-3.5, -0.3],
                    [-3, -0.4],
                    [-2.5, -0.67],
                    [-2.2, -1.43],
                  ],
                },
                {
                  kind: "points",
                  label: "$f(x)$ (middle branch)",
                  points: [
                    [-1.5, 0.29],
                    [-1, 0],
                    [-0.5, -0.13],
                    [0, -0.25],
                    [0.5, -0.4],
                    [1, -0.67],
                    [1.5, -1.43],
                    [1.7, -2.43],
                  ],
                },
                {
                  kind: "points",
                  label: "$f(x)$ (right of $x=2$)",
                  points: [
                    [2.2, 3.81],
                    [2.3, 2.56],
                    [2.5, 1.56],
                    [3, 0.8],
                    [3.5, 0.55],
                    [4, 0.42],
                    [8, 0.15],
                  ],
                },
              ],
              points: [
                { at: [-1, 0], label: "$(-1,0)$", labelOffset: [0, -0.9] },
              ],
              caption:
                "Vertical asymptotes at $x = \\pm 2$; horizontal asymptote $y = 0$.",
            },
          },
          {
            heading: "Horizontal asymptotes",
            body: "Compare degrees: numerator degree **less** → $y = 0$; **equal** → $y = \\frac{\\text{leading coeff of } P}{\\text{leading coeff of } Q}$; **greater** → no horizontal asymptote (end behavior follows a polynomial/oblique trend).",
            figure: {
              kind: "graph",
              x: [-6, 6],
              y: [-3, 5],
              asymptotes: [
                { axis: "y", at: -1 },
                { axis: "y", at: 3 },
                { axis: "x", at: 0 },
              ],
              series: [
                {
                  kind: "fn",
                  fn: { name: "reciprocal", a: 2, b: 1, c: 1 },
                  label: "$y = \\frac{2}{x+1}$",
                },
                {
                  kind: "fn",
                  fn: { name: "reciprocal", a: 6, b: 1, c: -3 },
                  label: "$y = \\frac{6}{x-3}$",
                },
              ],
              caption:
                "Degree of numerator $<$ denominator: horizontal asymptote $y = 0$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Vertical asymptote",
            statement: "Uncancelled denominator zeros",
          },
          {
            name: "Horizontal asymptote",
            statement:
              "$\\deg P < \\deg Q$: $y=0$; equal: ratio of leading coefficients",
          },
          {
            name: "Hole",
            statement: "Cancelled common factor — point removed",
          },
        ],
        workedExample: {
          problem: "Find the asymptotes of $f(x) = \\frac{3x^2 + 1}{x^2 - 9}$.",
          solution:
            "Vertical: $x = \\pm 3$ (denominator zeros, no cancellation). Horizontal: equal degrees, so $y = \\frac{3}{1} = 3$.",
          figure: {
            kind: "graph",
            x: [-11, 11],
            y: [-15, 30],
            asymptotes: [
              { axis: "y", at: -3 },
              { axis: "y", at: 3 },
              { axis: "x", at: 3 },
            ],
            series: [
              {
                kind: "points",
                label: "$f(x)$ (left of $x=-3$)",
                points: [
                  [-11, 3.2],
                  [-10, 3.3],
                  [-8, 3.5],
                  [-6, 4.0],
                  [-5, 4.8],
                  [-4, 7],
                  [-3.5, 11.6],
                  [-3.2, 25.6],
                ],
              },
              {
                kind: "points",
                label: "$f(x)$ (middle branch)",
                points: [
                  [-2.5, -7.2],
                  [-2, -2.6],
                  [-1, -0.5],
                  [0, -0.11],
                  [1, -0.5],
                  [2, -2.6],
                  [2.5, -7.2],
                  [2.7, -13.4],
                ],
              },
              {
                kind: "points",
                label: "$f(x)$ (right of $x=3$)",
                points: [
                  [3.2, 25.6],
                  [3.5, 11.6],
                  [4, 7],
                  [5, 4.8],
                  [6, 4.0],
                  [8, 3.5],
                  [10, 3.3],
                  [11, 3.2],
                ],
              },
            ],
            points: [
              {
                at: [0, -0.11],
                label: "$\\approx -0.11$",
                labelOffset: [0.4, 0.5],
              },
            ],
            caption:
              "Vertical asymptotes $x = \\pm 3$; horizontal asymptote $y = 3$.",
          },
        },
      },
      questions: [
        {
          id: "m11-u3-rational-functions-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The function $f(x) = \\frac{5}{x - 2}$ has a vertical asymptote at ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$x = 2$",
              },
              {
                id: "b",
                text: "$x = -2$",
              },
              {
                id: "c",
                text: "$y = 2$",
              },
              {
                id: "d",
                text: "$x = 0$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vertical asymptote",
                statement: "Denominator zero with no cancellation.",
              },
            ],
            steps: [
              {
                reasoning: "$x - 2 = 0$ gives $x = 2$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $x = 2$",
            commonErrors: [
              "Reporting $y = 2$ — asymptotes are named by their line.",
            ],
          },
        },
        {
          id: "m11-u3-rational-functions-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the horizontal asymptote of $f(x) = \\frac{2x^2 - 1}{x^2 + 5}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$y = 0$",
              },
              {
                id: "b",
                text: "$y = 2$",
              },
              {
                id: "c",
                text: "$y = \\frac{2}{5}$",
              },
              {
                id: "d",
                text: "$y = x$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Equal degrees",
                statement:
                  "Asymptote = ratio of leading coefficients $= \\frac{2}{1} = 2$.",
              },
            ],
            steps: [
              {
                reasoning: "Degrees both $2$: $y = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct asymptote.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $y = 2$",
            commonErrors: [
              "Using constant terms instead of leading coefficients.",
            ],
          },
        },
        {
          id: "m11-u3-rational-functions-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Does $f(x) = \\frac{x^2 - 9}{x - 3}$ have a vertical asymptote? If it has a hole, at what $x$-value? Enter the $x$-value of the hole, or $0$ if there is an asymptote instead.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$x$-value",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Cancel factors",
                statement:
                  "$x^2 - 9 = (x-3)(x+3)$ cancels with denominator — hole at $x = 3$.",
              },
            ],
            steps: [
              {
                reasoning: "Hole at $x = 3$; simplified function is $x + 3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct value.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$x = 3$ (hole)",
            commonErrors: [
              "Calling $x = 3$ a vertical asymptote — it cancels.",
            ],
          },
        },
        {
          id: "m11-u3-rational-functions-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Analyze $f(x) = \\frac{x + 1}{x^2 - 4}$. State all vertical asymptotes, the horizontal asymptote, and the $x$-intercept.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Factor denominator",
                statement:
                  "$x^2 - 4 = (x-2)(x+2)$ → asymptotes at $x = \\pm 2$.",
              },
              {
                kind: "rule",
                name: "Degrees",
                statement: "Numerator degree $1 <$ denominator $2$ → $y = 0$.",
              },
              {
                kind: "method",
                name: "Intercept",
                statement: "$x$-intercept where numerator $= 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vertical asymptotes: $x = 2$ and $x = -2$ (no cancellation).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Horizontal asymptote $y = 0$ since $\\deg P < \\deg Q$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$x$-intercept at $x = -1$ (numerator zero, denominator nonzero).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "VA: $x=\\pm2$; HA: $y=0$; $x$-intercept $-1$",
            commonErrors: [
              "Missing that numerator degree $1$ still gives $y=0$ asymptote.",
            ],
          },
        },
        {
          id: "m11-u3-rational-functions-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows $f(x) = \\frac{6}{x - 4}$. What are its asymptotes?",
          figure: {
            kind: "graph",
            x: [-2, 10],
            y: [-2, 6],
            asymptotes: [
              { axis: "y", at: 4 },
              { axis: "x", at: 0 },
            ],
            series: [
              {
                kind: "fn",
                fn: { name: "reciprocal", a: 6, b: 1, c: -4 },
                label: "$y = \\frac{6}{x-4}$",
              },
            ],
            caption: "Read both asymptotes from the graph.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vertical $x = 4$; horizontal $y = 0$" },
              { id: "b", text: "Vertical $x = -4$; horizontal $y = 0$" },
              { id: "c", text: "Vertical $x = 4$; horizontal $y = 6$" },
              { id: "d", text: "Vertical $x = 6$; horizontal $y = 4$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Asymptotes",
                statement:
                  "Denominator zero gives the vertical asymptote $x = 4$; numerator degree $0 <$ denominator degree $1$ gives $y = 0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The graph blows up at $x = 4$ and flattens toward $y = 0$.",
                working: "x = 4; y = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct choice.",
                working: "a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $x = 4$; $y = 0$",
            commonErrors: [
              "Swapping the roles of numerator and denominator when reading the vertical asymptote.",
            ],
          },
        },
      ],
    },
  ],
};
