import type { Lesson } from "../../../types.ts";

export const lesson43: Lesson = {
  id: "bus-u4-lesson-4-3",
  code: "4-3",
  title: "Ratio analysis and break-even",
  goal: "I CAN calculate profitability and liquidity ratios and use break-even analysis to assess risk and pricing decisions.",
  standards: ["Paper 1", "Paper 2", "Paper 3", "Topic 4.3"],
  vocabulary: [
    {
      term: "Ratio analysis",
      definition:
        "Comparing figures from financial statements using proportional relationships.",
    },
    {
      term: "Gross profit margin",
      definition: "Gross profit as a percentage of revenue.",
    },
    {
      term: "Net profit margin",
      definition: "Net profit as a percentage of revenue.",
    },
    {
      term: "Current ratio",
      definition:
        "Current assets divided by current liabilities — a liquidity measure.",
    },
    {
      term: "Return on capital employed (ROCE)",
      definition: "Operating profit as a percentage of capital invested.",
    },
    {
      term: "Break-even point",
      definition:
        "The level of output or sales where total revenue equals total cost.",
    },
    {
      term: "Contribution",
      definition:
        "Selling price minus variable cost per unit — the amount each unit contributes to fixed costs.",
    },
    {
      term: "Margin of safety",
      definition: "The gap between actual sales and break-even sales.",
    },
  ],
  concepts: [
    {
      id: "bus-u4-ratios",
      title: "Ratio analysis",
      skill:
        "Calculate and interpret profitability and liquidity ratios and compare firms using them.",
      lesson: {
        sections: [
          {
            heading: "Profitability ratios",
            body: "**Gross profit margin** = gross profit / revenue x 100 — measures pricing power and production efficiency. **Net profit margin** = net profit / revenue x 100 — the final profit per sales dollar. **ROCE** = operating profit / capital employed x 100 — the return investors earn. Ratios allow comparison between firms of different sizes and between a firm's own years.",
          },
          {
            heading: "Liquidity ratios",
            body: "**Current ratio** = current assets / current liabilities. Above 1 means short-term assets cover short-term debts; too high may mean cash is idle in stock. **Acid test (quick) ratio** excludes stock for a stricter test. Low liquidity risks inability to pay bills on time — a common cause of failure even in profitable firms.",
          },
          {
            heading: "Interpreting ratios",
            body: "Ratios are meaningless alone — compare with industry averages, competitors and past performance. A falling margin may signal rising costs or price pressure; a falling current ratio warns of liquidity danger. In IB questions you must both calculate and **evaluate** what the ratio reveals.",
          },
        ],
        keyFormulas: [
          { name: "Gross margin", statement: "(Gross profit / Revenue) x 100" },
          { name: "Net margin", statement: "(Net profit / Revenue) x 100" },
          {
            name: "Current ratio",
            statement: "Current assets / Current liabilities",
          },
        ],
        workedExample: {
          problem:
            "Revenue $800,000; gross profit $240,000; current assets $120,000; current liabilities $80,000. Find gross margin and current ratio.",
          solution:
            "Gross margin = 240,000/800,000 x 100 = 30%. Current ratio = 120,000/80,000 = 1.5 — healthy liquidity.",
        },
      },
      questions: [
        {
          id: "bus-u4-rat-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The current ratio measures:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Profitability" },
              { id: "b", text: "Growth" },
              { id: "c", text: "Liquidity" },
              { id: "d", text: "Efficiency" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Current ratio",
                statement:
                  "Current assets / current liabilities — a measure of short-term liquidity.",
              },
            ],
            steps: [
              {
                reasoning: "Ability to meet short-term debts is liquidity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Liquidity",
            commonErrors: [
              "Confusing liquidity ratios with profitability ratios.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Revenue 500,000; gross profit 150,000. Calculate the gross profit margin.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross margin", answer: 30, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross profit margin",
                statement: "(Gross profit / Revenue) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the margin formula.",
                working: "\\frac{150000}{500000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide and multiply.",
                working: "0.30 \\times 100 = 30",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the margin.",
                working: "30\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30\\%$",
            commonErrors: ["Forgetting to multiply by 100."],
          },
        },
        {
          id: "bus-u4-rat-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Firm A has a net margin of 12%; Firm B has 4%. Explain two conclusions you can draw.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ratio interpretation",
                statement:
                  "Higher margin = more profit per sales dollar, but needs context.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Firm A keeps 12 cents profit per sales dollar vs B's 4 cents — A is more profitable per unit of sales.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A may have better pricing, lower costs or a premium product.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But margins alone don't show size — B could earn more total profit if sales are far higher.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: compare with industry and absolute profits for full picture.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A is more profitable per sales dollar; B could still earn more if sales are larger — context needed.",
            commonErrors: [
              "Declaring A 'better' without considering sales volume or industry norms.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "Company X: current assets 90,000, current liabilities 120,000. Industry average current ratio is 1.8.",
          parts: [
            {
              label: "a",
              prompt: "Calculate Company X's current ratio.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Compare it with the industry average.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain the risks this ratio reveals and suggest one remedy.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / Current liabilities",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the ratio formula.",
                working: "\\frac{90000}{120000}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Current ratio = 0.75.",
                working: "0.75",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "0.75 is well below the industry average of 1.8.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "The company is far less liquid than competitors.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: cannot cover short-term debts — may default on payments or need emergency borrowing.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Remedies: collect debtors faster, reduce stock, arrange overdraft, negotiate longer supplier terms.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Any valid remedy clearly linked to raising liquidity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.75 (b) Far below industry 1.8 — weak liquidity. (c) Default risk; remedies: faster collections, less stock, overdraft.",
            commonErrors: ["Reporting 1.33 (inverting the ratio)."],
          },
        },
        {
          id: "bus-u4-rat-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The gross profit margin measures:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gross profit as a percentage of revenue" },
              {
                id: "b",
                text: "Operating profit as a percentage of capital employed",
              },
              { id: "c", text: "Net profit as a percentage of revenue" },
              {
                id: "d",
                text: "Current assets divided by current liabilities",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross profit margin",
                statement: "Gross profit / Revenue x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "The gross margin compares gross profit to sales revenue.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Gross profit as a percentage of revenue",
            commonErrors: [
              "Confusing gross margin (before overheads) with net margin (after all expenses).",
            ],
          },
        },
        {
          id: "bus-u4-rat-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "ROCE (return on capital employed) measures:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Profit as a percentage of revenue" },
              { id: "b", text: "Liabilities as a percentage of assets" },
              {
                id: "c",
                text: "Operating profit as a percentage of capital invested",
              },
              { id: "d", text: "Cash as a percentage of sales" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ROCE",
                statement: "Operating profit / Capital employed x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "ROCE shows the return earned on the capital invested in the business.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Operating profit as a percentage of capital employed",
            commonErrors: [
              "Using revenue instead of operating profit in the numerator.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm has revenue of $400,000 and net profit of $48,000. Calculate its net profit margin.",
          response: {
            type: "numeric",
            parts: [{ label: "Net margin", answer: 12, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit margin",
                statement: "(Net profit / Revenue) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the margin formula.",
                working: "\\frac{48000}{400000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide: 0.12 x 100.",
                working: "0.12 \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net margin = 12%.",
                working: "12\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12\\%$",
            commonErrors: ["Forgetting to multiply by 100, giving 0.12."],
          },
        },
        {
          id: "bus-u4-rat-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Current assets are $75,000 and current liabilities are $50,000. Calculate the current ratio.",
          response: {
            type: "numeric",
            parts: [{ label: "Current ratio", answer: 1.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / Current liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Apply the ratio formula.",
                working: "\\frac{75000}{50000}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Divide.", working: "1.5", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Current ratio = 1.5 — short-term assets cover short-term debts 1.5 times.",
                working: "1.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.5$",
            commonErrors: [
              "Inverting the ratio — liabilities over assets gives 0.67.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two limitations of using ratio analysis to assess a business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ratio limitations",
                statement:
                  "Ratios need context — industry averages, trends and absolute figures.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ratios are meaningless in isolation — they must be compared with competitors, industry averages and past years.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They can be distorted by accounting choices (e.g. stock valuation, depreciation methods).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A single ratio hides detail — two firms with the same ratio may have very different structures.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: ratios support judgement but cannot replace fuller analysis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Need benchmarks to interpret; can be manipulated by accounting policies; lose detail of underlying figures.",
            commonErrors: [
              "Saying ratios are 'useless' — they are valuable when used comparatively.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "Firm Y reports: revenue $500,000; gross profit $200,000; net profit $60,000; current assets $90,000; current liabilities $60,000.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the gross profit margin.",
              marks: 2,
            },
            { label: "b", prompt: "Calculate the current ratio.", marks: 2 },
            {
              label: "c",
              prompt: "Evaluate the firm's liquidity position.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross margin",
                statement: "(Gross profit / Revenue) x 100",
              },
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / Current liabilities",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gross margin = 200,000 / 500,000 x 100.",
                working: "\\frac{200000}{500000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Gross margin = 40%.",
                working: "40\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Current ratio = 90,000 / 60,000.",
                working: "\\frac{90000}{60000}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Current ratio = 1.5.",
                working: "1.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Current assets exceed current liabilities by $30,000 — the firm can cover short-term debts.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "But comparison with industry is needed — 1.5 may be weak or strong depending on the sector.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement on liquidity with reference to the ratio.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 40% (b) 1.5 (c) Adequate liquidity — current assets cover debts 1.5 times, though industry comparison is needed.",
            commonErrors: [
              "Reporting the current ratio as 0.67 by inverting it.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A current ratio of 0.8 indicates that the business:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is highly profitable" },
              {
                id: "b",
                text: "Has more than enough short-term assets to pay its debts",
              },
              {
                id: "c",
                text: "Cannot cover all its current liabilities with current assets",
              },
              { id: "d", text: "Has no liabilities at all" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Current ratio",
                statement:
                  "Current assets / Current liabilities — below 1 means assets do not cover debts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A ratio below 1 means current liabilities exceed current assets.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This signals potential difficulty paying suppliers, lenders and other short-term creditors on time.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Cannot cover all current liabilities with current assets",
            commonErrors: [
              "Thinking any ratio above 0 is healthy — below 1 signals liquidity strain.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "The acid test (quick) ratio differs from the current ratio because it:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Excludes stock (inventory) from current assets",
              },
              { id: "b", text: "Includes stock in current assets" },
              { id: "c", text: "Measures profitability rather than liquidity" },
              { id: "d", text: "Uses total assets instead of current assets" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Acid test ratio",
                statement:
                  "(Current assets - stock) / Current liabilities — a stricter liquidity test.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stock may be slow to sell, so the acid test excludes it for a stricter measure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The acid test therefore gives a harsher view of liquidity than the current ratio.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Excludes stock from current assets",
            commonErrors: [
              "Thinking the acid test includes more items — it is stricter, excluding stock.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Firm A has a net profit margin of 15%; the industry average is 10%.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ratio interpretation",
                statement:
                  "Margins must be compared with industry benchmarks and trends.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Firm A keeps 15 cents profit per sales dollar vs the industry's 10 cents — it outperforms the average.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Possible reasons: stronger pricing power, lower costs, or a premium product mix.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But absolute profit matters too — a smaller firm could still earn less in total.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "The margin could also reflect one-off factors; the trend over several years is more reliable.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Benchmarking against competitors over time gives a more reliable picture than any single year.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: A is above-average profitable per sales dollar, but size and trend must be checked.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A is more profitable per sales dollar than the industry average — likely better pricing or lower costs, but total profit and trends also matter.",
            commonErrors: [
              "Declaring A 'the best' without considering firm size or whether the margin is sustainable.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which ratio is the best single measure of short-term solvency (liquidity)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gross profit margin" },
              { id: "b", text: "Net profit margin" },
              { id: "c", text: "ROCE" },
              { id: "d", text: "Current ratio" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Liquidity ratios",
                statement:
                  "Current ratio and acid test ratio measure ability to meet short-term debts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The current ratio directly compares short-term assets with short-term debts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options measure profitability or returns.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Current ratio",
            commonErrors: [
              "Confusing profitability ratios (margins, ROCE) with liquidity ratios.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a very high current ratio is not always a sign of a healthy business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ratio interpretation",
                statement:
                  "Very high liquidity may mean cash is idle in excessive stock or debtors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Excessive current assets may be tied up in slow-selling stock or customers who pay late.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Idle cash earns no return — the business may be inefficient with its resources.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Competitors may operate successfully with lower ratios, suggesting room to improve.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: a moderate ratio is healthier than an extremely high one — context matters.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Very high liquidity may signal inefficient stock/debtor management or idle cash rather than strength.",
            commonErrors: ["Assuming higher is always better for every ratio."],
          },
        },
        {
          id: "bus-u4-rat-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The net profit margin is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Net profit / Total assets x 100" },
              { id: "b", text: "Gross profit / Cost of sales x 100" },
              { id: "c", text: "Revenue / Net profit x 100" },
              { id: "d", text: "Net profit / Revenue x 100" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit margin",
                statement: "(Net profit / Revenue) x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "Margin = profit as a share of sales — profit in the numerator, revenue in the denominator.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Net profit / Revenue x 100",
            commonErrors: [
              "Inverting the formula — that gives revenue per profit dollar, not a margin.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "ROCE measures the return earned on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Revenue only" },
              {
                id: "b",
                text: "Capital employed — the money invested in the business",
              },
              { id: "c", text: "Cash in the bank" },
              { id: "d", text: "Current assets only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ROCE",
                statement: "Operating profit / Capital employed x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "ROCE compares operating profit with the capital invested in the business.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Capital employed",
            commonErrors: [
              "Using revenue as the denominator — ROCE uses capital invested.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Revenue $900,000; net profit $72,000. Calculate the net profit margin.",
          response: {
            type: "numeric",
            parts: [{ label: "Net margin", answer: 8, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit margin",
                statement: "(Net profit / Revenue) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{72000}{900000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "0.08 x 100 = 8.",
                working: "8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net margin = 8%.",
                working: "8\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8\\%$",
            commonErrors: ["Reporting 0.08 — remember to multiply by 100."],
          },
        },
        {
          id: "bus-u4-rat-q19",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Current assets $96,000; current liabilities $64,000. Calculate the current ratio.",
          response: {
            type: "numeric",
            parts: [{ label: "Current ratio", answer: 1.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / Current liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{96000}{64000}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Divide.", working: "1.5", marks: 1, markCode: "M" },
              {
                reasoning: "Current ratio = 1.5.",
                working: "1.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.5$",
            commonErrors: ["Inverting the ratio — 64,000/96,000 = 0.67."],
          },
        },
        {
          id: "bus-u4-rat-q20",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The acid test (quick) ratio differs from the current ratio because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Uses total assets instead of current assets" },
              {
                id: "b",
                text: "Excludes stock, since it may be slow to convert to cash",
              },
              { id: "c", text: "Measures profitability rather than liquidity" },
              { id: "d", text: "Includes stock in current assets" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Acid test ratio",
                statement:
                  "(Current assets - stock) / Current liabilities — a stricter liquidity test.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stock may be slow to sell, so the acid test excludes it for a stricter measure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It therefore gives a harsher view of immediate liquidity than the current ratio.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Excludes stock from current assets",
            commonErrors: [
              "Saying the acid test includes more items — it is stricter, excluding stock.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q21",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Operating profit is $150,000 and capital employed is $600,000. Calculate ROCE.",
          response: {
            type: "numeric",
            parts: [{ label: "ROCE", answer: 25, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ROCE",
                statement: "(Operating profit / Capital employed) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{150000}{600000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "0.25 x 100 = 25.",
                working: "25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ROCE = 25%.",
                working: "25\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$25\\%$",
            commonErrors: [
              "Using net profit instead of operating profit in the numerator.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q22",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Firm P has a gross margin of 25%; Firm Q has 45%. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Q earns more profit per sales dollar before overheads than P",
              },
              { id: "b", text: "Margins measure liquidity" },
              { id: "c", text: "Both firms have identical cost structures" },
              { id: "d", text: "P is definitely more profitable overall" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross margin",
                statement:
                  "(Gross profit / Revenue) x 100 — higher means more retained per sales dollar.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A higher gross margin means more gross profit per sales dollar — Q retains 45 cents vs P's 25 cents before overheads.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Overall profitability also depends on overheads — net margin is needed for that.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Q earns more gross profit per sales dollar",
            commonErrors: [
              "Equating gross margin with overall profitability — net margin matters too.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q23",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A firm has a current ratio of 1.2 while the industry average is 1.9. The most accurate conclusion is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The ratio proves nothing about the firm" },
              {
                id: "b",
                text: "The firm is less liquid than its competitors, though it can still cover short-term debts",
              },
              { id: "c", text: "The firm is more profitable than competitors" },
              { id: "d", text: "The firm is definitely insolvent" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ratio interpretation",
                statement:
                  "Ratios gain meaning through comparison with industry benchmarks and trends.",
              },
            ],
            steps: [
              {
                reasoning:
                  "1.2 is above 1, so current assets still cover current liabilities — not insolvent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "But it is well below the industry average of 1.9 — weaker liquidity than peers.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Less liquid than competitors but still covers short-term debts",
            commonErrors: [
              "Declaring the firm insolvent — a ratio above 1 still covers debts.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q24",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The net profit margin measures:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Net profit as a percentage of revenue" },
              {
                id: "b",
                text: "Gross profit as a percentage of cost of sales",
              },
              { id: "c", text: "Revenue as a percentage of costs" },
              { id: "d", text: "Operating profit as a percentage of assets" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit margin",
                statement: "(Net profit / Revenue) x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "The net margin compares final profit to sales revenue.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Net profit as a percentage of revenue",
            commonErrors: [
              "Confusing net margin with gross margin — net is after all expenses.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q25",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "Company Z reports: revenue $1,000,000; gross profit $350,000; net profit $120,000; current assets $150,000; current liabilities $100,000.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the gross profit margin and net profit margin.",
              marks: 3,
            },
            { label: "b", prompt: "Calculate the current ratio.", marks: 2 },
            {
              label: "c",
              prompt: "Comment on the firm's overall financial health.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross margin",
                statement: "(Gross profit / Revenue) x 100",
              },
              {
                kind: "formula",
                name: "Net margin",
                statement: "(Net profit / Revenue) x 100",
              },
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / Current liabilities",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gross margin = 350,000 / 1,000,000 x 100 = 35%.",
                working: "\\frac{350000}{1000000} \\times 100 = 35",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Net margin = 120,000 / 1,000,000 x 100 = 12%.",
                working: "\\frac{120000}{1000000} \\times 100 = 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both margins stated correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Current ratio = 150,000 / 100,000 = 1.5.",
                working: "\\frac{150000}{100000} = 1.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Current ratio = 1.5 stated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Solid margins (35% gross, 12% net) suggest good pricing/cost control; current ratio 1.5 indicates adequate liquidity.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Overall healthy — though industry comparison would confirm.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Gross 35%, net 12%. (b) 1.5. (c) Healthy — good margins and adequate liquidity.",
            commonErrors: ["Forgetting to multiply margins by 100."],
          },
        },
        {
          id: "bus-u4-rat-q26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Revenue $250,000; cost of sales $150,000. Calculate the gross profit margin.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross margin", answer: 40, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross profit margin",
                statement: "(Gross profit / Revenue) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Gross profit = 250,000 - 150,000 = 100,000.",
                working: "100000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Margin = 100,000 / 250,000 x 100.",
                working: "\\frac{100000}{250000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gross margin = 40%.",
                working: "40\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40\\%$",
            commonErrors: [
              "Using revenue as numerator instead of gross profit.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q27",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Firm M's net margin has fallen from 10% to 6% over three years while its current ratio has stayed at 1.5.",
          parts: [
            {
              label: "a",
              prompt: "Explain what the falling margin suggests.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain what the stable current ratio suggests.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ratio trends",
                statement:
                  "Falling margins signal cost/pricing pressure; stable liquidity shows short-term debts are still covered.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Profit per sales dollar is shrinking — costs may be rising faster than prices.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Possible causes: competition forcing price cuts, rising input costs, or a shift to lower-margin products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "If unchecked, continued decline could turn profit into loss.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "The firm can still cover short-term debts — liquidity is unchanged and adequate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "However a stable ratio may hide deteriorating composition of current assets (e.g. rising debtors).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: profitability is weakening while liquidity holds — monitor both.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Falling profitability — rising costs or price pressure. (b) Liquidity stable — short-term debts still covered, though composition may be hiding issues.",
            commonErrors: [
              "Saying the firm is failing — liquidity is fine; the concern is profitability.",
            ],
          },
        },
        {
          id: "bus-u4-rat-q28",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which ratio compares current assets with current liabilities?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "ROCE" },
              { id: "b", text: "Net profit margin" },
              { id: "c", text: "Current ratio" },
              { id: "d", text: "Gross profit margin" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / Current liabilities",
              },
            ],
            steps: [
              {
                reasoning:
                  "The current ratio directly compares short-term assets with short-term liabilities.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Current ratio",
            commonErrors: [
              "Confusing it with the acid test ratio, which excludes stock.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u4-breakeven",
      title: "Break-even analysis",
      skill:
        "Calculate break-even output and revenue using contribution, and interpret margin of safety and profit at given output.",
      lesson: {
        sections: [
          {
            heading: "Contribution and break-even",
            body: "Each unit sold contributes **contribution = selling price - variable cost per unit** toward covering fixed costs. **Break-even output** = fixed costs / contribution per unit. **Break-even revenue** = break-even units x price (or fixed costs / contribution margin ratio). Below break-even the firm makes a loss; above it, profit.",
          },
          {
            heading: "Profit at a given output",
            body: "Once past break-even, each extra unit earns its full contribution as profit: **profit = (actual output - break-even output) x contribution**. This lets managers test scenarios — what if sales rise 10%? — before committing resources.",
          },
          {
            heading: "Margin of safety",
            body: "The **margin of safety** = actual sales - break-even sales (or as a percentage of actual sales). A wide margin means sales can fall substantially before losses begin — low risk. A narrow margin means even a small sales drop causes losses — high risk. Break-even analysis informs pricing, output targets and risk assessment.",
          },
        ],
        keyFormulas: [
          {
            name: "Contribution",
            statement: "Contribution = Selling price - Variable cost per unit",
          },
          {
            name: "Break-even output",
            statement: "Fixed costs / Contribution per unit",
          },
          {
            name: "Profit",
            statement: "(Actual output - Break-even output) x Contribution",
          },
          {
            name: "Margin of safety",
            statement: "Actual sales - Break-even sales",
          },
        ],
        workedExample: {
          problem:
            "Price $20, variable cost $12, fixed costs $24,000. Find break-even output and profit at 5,000 units.",
          solution:
            "Contribution = 20 - 12 = 8. Break-even = 24,000 / 8 = 3,000 units. Profit at 5,000 = (5,000 - 3,000) x 8 = 16,000.",
        },
      },
      questions: [
        {
          id: "bus-u4-be-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The contribution per unit is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Selling price + Variable cost" },
              { id: "b", text: "Selling price - Fixed cost" },
              { id: "c", text: "Revenue - Total cost" },
              { id: "d", text: "Selling price - Variable cost" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement:
                  "Contribution = Selling price - Variable cost per unit",
              },
            ],
            steps: [
              {
                reasoning: "Contribution is price minus variable cost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Selling price - Variable cost",
            commonErrors: [
              "Subtracting fixed costs instead of variable costs.",
            ],
          },
        },
        {
          id: "bus-u4-be-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Price 25, variable cost 15, fixed costs 40,000. Calculate the break-even output.",
          response: {
            type: "numeric",
            parts: [{ label: "Break-even units", answer: 4000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even output",
                statement: "Fixed costs / Contribution per unit",
              },
            ],
            steps: [
              {
                reasoning: "Find contribution per unit.",
                working: "25-15=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide fixed costs by contribution.",
                working: "\\frac{40000}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even output = 4,000 units.",
                working: "4000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4000$ units",
            commonErrors: [
              "Using price instead of contribution — gives 1,600.",
            ],
          },
        },
        {
          id: "bus-u4-be-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Using the same figures (price 25, variable cost 15, fixed costs 40,000), calculate the profit at an output of 6,000 units.",
          response: {
            type: "numeric",
            parts: [{ label: "Profit", answer: 20000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Profit beyond break-even",
                statement:
                  "Profit = (Actual output - Break-even output) x Contribution",
              },
            ],
            steps: [
              {
                reasoning: "Break-even is 4,000 units (from contribution $10).",
                working: "\\frac{40000}{10}=4000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Units above break-even: 6,000 - 4,000 = 2,000.",
                working: "2000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by contribution.",
                working: "2000 \\times 10",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Profit = $20,000.",
                working: "20000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20000$",
            commonErrors: [
              "Multiplying all 6,000 units by contribution — forgets fixed costs are already covered at break-even.",
            ],
          },
        },
        {
          id: "bus-u4-be-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A firm sells a product at 30 with variable cost 18 per unit. Fixed costs are 60,000 per year. Current sales average 5,000 units.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the contribution per unit.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the break-even output and break-even revenue.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Calculate the annual profit at current sales and the margin of safety.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement:
                  "Contribution = Selling price - Variable cost per unit",
              },
              {
                kind: "formula",
                name: "Break-even",
                statement:
                  "Fixed costs / Contribution; break-even revenue = units x price",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Contribution = 30 - 18 = $12.",
                working: "30-18=12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Break-even units = 60,000 / 12 = 5,000 units.",
                working: "\\frac{60000}{12}=5000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Break-even revenue = 5,000 x $30 = $150,000.",
                working: "5000 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both values correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "At 5,000 units output equals break-even, so profit = $0.",
                working: "5000-5000=0 \\Rightarrow \\text{profit}=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Margin of safety = actual sales - break-even sales = 5,000 - 5,000 = 0 units.",
                working: "0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Interpretation: zero margin means any sales fall causes losses — very risky.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 12 (b) 5,000 units / 150,000 (c) Profit 0, margin of safety 0 — extremely risky.",
            commonErrors: ["Reporting profit at break-even as positive."],
            examinerNote:
              "All calculations must be shown; markscheme follows through correct method.",
          },
        },
        {
          id: "bus-u4-be-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Break-even occurs when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total revenue equals total cost" },
              { id: "b", text: "Fixed costs equal variable costs" },
              { id: "c", text: "Output equals capacity" },
              { id: "d", text: "Revenue exceeds total cost" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Break-even",
                statement:
                  "The output or sales level where total revenue equals total cost — no profit, no loss.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At break-even the firm covers all costs exactly — revenue equals total cost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Total revenue equals total cost",
            commonErrors: [
              "Confusing break-even with profit — at break-even profit is zero.",
            ],
          },
        },
        {
          id: "bus-u4-be-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Break-even revenue is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total revenue - Total cost" },
              { id: "b", text: "Break-even units x Selling price" },
              { id: "c", text: "Contribution x Fixed costs" },
              { id: "d", text: "Fixed costs / Contribution per unit" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even revenue",
                statement:
                  "Break-even revenue = break-even units x price (or fixed costs / contribution margin ratio)",
              },
            ],
            steps: [
              {
                reasoning:
                  "Break-even revenue is the sales value at the break-even output level.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Break-even units x Selling price",
            commonErrors: [
              "Choosing the break-even output formula — that gives units, not revenue.",
            ],
          },
        },
        {
          id: "bus-u4-be-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Selling price is $40, variable cost is $25 per unit and fixed costs are $60,000. Calculate the break-even output.",
          response: {
            type: "numeric",
            parts: [{ label: "Break-even units", answer: 4000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even output",
                statement: "Fixed costs / Contribution per unit",
              },
            ],
            steps: [
              {
                reasoning: "Contribution = 40 - 25 = $15.",
                working: "40-25=15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even units = 60,000 / 15.",
                working: "\\frac{60000}{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even output = 4,000 units.",
                working: "4000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4000$ units",
            commonErrors: [
              "Dividing fixed costs by price (40) instead of contribution (15) — gives 1,500.",
            ],
          },
        },
        {
          id: "bus-u4-be-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Price $15, variable cost $9, fixed costs $36,000. Calculate the profit at an output of 10,000 units.",
          response: {
            type: "numeric",
            parts: [{ label: "Profit", answer: 24000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Profit",
                statement:
                  "Profit = (Actual output - Break-even output) x Contribution",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution = 15 - 9 = $6; break-even = 36,000 / 6 = 6,000 units.",
                working: "\\frac{36000}{6}=6000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Units above break-even = 10,000 - 6,000 = 4,000.",
                working: "4000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Profit = 4,000 x 6 = $24,000.",
                working: "24000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24000$",
            commonErrors: [
              "Multiplying all 10,000 units by contribution — that double-counts fixed cost cover.",
            ],
          },
        },
        {
          id: "bus-u4-be-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain what the margin of safety measures and why it matters.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Margin of safety",
                statement:
                  "Actual sales minus break-even sales — the buffer before losses begin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Margin of safety shows how far sales can fall before the firm makes a loss.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A wide margin means sales can drop substantially with profit intact — low risk.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A narrow or zero margin means even a small sales fall causes losses — high risk.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: it helps managers judge how safe current sales levels are.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The gap between actual and break-even sales — a safety buffer measuring how much sales can fall before losses.",
            commonErrors: [
              "Confusing margin of safety with profit margin — it measures distance from break-even.",
            ],
          },
        },
        {
          id: "bus-u4-be-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A product sells at $50 with variable cost of $30 per unit. Fixed costs are $80,000 per year and expected sales are 6,000 units.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the contribution per unit.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the break-even output and break-even revenue.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Calculate the margin of safety in units and comment on the risk.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement: "Contribution = Selling price - Variable cost",
              },
              {
                kind: "formula",
                name: "Break-even",
                statement:
                  "Fixed costs / Contribution; revenue = units x price",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Contribution = 50 - 30 = $20.",
                working: "50-30=20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Break-even units = 80,000 / 20 = 4,000 units.",
                working: "\\frac{80000}{20}=4000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Break-even revenue = 4,000 x 50 = $200,000.",
                working: "4000 \\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both values correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Margin of safety = 6,000 - 4,000 = 2,000 units.",
                working: "6000-4000=2000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Sales can fall by 2,000 units (33%) before losses begin — a reasonable buffer.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Reasoned comment on risk level.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 20 (b) 4,000 units / 200,000 (c) 2,000 units — sales could fall a third before losses.",
            commonErrors: [
              "Using revenue instead of units for margin of safety without checking consistency.",
            ],
          },
        },
        {
          id: "bus-u4-be-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Explain two ways a firm could reduce its break-even output.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even output",
                statement:
                  "Fixed costs / Contribution per unit — lower it by cutting fixed costs or raising contribution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reduce fixed costs — renegotiate rent, cut overheads, automate — lowering the numerator.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Raise contribution per unit — increase price or reduce variable cost per unit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Higher contribution widens the margin each unit makes toward fixed costs.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Care is needed: higher prices may cut demand; cheaper inputs may cut quality.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Raising the price may also lift revenue per unit sold, compounding the benefit.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: both routes lower the sales needed to avoid losses — often combined.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Cut fixed costs or raise contribution (price up / variable cost down) — each lowers break-even output.",
            commonErrors: [
              "Saying 'sell more' reduces break-even — selling more does not change the break-even point itself.",
            ],
          },
        },
        {
          id: "bus-u4-be-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "If fixed costs rise while price and variable cost stay unchanged, the break-even output will:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increase" },
              { id: "b", text: "Stay the same" },
              { id: "c", text: "Decrease" },
              { id: "d", text: "Become zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even output",
                statement:
                  "Fixed costs / Contribution — a larger numerator raises break-even.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution is unchanged, so a higher fixed-cost figure must be divided by the same contribution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More units are needed to cover the higher fixed costs — break-even rises.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Increase",
            commonErrors: [
              "Thinking break-even depends only on price — fixed costs are the numerator.",
            ],
          },
        },
        {
          id: "bus-u4-be-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "When output is below the break-even point, the firm:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Makes a profit" },
              { id: "b", text: "Covers only variable costs" },
              { id: "c", text: "Makes a loss" },
              { id: "d", text: "Breaks even" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Break-even regions",
                statement:
                  "Below break-even = loss; at break-even = no profit/loss; above = profit.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Below break-even, contribution earned does not cover fixed costs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Makes a loss",
            commonErrors: [
              "Thinking low output just means 'no profit' — it means an actual loss.",
            ],
          },
        },
        {
          id: "bus-u4-be-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain how break-even analysis can help a business set its prices.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Break-even and pricing",
                statement:
                  "Break-even shows the minimum sales needed; pricing affects contribution and thus break-even.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Break-even reveals how many units must sell at each price — a higher price lowers break-even units needed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It shows whether a proposed price covers costs at realistic demand levels.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Managers can test scenarios — what if price rises 10%? — before committing.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: break-even informs pricing by linking price to the sales volume needed for viability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It shows how price changes affect the sales volume needed to cover costs, helping set viable prices.",
            commonErrors: [
              "Claiming break-even tells you the best price — it only shows cost coverage, not demand.",
            ],
          },
        },
        {
          id: "bus-u4-be-q15",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Price $100, variable cost $60 per unit, fixed costs $200,000. Calculate the break-even revenue.",
          response: {
            type: "numeric",
            parts: [{ label: "Break-even revenue", answer: 500000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even revenue",
                statement:
                  "Fixed costs / Contribution margin ratio, or break-even units x price",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution = 100 - 60 = $40; break-even units = 200,000 / 40 = 5,000.",
                working: "\\frac{200000}{40}=5000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even revenue = 5,000 x $100.",
                working: "5000 \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even revenue = $500,000.",
                working: "500000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$500000$",
            commonErrors: [
              "Reporting 5,000 — that is break-even units, not revenue.",
            ],
          },
        },
        {
          id: "bus-u4-be-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Contribution per unit is primarily used to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Calculate the firm's tax bill" },
              { id: "b", text: "Measure liquidity" },
              {
                id: "c",
                text: "Calculate break-even output and profit beyond break-even",
              },
              { id: "d", text: "Value the business's assets" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement:
                  "Contribution = price - variable cost; used for break-even and profit calculations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution is the per-unit amount available to cover fixed costs and then profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Calculate break-even output and profit beyond break-even",
            commonErrors: [
              "Confusing contribution with profit — profit only begins after break-even.",
            ],
          },
        },
        {
          id: "bus-u4-be-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Contribution per unit equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Revenue - profit" },
              { id: "b", text: "Selling price - variable cost per unit" },
              { id: "c", text: "Selling price + variable cost" },
              { id: "d", text: "Fixed costs / output" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement:
                  "Contribution = Selling price - Variable cost per unit",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution is what each unit contributes toward fixed costs and profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Selling price - variable cost per unit",
            commonErrors: ["Adding variable cost instead of subtracting."],
          },
        },
        {
          id: "bus-u4-be-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Selling price $50; variable cost $30; fixed costs $40,000. Calculate the break-even output.",
          response: {
            type: "numeric",
            parts: [{ label: "Break-even units", answer: 2000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement:
                  "Contribution = price - variable cost = 50 - 30 = 20",
              },
              {
                kind: "formula",
                name: "Break-even output",
                statement: "Fixed costs / Contribution per unit",
              },
            ],
            steps: [
              {
                reasoning: "Contribution = 50 - 30 = $20.",
                working: "50-30=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even = 40,000 / 20.",
                working: "40000 \\div 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even output = 2,000 units.",
                working: "2000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2000$ units",
            commonErrors: [
              "Using price instead of contribution in the denominator.",
            ],
          },
        },
        {
          id: "bus-u4-be-q19",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Price $25; variable cost $15; fixed costs $30,000. Calculate the break-even revenue.",
          response: {
            type: "numeric",
            parts: [{ label: "Break-even revenue", answer: 75000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution margin ratio",
                statement: "Contribution / Price = (25-15)/25 = 0.4",
              },
              {
                kind: "formula",
                name: "Break-even revenue",
                statement: "Fixed costs / Contribution margin ratio",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution per unit = 25 - 15 = $10; break-even units = 30,000 / 10 = 3,000.",
                working: "30000 \\div 10 = 3000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even revenue = 3,000 x $25.",
                working: "3000 \\times 25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even revenue = $75,000.",
                working: "75000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$75000$",
            commonErrors: [
              "Reporting 3,000 — that is break-even units, not revenue.",
            ],
          },
        },
        {
          id: "bus-u4-be-q20",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Price $40; variable cost $25; fixed costs $30,000. The firm sells 3,000 units. Calculate the profit.",
          response: {
            type: "numeric",
            parts: [{ label: "Profit", answer: 15000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement: "Contribution = 40 - 25 = 15",
              },
              {
                kind: "formula",
                name: "Profit",
                statement:
                  "Profit = (actual output - break-even output) x contribution",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution = 40 - 25 = $15; break-even = 30,000 / 15 = 2,000 units.",
                working: "30000 \\div 15 = 2000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Units above break-even = 3,000 - 2,000 = 1,000; profit = 1,000 x 15.",
                working: "1000 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Profit = $15,000.",
                working: "15000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15000$",
            commonErrors: [
              "Multiplying contribution by all 3,000 units instead of only those above break-even.",
            ],
          },
        },
        {
          id: "bus-u4-be-q21",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Price $40; variable cost $28; fixed costs $36,000. The firm sells 4,000 units. Calculate the profit.",
          response: {
            type: "numeric",
            parts: [{ label: "Profit", answer: 12000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement: "Contribution = 40 - 28 = 12",
              },
              {
                kind: "formula",
                name: "Profit",
                statement:
                  "Profit = (actual output - break-even output) x contribution",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contribution = 40 - 28 = $12; break-even = 36,000 / 12 = 3,000 units.",
                working: "36000 \\div 12 = 3000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Units above break-even = 4,000 - 3,000 = 1,000; profit = 1,000 x 12.",
                working: "1000 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Profit = $12,000.",
                working: "12000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12000$",
            commonErrors: [
              "Multiplying contribution by all 4,000 units instead of only those above break-even.",
            ],
          },
        },
        {
          id: "bus-u4-be-q22",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A firm's break-even output is 10,000 units and its contribution per unit is $8. Calculate its fixed costs.",
          response: {
            type: "numeric",
            parts: [{ label: "Fixed costs", answer: 16000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even",
                statement:
                  "Fixed costs = break-even output x contribution per unit",
              },
            ],
            steps: [
              {
                reasoning:
                  "At break-even, fixed costs are exactly covered by total contribution.",
                working:
                  "total contribution = break-even output x contribution",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fixed costs = 10,000 x $8.",
                working: "10000 \\times 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fixed costs = $80,000.",
                working: "80000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80000$",
            commonErrors: [
              "Using break-even revenue ($200,000) instead of break-even output.",
            ],
          },
        },
        {
          id: "bus-u4-be-q23",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain what the margin of safety measures and why a larger margin is safer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Margin of safety",
                statement:
                  "Actual sales - break-even sales — the buffer before losses begin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It measures how far sales can fall before the firm moves from profit into loss.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A larger margin means sales would have to drop substantially before break-even is breached.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A narrow margin means even a small fall in demand or sales causes losses — high risk.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: margin of safety indicates how resilient the firm is to falling sales.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Margin of safety = actual sales - break-even sales; larger means more room for sales to fall before losses.",
            commonErrors: [
              "Confusing margin of safety with profit margin — one is a sales buffer, the other a percentage of revenue.",
            ],
          },
        },
        {
          id: "bus-u4-be-q24",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Break-even occurs when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total revenue exceeds total cost" },
              { id: "b", text: "Output is at maximum capacity" },
              { id: "c", text: "Total revenue equals total cost" },
              { id: "d", text: "Fixed costs equal zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Break-even",
                statement:
                  "The output or sales level where total revenue equals total cost — profit is zero.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At break-even, revenue exactly covers all costs — neither profit nor loss.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Total revenue equals total cost",
            commonErrors: [
              "Thinking break-even means maximum profit — it means zero profit.",
            ],
          },
        },
        {
          id: "bus-u4-be-q25",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A product sells at $60 with variable cost $36 per unit. Fixed costs are $48,000. Current sales are 3,000 units per month.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate contribution per unit and the break-even output.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the monthly profit at 3,000 units.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the margin of safety in units.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement: "Contribution = 60 - 36 = 24",
              },
              {
                kind: "formula",
                name: "Break-even output",
                statement:
                  "Fixed costs / Contribution = 48,000 / 24 = 2,000 units",
              },
              {
                kind: "formula",
                name: "Margin of safety",
                statement: "Actual sales - break-even sales",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Contribution = 60 - 36 = $24.",
                working: "60-36=24",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Break-even output = 48,000 / 24.",
                working: "48000 \\div 24",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Break-even = 2,000 units.",
                working: "2000",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Units above break-even = 3,000 - 2,000 = 1,000; profit = 1,000 x 24 = $24,000.",
                working: "1000 \\times 24 = 24000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Monthly profit = $24,000.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Margin of safety = 3,000 - 2,000.",
                working: "3000-2000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Margin of safety = 1,000 units (or 33% of sales).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Contribution $24; break-even 2,000 units. (b) Profit $24,000. (c) Margin of safety 1,000 units.",
            commonErrors: [
              "Using selling price instead of contribution in the profit calculation.",
            ],
          },
        },
        {
          id: "bus-u4-be-q26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm has fixed costs of $50,000 and contribution per unit of $10. Calculate the break-even output.",
          response: {
            type: "numeric",
            parts: [{ label: "Break-even units", answer: 5000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even output",
                statement: "Fixed costs / Contribution per unit",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "50000 \\div 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide.",
                working: "5000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Break-even output = 5,000 units.",
                working: "5000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5000$ units",
            commonErrors: [
              "Multiplying instead of dividing fixed costs by contribution.",
            ],
          },
        },
        {
          id: "bus-u4-be-q27",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A business considers raising its price from $30 to $36. Variable cost is $18 and fixed costs are $36,000. Current sales are 4,000 units.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate break-even output and profit at the current price of $30.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain the effect on break-even if the price rises to $36, assuming sales volume is unchanged.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Contribution",
                statement: "Contribution = price - variable cost",
              },
              {
                kind: "formula",
                name: "Profit",
                statement: "Profit = (output - break-even) x contribution",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Contribution = 30 - 18 = $12; break-even = 36,000 / 12 = 3,000 units.",
                working: "36000 \\div 12 = 3000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Profit = (4,000 - 3,000) x 12 = $12,000.",
                working: "1000 \\times 12 = 12000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Break-even 3,000 units; profit $12,000.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "New contribution = 36 - 18 = $18; break-even = 36,000 / 18 = 2,000 units — break-even falls.",
                working: "36000 \\div 18 = 2000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Higher contribution means each unit above break-even earns more — profit rises to (4,000-2,000) x 18 = $36,000.",
                working: "2000 \\times 18 = 36000",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: a price rise lowers break-even and raises profit — but only if sales volume does not fall.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Break-even 3,000 units; profit $12,000. (b) Contribution rises to $18, break-even falls to 2,000, profit rises to $36,000 — if volume holds.",
            commonErrors: [
              "Ignoring that a higher price may reduce demand — volume may not stay at 4,000.",
            ],
          },
        },
        {
          id: "bus-u4-be-q28",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Break-even output is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total revenue / Fixed costs" },
              { id: "b", text: "Fixed costs / Contribution per unit" },
              { id: "c", text: "Selling price / Variable cost" },
              { id: "d", text: "Contribution per unit / Fixed costs" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Break-even output",
                statement: "Fixed costs / Contribution per unit",
              },
            ],
            steps: [
              {
                reasoning:
                  "Break-even is the output whose total contribution exactly covers fixed costs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Fixed costs / Contribution per unit",
            commonErrors: [
              "Inverting the formula — that gives units per dollar of fixed cost.",
            ],
          },
        },
      ],
    },
  ],
};
