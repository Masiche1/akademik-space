import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "satm-u3-lesson-3-1",
  code: "3-1",
  title: "Ratios and Percentages",
  goal: "I CAN solve problems involving ratios, rates, and percentages.",
  standards: ["SAT M 3.x"],
  vocabulary: [
    {
      term: "Ratio",
      definition: "Comparison of quantities — $a:b$ or $\\frac{a}{b}$.",
    },
    {
      term: "Rate",
      definition: "Ratio with different units — miles/hour, dollars/item.",
    },
    { term: "Percent", definition: "Per hundred — $x\\% = \\frac{x}{100}$." },
    {
      term: "Percent change",
      definition:
        "$\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%$.",
    },
    {
      term: "Proportion",
      definition: "Equal ratios — $\\frac{a}{b} = \\frac{c}{d}$.",
    },
    {
      term: "Unit rate",
      definition: "Rate per single unit — cost per item, speed per hour.",
    },
  ],
  concepts: [
    {
      id: "satm-u3-ratios-percent",
      title: "Ratios and percentages",
      skill: "Solve problems with ratios, rates, and percent change.",
      lesson: {
        sections: [
          {
            heading: "Ratio and proportion",
            body: "Ratio $a:b$ compares quantities. Proportion $\\frac{a}{b} = \\frac{c}{d}$ solves for unknowns — cross-multiply: $ad = bc$. Scale ratios up/down by multiplying both parts by same factor. Unit rate = rate per ONE unit — fastest way to compare prices/speeds.",
          },
          {
            heading: "Percent problems",
            body: "Percent = per hundred. Percent change $= \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%$. Successive percent changes MULTIPLY, not add: 20% increase then 20% decrease = $1.2 \\times 0.8 = 0.96$ = 4% net decrease, NOT 0%.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Successive changes on $\\$100$",
                  columns: ["Step", "Multiplier", "Amount"],
                  rows: [
                    ["Start", "—", "$100.00$"],
                    ["$+20\\%$", "$\\times 1.20$", "$120.00$"],
                    ["$-20\\%$", "$\\times 0.80$", "$96.00$"],
                    ["Net", "$1.20 \\times 0.80 = 0.96$", "$-4\\%$"],
                  ],
                  strongRows: [3],
                },
              ],
              caption:
                "Each percent applies to the NEW amount — multiply the factors.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Proportion",
            statement: "$\\frac{a}{b} = \\frac{c}{d} \\Rightarrow ad = bc$",
          },
          {
            name: "Percent change",
            statement:
              "$\\frac{\\text{new}-\\text{old}}{\\text{old}} \\times 100$",
          },
        ],
        workedExample: {
          problem:
            "A $\\$40$ item is discounted 25%, then another 10% off the sale price. Final price?",
          solution:
            "After 25% off: $40 \\times 0.75 = 30$. After 10% off: $30 \\times 0.90 = 27$. Final: $\\$27$ — NOT $40 \\times 0.65 = 26$ (percents don't add).",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Discount steps",
                columns: ["Step", "Calculation", "Price"],
                rows: [
                  ["Original", "—", "$\\$40.00$"],
                  ["25% off", "$40 \\times 0.75$", "$\\$30.00$"],
                  ["10% off sale", "$30 \\times 0.90$", "$\\$27.00$"],
                ],
                strongRows: [2],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "satm-u3-ratios-percent-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ratio $3:5$ means ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3 plus 5",
              },
              {
                id: "b",
                text: "3 compared to 5",
              },
              {
                id: "c",
                text: "3 out of 5",
              },
              {
                id: "d",
                text: "3 times 5",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ratio",
                statement: "Comparison of parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ratio $3:5$ compares quantities — for every 3 of one, 5 of other; total parts = 8.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 to 5 comparison",
            commonErrors: ["Confusing with fraction or sum."],
          },
        },
        {
          id: "satm-u3-ratios-percent-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "If $\\frac{x}{4} = \\frac{9}{12}$, then $x = $ ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3",
              },
              {
                id: "b",
                text: "6",
              },
              {
                id: "c",
                text: "9",
              },
              {
                id: "d",
                text: "12",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Cross-multiply",
                statement: "$12x = 36$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cross-multiply: $12x = 4 \\times 9 = 36$ → $x = 3$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Not simplifying $\\frac{9}{12} = \\frac{3}{4}$ first.",
            ],
          },
        },
        {
          id: "satm-u3-ratios-percent-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "A price increases 20% then decreases 20%. What is the net percent change?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Net %",
                answer: -4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Multiply factors",
                statement: "$1.2 \\times 0.8$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$1.20 \\times 0.80 = 0.96$ → net change $= 0.96 - 1 = -0.04 = -4\\%$ (4% decrease).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $-4\\%$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$-4\\%$",
            commonErrors: [
              "Adding 20% and -20% = 0% — percents multiply, not add.",
            ],
          },
        },
        {
          id: "satm-u3-ratios-percent-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why successive percent changes multiply rather than add, with an example.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Compounding",
                statement: "Each % applies to new base.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each percent change applies to the NEW amount, not the original — 20% increase makes $100 → $120$; 20% decrease applies to $120$, not $100$: $120 \\times 0.8 = 96$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Multiplicative: $1.2 \\times 0.8 = 0.96$ → net $-4\\%$; additive would wrongly give $100 \\times (1 + 0.2 - 0.2) = 100$ → 0%.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The base keeps changing — that's why percents compound multiplicatively.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Multiply factors — base changes each time",
            commonErrors: ["Adding successive percents."],
          },
        },
        {
          id: "satm-u3-ratios-percent-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows successive changes applied to a $\\$80$ jacket. What is the final price?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Price changes",
                columns: ["Step", "Change", "Price"],
                rows: [
                  ["Start", "—", "$\\$80.00$"],
                  ["Step 1", "$+20\\%$", "$96.00$"],
                  ["Step 2", "$-10\\%$", "$86.40$"],
                ],
                strongRows: [2],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Final price", answer: 86.4, unit: "dollars" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Apply successive factors",
                statement: "$80 \\times 1.20 \\times 0.90$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the final row of the table: $80 \\times 1.20 = 96$, then $96 \\times 0.90 = 86.40$.",
                working: "80 \\times 1.2 \\times 0.9 = 86.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final price: $\\$86.40$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\$86.40$",
            commonErrors: [
              "Adding $+20\\%$ and $-10\\%$ to get $+10\\%$ → $\\$88$ — percents multiply, not add.",
            ],
          },
        },
        {
          id: "satm-u3-ratios-percent-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A pancake recipe uses flour and sugar in the ratio shown in the table. How many cups of sugar are needed for $12$ cups of flour?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Recipe ratio",
                columns: ["Ingredient", "Cups"],
                rows: [
                  ["Flour", "$3$"],
                  ["Sugar", "$2$"],
                  ["Milk", "$4$"],
                ],
              },
            ],
            caption: "Flour : sugar = $3 : 2$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Sugar", answer: 8, unit: "cups" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Scale the ratio",
                statement:
                  "Flour scales $3 \\to 12$, a factor of $4$; sugar scales $2 \\to 8$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Set up the proportion $\\frac{3}{2} = \\frac{12}{s}$ → $3s = 24$ → $s = 8$ cups of sugar.",
                working: "s = 12 \\times \\frac{2}{3} = 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $8$ cups.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "$8$ cups",
            commonErrors: [
              "Using $\\frac{3}{12}$ as the sugar ratio instead of $\\frac{2}{3}$.",
            ],
          },
        },
      ],
    },
  ],
};
