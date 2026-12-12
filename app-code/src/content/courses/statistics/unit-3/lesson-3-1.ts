import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "stats-u3-lesson-3-1",
  code: "3-1",
  title: "Expected Value and Decisions",
  goal: "I CAN use expected value to evaluate decisions.",
  standards: ["S-MD.A.1", "S-MD.A.2", "S-MD.A.3", "S-MD.A.4", "S-MD.B.5"],
  vocabulary: [
    { term: "Expected value", definition: "Long-run average payoff." },
    { term: "Decision", definition: "Choice under uncertainty." },
    { term: "Risk", definition: "Variability of outcomes." },
    { term: "Payoff", definition: "Gain or loss." },
    { term: "Fair game", definition: "Expected value = 0." },
  ],
  concepts: [
    {
      id: "stats-u3-expected-value",
      title: "Expected value and decisions",
      skill: "Use expected value to evaluate decisions.",
      lesson: {
        sections: [
          {
            heading: "Expected value in decisions",
            body: "Expected value = sum of (outcome × probability). A positive EV decision is favorable in the long run. Example: a lottery ticket costing $1 with 1/1000 chance of $500 has EV = $0.50 - $1 = -$0.50 (unfavorable).",
          },
          {
            heading: "Risk vs EV",
            body: "Two options can have same EV but different risk (variance). Risk-averse people prefer lower variance even at same EV. Insurance is paying to reduce variance — you accept small certain loss to avoid large uncertain loss.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Two options with the same EV = $100",
                  columns: ["", "Option A (steady)", "Option B (risky)"],
                  rows: [
                    ["Outcome 1", "$100 certain", "$200 with prob 0.5"],
                    ["Outcome 2", "", "$0 with prob 0.5"],
                    ["Expected value", "$100", "$200 \\times 0.5 = $100"],
                    ["Variance", "0 (no risk)", "high"],
                  ],
                },
              ],
              caption:
                "Same expected value, different risk — risk-averse people prefer Option A.",
            },
          },
        ],
        keyFormulas: [
          { name: "EV", statement: "Σ(x·P(x))." },
          { name: "Fair game", statement: "EV = 0." },
          { name: "Risk", statement: "Variance of outcomes." },
        ],
        workedExample: {
          problem:
            "A game costs $5 to play. You win $20 with probability 0.3, $0 otherwise. What is the EV?",
          solution:
            "EV = $20 × 0.3 + $0 × 0.7 = $6. Net EV = $6 - $5 = $1 (favorable).",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Game payoff table",
                columns: ["Outcome", "Probability", "Payoff", "Contribution"],
                rows: [
                  ["Win", "0.3", "$20", "$20 \\times 0.3 = $6"],
                  ["Lose", "0.7", "$0", "$0 \\times 0.7 = $0"],
                  ["Gross EV", "", "", "$6"],
                  ["Cost to play", "", "", "$-5$"],
                  ["Net EV", "", "", "$1$"],
                ],
                strongRows: [4],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "stats-u3-expected-value-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fair game has expected value of ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "positive",
              },
              {
                id: "b",
                text: "zero",
              },
              {
                id: "c",
                text: "negative",
              },
              {
                id: "d",
                text: "infinite",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fair game",
                statement: "EV = 0.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A fair game has expected value of zero — no advantage to either side.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** zero",
            commonErrors: ["Thinking fair means positive."],
          },
        },
        {
          id: "stats-u3-expected-value-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Insurance is purchased to ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "increase risk",
              },
              {
                id: "b",
                text: "reduce variance/risk",
              },
              {
                id: "c",
                text: "increase expected value",
              },
              {
                id: "d",
                text: "guarantee profit",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Insurance",
                statement: "Pay to reduce uncertainty.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Insurance transfers risk — you pay a premium to avoid potentially large losses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** reduce variance/risk",
            commonErrors: ["Thinking insurance increases EV."],
          },
        },
        {
          id: "stats-u3-expected-value-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A bet pays $100 with probability 0.1 and $0 otherwise. What is the expected payoff?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "EV",
                answer: 10,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "EV",
                statement: "$100 \\times 0.1 = 10$.",
              },
            ],
            steps: [
              {
                reasoning: "$100 \\times 0.1 = 10$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$",
            commonErrors: ["Saying $100 or $0."],
          },
        },
        {
          id: "stats-u3-expected-value-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Two jobs pay the same expected salary but one has steady income and the other is commission-based. How might a risk-averse person choose? Explain using variance.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variance",
                statement: "Spread of outcomes.",
              },
              {
                kind: "skill",
                name: "Risk aversion",
                statement: "Prefer lower variance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Same EV, different variance. The commission job has high variance (some months high, some low); the steady job has low variance. A risk-averse person prefers the steady job despite same expected pay — they value certainty.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correctly applies variance to decision.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Same EV; prefer lower variance if risk-averse.**",
            commonErrors: ["Choosing based only on EV."],
          },
        },
        {
          id: "stats-u3-expected-value-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows the payoff distribution for a scratch card costing $2. What is the expected NET value of buying one card?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Scratch card outcomes",
                columns: ["Prize", "Probability"],
                rows: [
                  ["$0", "0.50"],
                  ["$2", "0.30"],
                  ["$10", "0.15"],
                  ["$50", "0.05"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Net EV (dollars)", answer: 2.6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "$E = \\sum x \\cdot P(x)$, then subtract cost.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gross EV $= 0(0.50) + 2(0.30) + 10(0.15) + 50(0.05) = 0 + 0.6 + 1.5 + 2.5 = 4.6$. Net EV $= 4.6 - 2 = 2.6$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.6$",
            commonErrors: ["Forgetting to subtract the $2 cost."],
          },
        },
        {
          id: "stats-u3-expected-value-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A carnival game costs $3 to play. The table shows possible prizes. Is the game favorable (positive expected net value) or unfavorable?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Carnival game prizes",
                columns: ["Prize", "Probability"],
                rows: [
                  ["$0", "0.60"],
                  ["$4", "0.30"],
                  ["$10", "0.10"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Favorable — EV is positive" },
              { id: "b", text: "Unfavorable — net EV is negative" },
              { id: "c", text: "Fair — EV equals cost exactly" },
              { id: "d", text: "Cannot tell without playing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Expected value",
                statement: "Gross EV minus cost gives net EV.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gross EV $= 0(0.60) + 4(0.30) + 10(0.10) = 1.2 + 1.0 = 2.2$. Net EV $= 2.2 - 3 = -0.8$, so the game is unfavorable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Unfavorable — net EV is negative",
            commonErrors: ["Comparing gross EV to the cost incorrectly."],
          },
        },
      ],
    },
  ],
};
