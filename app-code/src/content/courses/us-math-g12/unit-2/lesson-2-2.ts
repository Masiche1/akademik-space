import type { Lesson } from "../../../types.ts";

export const lesson22: Lesson = {
  id: "m12-u2-lesson-2-2",
  code: "2-2",
  title: "Graphs of Sine and Cosine",
  goal: "I CAN graph $y = a\\sin(b(x - h)) + k$ and identify amplitude, period, phase shift and midline.",
  standards: ["F-TF.3", "F-TF.7", "F-TF.8"],
  vocabulary: [
    {
      term: "Amplitude",
      definition:
        "$|a|$ — half the distance from peak to trough; vertical stretch.",
    },
    {
      term: "Period",
      definition:
        "$\\frac{2\\pi}{|b|}$ for sine/cosine — horizontal compression/stretch.",
    },
    {
      term: "Phase shift",
      definition:
        "$h$ — horizontal shift; $\\sin(b(x-h))$ shifts right by $h$ when $b=1$.",
    },
    {
      term: "Midline",
      definition: "$y = k$ — the horizontal centerline of the wave.",
    },
    {
      term: "Five key points",
      definition:
        "One period of sine uses $x = 0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}, 2\\pi$ mapped through the transformations.",
    },
  ],
  concepts: [
    {
      id: "m12-u2-trig-graphs",
      title: "Transforming trig graphs",
      skill: "Decode $y = a\\sin(b(x-h)) + k$ into graph features.",
      lesson: {
        sections: [
          {
            heading: "Parameters",
            body: "In $y = a\\sin(b(x - h)) + k$: **amplitude** $|a|$, **period** $\\frac{2\\pi}{|b|}$, **phase shift** $h$ (right if positive), **midline** $y = k$, and **vertical shift** $k$. Negative $a$ reflects across the midline. For cosine the same rules apply — only the starting point differs.",
            figure: {
              kind: "graph",
              x: [0, 6.4],
              y: [-1.5, 1.5],
              series: [
                {
                  kind: "fn",
                  fn: { name: "sin", a: 1, b: 1, c: 0 },
                  label: "$\\sin x$",
                },
                {
                  kind: "fn",
                  fn: { name: "cos", a: 1, b: 1, c: 0 },
                  label: "$\\cos x$",
                },
              ],
              points: [
                {
                  at: [0, 1],
                  label: "$\\cos$ starts at max",
                  labelOffset: [0.5, 0.4],
                },
              ],
              caption:
                "Sine and cosine differ only in starting point; period $2\\pi$.",
            },
          },
          {
            heading: "Graphing strategy",
            body: "Find the period $T = \\frac{2\\pi}{b}$, divide into four equal parts for key points, apply amplitude around the midline, and shift horizontally by $h$. For $y = 2\\sin(3x) + 1$: amplitude $2$, period $\\frac{2\\pi}{3}$, midline $y = 1$, no shift.",
            figure: {
              kind: "graph",
              x: [0, 2.2],
              y: [-1.5, 4],
              series: [
                {
                  kind: "points",
                  label: "$y = 2\\sin(3x) + 1$",
                  points: [
                    [0, 1],
                    [0.52, 3],
                    [1.05, 1],
                    [1.57, -1],
                    [2.09, 1],
                  ],
                },
                {
                  kind: "points",
                  points: [
                    [0, 1],
                    [2.2, 1],
                  ],
                  dashed: true,
                },
              ],
              points: [
                {
                  at: [0.52, 3],
                  label: "max $= 1 + 2$",
                  labelOffset: [0.3, 0.5],
                },
                {
                  at: [1.57, -1],
                  label: "min $= 1 - 2$",
                  labelOffset: [0.3, -0.7],
                },
              ],
              caption:
                "Amplitude $2$ about midline $y = 1$; period $\\frac{2\\pi}{3}$.",
            },
          },
        ],
        keyFormulas: [
          { name: "Amplitude", statement: "$|a|$" },
          {
            name: "Period",
            statement: "$T = \\frac{2\\pi}{|b|}$ for sine/cosine",
          },
          { name: "Features", statement: "Midline $y = k$; phase shift $h$" },
        ],
        workedExample: {
          problem:
            "State amplitude, period and midline of $y = -3\\cos(2x) + 4$.",
          solution:
            "Amplitude $3$, period $\\frac{2\\pi}{2} = \\pi$, midline $y = 4$; negative sign reflects the cosine across the midline.",
          figure: {
            kind: "graph",
            x: [0, 3.3],
            y: [-1, 8],
            series: [
              {
                kind: "points",
                label: "$y = -3\\cos(2x) + 4$",
                points: [
                  [0, 1],
                  [0.39, 1.9],
                  [0.79, 4],
                  [1.18, 6.1],
                  [1.57, 7],
                  [1.96, 6.1],
                  [2.36, 4],
                  [2.75, 1.9],
                  [3.14, 1],
                ],
              },
              {
                kind: "points",
                points: [
                  [0, 4],
                  [3.2, 4],
                ],
                dashed: true,
              },
            ],
            caption:
              "Midline $y = 4$, amplitude $3$, period $\\pi$; starts at a minimum.",
          },
        },
      },
      questions: [
        {
          id: "m12-u2-trig-graphs-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The amplitude of $y = 5\\sin(x)$ is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$5$",
              },
              {
                id: "b",
                text: "$10$",
              },
              {
                id: "c",
                text: "$2\\pi$",
              },
              {
                id: "d",
                text: "$1$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amplitude",
                statement: "Amplitude = $|a|$, half peak-to-trough.",
              },
            ],
            steps: [
              {
                reasoning: "$a = 5$: amplitude $5$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $5$",
            commonErrors: ["Reporting the full peak-to-trough distance $10$."],
          },
        },
        {
          id: "m12-u2-trig-graphs-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the period of $y = \\sin(4x)$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$8\\pi$",
              },
              {
                id: "b",
                text: "$\\frac{\\pi}{2}$",
              },
              {
                id: "c",
                text: "$4\\pi$",
              },
              {
                id: "d",
                text: "$\\frac{\\pi}{4}$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Period",
                statement:
                  "$T = \\frac{2\\pi}{|b|} = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Period $= \\frac{\\pi}{2}$ — the graph oscillates faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct period.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\frac{\\pi}{2}$",
            commonErrors: [
              "Multiplying by $b$ instead of dividing $2\\pi$ by it.",
            ],
          },
        },
        {
          id: "m12-u2-trig-graphs-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $y = 2\\sin(x - \\frac{\\pi}{3})$, state the phase shift and its direction.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phase shift",
                statement: "$h = \\frac{\\pi}{3}$ to the right.",
              },
            ],
            steps: [
              {
                reasoning: "Shift right by $\\frac{\\pi}{3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct shift.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Right $\\frac{\\pi}{3}$",
            commonErrors: [
              "Reporting $-\\frac{\\pi}{3}$ — inside form shifts right for positive $h$.",
            ],
          },
        },
        {
          id: "m12-u2-trig-graphs-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Describe the graph of $y = -2\\sin(\\frac{1}{2}(x - \\pi)) + 3$: amplitude, period, midline, reflection, and phase shift.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Decode parameters",
                statement: "$a=-2$, $b=\\frac{1}{2}$, $h=\\pi$, $k=3$.",
              },
              {
                kind: "concept",
                name: "All features",
                statement:
                  "Combine amplitude, period, reflection, midline, shift.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Amplitude $2$; period $\\frac{2\\pi}{1/2} = 4\\pi$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Midline $y = 3$; negative amplitude reflects across midline (starts at minimum).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Phase shift right $\\pi$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Amp $2$, period $4\\pi$, midline $y=3$, reflected, shift $\\pi$ right",
            commonErrors: [
              "Missing the reflection from the negative amplitude.",
            ],
          },
        },
        {
          id: "m12-u2-trig-graphs-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph shows $y = 2\\sin x + 3$ with its midline (dashed). What is the midline?",
          figure: {
            kind: "graph",
            x: [0, 6.4],
            y: [-1, 6],
            series: [
              {
                kind: "points",
                label: "$y = 2\\sin x + 3$",
                points: [
                  [0, 3],
                  [1.57, 5],
                  [3.14, 3],
                  [4.71, 1],
                  [6.28, 3],
                ],
              },
              {
                kind: "points",
                points: [
                  [0, 3],
                  [6.4, 3],
                ],
                dashed: true,
              },
            ],
            points: [{ at: [1.57, 5], label: "max", labelOffset: [0.3, 0.4] }],
            caption: "The wave oscillates around the dashed line.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y = 3$" },
              { id: "b", text: "$y = 2$" },
              { id: "c", text: "$y = 1$" },
              { id: "d", text: "$y = 0$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Midline",
                statement:
                  "In $y = a\\sin x + k$, the midline is $y = k$ — here $k = 3$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The dashed line is $y = 3$, midway between the maximum $5$ and minimum $1$.",
                working: "y = 3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $y = 3$",
            commonErrors: ["Confusing the amplitude $2$ with the midline."],
          },
        },
      ],
    },
  ],
};
