import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "apcbc-u1-lesson-1-2",
  code: "1-2",
  title: "Convergence Tests for Series",
  goal: "I CAN apply the integral, comparison, ratio, and alternating series tests.",
  standards: ["SER-2"],
  vocabulary: [
    {
      term: "Divergence test",
      definition: "If $\\lim a_n \\ne 0$, the series diverges.",
    },
    {
      term: "Integral test",
      definition:
        "If $f$ is positive, decreasing, continuous and $a_n = f(n)$, then $\\sum a_n$ and $\\int_1^\\infty f$ share convergence.",
    },
    {
      term: "Comparison test",
      definition:
        "If $0 \\le a_n \\le b_n$ and $\\sum b_n$ converges, then $\\sum a_n$ converges.",
    },
    {
      term: "Limit comparison",
      definition:
        "If $\\lim \\frac{a_n}{b_n} = c > 0$, both series share behavior.",
    },
    {
      term: "Ratio test",
      definition:
        "Compute $L = \\lim \\left|\\frac{a_{n+1}}{a_n}\\right|$: $L<1$ converges, $L>1$ diverges, $L=1$ inconclusive.",
    },
  ],
  concepts: [
    {
      id: "apcbc-u1-convergence-tests",
      title: "Series convergence tests",
      skill: "Choose and apply the right convergence test.",
      lesson: {
        sections: [
          {
            heading: "Choosing a test",
            body: "Start with the divergence test (cheap to check), then match the series type: $p$-series $\\sum \\frac{1}{n^p}$ converges iff $p > 1$; geometric converges iff $|r|<1$; factorials and exponentials suit the ratio test; alternating series suits AST. When unsure, comparison or limit comparison against a known $p$-series works.",
            figure: {
              kind: "graph",
              x: [0.5, 8],
              y: [-0.2, 2.2],
              series: [
                {
                  kind: "fn",
                  fn: { name: "reciprocal", a: 1, b: 1, c: 0 },
                  label: "$\\frac{1}{x}$ — $\\sum\\frac1n$ diverges",
                },
                {
                  kind: "points",
                  points: [
                    [0.5, 4],
                    [1, 1],
                    [1.5, 0.444],
                    [2, 0.25],
                    [3, 0.111],
                    [4, 0.0625],
                    [6, 0.0278],
                    [8, 0.0156],
                  ],
                  label: "$\\frac{1}{x^2}$ — $\\sum\\frac1{n^2}$ converges",
                },
              ],
              caption:
                "$\\frac{1}{x}$ stays large so $\\sum\\frac1n$ diverges; $\\frac{1}{x^2}$ shrinks fast enough for $\\sum\\frac1{n^2}$ to converge.",
            },
          },
          {
            heading: "The ratio test",
            body: "For $\\sum a_n$, compute $L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|$. Factorials collapse beautifully: $\\frac{(n+1)!}{n!} = n+1$. If $L < 1$ the series converges absolutely; $L > 1$ diverges; $L = 1$ tells nothing.",
            figure: {
              kind: "graph",
              x: [1, 10],
              y: [0, 12],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 0.5],
                    [2, 0.5],
                    [3, 0.75],
                    [4, 1],
                    [5, 1.25],
                    [6, 1.5],
                    [7, 1.75],
                    [8, 2],
                    [9, 2.25],
                    [10, 2.5],
                  ],
                  label: "terms $\\frac{n}{2^n}$ shrink to $0$",
                },
              ],
              caption:
                "For $\\sum \\frac{n}{2^n}$ the ratio test gives $L = \\lim\\frac{n+1}{2n} = \\frac12$, so the series converges.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "$p$-series",
            statement: "$\\sum \\frac{1}{n^p}$ converges iff $p > 1$",
          },
          {
            name: "Ratio test",
            statement:
              "$L = \\lim \\left|\\frac{a_{n+1}}{a_n}\\right|$: $<1$ converge, $>1$ diverge, $=1$ inconclusive",
          },
        ],
        workedExample: {
          problem: "Does $\\sum_{n=1}^{\\infty} \\frac{n}{2^n}$ converge?",
          solution:
            "Ratio test: $\\frac{a_{n+1}}{a_n} = \\frac{n+1}{2^{n+1}} \\cdot \\frac{2^n}{n} = \\frac{n+1}{2n} \\to \\frac{1}{2} < 1$. The series converges.",
          figure: {
            kind: "graph",
            x: [0, 12],
            y: [0, 2.5],
            series: [
              {
                kind: "points",
                points: [
                  [1, 0.5],
                  [2, 0.5],
                  [3, 0.375],
                  [4, 0.25],
                  [5, 0.15625],
                  [6, 0.09375],
                  [7, 0.0547],
                  [8, 0.03125],
                  [9, 0.0176],
                  [10, 0.0098],
                  [12, 0.003],
                  [14, 0.0011],
                ],
                label: "terms $\\frac{n}{2^n} \\to 0$",
              },
            ],
            caption:
              "Successive ratios approach $\\frac12$, so the ratio test gives $L = \\frac12 < 1$ — convergence.",
          },
        },
      },
      questions: [
        {
          id: "apcbc-u1-convergence-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Does $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ converge?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Yes — $p$-series with $p = 2 > 1$",
              },
              {
                id: "b",
                text: "No — terms go to $0$",
              },
              {
                id: "c",
                text: "No — harmonic series",
              },
              {
                id: "d",
                text: "Cannot tell",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "$p$-series",
                statement: "Converges iff $p > 1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{1}{n^2}$ is a $p$-series with $p=2 > 1$ — converges (to $\\frac{\\pi^2}{6}$).",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Converges",
            commonErrors: [
              "Confusing $\\sum \\frac{1}{n^2}$ with the harmonic $\\sum \\frac{1}{n}$.",
            ],
          },
        },
        {
          id: "apcbc-u1-convergence-tests-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\sum \\frac{n!}{10^n}$, the ratio test gives $L = $. What is it?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$0$",
              },
              {
                id: "b",
                text: "$\\frac{1}{10}$",
              },
              {
                id: "c",
                text: "$\\infty$",
              },
              {
                id: "d",
                text: "$1$",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Ratio test",
                statement:
                  "$\\frac{(n+1)!}{10^{n+1}} \\cdot \\frac{10^n}{n!} = \\frac{n+1}{10} \\to \\infty$.",
              },
            ],
            steps: [
              {
                reasoning: "$L = \\infty > 1$, so the series diverges.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$\\infty$ (diverges)",
            commonErrors: [
              "Thinking factorials are beaten by exponentials — they are not.",
            ],
          },
        },
        {
          id: "apcbc-u1-convergence-tests-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Does $\\sum_{n=1}^{\\infty} \\frac{1}{n^{1.5}}$ converge? Answer 1 for yes, 0 for no.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Converges?",
                answer: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "$p$-series",
                statement: "$p = 1.5 > 1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sum n^{-1.5}$ is a $p$-series with $p = 1.5 > 1$, so it converges.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: converges (1).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Converges",
            commonErrors: ["Comparing $1.5$ to $1$ incorrectly."],
          },
        },
        {
          id: "apcbc-u1-convergence-tests-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Classify $\\sum_{n=2}^{\\infty} \\frac{1}{n \\ln n}$ as convergent or divergent, justifying with the integral test.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Integral test",
                statement:
                  "$f(x) = \\frac{1}{x \\ln x}$ is positive, decreasing, continuous for $x \\ge 2$.",
              },
              {
                kind: "method",
                name: "Evaluate integral",
                statement: "$\\int \\frac{dx}{x \\ln x} = \\ln(\\ln x)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\int_2^\\infty \\frac{dx}{x\\ln x} = \\lim_{b\\to\\infty} [\\ln(\\ln x)]_2^b = \\infty$ — the integral diverges.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "By the integral test, $\\sum \\frac{1}{n \\ln n}$ diverges.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conditions for the test verified and conclusion stated.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Diverges",
            commonErrors: [
              "Ignoring the $\\ln x$ factor or mis-evaluating the antiderivative.",
            ],
          },
        },
        {
          id: "apcbc-u1-convergence-tests-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The figure shows the terms $a_n = \\frac{n!}{10^n}$ for $n = 1, 2, 3$. What does the ratio test give for $L = \\lim\\left|\\frac{a_{n+1}}{a_n}\\right|$, and does the series converge?",
          figure: {
            kind: "graph",
            x: [0, 4.5],
            y: [0, 8],
            series: [
              {
                kind: "points",
                points: [
                  [1, 0.1],
                  [2, 0.02],
                  [3, 0.006],
                ],
                label: "$a_n = \\frac{n!}{10^n}$",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0$" },
              { id: "b", text: "$\\frac{1}{10}$" },
              { id: "c", text: "$\\infty$" },
              { id: "d", text: "$1$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Ratio test",
                statement:
                  "$L = \\lim \\frac{n+1}{10} = \\infty > 1$ — diverges despite small early terms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{a_{n+1}}{a_n} = \\frac{(n+1)!}{10^{n+1}} \\cdot \\frac{10^n}{n!} = \\frac{n+1}{10} \\to \\infty$; once $n > 10$ each term exceeds the last, so the series diverges.",
                working: "L = \\infty",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since $L > 1$, the series diverges — the small initial terms in the figure are misleading.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $L = \\infty$ — diverges",
            commonErrors: [
              "Being fooled by the tiny first terms — factorial growth eventually dominates.",
            ],
          },
        },
        {
          id: "apcbc-u1-convergence-tests-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which test most directly settles the convergence of $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n}}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Divergence test" },
              { id: "b", text: "Alternating series test" },
              { id: "c", text: "Geometric series formula" },
              { id: "d", text: "Ratio test" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Alternating series test",
                statement:
                  "$\\frac{1}{\\sqrt{n}}$ decreases to $0$, so $\\sum \\frac{(-1)^n}{\\sqrt{n}}$ converges.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Terms alternate in sign and $\\frac{1}{\\sqrt{n}} \\downarrow 0$ — the alternating series test applies directly (it converges conditionally, since $\\sum \\frac1{\\sqrt n}$ diverges).",
                working: "AST applies",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Alternating series test",
            commonErrors: [
              "Using the ratio test, which is inconclusive here since $L=1$.",
            ],
          },
        },
      ],
    },
  ],
};
