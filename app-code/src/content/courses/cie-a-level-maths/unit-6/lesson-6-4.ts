import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson64: Lesson = {
  id: "cial-m-u6-lesson-6-4",
  code: "6-4",
  title: "Hypothesis Testing and Correlation",
  goal: "I CAN carry out a hypothesis test and interpret correlation and regression.",
  standards: ["Cambridge A Level Mathematics 9709: statistics"],
  vocabulary: [
    {
      term: "Hypothesis test",
      definition: "Statistical procedure testing a claim about a population.",
    },
    {
      term: "Null hypothesis",
      definition: "$H_0$: the claim being tested (e.g. no difference).",
    },
    {
      term: "p-value",
      definition: "Probability of observing the result if $H_0$ is true.",
    },
    {
      term: "Correlation coefficient",
      definition: "$r$: strength of linear relationship, $-1 \\le r \\le 1$.",
    },
    {
      term: "Regression line",
      definition: "Least-squares line $y = a + bx$ predicting y from x.",
    },
  ],
  concepts: [
    {
      id: "cial-m-u6-hypothesis",
      title: "Hypothesis testing",
      skill: "Set up and interpret a one-sample z-test for a mean.",
      lesson: {
        sections: [
          {
            heading: "The test procedure",
            body: "State $H_0: \\mu = \\mu_0$ and $H_1$ (one- or two-tailed). For a sample mean $\\bar{x}$ from a normal population with known $\\sigma$: test statistic $z = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}$. Compare |z| to the critical value at your significance level: reject $H_0$ if |z| exceeds it.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Critical values of $z$",
                  columns: ["Test", "5% level", "1% level"],
                  rows: [
                    ["One-tailed", "1.645", "2.326"],
                    ["Two-tailed", "1.960", "2.576"],
                  ],
                },
              ],
              caption:
                "Reject $H_0$ when $|z|$ is larger than the critical value for your test.",
            },
          },
          {
            heading: "Interpreting the result",
            body: "A small p-value (probability of the observed result if $H_0$ true) gives evidence against $H_0$. State the conclusion in context: 'there is sufficient evidence at the 5% level that…'. Significance level is the probability of wrongly rejecting $H_0$.",
          },
        ],
        keyFormulas: [
          {
            name: "Test statistic",
            statement: "$z = \\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}$",
          },
          {
            name: "Critical region",
            statement: "|z| > z_{crit} ⇒ reject $H_0$",
          },
        ],
        workedExample: {
          problem:
            "Test $H_0: \\mu = 50$ vs $H_1: \\mu > 50$ given $\\bar{x}=52$, $\\sigma=10$, n=25, at 5% level.",
          solution:
            "$z = \\frac{52-50}{10/5} = 1.0 < 1.645$ — do not reject $H_0$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Decision for this test",
                columns: ["Quantity", "Value"],
                rows: [
                  ["Test statistic $z$", "1.00"],
                  ["Critical value (one-tailed, 5%)", "1.645"],
                  ["Decision", "$1.00<1.645$: do not reject $H_0$"],
                ],
              },
            ],
            caption:
              "Compare the statistic with the critical value before concluding.",
          },
        },
      },
      questions: [
        {
          id: "cial-m-u6-hy-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the null hypothesis $H_0$ represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The alternative" },
              { id: "b", text: "The claim being tested" },
              { id: "c", text: "Always false" },
              { id: "d", text: "The sample mean" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "H₀",
                statement: "Statement assumed true unless evidence rejects it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$H_0$ is the claim under test (e.g. $\\mu=\\mu_0$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The claim being tested",
          },
        },
        {
          id: "cial-m-u6-hy-q2",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "For a z-test, $\\bar{x}=48$, $\\mu_0=50$, $\\sigma=8$, n=16. Find the test statistic.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "z statistic",
                statement: "$(\\bar{x}-\\mu_0)/(\\sigma/\\sqrt{n})$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sigma/\\sqrt{n} = 8/4 = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$z = \\frac{48-50}{2} = -1$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $z = -1$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$z = -1$",
          },
        },
        {
          id: "cial-m-u6-hy-q3",
          difficulty: "core",
          totalMarks: 4,
          stem: "At the 5% level (critical z = 1.645), a test gives z = 2.1 for a one-tailed test. State the conclusion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Decision",
                statement: "Compare |z| to critical value.",
              },
            ],
            steps: [
              { reasoning: "$|z| = 2.1 > 1.645$.", marks: 1, markCode: "M" },
              {
                reasoning: "z lies in the critical region.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Reject $H_0$.", marks: 1, markCode: "M" },
              { reasoning: "Conclusion in context.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Reject $H_0$",
          },
        },
        {
          id: "cial-m-u6-hy-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Data gives correlation coefficient r = −0.85. Describe the relationship and state what the regression line predicts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "r",
                statement: "−1 to 1; negative = inverse relation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Strong negative correlation — as x increases, y tends to decrease.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$|r|$ close to 1 ⇒ strong linear relationship.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Regression line $y=a+bx$ predicts y for a given x (interpolation).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Strong negative correlation; regression predicts y from x",
          },
        },
        {
          id: "cial-m-u6-hy-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The significance level of a test is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The probability of rejecting $H_0$ when it is true",
              },
              { id: "b", text: "The test statistic" },
              { id: "c", text: "The probability of accepting $H_0$" },
              { id: "d", text: "The sample size" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Significance level",
                statement: "P(reject $H_0$ | $H_0$ true); usually 5% or 1%.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Significance level = probability of a Type I error.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Probability of rejecting true $H_0$",
          },
        },
        {
          id: "cial-m-u6-hy-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "For a z-test, $\\bar{x}=51$, $\\mu_0=50$, $\\sigma=10$, n=25. Find the test statistic.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "z statistic",
                statement: "$(\\bar{x}-\\mu_0)/(\\sigma/\\sqrt{n})$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sigma/\\sqrt{n} = 10/5 = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$z = \\frac{51-50}{2} = 0.5$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$z = 0.5$",
          },
        },
        {
          id: "cial-m-u6-hy-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "At the 5% level for a two-tailed test (critical value 1.96), a test gives $z = -2.3$. State the conclusion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Decision",
                statement: "Reject $H_0$ if |z| exceeds critical value.",
              },
            ],
            steps: [
              { reasoning: "$|z| = 2.3 > 1.96$.", marks: 1, markCode: "M" },
              {
                reasoning: "z lies in the critical region.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Reject $H_0$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Reject $H_0$",
          },
        },
        {
          id: "cial-m-u6-hy-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A very small p-value indicates...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No conclusion can be drawn" },
              { id: "b", text: "Strong evidence for $H_0$" },
              { id: "c", text: "Strong evidence against $H_0$" },
              { id: "d", text: "A large sample size" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "p-value",
                statement:
                  "P(observe result | $H_0$ true); small ⇒ unlikely under $H_0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Small p-value ⇒ result unlikely if $H_0$ true ⇒ evidence against $H_0$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Strong evidence against $H_0$",
          },
        },
        {
          id: "cial-m-u6-hy-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For a z-test, $\\bar{x}=53$, $\\mu_0=50$, $\\sigma=12$, n=36. Find the test statistic.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "z statistic",
                statement: "$(\\bar{x}-\\mu_0)/(\\sigma/\\sqrt{n})$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sigma/\\sqrt{n} = 12/6 = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$z = \\frac{53-50}{2} = 1.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Numerator correct.", marks: 1, markCode: "M" },
              { reasoning: "$z=1.5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$z = 1.5$",
          },
        },
        {
          id: "cial-m-u6-hy-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A researcher claims the population mean exceeds 100. State $H_0$ and $H_1$ for a suitable one-tailed test.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Hypotheses",
                statement: "$H_0$ states no effect; $H_1$ states the claim.",
              },
            ],
            steps: [
              {
                reasoning: "$H_0: \\mu = 100$ (or $\\mu \\le 100$).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$H_1: \\mu > 100$.", marks: 1, markCode: "M" },
              {
                reasoning: "One-tailed since claim specifies direction.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correctly stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$H_0: \\mu = 100$, $H_1: \\mu > 100$",
          },
        },
        {
          id: "cial-m-u6-hy-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A one-tailed test is appropriate when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The sample is small" },
              {
                id: "b",
                text: "The claim specifies a direction (e.g. $\\mu > \\mu_0$)",
              },
              { id: "c", text: "The variance is unknown" },
              { id: "d", text: "Always at the 5% level" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "One-tailed",
                statement:
                  "Critical region on one side; used for directional claims.",
              },
            ],
            steps: [
              {
                reasoning: "Directional alternative ⇒ one-tailed test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "When the claim specifies a direction",
          },
        },
        {
          id: "cial-m-u6-hy-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "For a z-test, $\\bar{x}=22.4$, $\\mu_0=20$, $\\sigma=8$, n=16. Find the test statistic.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "z statistic",
                statement: "$(\\bar{x}-\\mu_0)/(\\sigma/\\sqrt{n})$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sigma/\\sqrt{n} = 8/4 = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$z = \\frac{22.4-20}{2} = 1.2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$z = 1.2$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$z = 1.2$",
          },
        },
        {
          id: "cial-m-u6-hy-q13",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Test $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at the 5% level, given $\\bar{x}=55$, $\\sigma=10$, n=25. State and justify your conclusion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Full test",
                statement: "Compute z, compare with critical value, conclude.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sigma/\\sqrt{n} = 10/5 = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$z = \\frac{55-50}{2} = 2.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$2.5 > 1.645$ (one-tailed 5%).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Reject $H_0$.", marks: 1, markCode: "M" },
              {
                reasoning: "Sufficient evidence that $\\mu > 50$ at 5% level.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Reject $H_0$; evidence $\\mu > 50$",
          },
        },
        {
          id: "cial-m-u6-hy-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A Type I error in hypothesis testing is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Making an arithmetic mistake" },
              { id: "b", text: "Accepting $H_0$ when it is false" },
              { id: "c", text: "Using the wrong test statistic" },
              { id: "d", text: "Rejecting $H_0$ when it is actually true" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Type I error",
                statement:
                  "False rejection of $H_0$; probability = significance level.",
              },
            ],
            steps: [
              {
                reasoning: "Type I = reject true $H_0$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Rejecting true $H_0$",
          },
        },
        {
          id: "cial-m-u6-hy-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "At the 5% significance level for a one-tailed test, state the critical value of z.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.645 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Critical value",
                statement: "$z_{0.95} \\approx 1.645$ for one-tailed 5%.",
              },
            ],
            steps: [
              {
                reasoning: "One-tailed 5% → $z = 1.645$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct value.", marks: 1, markCode: "M" },
              { reasoning: "$1.645$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$1.645$",
          },
        },
        {
          id: "cial-m-u6-hy-q16",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Hypothesis testing.",
          parts: [
            {
              label: "a",
              prompt:
                "State $H_0$ and $H_1$ for testing whether $\\mu$ exceeds $\\mu_0$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write the formula for the z test statistic.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Given $\\bar{x}=48$, $\\mu_0=50$, $\\sigma=8$, n=16, find z.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Explain how to decide whether to reject $H_0$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Hypothesis test",
                statement: "Hypotheses+formula+statistic+decision.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$H_0: \\mu = \\mu_0$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$H_1: \\mu > \\mu_0$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$z = \\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct formula.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$\\sigma/\\sqrt{n} = 8/4 = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$z = \\frac{48-50}{2} = -1$.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "$z = -1$.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning: "Compare |z| with critical value.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Reject $H_0$ if in critical region.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State conclusion in context.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $H_0:\\mu=\\mu_0,H_1:\\mu>\\mu_0$ (b) z formula (c) $-1$ (d) compare |z|",
          },
        },
        {
          id: "cial-m-u6-hy-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "For a one-tailed hypothesis test at the 5% significance level, the test statistic is found to be $z = 2.10$. Using the table of critical values, state whether $H_0$ is rejected.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Critical values of $z$",
                columns: ["Test", "5% level", "1% level"],
                rows: [
                  ["One-tailed", "1.645", "2.326"],
                  ["Two-tailed", "1.960", "2.576"],
                ],
              },
            ],
            caption: "Compare $|z|$ with the relevant critical value.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Do not reject $H_0$" },
              { id: "b", text: "Reject $H_0$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Critical region",
                statement:
                  "Reject $H_0$ when $|z|$ exceeds the critical value.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One-tailed at 5%: critical value $= 1.645$. Since $|z| = 2.10 > 1.645$, the statistic lies in the critical region.",
                working: "2.10 > 1.645",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore reject $H_0$.",
                working: "Reject",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Reject $H_0$",
            commonErrors: [
              "Comparing with the two-tailed critical value 1.960 — the test is one-tailed, so 1.645 is used.",
            ],
          },
        },
      ],
    },
    {
      id: "cial-m-u6-regression",
      title: "Correlation and regression",
      skill: "Interpret r and use the least-squares regression line.",
      lesson: {
        sections: [
          {
            heading: "Correlation coefficient",
            body: "$r$ measures linear association: $+1$ perfect positive, $-1$ perfect negative, $0$ none. Values near ±1 indicate strong correlation. Correlation does not imply causation.",
          },
          {
            heading: "Least-squares regression",
            body: "The regression line $y = a + bx$ minimises the sum of squared vertical deviations. $b = \\frac{S_{xy}}{S_{xx}}$, $a = \\bar{y} - b\\bar{x}$. Use it to predict y from x — reliable for interpolation, less so for extrapolation.",
            figure: graphFigure({
              x: [0, 7],
              y: [0, 9.5],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 2.4],
                    [2, 3.3],
                    [3, 4.2],
                    [4, 5.1],
                    [5, 6.2],
                    [6, 7.3],
                  ],
                  label: "data",
                },
                {
                  kind: "fn",
                  fn: { name: "linear", a: 1.15, b: 1.2 },
                  label: "$y = 1.15x + 1.2$",
                },
              ],
              caption:
                "The least-squares line $y=a+bx$ passes through $(\\bar{x},\\bar{y})$ and minimises squared vertical gaps.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "r",
            statement: "$r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$",
          },
          { name: "Regression", statement: "$y = \\bar{y} + b(x - \\bar{x})$" },
        ],
        workedExample: {
          problem: "Given $S_{xx}=10$, $S_{xy}=20$, $S_{yy}=50$, find r.",
          solution:
            "$r = \\frac{20}{\\sqrt{10 \\times 50}} = \\frac{20}{\\sqrt{500}} \\approx 0.894$ — strong positive.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Correlation calculation",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$S_{xx}$", "10"],
                  ["$S_{xy}$", "20"],
                  ["$S_{yy}$", "50"],
                  [
                    "$r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$",
                    "$\\approx0.894$",
                  ],
                ],
              },
            ],
            caption:
              "$|r|$ close to $1$ indicates a strong linear association.",
          },
        },
      },
      questions: [
        {
          id: "cial-m-u6-rg-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What value of r indicates perfect positive linear correlation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1" },
              { id: "b", text: "−1" },
              { id: "c", text: "0.5" },
              { id: "d", text: "0" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "r = 1",
                statement: "Perfect positive linear.",
              },
            ],
            steps: [
              {
                reasoning: "$r = 1$ is perfect positive correlation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "cial-m-u6-rg-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "r = 0.2 for a data set. Describe the correlation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Weak correlation",
                statement: "|r| near 0 ⇒ weak.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Positive but weak — slight tendency for y to rise with x.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Weak positive correlation",
          },
        },
        {
          id: "cial-m-u6-rg-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Regression line is $y = 3 + 2x$. Predict y when x = 5.",
          response: { type: "numeric", parts: [{ label: "a", answer: 13 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Regression",
                statement: "Substitute x.",
              },
            ],
            steps: [
              { reasoning: "$y = 3 + 2(5) = 13$.", marks: 1, markCode: "M" },
              { reasoning: "Substitution correct.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 13.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "13",
          },
        },
        {
          id: "cial-m-u6-rg-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Given $\\bar{x}=10$, $\\bar{y}=20$, $b=0.5$, write the regression line $y = a + bx$ and explain why extrapolation is risky.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Regression line",
                statement: "$a = \\bar{y} - b\\bar{x}$.",
              },
            ],
            steps: [
              {
                reasoning: "$a = 20 - 0.5(10) = 15$; line $y = 15 + 0.5x$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Equation correct.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Extrapolation assumes the linear trend continues beyond observed data.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Risk explained.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y = 15 + 0.5x$; extrapolation unreliable",
          },
        },
        {
          id: "cial-m-u6-rg-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The correlation coefficient r always lies in the range...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-1 \\le r \\le 1$" },
              { id: "b", text: "Any real number" },
              { id: "c", text: "$-100 \\le r \\le 100$" },
              { id: "d", text: "$0 \\le r \\le 1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "r",
                statement: "Correlation coefficient bounded between −1 and 1.",
              },
            ],
            steps: [
              { reasoning: "$r \\in [-1, 1]$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-1 \\le r \\le 1$",
          },
        },
        {
          id: "cial-m-u6-rg-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The regression line is $y = 2 + 3x$. Predict y when x = 4.",
          response: { type: "numeric", parts: [{ label: "a", answer: 14 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Regression",
                statement: "Substitute x into $y=a+bx$.",
              },
            ],
            steps: [
              { reasoning: "$y = 2 + 3(4) = 14$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 14.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "14",
          },
        },
        {
          id: "cial-m-u6-rg-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A data set has $r = 0.9$. Describe the correlation and state what the regression line is used for.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "r and regression",
                statement:
                  "Strong positive correlation; line predicts y from x.",
              },
            ],
            steps: [
              {
                reasoning: "Strong positive linear correlation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$|r|$ close to 1 ⇒ strong relationship.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Regression line predicts y for a given x.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Strong positive; predicts y from x",
          },
        },
        {
          id: "cial-m-u6-rg-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A strong correlation between two variables implies...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One variable causes the other" },
              {
                id: "b",
                text: "A linear association, but not necessarily causation",
              },
              { id: "c", text: "The regression line is exact" },
              { id: "d", text: "The data is normally distributed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correlation",
                statement: "Correlation measures association, not causation.",
              },
            ],
            steps: [
              {
                reasoning: "Correlation does not imply causation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Linear association, not causation",
          },
        },
        {
          id: "cial-m-u6-rg-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Given $S_{xx}=20$, $S_{xy}=30$, $S_{yy}=50$, find the correlation coefficient r.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.9487 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "r",
                statement: "$r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r = \\frac{30}{\\sqrt{20 \\times 50}} = \\frac{30}{\\sqrt{1000}}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\sqrt{1000} \\approx 31.62$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$r \\approx 0.949$.", marks: 1, markCode: "M" },
              {
                reasoning: "Strong positive correlation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r \\approx 0.949$",
          },
        },
        {
          id: "cial-m-u6-rg-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Given $\\bar{x}=5$, $\\bar{y}=10$ and $b=2$, write the regression line $y = a + bx$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Regression line",
                statement:
                  "$a = \\bar{y} - b\\bar{x}$; line passes through $(\\bar{x},\\bar{y})$.",
              },
            ],
            steps: [
              { reasoning: "$a = 10 - 2(5) = 0$.", marks: 1, markCode: "M" },
              { reasoning: "Line: $y = 2x$.", marks: 1, markCode: "M" },
              {
                reasoning: "Check: passes through $(5,10)$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y = 2x$",
          },
        },
        {
          id: "cial-m-u6-rg-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the least-squares regression line $y = a + bx$, the gradient b equals...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\bar{y}/\\bar{x}$" },
              { id: "b", text: "$\\frac{S_{xx}}{S_{xy}}$" },
              { id: "c", text: "$\\frac{S_{xy}}{S_{xx}}$" },
              { id: "d", text: "$\\frac{S_{yy}}{S_{xy}}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regression gradient",
                statement: "$b = S_{xy}/S_{xx}$.",
              },
            ],
            steps: [
              {
                reasoning: "$b = \\frac{S_{xy}}{S_{xx}}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$b = S_{xy}/S_{xx}$",
          },
        },
        {
          id: "cial-m-u6-rg-q12",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The regression line is $y = 5 - 2x$. Predict y when x = 3.",
          response: { type: "numeric", parts: [{ label: "a", answer: -1 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Regression",
                statement: "Substitute x.",
              },
            ],
            steps: [
              { reasoning: "$y = 5 - 2(3) = -1$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: $-1$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-1$",
          },
        },
        {
          id: "cial-m-u6-rg-q13",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Given $S_{xx}=8$, $S_{xy}=12$, $S_{yy}=32$, find the correlation coefficient r.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.75 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "r",
                statement: "$r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r = \\frac{12}{\\sqrt{8 \\times 32}} = \\frac{12}{\\sqrt{256}}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$\\sqrt{256} = 16$.", marks: 1, markCode: "M" },
              {
                reasoning: "$r = \\frac{12}{16} = 0.75$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Strong positive correlation.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$r = 0.75$",
          },
        },
        {
          id: "cial-m-u6-rg-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The least-squares regression line always passes through...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The point of maximum y" },
              { id: "b", text: "The point $(\\bar{x}, \\bar{y})$" },
              { id: "c", text: "The origin" },
              { id: "d", text: "Every data point" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Regression line",
                statement: "Passes through $(\\bar{x},\\bar{y})$.",
              },
            ],
            steps: [
              {
                reasoning: "Regression line passes through the means point.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(\\bar{x}, \\bar{y})$",
          },
        },
        {
          id: "cial-m-u6-rg-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain the difference between interpolation and extrapolation when using a regression line, and state which is more reliable.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Interpolation",
                statement:
                  "Interpolation = within data range; extrapolation = outside.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Interpolation: predicting y for x within observed range.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Extrapolation: predicting y for x outside observed range.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interpolation is more reliable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Trend may not continue beyond data.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Interpolation reliable; extrapolation risky",
          },
        },
        {
          id: "cial-m-u6-rg-q16",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Correlation and regression.",
          parts: [
            { label: "a", prompt: "What does r measure?", marks: 1 },
            { label: "b", prompt: "State the range of r.", marks: 1 },
            {
              label: "c",
              prompt: "Find r given $S_{xx}=12$, $S_{xy}=18$, $S_{yy}=27$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Find the regression line given $\\bar{x}=4$, $\\bar{y}=9$, $b=1.5$.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Use the line to predict y when x = 6.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Correlation+regression",
                statement: "r+range+formula+line+prediction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Strength of linear association.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$-1 \\le r \\le 1$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$r = \\frac{18}{\\sqrt{12 \\times 27}} = \\frac{18}{\\sqrt{324}}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$= \\frac{18}{18} = 1$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Perfect positive correlation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$a = 9 - 1.5(4) = 3$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$y = 3 + 1.5x$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "$y = 3 + 1.5(6)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "$= 3 + 9 = 12$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Prediction: 12.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) linear association (b) [−1,1] (c) 1 (d) $y=3+1.5x$ (e) 12",
          },
        },
        {
          id: "cial-m-u6-rg-q17",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The scatter diagram shows data with the least-squares regression line $y = 2x + 1$. Use the line to predict the value of $y$ when $x = 6$.",
          figure: graphFigure({
            x: [0, 7],
            y: [0, 15],
            series: [
              {
                kind: "points",
                points: [
                  [1, 3.2],
                  [2, 4.1],
                  [3, 6.8],
                  [4, 9.1],
                  [5, 11.3],
                ],
                label: "data",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 1, b: 2 },
                label: "$y=2x+1$",
              },
            ],
            caption:
              "Substitute $x=6$ into the regression line to predict $y$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "predicted $y$", answer: 13, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Using the regression line",
                statement:
                  "Predict $y$ by substituting the given $x$ into $y=a+bx$.",
              },
            ],
            steps: [
              {
                reasoning: "$y = 2(6) + 1 = 13$.",
                working: "2\\times6+1=13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct prediction.",
                working: "13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\hat{y}=13$",
            commonErrors: [
              "Reading a data point instead of using the line — prediction uses $y=2x+1$, not interpolation of dots.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-m-u6-stats-notes",
      title: "Hypothesis testing and regression — revision notes",
      summary: "z-test procedure; r and least-squares line.",
      sections: [
        {
          heading: "Testing",
          body: "$z=(\\bar{x}-\\mu_0)/(\\sigma/\\sqrt{n})$; reject $H_0$ if |z| > critical.",
        },
        {
          heading: "Regression",
          body: "$r\\in[-1,1]$; $y=\\bar{y}+b(x-\\bar{x})$; interpolate reliably, extrapolate cautiously.",
        },
      ],
    },
  ],
};
