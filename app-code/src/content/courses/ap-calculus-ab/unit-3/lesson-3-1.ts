import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "apcab-u3-lesson-3-1",
  code: "3-1",
  title: "Mean Value Theorem and Extrema",
  goal: "I CAN apply the MVT and locate local extrema using first and second derivatives.",
  standards: ["MVT-1", "EXT-1"],
  vocabulary: [
    {
      term: "Rolle's theorem",
      definition:
        "If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, then $f'(c)=0$ for some $c$.",
    },
    {
      term: "Mean Value Theorem",
      definition:
        "Under the same conditions (without equal endpoints), $f'(c) = \\frac{f(b)-f(a)}{b-a}$ for some $c \\in (a,b)$.",
    },
    {
      term: "Critical point",
      definition:
        "Where $f'(x) = 0$ or $f'(x)$ is undefined — candidates for extrema.",
    },
    {
      term: "First derivative test",
      definition:
        "$f'$ changes $-$ to $+$ at $c$ $\\Rightarrow$ local min; $+$ to $-$ $\\Rightarrow$ local max.",
    },
    {
      term: "Second derivative test",
      definition:
        "$f''(c) > 0$ $\\Rightarrow$ local min; $f''(c) < 0$ $\\Rightarrow$ local max at critical point $c$.",
    },
  ],
  concepts: [
    {
      id: "apcab-u3-mvt-extrema",
      title: "MVT and extrema",
      skill: "Use derivative tests to find and classify critical points.",
      lesson: {
        sections: [
          {
            heading: "Mean Value Theorem",
            body: "If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, some interior point $c$ has tangent parallel to the secant: $f'(c) = \\frac{f(b) - f(a)}{b - a}$. It guarantees a 'parallel tangent' exists — the analytical backbone of calculus.",
            figure: {
              kind: "graph",
              x: [-1, 5],
              y: [-4, 18],
              series: [
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                  label: "$y=x^2$",
                },
                {
                  kind: "points",
                  points: [
                    [1, 1],
                    [2, 6],
                    [3, 11],
                    [4, 16],
                  ],
                  label: "secant on $[1,4]$: slope $5$",
                  dashed: true,
                },
                {
                  kind: "points",
                  points: [
                    [1.5, 1.25],
                    [2, 3.75],
                    [2.5, 6.25],
                    [3, 8.75],
                  ],
                  label: "tangent at $c=2.5$: slope $5$",
                },
              ],
              points: [
                { at: [2.5, 6.25], label: "$c=2.5$", labelOffset: [0.5, -0.9] },
              ],
              caption:
                "MVT: some tangent is parallel to the secant — here $f'(2.5) = 5 = \\frac{16-1}{4-1}$.",
            },
          },
          {
            heading: "Finding extrema",
            body: "Candidates for local extrema are critical points where $f' = 0$ or $f'$ is undefined. Classify with the first derivative test (sign change of $f'$) or second derivative test (sign of $f''$). For $f(x) = x^3 - 3x$: $f' = 3x^2 - 3 = 0$ at $x = \\pm 1$; $f'' = 6x$ gives $f''(-1) < 0$ (max) and $f''(1) > 0$ (min).",
          },
        ],
        keyFormulas: [
          {
            name: "MVT",
            statement:
              "$f'(c) = \\frac{f(b)-f(a)}{b-a}$ for some $c \\in (a,b)$",
          },
          {
            name: "Second derivative test",
            statement:
              "$f'(c)=0$: $f''(c)>0$ min, $f''(c)<0$ max, $f''(c)=0$ inconclusive",
          },
        ],
        workedExample: {
          problem:
            "Find and classify the critical points of $f(x) = x^3 - 3x^2$.",
          solution:
            "$f' = 3x^2 - 6x = 3x(x-2)$, so $x = 0$ and $x = 2$. $f'' = 6x - 6$: $f''(0) = -6 < 0$ (local max), $f''(2) = 6 > 0$ (local min).",
          figure: {
            kind: "graph",
            x: [-2, 4],
            y: [-6, 6],
            series: [
              {
                kind: "points",
                points: [
                  [-1, -4],
                  [0, 0],
                  [0.5, -0.375],
                  [1, -2],
                  [1.5, -1.125],
                  [2, -4],
                  [2.5, -3.125],
                  [3, 0],
                  [3.5, 6.125],
                ],
                label: "$f(x)=x^3-3x^2$",
              },
            ],
            points: [
              {
                at: [0, 0],
                label: "local max $(0,0)$",
                labelOffset: [0.5, 0.8],
              },
              {
                at: [2, -4],
                label: "local min $(2,-4)$",
                labelOffset: [0.5, -0.9],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "apcab-u3-mvt-extrema-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Critical points of $f$ occur where ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$f(x) = 0$",
              },
              {
                id: "b",
                text: "$f'(x) = 0$ or $f'(x)$ undefined",
              },
              {
                id: "c",
                text: "$f''(x) = 0$",
              },
              {
                id: "d",
                text: "$f$ is continuous",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Critical point",
                statement: "Where the derivative is zero or undefined.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Extrema candidates are found from $f'$, not $f$ or $f''$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(b)",
            commonErrors: ["Confusing critical points with roots of $f$."],
          },
        },
        {
          id: "apcab-u3-mvt-extrema-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $f(x) = x^2 - 4x + 1$, the vertex is at $x = $. What is it?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$-2$",
              },
              {
                id: "b",
                text: "$2$",
              },
              {
                id: "c",
                text: "$4$",
              },
              {
                id: "d",
                text: "$0$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve $f'=0$",
                statement: "$f' = 2x - 4 = 0 \\Rightarrow x = 2$.",
              },
            ],
            steps: [
              {
                reasoning: "$x = 2$; since $f'' = 2 > 0$ it is a minimum.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Sign error solving $2x - 4 = 0$."],
          },
        },
        {
          id: "apcab-u3-mvt-extrema-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $f(x) = x^3 - 12x$, find the $x$-value of the local maximum. Enter the value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$x$",
                answer: -2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Critical points + test",
                statement: "$f' = 3x^2 - 12 = 0 \\Rightarrow x = \\pm 2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$f'' = 6x$: $f''(-2) = -12 < 0$ so $x = -2$ is the local max; $f''(2) > 0$ is the min.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Local max at $x = -2$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$-2$",
            commonErrors: ["Picking the minimum instead of the maximum."],
          },
        },
        {
          id: "apcab-u3-mvt-extrema-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Verify the MVT for $f(x) = x^2$ on $[1, 3]$: find $c$ where $f'(c)$ equals the secant slope.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "MVT",
                statement:
                  "$f'(c) = \\frac{f(3)-f(1)}{3-1} = \\frac{9-1}{2} = 4$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Secant slope $= 4$; $f'(x) = 2x$, so $2c = 4 \\Rightarrow c = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check $c = 2 \\in (1,3)$ — MVT satisfied.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct $c$ with verification stated.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$c = 2$",
            commonErrors: [
              "Using endpoints instead of the open interval, or solving $f'=4$ incorrectly.",
            ],
          },
        },
        {
          id: "apcab-u3-mvt-extrema-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph shows $f(x) = x^3 - 3x^2$ with its local maximum and minimum marked. Which point is the local maximum?",
          figure: {
            kind: "graph",
            x: [-2, 4],
            y: [-6, 6],
            series: [
              {
                kind: "points",
                points: [
                  [-1, -4],
                  [0, 0],
                  [0.5, -0.375],
                  [1, -2],
                  [1.5, -1.125],
                  [2, -4],
                  [2.5, -3.125],
                  [3, 0],
                  [3.5, 6.125],
                ],
                label: "$f(x)=x^3-3x^2$",
              },
            ],
            points: [
              { at: [0, 0], label: "$(0,0)$", labelOffset: [0.5, 0.8] },
              { at: [2, -4], label: "$(2,-4)$", labelOffset: [0.5, -0.9] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(0, 0)$" },
              { id: "b", text: "$(2, -4)$" },
              { id: "c", text: "$(3, 0)$" },
              { id: "d", text: "$(1, -2)$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Local maximum",
                statement:
                  "A peak where the function changes from increasing to decreasing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reading the graph, $(0,0)$ is the higher of the two turning points — a local maximum; $(2,-4)$ is the local minimum.",
                working: "(0,0) \\text{ max}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $(0,0)$",
            commonErrors: [
              "Choosing the lower turning point $(2,-4)$ — that is the minimum.",
            ],
          },
        },
        {
          id: "apcab-u3-mvt-extrema-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The graph shows $f$ and $f'$ for a function on $[0, 4]$. At which $x$-value does $f$ have a local minimum?",
          figure: {
            kind: "graph",
            x: [0, 4],
            y: [-2, 4],
            series: [
              {
                kind: "points",
                points: [
                  [0, 3],
                  [0.5, 2.2],
                  [1, 1.2],
                  [1.5, 0.6],
                  [2, 0.4],
                  [2.5, 0.8],
                  [3, 1.6],
                  [3.5, 2.6],
                  [4, 3.4],
                ],
                label: "$f$",
              },
              {
                kind: "points",
                points: [
                  [0, -1.2],
                  [0.5, -0.8],
                  [1, -0.2],
                  [1.5, 0.4],
                  [2, 1.0],
                  [2.5, 1.0],
                  [3, 0.4],
                  [3.5, -0.6],
                  [4, -1.4],
                ],
                label: "$f'$",
                dashed: true,
              },
            ],
            points: [
              { at: [2, 0.4], label: "min of $f$", labelOffset: [0.5, -0.9] },
            ],
          },
          response: { type: "numeric", parts: [{ label: "$x$", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "First derivative test",
                statement:
                  "$f'$ changes from negative to positive at a local minimum of $f$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The derivative curve $f'$ crosses from negative to positive near $x = 2$ (it touches zero around there), and $f$ has its lowest point there — a local minimum.",
                working: "x=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Local minimum at $x = 2$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$x = 2$",
            commonErrors: [
              "Picking where $f$ is lowest overall instead of where $f'$ changes sign.",
            ],
          },
        },
      ],
    },
  ],
};
