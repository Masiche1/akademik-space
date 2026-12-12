import type { Lesson } from "../../../types.ts";

export const lesson11: Lesson = {
  id: "apcbc-u1-lesson-1-1",
  code: "1-1",
  title: "Sequences and Series Fundamentals",
  goal: "I CAN determine convergence of sequences and evaluate geometric series.",
  standards: ["SER-1"],
  vocabulary: [
    {
      term: "Sequence",
      definition:
        "An ordered list of terms $a_1, a_2, a_3, \\ldots$ defined by a rule.",
    },
    {
      term: "Series",
      definition:
        "The sum of the terms of a sequence: $S = a_1 + a_2 + \\cdots$.",
    },
    {
      term: "Convergent sequence",
      definition: "Terms approach a finite limit $L$ as $n \\to \\infty$.",
    },
    {
      term: "Geometric series",
      definition: "A series with constant ratio $r$ between terms.",
    },
    {
      term: "Partial sum",
      definition:
        "$S_n = a_1 + \\cdots + a_n$ — the sum of the first $n$ terms.",
    },
  ],
  concepts: [
    {
      id: "apcbc-u1-sequences-series",
      title: "Sequences and series",
      skill:
        "Find limits of sequences and sums of convergent geometric series.",
      lesson: {
        sections: [
          {
            heading: "Sequences",
            body: "A sequence converges if $\\lim_{n \\to \\infty} a_n$ exists and is finite. For $a_n = \\frac{3n+1}{n}$, divide: $a_n \\to 3$, so it converges to $3$. The terms must settle, not just be bounded.",
            figure: {
              kind: "graph",
              x: [0, 22],
              y: [2.5, 4.2],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 4],
                    [2, 3.5],
                    [3, 3.333],
                    [5, 3.2],
                    [10, 3.1],
                    [15, 3.067],
                    [20, 3.05],
                  ],
                  label: "$a_n = 3 + \\frac{1}{n}$",
                },
                {
                  kind: "points",
                  points: [
                    [0, 3],
                    [22, 3],
                  ],
                  dashed: true,
                  label: "limit $3$",
                },
              ],
              caption: "Terms of $a_n = \\frac{3n+1}{n}$ settle toward $3$.",
            },
          },
          {
            heading: "Geometric series",
            body: "With first term $a$ and ratio $r$, the infinite sum converges iff $|r| < 1$, giving $S = \\frac{a}{1-r}$. Partial sums follow $S_n = a\\frac{1-r^n}{1-r}$. If $|r| \\ge 1$ the series diverges.",
            figure: {
              kind: "graph",
              x: [0, 9],
              y: [2.5, 5],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 3],
                    [2, 4],
                    [3, 4.333],
                    [4, 4.444],
                    [5, 4.481],
                    [6, 4.494],
                    [7, 4.498],
                    [8, 4.499],
                  ],
                  label: "partial sums $S_n$ of $3 + 1 + \\frac13 + \\cdots$",
                },
                {
                  kind: "points",
                  points: [
                    [0, 4.5],
                    [9, 4.5],
                  ],
                  dashed: true,
                  label: "sum $S = 4.5$",
                },
              ],
              caption:
                "Each added term is $\\frac13$ of the previous; $S_n \\to \\frac{a}{1-r} = 4.5$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Geometric sum",
            statement: "$S = \\frac{a}{1-r}$ for $|r| < 1$",
          },
          {
            name: "Partial sum",
            statement: "$S_n = a\\,\\frac{1 - r^n}{1 - r}$",
          },
        ],
        workedExample: {
          problem:
            "Find the sum of $3 + 1 + \\frac{1}{3} + \\frac{1}{9} + \\cdots$.",
          solution:
            "First term $a = 3$, ratio $r = \\frac{1}{3}$. Since $|r| < 1$, $S = \\frac{3}{1 - \\frac{1}{3}} = \\frac{3}{\\frac{2}{3}} = \\frac{9}{2} = 4.5$.",
          figure: {
            kind: "graph",
            x: [0, 8],
            y: [2.5, 5],
            series: [
              {
                kind: "points",
                points: [
                  [1, 3],
                  [2, 4],
                  [3, 4.333],
                  [4, 4.444],
                  [5, 4.481],
                  [6, 4.494],
                  [7, 4.498],
                ],
                label: "$S_n$",
              },
              {
                kind: "points",
                points: [
                  [0, 4.5],
                  [8, 4.5],
                ],
                dashed: true,
                label: "$S = 4.5$",
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "apcbc-u1-sequences-series-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The sequence $a_n = \\frac{5n}{n+1}$ converges to ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$0$",
              },
              {
                id: "b",
                text: "$5$",
              },
              {
                id: "c",
                text: "$\\infty$",
              },
              {
                id: "d",
                text: "Does not converge",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Limit of sequence",
                statement: "$\\frac{5n}{n+1} \\to 5$ as $n \\to \\infty$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide numerator and denominator by $n$: $\\frac{5}{1 + \\frac{1}{n}} \\to 5$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: [
              "Comparing degrees incorrectly or treating $\\frac{n}{n+1}$ as $0$.",
            ],
          },
        },
        {
          id: "apcbc-u1-sequences-series-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the sum of $1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$2$",
              },
              {
                id: "b",
                text: "$1$",
              },
              {
                id: "c",
                text: "$\\infty$",
              },
              {
                id: "d",
                text: "$\\frac{1}{2}$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Geometric sum",
                statement:
                  "$a=1$, $r=\\frac{1}{2}$, $S = \\frac{1}{1-\\frac{1}{2}}$.",
              },
            ],
            steps: [
              {
                reasoning: "$S = \\frac{1}{1/2} = 2$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Using $r=2$ or misidentifying the first term."],
          },
        },
        {
          id: "apcbc-u1-sequences-series-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the sum of $\\sum_{n=1}^{\\infty} 4 \\left(\\frac{1}{3}\\right)^{n-1}$. Enter the value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Geometric series",
                statement: "$a = 4$, $r = \\frac{1}{3}$; $S = \\frac{a}{1-r}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$S = \\frac{4}{1 - \\frac{1}{3}} = \\frac{4}{\\frac{2}{3}} = 6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum $= 6$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: [
              "Off-by-one in the exponent shifting the first term.",
            ],
          },
        },
        {
          id: "apcbc-u1-sequences-series-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Determine whether $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$ converges, and if so whether absolutely or conditionally.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Alternating series test",
                statement:
                  "Terms decrease in absolute value to $0$ — converges.",
              },
              {
                kind: "concept",
                name: "Absolute convergence",
                statement:
                  "Check $\\sum |a_n| = \\sum \\frac{1}{n}$ which diverges (harmonic).",
              },
            ],
            steps: [
              {
                reasoning:
                  "$|a_n| = \\frac{1}{n}$ decreases to $0$, so the alternating series converges by AST.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But $\\sum \\frac{1}{n}$ is the harmonic series, which diverges — so convergence is conditional, not absolute.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclusion: converges conditionally.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Converges conditionally",
            commonErrors: [
              "Claiming absolute convergence without checking $\\sum|a_n|$.",
            ],
          },
        },
        {
          id: "apcbc-u1-sequences-series-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows the partial sums $S_n$ of a geometric series with first term $3$ and ratio $r$. What is the value of the infinite sum?",
          figure: {
            kind: "graph",
            x: [0, 9],
            y: [2, 6],
            series: [
              {
                kind: "points",
                points: [
                  [1, 3],
                  [2, 4.5],
                  [3, 5.25],
                  [4, 5.625],
                  [5, 5.8125],
                  [6, 5.906],
                  [7, 5.953],
                  [8, 5.977],
                ],
                label: "$S_n$",
              },
              {
                kind: "points",
                points: [
                  [0, 6],
                  [9, 6],
                ],
                dashed: true,
                label: "limit",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Sum $S$", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Geometric sum",
                statement:
                  "$S = \\frac{a}{1-r}$; the partial sums approach the dashed asymptote.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The figure shows $S_1 = 3$, $S_2 = 4.5$ (so $r = \\frac{1}{2}$) and $S_n \\to 6$; indeed $S = \\frac{3}{1-1/2} = 6$.",
                working: "\\lim S_n = 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The sum is the limit of the partial sums: $6$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: [
              "Reading a finite partial sum such as $S_8 \\approx 5.98$ instead of the asymptote $6$.",
            ],
          },
        },
        {
          id: "apcbc-u1-sequences-series-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Does the sequence $a_n = \\frac{2n^2 + 1}{n^2}$ converge? If so, to what value?",
          figure: {
            kind: "graph",
            x: [0, 20],
            y: [1.5, 2.5],
            series: [
              {
                kind: "points",
                points: [
                  [1, 3],
                  [2, 2.25],
                  [4, 2.0625],
                  [8, 2.015625],
                  [12, 2.006944],
                  [16, 2.003906],
                  [20, 2.0025],
                ],
                label: "$a_n = 2 + \\frac{1}{n^2}$",
              },
              {
                kind: "points",
                points: [
                  [0, 2],
                  [20, 2],
                ],
                dashed: true,
                label: "limit $2$",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yes, to $2$" },
              { id: "b", text: "Yes, to $0$" },
              { id: "c", text: "No — it grows without bound" },
              { id: "d", text: "No — it oscillates" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Sequence limit",
                statement:
                  "$a_n = \\frac{2n^2+1}{n^2} = 2 + \\frac{1}{n^2} \\to 2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide by $n^2$: $a_n = 2 + \\frac{1}{n^2} \\to 2$ as $n \\to \\infty$, matching the graph settling at the dashed line $y=2$.",
                working: "\\lim a_n = 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Yes, to $2$",
            commonErrors: [
              "Ignoring the $+1$ numerator term — it vanishes in the limit.",
            ],
          },
        },
      ],
    },
  ],
};
