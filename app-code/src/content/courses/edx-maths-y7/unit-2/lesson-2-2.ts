import type { Lesson } from "../../../types.ts";

export const lesson22: Lesson = {
  id: "edm7-u2-lesson-2-2",
  code: "2-2",
  title: "Multiplying Fractions and Decimals",
  goal: "I CAN multiply fractions by whole numbers and fractions, and convert between fractions and decimals.",
  standards: ["Edexcel KS3 Maths — Fractions"],
  vocabulary: [
    { term: "Product", definition: "The result of multiplication." },
    {
      term: "Reciprocal",
      definition:
        "The fraction flipped upside down — e.g. reciprocal of $\\frac{3}{4}$ is $\\frac{4}{3}$.",
    },
    {
      term: "Terminating decimal",
      definition: "A decimal that ends — e.g. $0.5$, $0.75$.",
    },
    {
      term: "Recurring decimal",
      definition:
        "A decimal with a repeating pattern — e.g. $0.333\\ldots = \\frac{1}{3}$.",
    },
  ],
  concepts: [
    {
      id: "edm7-u2-multiply",
      title: "Multiplying Fractions",
      skill:
        "Multiply fractions by whole numbers and by other fractions, including mixed numbers.",
      lesson: {
        sections: [
          {
            heading: "Fraction × whole number",
            body: "Multiply the numerator by the whole number, keep the denominator: $\\frac{2}{5} \\times 3 = \\frac{6}{5} = 1\\frac{1}{5}$. Equivalently, multiply then simplify — or simplify first if possible.\n\n**Mixed numbers**: convert to improper first — $2\\frac{1}{3} \\times 3 = \\frac{7}{3} \\times 3 = 7$. Or multiply wholes and fractions separately: $2 \\times 3 = 6$, $\\frac{1}{3} \\times 3 = 1$, total $7$.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 13], y: [-4.5, 8.5] },
              grid: false,
              axes: false,
              elements: [
                // Three copies of 2/5
                ...[0, 1, 2].flatMap((i) => {
                  const y = 5.4 - i * 1.7;
                  return [
                    {
                      t: "region" as const,
                      points: [
                        [0, y],
                        [2, y],
                        [2, y + 1],
                        [0, y + 1],
                      ] as [number, number][],
                      fill: "url(#g-blue)",
                    },
                    {
                      t: "segment" as const,
                      from: [0, y] as [number, number],
                      to: [5, y] as [number, number],
                    },
                    {
                      t: "segment" as const,
                      from: [0, y + 1] as [number, number],
                      to: [5, y + 1] as [number, number],
                    },
                    {
                      t: "segment" as const,
                      from: [0, y] as [number, number],
                      to: [0, y + 1] as [number, number],
                    },
                    {
                      t: "segment" as const,
                      from: [5, y] as [number, number],
                      to: [5, y + 1] as [number, number],
                    },
                    {
                      t: "segment" as const,
                      from: [1, y] as [number, number],
                      to: [1, y + 1] as [number, number],
                      dashed: true,
                    },
                    {
                      t: "segment" as const,
                      from: [2, y] as [number, number],
                      to: [2, y + 1] as [number, number],
                      dashed: true,
                    },
                    {
                      t: "segment" as const,
                      from: [3, y] as [number, number],
                      to: [3, y + 1] as [number, number],
                      dashed: true,
                    },
                    {
                      t: "segment" as const,
                      from: [4, y] as [number, number],
                      to: [4, y + 1] as [number, number],
                      dashed: true,
                    },
                    {
                      t: "label" as const,
                      at: [2.5, y + 0.5] as [number, number],
                      text: "2/5",
                      anchor: "middle" as const,
                    },
                  ];
                }),
                { t: "label", at: [6.4, 4.6], text: "x 3", anchor: "middle" },
                { t: "label", at: [2.5, 0.6], text: "=", anchor: "middle" },
                // Result: 6/5 = one whole bar + 1/5
                {
                  t: "region",
                  points: [
                    [0, -1.6],
                    [5, -1.6],
                    [5, -0.6],
                    [0, -0.6],
                  ],
                  fill: "url(#g-green)",
                },
                {
                  t: "region",
                  points: [
                    [0, -3.4],
                    [1, -3.4],
                    [1, -2.4],
                    [0, -2.4],
                  ],
                  fill: "url(#g-green)",
                },
                { t: "segment", from: [0, -1.6], to: [5, -1.6] },
                { t: "segment", from: [0, -0.6], to: [5, -0.6] },
                { t: "segment", from: [0, -1.6], to: [0, -0.6] },
                { t: "segment", from: [5, -1.6], to: [5, -0.6] },
                { t: "segment", from: [0, -3.4], to: [5, -3.4] },
                { t: "segment", from: [0, -2.4], to: [5, -2.4] },
                { t: "segment", from: [0, -3.4], to: [0, -2.4] },
                { t: "segment", from: [5, -3.4], to: [5, -2.4] },
                { t: "segment", from: [1, -3.4], to: [1, -2.4], dashed: true },
                { t: "segment", from: [2, -3.4], to: [2, -2.4], dashed: true },
                { t: "segment", from: [3, -3.4], to: [3, -2.4], dashed: true },
                { t: "segment", from: [4, -3.4], to: [4, -2.4], dashed: true },
                {
                  t: "label",
                  at: [2.5, -1.1],
                  text: "1 whole",
                  anchor: "middle",
                },
                { t: "label", at: [2.5, -2.9], text: "1/5", anchor: "middle" },
                {
                  t: "label",
                  at: [6.4, -2],
                  text: "6/5 = 1 1/5",
                  anchor: "middle",
                },
              ],
              caption:
                "$\\frac{2}{5} \\times 3$: three lots of two fifths makes six fifths.",
            },
          },
          {
            heading: "Fraction × fraction",
            body: "Multiply numerators together, denominators together — **no common denominator needed**: $\\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$. This works because you're finding a fraction of a fraction.\n\n**Cancel before multiplying** to simplify: $\\frac{3}{4} \\times \\frac{8}{9} = \\frac{1}{4} \\times \\frac{8}{3} = \\frac{8}{12} = \\frac{2}{3}$ — cross-cancel 3 and 9, 8 and 4. Answer should always be simplified.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 8], y: [-2, 5] },
              grid: false,
              axes: false,
              elements: [
                // Whole rectangle: 3 rows × 5 columns = 15 cells
                { t: "segment", from: [0, 0], to: [5, 0] },
                { t: "segment", from: [0, 3], to: [5, 3] },
                { t: "segment", from: [0, 0], to: [0, 3] },
                { t: "segment", from: [5, 0], to: [5, 3] },
                ...[1, 2, 3, 4].map((x) => ({
                  t: "segment" as const,
                  from: [x, 0] as [number, number],
                  to: [x, 3] as [number, number],
                  dashed: true,
                })),
                ...[1, 2].map((y) => ({
                  t: "segment" as const,
                  from: [0, y] as [number, number],
                  to: [5, y] as [number, number],
                  dashed: true,
                })),
                // Shaded: 2 of 3 rows AND 4 of 5 columns → 8 of 15 cells
                {
                  t: "region",
                  points: [
                    [0, 1],
                    [4, 1],
                    [4, 3],
                    [0, 3],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [2, 2], text: "8/15", anchor: "middle" },
                {
                  t: "label",
                  at: [2.5, 3.6],
                  text: "4/5 of each row",
                  anchor: "middle",
                },
                { t: "label", at: [-0.9, 1.5], text: "2/3", anchor: "middle" },
              ],
              caption:
                "$\\frac{2}{3} \\times \\frac{4}{5}$: shade $\\frac{2}{3}$ of the rows, then $\\frac{4}{5}$ of each — $\\frac{8}{15}$ of the whole.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Fraction multiplication",
            statement:
              "$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}$ — no common denominator needed.",
          },
          {
            name: "Cancel first",
            statement: "Simplify before multiplying for easier working.",
          },
        ],
        workedExample: {
          problem: "Calculate $\\frac{3}{8} \\times \\frac{4}{9}$.",
          solution:
            "Cross-cancel: $\\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$. Or direct: $\\frac{12}{72} = \\frac{1}{6}$.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Method", "Working", "Result"],
                rows: [
                  [
                    "Direct",
                    "$\\frac{3 \\times 4}{8 \\times 9} = \\frac{12}{72}$",
                    "$\\frac{12}{72}$",
                  ],
                  ["Simplify", "divide top and bottom by 12", "$\\frac{1}{6}$"],
                  [
                    "Cross-cancel",
                    "$\\frac{1}{2} \\times \\frac{1}{3}$",
                    "$\\frac{1}{6}$",
                  ],
                ],
                strongRows: [2],
              },
            ],
            caption:
              "Both methods give $\\frac{1}{6}$ — cancelling first is quicker.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u2-multiply-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate $\\frac{3}{5} \\times 4$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction × whole",
                statement: "Multiply numerator by whole number.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{12}{5} = 2\\frac{2}{5}$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$2\\frac{2}{5}$",
            commonErrors: ["Multiplying denominator too — $\\frac{12}{20}$."],
          },
        },
        {
          id: "edm7-u2-multiply-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate $\\frac{2}{3} \\times \\frac{3}{4}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction × fraction",
                statement:
                  "Numerators × numerators, denominators × denominators, then simplify.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{2 \\times 3}{3 \\times 4} = \\frac{6}{12}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify: $\\frac{6}{12} = \\frac{1}{2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final answer $\\frac{1}{2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{1}{2}$",
            commonErrors: ["Not simplifying — leaving $\\frac{6}{12}$."],
          },
        },
        {
          id: "edm7-u2-multiply-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate $1\\frac{1}{2} \\times \\frac{2}{3}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Mixed × fraction",
                statement: "Convert mixed to improper first.",
              },
            ],
            steps: [
              {
                reasoning: "$1\\frac{1}{2} = \\frac{3}{2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{3}{2} \\times \\frac{2}{3} = \\frac{6}{6} = 1$.",
                marks: 2,
                markCode: "M",
              },
              { reasoning: "Final answer $1$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$1$",
            commonErrors: [
              "Multiplying wholes and fractions separately incorrectly.",
            ],
          },
        },
        {
          id: "edm7-u2-multiply-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A baker makes $\\frac{3}{4}$ kg of dough per batch. She makes $2\\frac{2}{3}$ batches for an order.",
          parts: [
            {
              label: "a",
              prompt: "Write $2\\frac{2}{3}$ as an improper fraction.",
              marks: 2,
            },
            { label: "b", prompt: "Calculate total dough needed.", marks: 4 },
            {
              label: "c",
              prompt: "Is this more or less than 2 kg? Explain.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction multiplication in context",
                statement: "Convert mixed to improper, multiply, simplify.",
              },
            ],
            steps: [
              {
                reasoning: "$2\\frac{2}{3} = \\frac{8}{3}$.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "$\\frac{3}{4} \\times \\frac{8}{3}$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning:
                  "Cross-cancel: $\\frac{1}{4} \\times \\frac{8}{1} = \\frac{8}{4} = 2$.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Total = 2 kg.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Exactly 2 kg — neither more nor less.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Reason: product equals exactly 2.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer: "(a) $\\frac{8}{3}$ (b) 2 kg (c) exactly 2 kg",
            commonErrors: ["Wrong improper conversion.", "Not simplifying."],
          },
        },
        {
          id: "edm7-u2-multiply-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The grid shows $\\frac{1}{2} \\times \\frac{3}{4}$: the rectangle is split into 2 rows and 4 columns. What fraction of the whole grid is shaded?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-1.5, 3.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [4, 0] },
              { t: "segment", from: [0, 2], to: [4, 2] },
              { t: "segment", from: [0, 0], to: [0, 2] },
              { t: "segment", from: [4, 0], to: [4, 2] },
              ...[1, 2, 3].map((x) => ({
                t: "segment" as const,
                from: [x, 0] as [number, number],
                to: [x, 2] as [number, number],
                dashed: true,
              })),
              { t: "segment", from: [0, 1], to: [4, 1], dashed: true },
              {
                t: "region",
                points: [
                  [0, 0],
                  [3, 0],
                  [3, 1],
                  [0, 1],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "label",
                at: [2, -0.7],
                text: "3/4 of the width",
                anchor: "middle",
              },
              { t: "label", at: [-1.2, 1], text: "1/2", anchor: "middle" },
            ],
            caption:
              "Shaded cells: $3 \\times 1 = 3$ of the $4 \\times 2 = 8$ cells.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{3}{8}$" },
              { id: "b", text: "$\\frac{3}{4}$" },
              { id: "c", text: "$\\frac{1}{2}$" },
              { id: "d", text: "$\\frac{3}{6}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction of a fraction",
                statement:
                  "$\\frac{1}{2} \\times \\frac{3}{4} = \\frac{3}{8}$ — 3 shaded cells of 8.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The shaded region is $\\frac{3}{4}$ of half the grid: $\\frac{1}{2} \\times \\frac{3}{4} = \\frac{3}{8}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Matches $\\frac{3}{8}$ — 3 of the 8 cells.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac{3}{8}$",
            commonErrors: [
              "Answering $\\frac{3}{4}$ — ignoring the $\\frac{1}{2}$ factor.",
            ],
          },
        },
        {
          id: "edm7-u2-multiply-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The table shows the calculation $\\frac{3}{4} \\times 6$ worked out in steps. What is the final answer?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Working", "Value"],
                rows: [
                  ["Multiply numerator", "$3 \\times 6$", "$\\frac{18}{4}$"],
                  ["As a mixed number", "$18 \\div 4$", "$4\\frac{2}{4}$"],
                  [
                    "Simplify",
                    "$\\frac{2}{4} = \\frac{1}{2}$",
                    "$4\\frac{1}{2}$",
                  ],
                ],
                strongRows: [2],
              },
            ],
            caption: "Keep simplifying until the fraction is in lowest terms.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4\\frac{1}{2}$" },
              { id: "b", text: "$\\frac{18}{4}$" },
              { id: "c", text: "$4\\frac{2}{4}$" },
              { id: "d", text: "$24$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Simplify the final answer",
                statement: "$\\frac{18}{4} = 4\\frac{1}{2}$ in lowest terms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The last row gives the simplified answer $4\\frac{1}{2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$4\\frac{2}{4}$ is not fully simplified.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $4\\frac{1}{2}$",
            commonErrors: [
              "Stopping at $\\frac{18}{4}$ or $4\\frac{2}{4}$ without simplifying.",
            ],
          },
        },
      ],
    },
    {
      id: "edm7-u2-decimals",
      title: "Fractions and Decimals",
      skill:
        "Convert between fractions and decimals, including recurring decimals.",
      lesson: {
        sections: [
          {
            heading: "Fraction → decimal",
            body: "Divide numerator by denominator: $\\frac{3}{4} = 3 \\div 4 = 0.75$. **Terminating** decimals end exactly ($\\frac{1}{2} = 0.5$, $\\frac{3}{8} = 0.375$). **Recurring** decimals repeat forever: $\\frac{1}{3} = 0.333\\ldots$, $\\frac{2}{3} = 0.666\\ldots$, $\\frac{1}{6} = 0.1666\\ldots$.\n\n**Decimal → fraction**: terminating decimals read as tenths/hundredths — $0.75 = \\frac{75}{100} = \\frac{3}{4}$. Recurring need algebra: $x = 0.333\\ldots$, $10x = 3.333\\ldots$, $9x = 3$, $x = \\frac{1}{3}$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Fraction → decimal",
                  columns: ["Fraction", "Decimal", "Type"],
                  rows: [
                    ["$\\frac{1}{2}$", "$0.5$", "terminating"],
                    ["$\\frac{1}{4}$", "$0.25$", "terminating"],
                    ["$\\frac{3}{8}$", "$0.375$", "terminating"],
                    ["$\\frac{1}{3}$", "$0.333\\ldots$", "recurring"],
                    ["$\\frac{2}{3}$", "$0.666\\ldots$", "recurring"],
                    ["$\\frac{1}{6}$", "$0.1666\\ldots$", "recurring"],
                  ],
                },
              ],
              caption:
                "Denominators with only factors 2 and 5 give terminating decimals.",
            },
          },
          {
            heading: "Converting in context",
            body: "Decimals are easier for money and measurement; fractions for exact ratios. **Percentage** is a fraction out of 100 — $\\frac{1}{4} = 25\\%$, $0.3 = 30\\%$, $\\frac{3}{5} = 60\\%$.\n\n**Equivalent forms**: $\\frac{1}{2} = 0.5 = 50\\%$ — same value, three representations. Choose the most convenient for the problem.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Three forms of the same value",
                  columns: ["Fraction", "Decimal", "Percentage"],
                  rows: [
                    ["$\\frac{1}{2}$", "$0.5$", "$50\\%$"],
                    ["$\\frac{1}{4}$", "$0.25$", "$25\\%$"],
                    ["$\\frac{3}{5}$", "$0.6$", "$60\\%$"],
                    ["$\\frac{7}{10}$", "$0.7$", "$70\\%$"],
                  ],
                },
              ],
              caption: "Each row shows one value written three ways.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Fraction → decimal",
            statement: "Divide numerator by denominator.",
          },
          {
            name: "Decimal → fraction",
            statement:
              "Read decimal places: $0.75 = \\frac{75}{100} = \\frac{3}{4}$.",
          },
        ],
        workedExample: {
          problem: "Convert $\\frac{5}{8}$ to a decimal and percentage.",
          solution: "$5 \\div 8 = 0.625 = 62.5\\%$.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Form", "Value"],
                rows: [
                  ["Fraction", "$\\frac{5}{8}$"],
                  ["Decimal", "$0.625$"],
                  ["Percentage", "$62.5\\%$"],
                ],
                strongRows: [2],
              },
            ],
            caption:
              "Divide by 8, then multiply the decimal by 100 for the percentage.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u2-decimals-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write $\\frac{3}{4}$ as a decimal.",
          response: {
            type: "numeric",
            parts: [{ label: "Decimal", answer: 0.75 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction → decimal",
                statement: "Divide numerator by denominator.",
              },
            ],
            steps: [
              {
                reasoning: "$3 \\div 4 = 0.75$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.75$",
            commonErrors: [
              "Answering 0.34 — reading digits instead of dividing.",
            ],
          },
        },
        {
          id: "edm7-u2-decimals-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write $0.6$ as a fraction in its simplest form.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Decimal → fraction",
                statement: "$0.6 = \\frac{6}{10} = \\frac{3}{5}$.",
              },
            ],
            steps: [
              { reasoning: "$0.6 = \\frac{6}{10}$.", marks: 1, markCode: "M" },
              { reasoning: "Simplify by HCF 2.", marks: 1, markCode: "M" },
              { reasoning: "$= \\frac{3}{5}$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{3}{5}$",
            commonErrors: ["Leaving $\\frac{6}{10}$ unsimplified."],
          },
        },
        {
          id: "edm7-u2-decimals-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Express $\\frac{2}{3}$ as a recurring decimal.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Recurring decimal",
                statement: "$\\frac{2}{3} = 0.666\\ldots$ — 6 repeats forever.",
              },
            ],
            steps: [
              {
                reasoning: "$2 \\div 3 = 0.666\\ldots$.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Recognise recurring pattern.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write as $0.\\dot{6}$ or $0.666\\ldots$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.666\\ldots$ (or $0.\\dot{6}$)",
            commonErrors: ["Rounding to 0.67 — losing exactness."],
          },
        },
        {
          id: "edm7-u2-decimals-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Three students scored $\\frac{7}{10}$, $0.75$ and $72\\%$ on a test.",
          parts: [
            {
              label: "a",
              prompt: "Convert all three to percentages.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Rank them from highest to lowest.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why converting helps comparison.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Equivalent forms",
                statement:
                  "Convert to common form (percentages) for easy comparison.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{7}{10} = 70\\%$.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "$0.75 = 75\\%$.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "$72\\%$ stays.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "All three converted correctly.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "$75\\% > 72\\% > 70\\%$ — ranking correct.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "0.75 first, then 72%, then 70%.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Common form makes comparison instant.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Avoids mental conversion errors.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer:
              "(a) 70%, 75%, 72% (b) 0.75 > 72% > 70% (c) common form",
            commonErrors: [
              "Wrong conversions.",
              "Comparing different forms directly.",
            ],
          },
        },
        {
          id: "edm7-u2-decimals-q5",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The table shows fractions converted to decimals. What is the missing decimal for $\\frac{3}{8}$?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Fraction", "Decimal"],
                rows: [
                  ["$\\frac{1}{2}$", "$0.5$"],
                  ["$\\frac{1}{4}$", "$0.25$"],
                  ["$\\frac{3}{8}$", "$?$"],
                  ["$\\frac{1}{8}$", "$0.125$"],
                ],
              },
            ],
            caption: "Divide the numerator by the denominator.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Decimal", answer: 0.375 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction → decimal",
                statement: "$3 \\div 8 = 0.375$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide 3 by 8 (or use $\\frac{1}{8} = 0.125$ and triple it).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{3}{8} = 0.375$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.375$",
            commonErrors: [
              "Answering 0.38 — rounding instead of exact division.",
            ],
          },
        },
        {
          id: "edm7-u2-decimals-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The table pairs fractions with their decimal expansions. Which fraction produces the recurring decimal $0.444\\ldots$?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Fraction", "Decimal"],
                rows: [
                  ["$\\frac{1}{4}$", "$0.25$"],
                  ["$\\frac{2}{5}$", "$0.4$"],
                  ["$?$", "$0.444\\ldots$"],
                  ["$\\frac{5}{8}$", "$0.625$"],
                ],
              },
            ],
            caption:
              "One decimal repeats a digit forever — a recurring decimal.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{4}{9}$" },
              { id: "b", text: "$\\frac{4}{11}$" },
              { id: "c", text: "$\\frac{2}{5}$" },
              { id: "d", text: "$\\frac{4}{10}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Recurring decimal",
                statement: "$\\frac{4}{9} = 0.444\\ldots$ — the 4 repeats.",
              },
            ],
            steps: [
              {
                reasoning: "Check each option: $4 \\div 9 = 0.444\\ldots$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{4}{11} = 0.3636\\ldots$ and $\\frac{4}{10} = 0.4$ do not match.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac{4}{9}$",
            commonErrors: [
              "Choosing $\\frac{4}{10}$ — that equals the terminating decimal 0.4.",
            ],
          },
        },
      ],
    },
  ],
};
