import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "m6-u2-lesson-2-3",
  code: "2-3",
  title: "Rational Numbers",
  goal: "I CAN identify and compare rational numbers.",
  standards: ["6.NS.C.6"],
  vocabulary: [
    { term: "Rational", definition: "Can be written as fraction." },
    { term: "Fraction", definition: "a/b." },
    { term: "Decimal", definition: "Base-ten." },
    { term: "Integer", definition: "Whole + negative." },
    { term: "Terminating", definition: "Ends." },
    { term: "Repeating", definition: "Pattern repeats." },
    { term: "Compare", definition: "More or less." },
    { term: "Order", definition: "Sort." },
  ],
  concepts: [
    {
      id: "m6-u2-rational-numbers",
      title: "Rational numbers",
      skill:
        "Identify and compare rational numbers (fractions, decimals, integers).",
      lesson: {
        sections: [
          {
            heading: "Rational",
            body: "A **rational number** can be written as a fraction $\\frac{a}{b}$ where b ≠ 0. Includes integers, fractions, terminating decimals (0.5), and repeating decimals (0.333...).",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Examples of rational numbers",
                  columns: ["Number", "Type", "As a fraction"],
                  rows: [
                    ["$-3$", "Integer", "$\\frac{-3}{1}$"],
                    ["$\\frac{3}{4}$", "Fraction", "$\\frac{3}{4}$"],
                    ["$0.5$", "Terminating decimal", "$\\frac{1}{2}$"],
                    ["$0.333\\ldots$", "Repeating decimal", "$\\frac{1}{3}$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Comparing",
            body: "Convert to common form (fractions or decimals) to compare: $\\frac{1}{2} = 0.5$, $\\frac{2}{3} ≈ 0.67$.",
            figure: {
              kind: "geometry",
              view: { x: [-0.3, 1.5], y: [-1.2, 1.2] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [0, 0], to: [1, 0], arrow: true },
                { t: "point", at: [0, 0], label: "0", labelOffset: [0, -0.6] },
                { t: "point", at: [1, 0], label: "1", labelOffset: [0, -0.6] },
                {
                  t: "point",
                  at: [0.5, 0],
                  label: "$\\frac12=0.5$",
                  labelOffset: [0, 0.7],
                },
                {
                  t: "point",
                  at: [0.67, 0],
                  label: "$\\frac23≈0.67$",
                  labelOffset: [0, 0.7],
                },
              ],
              caption:
                "$\\frac23$ sits to the right of $\\frac12$, so $\\frac23>\\frac12$.",
            },
          },
        ],
        keyFormulas: [
          { name: "Rational", statement: "a/b where b ≠ 0 = rational." },
        ],
        workedExample: {
          problem: "Is 0.75 rational? Is 0.333... rational?",
          solution: "**Yes** — 0.75 = 3/4; 0.333... = 1/3.",
          figure: {
            kind: "geometry",
            view: { x: [-0.3, 1.5], y: [-1.2, 1.2] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [1, 0], arrow: true },
              { t: "point", at: [0, 0], label: "0", labelOffset: [0, -0.6] },
              { t: "point", at: [1, 0], label: "1", labelOffset: [0, -0.6] },
              {
                t: "point",
                at: [0.75, 0],
                label: "0.75",
                labelOffset: [0, 0.7],
              },
              {
                t: "point",
                at: [0.33, 0],
                label: "0.333...",
                labelOffset: [0, -1.1],
              },
            ],
            caption:
              "Both $0.75$ and $0.333\\ldots$ can be written as fractions, so both are rational.",
          },
        },
      },
      questions: [
        {
          id: "m6-u2-rational-numbers-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'rational number' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only integers",
              },
              {
                id: "b",
                text: "any number that can be written as a/b",
              },
              {
                id: "c",
                text: "only decimals",
              },
              {
                id: "d",
                text: "only fractions",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Can be written as a/b.",
              },
            ],
            steps: [
              {
                reasoning: "Can be written as a/b.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "any number that can be written as a/b",
            commonErrors: ["Too narrow."],
          },
        },
        {
          id: "m6-u2-rational-numbers-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is rational? 0.5, 0.333..., pi, sqrt(2)",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "0.5",
              },
              {
                id: "b",
                text: "all",
              },
              {
                id: "c",
                text: "pi",
              },
              {
                id: "d",
                text: "sqrt(2)",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "0.5 = 1/2 is rational.",
              },
            ],
            steps: [
              {
                reasoning: "0.5 = 1/2 is rational.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.5",
            commonErrors: ["Includes irrational."],
          },
        },
        {
          id: "m6-u2-rational-numbers-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Classify these as rational or irrational: 3/4, 0.5, 0.333..., pi, sqrt(4).",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Rational",
                statement: "All classified.",
              },
            ],
            steps: [
              {
                reasoning: "Classifies all five.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**Rational: 3/4, 0.5, 0.333..., sqrt(4)=2; Irrational: pi.**",
            commonErrors: ["Wrong classifications.", "Missing items."],
          },
        },
        {
          id: "m6-u2-rational-numbers-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'terminating decimal' is one that...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "repeats",
              },
              {
                id: "b",
                text: "ends",
              },
              {
                id: "c",
                text: "is infinite",
              },
              {
                id: "d",
                text: "is irrational",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Ends.",
              },
            ],
            steps: [
              {
                reasoning: "Ends.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "ends",
            commonErrors: ["Confuses with repeating."],
          },
        },
        {
          id: "m6-u2-rational-numbers-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare 2/3 and 0.7. Which is greater? Show your work.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Rational",
                statement: "0.7 > 2/3.",
              },
            ],
            steps: [
              {
                reasoning: "Converts to compare.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Determines greater.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**2/3 ≈ 0.67 < 0.7, so 0.7 is greater.**",
            commonErrors: ["Wrong comparison.", "No work."],
          },
        },
        {
          id: "m6-u2-rational-numbers-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Rational" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a/b.",
              },
              {
                id: "b",
                text: "Can be written as fraction.",
              },
              {
                id: "c",
                text: "Base-ten.",
              },
              {
                id: "d",
                text: "Whole + negative.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Rational" means Can be written as fraction.',
              },
            ],
            steps: [
              {
                reasoning: '"Rational" means Can be written as fraction.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Rational** = Can be written as fraction.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u2-rational-numbers-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fraction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Base-ten.",
              },
              {
                id: "b",
                text: "Whole + negative.",
              },
              {
                id: "c",
                text: "Ends.",
              },
              {
                id: "d",
                text: "a/b.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fraction" means a/b.',
              },
            ],
            steps: [
              {
                reasoning: '"Fraction" means a/b.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fraction** = a/b.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u2-rational-numbers-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Decimal" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Whole + negative.",
              },
              {
                id: "b",
                text: "Base-ten.",
              },
              {
                id: "c",
                text: "Ends.",
              },
              {
                id: "d",
                text: "Pattern repeats.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Decimal" means Base-ten.',
              },
            ],
            steps: [
              {
                reasoning: '"Decimal" means Base-ten.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Decimal** = Base-ten.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u2-rational-numbers-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line shows three points labelled with fractions. Which point represents the greatest number?",
          figure: {
            kind: "geometry",
            view: { x: [-0.3, 1.5], y: [-1.5, 2] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [1, 0], arrow: true },
              { t: "point", at: [0, 0], label: "0", labelOffset: [0, -0.6] },
              { t: "point", at: [1, 0], label: "1", labelOffset: [0, -0.6] },
              {
                t: "point",
                at: [0.25, 0],
                label: "P: $\\frac14$",
                labelOffset: [0, 0.7],
              },
              {
                t: "point",
                at: [0.4, 0],
                label: "Q: $\\frac25$",
                labelOffset: [0, -1.2],
              },
              {
                t: "point",
                at: [0.33, 0],
                label: "R: $\\frac13$",
                labelOffset: [0, 0.7],
              },
            ],
            caption: "Convert each fraction to a decimal to compare.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P" },
              { id: "b", text: "Q" },
              { id: "c", text: "R" },
              { id: "d", text: "They are equal" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Comparing rational numbers",
                statement:
                  "Convert to decimals: $\\frac14=0.25$, $\\frac25=0.4$, $\\frac13\\approx0.33$; the largest is $0.4$.",
              },
            ],
            steps: [
              {
                reasoning: "$0.4>0.33>0.25$, so Q at $\\frac25$ is greatest.",
                working: "$\\frac25=0.4$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Q",
            commonErrors: [
              "Comparing numerators and denominators without converting.",
            ],
          },
        },
      ],
    },
  ],
};
