import type { Lesson } from "../../../types.ts";

export const lesson21: Lesson = {
  id: "edm7-u2-lesson-2-1",
  code: "2-1",
  title: "Equivalent Fractions and Adding",
  goal: "I CAN find equivalent fractions and add and subtract fractions with different denominators.",
  standards: ["Edexcel KS3 Maths — Fractions"],
  vocabulary: [
    {
      term: "Numerator",
      definition: "The top number of a fraction — how many parts.",
    },
    {
      term: "Denominator",
      definition: "The bottom number — how many equal parts make the whole.",
    },
    {
      term: "Equivalent fraction",
      definition:
        "A fraction equal in value — e.g. $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$.",
    },
    {
      term: "Common denominator",
      definition: "A shared denominator used to add or subtract fractions.",
    },
  ],
  concepts: [
    {
      id: "edm7-u2-equivalent",
      title: "Equivalent Fractions",
      skill: "Find equivalent fractions and simplify to lowest terms.",
      lesson: {
        sections: [
          {
            heading: "What makes fractions equivalent?",
            body: "Multiplying or dividing **both** numerator and denominator by the same number keeps the value: $\\frac{1}{2} = \\frac{1 \\times 3}{2 \\times 3} = \\frac{3}{6}$. The fraction bar means division — $\\frac{1}{2} = 0.5$ regardless of how it's written.\n\n**Simplifying** goes the other way — divide top and bottom by common factors: $\\frac{12}{18} = \\frac{12 \\div 6}{18 \\div 6} = \\frac{2}{3}$. A fraction is in **lowest terms** when numerator and denominator share no common factor > 1.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 18], y: [-2.5, 2.5] },
              grid: false,
              axes: false,
              elements: [
                // 1/2 bar
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [2, 0],
                    [2, 1],
                    [0, 1],
                  ],
                  fill: "url(#g-blue)",
                },

                { t: "segment", from: [0, 0], to: [4, 0] },
                { t: "segment", from: [0, 1], to: [4, 1] },
                { t: "segment", from: [0, 0], to: [0, 1] },
                { t: "segment", from: [4, 0], to: [4, 1] },
                { t: "segment", from: [2, 0], to: [2, 1], dashed: true },
                { t: "label", at: [2, -0.6], text: "1/2", anchor: "middle" },
                // 2/4 bar
                {
                  t: "region",
                  points: [
                    [5, 0],
                    [7, 0],
                    [7, 1],
                    [5, 1],
                  ],
                  fill: "url(#g-blue)",
                },

                { t: "segment", from: [5, 0], to: [9, 0] },
                { t: "segment", from: [5, 1], to: [9, 1] },
                { t: "segment", from: [5, 0], to: [5, 1] },
                { t: "segment", from: [9, 0], to: [9, 1] },
                { t: "segment", from: [6, 0], to: [6, 1], dashed: true },
                { t: "segment", from: [7, 0], to: [7, 1], dashed: true },
                { t: "segment", from: [8, 0], to: [8, 1], dashed: true },
                { t: "label", at: [7, -0.6], text: "2/4", anchor: "middle" },
                // 3/6 bar
                {
                  t: "region",
                  points: [
                    [10, 0],
                    [13, 0],
                    [13, 1],
                    [10, 1],
                  ],
                  fill: "url(#g-blue)",
                },

                { t: "segment", from: [10, 0], to: [16, 0] },
                { t: "segment", from: [10, 1], to: [16, 1] },
                { t: "segment", from: [10, 0], to: [10, 1] },
                { t: "segment", from: [16, 0], to: [16, 1] },
                { t: "segment", from: [11, 0], to: [11, 1], dashed: true },
                { t: "segment", from: [12, 0], to: [12, 1], dashed: true },
                { t: "segment", from: [13, 0], to: [13, 1], dashed: true },
                { t: "segment", from: [14, 0], to: [14, 1], dashed: true },
                { t: "segment", from: [15, 0], to: [15, 1], dashed: true },
                { t: "label", at: [13, -0.6], text: "3/6", anchor: "middle" },
                { t: "label", at: [4.5, 0.5], text: "=", anchor: "middle" },
                { t: "label", at: [9.5, 0.5], text: "=", anchor: "middle" },
              ],
              caption:
                "The same amount is shaded in each bar: $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$.",
            },
          },
          {
            heading: "Why equivalence matters",
            body: "Equivalent fractions let us **compare** ($\\frac{2}{3}$ vs $\\frac{3}{5}$ — convert to common denominator $\\frac{10}{15}$ vs $\\frac{9}{15}$), **add/subtract** (need common denominators), and **simplify** answers.\n\n**Mixed numbers**: improper fractions ($\\frac{7}{4}$) convert to mixed ($1\\frac{3}{4}$): divide numerator by denominator — quotient is whole, remainder over denominator.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Comparing $\\frac{2}{3}$ and $\\frac{3}{5}$",
                  columns: ["Fraction", "Over 15", "Decimal"],
                  rows: [
                    ["$\\frac{2}{3}$", "$\\frac{10}{15}$", "$0.667$"],
                    ["$\\frac{3}{5}$", "$\\frac{9}{15}$", "$0.6$"],
                  ],
                  strongRows: [0],
                },
              ],
              caption:
                "$\\frac{10}{15} > \\frac{9}{15}$, so $\\frac{2}{3}$ is larger.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Equivalence",
            statement:
              "$\\frac{a}{b} = \\frac{an}{bn}$ — multiply top and bottom by same number.",
          },
          {
            name: "Lowest terms",
            statement: "Divide by HCF of numerator and denominator.",
          },
        ],
        workedExample: {
          problem: "Simplify $\\frac{24}{36}$.",
          solution:
            "HCF of 24 and 36 is 12: $\\frac{24 \\div 12}{36 \\div 12} = \\frac{2}{3}$.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Stage", "Numerator", "Denominator"],
                rows: [
                  ["Start", "$24$", "$36$"],
                  ["Divide by $2$", "$12$", "$18$"],
                  ["Divide by $2$ again", "$6$", "$9$"],
                  ["Divide by $3$", "$2$", "$3$"],
                ],
                strongRows: [3],
              },
            ],
            caption:
              "Dividing top and bottom by the same factor keeps the value.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u2-equivalent-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Which fraction is equivalent to $\\frac{1}{3}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{5}{12}$" },
              { id: "b", text: "$\\frac{3}{9}$" },
              { id: "c", text: "$\\frac{2}{5}$" },
              { id: "d", text: "$\\frac{4}{10}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equivalent fraction",
                statement: "Same value — $\\frac{3}{9} = \\frac{1}{3}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{3}{9}$ simplifies to $\\frac{1}{3}$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\frac{3}{9}$",
            commonErrors: [
              "Choosing $\\frac{4}{10}$ — looks similar but isn't equal.",
            ],
          },
        },
        {
          id: "edm7-u2-equivalent-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Simplify $\\frac{18}{24}$ to its lowest terms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Simplifying",
                statement: "Divide numerator and denominator by their HCF.",
              },
            ],
            steps: [
              { reasoning: "HCF of 18 and 24 is 6.", marks: 1, markCode: "M" },
              {
                reasoning: "$\\frac{18 \\div 6}{24 \\div 6}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$= \\frac{3}{4}$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{3}{4}$",
            commonErrors: ["Dividing by wrong factor — not lowest terms."],
          },
        },
        {
          id: "edm7-u2-equivalent-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Which is larger: $\\frac{2}{3}$ or $\\frac{3}{5}$?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Comparing fractions",
                statement:
                  "Convert to common denominator: $\\frac{10}{15}$ vs $\\frac{9}{15}$.",
              },
            ],
            steps: [
              { reasoning: "Common denominator 15.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "$\\frac{2}{3} = \\frac{10}{15}$, $\\frac{3}{5} = \\frac{9}{15}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{10}{15} > \\frac{9}{15}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{2}{3}$ is larger.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{2}{3}$",
            commonErrors: [
              "Comparing numerators/denominators separately.",
              "Cross-multiplying incorrectly.",
            ],
          },
        },
        {
          id: "edm7-u2-equivalent-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Convert between improper and mixed fractions.",
          parts: [
            {
              label: "a",
              prompt: "Write $\\frac{11}{4}$ as a mixed number.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Write $2\\frac{3}{5}$ as an improper fraction.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why conversion is useful.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Improper ↔ mixed",
                statement:
                  "Divide for improper→mixed; multiply+add for mixed→improper.",
              },
            ],
            steps: [
              {
                reasoning: "$11 \\div 4 = 2$ remainder $3$.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Whole = 2, remainder over denominator.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "$2\\frac{3}{4}$.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "$2 \\times 5 = 10$, $10 + 3 = 13$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Denominator stays 5.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "$\\frac{13}{5}$.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Mixed numbers easier to visualise.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Improper easier for multiplication/division.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer:
              "(a) $2\\frac{3}{4}$ (b) $\\frac{13}{5}$ (c) context-dependent ease",
            commonErrors: [
              "Remainder as numerator of whole.",
              "Forgetting to multiply whole by denominator.",
            ],
          },
        },
        {
          id: "edm7-u2-equivalent-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bar is divided into 6 equal parts and 4 parts are shaded. Which fraction shows the shaded amount in its lowest terms?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-2, 2.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 1],
                  [0, 1],
                ],
                fill: "url(#g-blue)",
              },
              { t: "segment", from: [0, 0], to: [6, 0] },
              { t: "segment", from: [0, 1], to: [6, 1] },
              { t: "segment", from: [0, 0], to: [0, 1] },
              { t: "segment", from: [6, 0], to: [6, 1] },
              ...[1, 2, 3, 4, 5].map((x) => ({
                t: "segment" as const,
                from: [x, 0] as [number, number],
                to: [x, 1] as [number, number],
                dashed: true,
              })),
              {
                t: "label",
                at: [3, -0.7],
                text: "6 equal parts",
                anchor: "middle",
              },
            ],
            caption: "4 of the 6 parts are shaded.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{4}{6}$" },
              { id: "b", text: "$\\frac{2}{3}$" },
              { id: "c", text: "$\\frac{3}{4}$" },
              { id: "d", text: "$\\frac{1}{2}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Reading a fraction bar",
                statement:
                  "Shaded parts over total parts, then simplify: $\\frac{4}{6} = \\frac{2}{3}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The bar shows $\\frac{4}{6}$, which simplifies to $\\frac{2}{3}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\frac{2}{3}$",
            commonErrors: [
              "Choosing $\\frac{4}{6}$ — correct value but not lowest terms.",
            ],
          },
        },
        {
          id: "edm7-u2-equivalent-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows a chain of equivalent fractions. What is the missing numerator?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Equivalent fractions",
                columns: [
                  "Fraction 1",
                  "Fraction 2",
                  "Fraction 3",
                  "Fraction 4",
                ],
                rows: [
                  [
                    "$\\frac{3}{4}$",
                    "$\\frac{6}{8}$",
                    "$\\frac{9}{?}$",
                    "$\\frac{12}{16}$",
                  ],
                ],
              },
            ],
            caption: "Each fraction equals $\\frac{3}{4}$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Missing numerator", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equivalent fraction",
                statement:
                  "$\\frac{9}{12} = \\frac{3}{4}$ — numerator and denominator both multiplied by 4.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The denominator goes $4 \\to 8 \\to ? \\to 16$; the missing denominator is 12, keeping the ratio $3:4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Numerator: $3 \\times 4 = 12$, so the missing value is $12$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12$",
            commonErrors: [
              "Multiplying only the numerator and ignoring the denominator pattern.",
            ],
          },
        },
      ],
    },
    {
      id: "edm7-u2-operations",
      title: "Adding and Subtracting Fractions",
      skill:
        "Add and subtract fractions with same and different denominators, including mixed numbers.",
      lesson: {
        sections: [
          {
            heading: "Same denominators",
            body: "When denominators match, add/subtract numerators: $\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$. Denominator stays the same — it tells how many parts make the whole.\n\n**Mixed numbers**: convert to improper first OR add wholes and fractions separately — $1\\frac{1}{4} + 2\\frac{3}{4} = 3 + \\frac{4}{4} = 3 + 1 = 4$. Watch for fractions summing to ≥ 1 — carry the whole number.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 18], y: [-2.5, 5.5] },
              grid: false,
              axes: false,
              elements: [
                // Bar 1: 3/8 + 2/8
                {
                  t: "region",
                  points: [
                    [0, 3.2],
                    [3, 3.2],
                    [3, 4.2],
                    [0, 4.2],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "region",
                  points: [
                    [3, 3.2],
                    [5, 3.2],
                    [5, 4.2],
                    [3, 4.2],
                  ],
                  fill: "url(#g-rose)",
                },
                { t: "segment", from: [0, 3.2], to: [8, 3.2] },
                { t: "segment", from: [0, 4.2], to: [8, 4.2] },
                { t: "segment", from: [0, 3.2], to: [0, 4.2] },
                { t: "segment", from: [8, 3.2], to: [8, 4.2] },
                { t: "segment", from: [3, 3.2], to: [3, 4.2], dashed: true },
                { t: "segment", from: [5, 3.2], to: [5, 4.2], dashed: true },
                { t: "label", at: [1.5, 3.7], text: "3/8", anchor: "middle" },
                { t: "label", at: [4, 3.7], text: "2/8", anchor: "middle" },
                {
                  t: "label",
                  at: [4, 2.3],
                  text: "3/8 + 2/8",
                  anchor: "middle",
                },
                // Bar 2: result 5/8
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [5, 0],
                    [5, 1],
                    [0, 1],
                  ],
                  fill: "url(#g-green)",
                },
                { t: "segment", from: [0, 0], to: [8, 0] },
                { t: "segment", from: [0, 1], to: [8, 1] },
                { t: "segment", from: [0, 0], to: [0, 1] },
                { t: "segment", from: [8, 0], to: [8, 1] },
                { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
                { t: "segment", from: [5, 0], to: [5, 1], dashed: true },
                { t: "label", at: [4, 0.5], text: "5/8", anchor: "middle" },
                {
                  t: "label",
                  at: [4, -0.7],
                  text: "total shaded",
                  anchor: "middle",
                },
              ],
              caption:
                "$\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$ — the denominator stays the same.",
            },
          },
          {
            heading: "Different denominators",
            body: "Find a **common denominator** — usually LCM of the denominators. $\\frac{1}{2} + \\frac{1}{3}$: LCM is 6 → $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.\n\n**Subtracting**: may need borrowing — $2\\frac{1}{4} - \\frac{3}{4}$: convert to $\\frac{9}{4} - \\frac{3}{4} = \\frac{6}{4} = 1\\frac{1}{2}$. Always simplify the final answer.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "$\\frac{1}{2} + \\frac{1}{3}$ using LCM $= 6$",
                  columns: ["Original", "Over 6", "Change"],
                  rows: [
                    [
                      "$\\frac{1}{2}$",
                      "$\\frac{3}{6}$",
                      "$\\times 3$ top and bottom",
                    ],
                    [
                      "$\\frac{1}{3}$",
                      "$\\frac{2}{6}$",
                      "$\\times 2$ top and bottom",
                    ],
                    ["Sum", "$\\frac{5}{6}$", ""],
                  ],
                  strongRows: [2],
                },
              ],
              caption:
                "Both fractions are rewritten over the common denominator 6.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Adding fractions",
            statement:
              "Common denominator first, then add/subtract numerators.",
          },
          {
            name: "LCM method",
            statement: "Use LCM of denominators as common denominator.",
          },
        ],
        workedExample: {
          problem: "Calculate $\\frac{2}{3} + \\frac{1}{4}$.",
          solution:
            "LCM of 3 and 4 is 12: $\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Fraction", "Over 12", "Multiplier"],
                rows: [
                  ["$\\frac{2}{3}$", "$\\frac{8}{12}$", "$\\times 4$"],
                  ["$\\frac{1}{4}$", "$\\frac{3}{12}$", "$\\times 3$"],
                  ["Sum", "$\\frac{11}{12}$", ""],
                ],
                strongRows: [2],
              },
            ],
            caption: "LCM of 3 and 4 is 12 — rewrite both fractions over 12.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u2-operations-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate $\\frac{3}{7} + \\frac{2}{7}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Same denominator addition",
                statement: "Add numerators, keep denominator.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{5}{7}$ — numerators add, denominator stays.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\frac{5}{7}$",
            commonErrors: ["Adding denominators — $\\frac{5}{14}$."],
          },
        },
        {
          id: "edm7-u2-operations-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate $\\frac{1}{2} + \\frac{1}{3}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Common denominator",
                statement: "LCM of 2 and 3 is 6.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{1}{2} = \\frac{3}{6}$, $\\frac{1}{3} = \\frac{2}{6}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final answer $\\frac{5}{6}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{5}{6}$",
            commonErrors: ["Adding denominators.", "Wrong common denominator."],
          },
        },
        {
          id: "edm7-u2-operations-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate $1\\frac{2}{5} + 2\\frac{1}{3}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Mixed number addition",
                statement:
                  "Convert to improper or add wholes + fractions separately.",
              },
            ],
            steps: [
              {
                reasoning: "Improper: $\\frac{7}{5} + \\frac{7}{3}$ — LCM 15.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{21}{15} + \\frac{35}{15} = \\frac{56}{15}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert back: $3\\frac{11}{15}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check: $1 + 2 = 3$ wholes, fractions sum $> 1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3\\frac{11}{15}$",
            commonErrors: [
              "Adding wholes and denominators.",
              "Not converting back to mixed.",
            ],
          },
        },
        {
          id: "edm7-u2-operations-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A recipe needs $\\frac{3}{4}$ cup of flour for pancakes and $1\\frac{1}{2}$ cups for waffles. How much flour total?",
          parts: [
            {
              label: "a",
              prompt: "Write $1\\frac{1}{2}$ as an improper fraction.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find a common denominator and add.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Give the answer as a mixed number.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fraction addition",
                statement:
                  "Convert mixed to improper, find common denominator, add.",
              },
            ],
            steps: [
              {
                reasoning: "$1\\frac{1}{2} = \\frac{3}{2}$.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Common denominator of 4 and 2 is 4.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "$\\frac{3}{4} + \\frac{6}{4} = \\frac{9}{4}$.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Addition correct.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "$\\frac{9}{4} = 2\\frac{1}{4}$ cups.",
                marks: 2,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer: "$2\\frac{1}{4}$ cups",
            commonErrors: [
              "Adding denominators.",
              "Leaving improper fraction.",
            ],
          },
        },
        {
          id: "edm7-u2-operations-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The first bar shows $\\frac{3}{8}$ shaded blue and $\\frac{2}{8}$ shaded red. What is the total shaded on the first bar?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 10], y: [-2, 3.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "region",
                points: [
                  [0, 1.6],
                  [3, 1.6],
                  [3, 2.6],
                  [0, 2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "region",
                points: [
                  [3, 1.6],
                  [5, 1.6],
                  [5, 2.6],
                  [3, 2.6],
                ],
                fill: "url(#g-rose)",
              },
              { t: "segment", from: [0, 1.6], to: [8, 1.6] },
              { t: "segment", from: [0, 2.6], to: [8, 2.6] },
              { t: "segment", from: [0, 1.6], to: [0, 2.6] },
              { t: "segment", from: [8, 1.6], to: [8, 2.6] },
              { t: "segment", from: [3, 1.6], to: [3, 2.6], dashed: true },
              { t: "segment", from: [5, 1.6], to: [5, 2.6], dashed: true },
              { t: "label", at: [4, 0.8], text: "eighths", anchor: "middle" },
              {
                t: "region",
                points: [
                  [0, -0.4],
                  [5, -0.4],
                  [5, 0.6],
                  [0, 0.6],
                ],
                fill: "url(#g-green)",
              },
              { t: "segment", from: [0, -0.4], to: [8, -0.4] },
              { t: "segment", from: [0, 0.6], to: [8, 0.6] },
              { t: "segment", from: [0, -0.4], to: [0, 0.6] },
              { t: "segment", from: [8, -0.4], to: [8, 0.6] },
              { t: "label", at: [4, 1.1], text: "?", anchor: "middle" },
            ],
            caption: "Both shaded parts have the same-sized pieces.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{5}{8}$" },
              { id: "b", text: "$\\frac{6}{8}$" },
              { id: "c", text: "$\\frac{5}{16}$" },
              { id: "d", text: "$\\frac{1}{2}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Adding same-denominator fractions",
                statement: "$\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Same denominator: add numerators, $3 + 2 = 5$ over 8.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac{5}{8}$",
            commonErrors: ["Adding denominators to get $\\frac{5}{16}$."],
          },
        },
        {
          id: "edm7-u2-operations-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the steps used to calculate $\\frac{1}{4} + \\frac{1}{6}$. What is the final answer?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Working", "Value"],
                rows: [
                  ["LCM of 4 and 6", "$\\operatorname{lcm}(4,6)$", "$12$"],
                  [
                    "Rewrite $\\frac{1}{4}$",
                    "$\\frac{1 \\times 3}{4 \\times 3}$",
                    "$\\frac{3}{12}$",
                  ],
                  [
                    "Rewrite $\\frac{1}{6}$",
                    "$\\frac{1 \\times 2}{6 \\times 2}$",
                    "$\\frac{2}{12}$",
                  ],
                  ["Add", "$\\frac{3}{12} + \\frac{2}{12}$", "$?$"],
                ],
              },
            ],
            caption: "Common denominator is 12.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{5}{12}$" },
              { id: "b", text: "$\\frac{2}{10}$" },
              { id: "c", text: "$\\frac{1}{2}$" },
              { id: "d", text: "$\\frac{5}{6}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Common denominator addition",
                statement: "$\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "With denominator 12 for both, add numerators: $3 + 2 = 5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{5}{12}$ is already in lowest terms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac{5}{12}$",
            commonErrors: [
              "Adding denominators: $\\frac{1}{4} + \\frac{1}{6} \\neq \\frac{2}{10}$.",
            ],
          },
        },
      ],
    },
  ],
};
