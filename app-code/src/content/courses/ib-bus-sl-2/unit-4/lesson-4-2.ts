import type { Lesson } from "../../../types.ts";

export const lesson42: Lesson = {
  id: "bus-u4-lesson-4-2",
  code: "4-2",
  title: "Accounting: balance sheet and profit and loss",
  goal: "I CAN interpret the balance sheet and profit and loss account, calculate profit, and construct a simple cash-flow forecast.",
  standards: ["Paper 1", "Paper 2", "Paper 3", "Topic 4.2"],
  vocabulary: [
    {
      term: "Balance sheet",
      definition:
        "A statement of a business's assets, liabilities and capital at a point in time.",
    },
    {
      term: "Assets",
      definition:
        "What the business owns: non-current (long-term) and current (short-term).",
    },
    {
      term: "Liabilities",
      definition: "What the business owes: non-current and current.",
    },
    {
      term: "Capital (net worth)",
      definition: "Owner's equity = assets minus liabilities.",
    },
    {
      term: "Profit and loss account",
      definition:
        "A statement of revenue minus costs over a period, ending in profit or loss.",
    },
    { term: "Gross profit", definition: "Revenue minus cost of sales." },
    {
      term: "Net profit",
      definition:
        "Gross profit minus all other expenses (overheads, interest, tax).",
    },
    {
      term: "Cash-flow forecast",
      definition:
        "A projection of expected cash receipts and payments over a period.",
    },
  ],
  concepts: [
    {
      id: "bus-u4-statements",
      title: "Balance sheet and profit and loss",
      skill:
        "Interpret the balance sheet and P&L account and calculate profit figures.",
      lesson: {
        sections: [
          {
            heading: "The balance sheet",
            body: "The **balance sheet** shows position **at a point in time**: **assets** (what the business owns) = **liabilities** (what it owes) + **capital** (owners' equity). **Non-current assets** are long-term (property, machinery); **current assets** are short-term (stock, debtors, cash). The balance sheet must always balance — it is the accounting equation in action.",
          },
          {
            heading: "The profit and loss account",
            body: "The **P&L account** covers a **period** (usually a year): revenue minus cost of sales gives **gross profit**; minus overheads, interest and tax gives **net profit**. A loss occurs when expenses exceed revenue. Remember: profit is an accounting measure — a profitable firm can still run out of cash.",
          },
          {
            heading: "Interpreting the statements",
            body: "A strong balance sheet has more current assets than current liabilities (liquidity) and growing capital. A healthy P&L shows rising gross and net margins. Exam questions test whether you can compute profit, identify components, and explain why cash flow differs from profit — depreciation is an expense with no cash outflow, for example.",
          },
        ],
        keyFormulas: [
          {
            name: "Accounting equation",
            statement: "Assets = Liabilities + Capital",
          },
          { name: "Gross profit", statement: "Revenue - Cost of sales" },
          {
            name: "Net profit",
            statement: "Gross profit - Overheads - Interest - Tax",
          },
        ],
        workedExample: {
          problem:
            "Revenue $500,000; cost of sales $300,000; overheads $120,000; interest $10,000. Find gross and net profit.",
          solution:
            "Gross profit = 500,000 - 300,000 = 200,000. Net profit = 200,000 - 120,000 - 10,000 = 70,000.",
        },
      },
      questions: [
        {
          id: "bus-u4-acc-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the accounting equation, capital equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Liabilities - Assets" },
              { id: "b", text: "Assets + Liabilities" },
              { id: "c", text: "Assets - Liabilities" },
              { id: "d", text: "Revenue - Costs" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Accounting equation",
                statement:
                  "Assets = Liabilities + Capital, so Capital = Assets - Liabilities.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rearranging the equation gives capital = assets minus liabilities.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Assets - Liabilities",
            commonErrors: ["Adding instead of subtracting liabilities."],
          },
        },
        {
          id: "bus-u4-acc-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Revenue is 240,000 and cost of sales is 150,000. Calculate gross profit.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross profit", answer: 90000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross profit",
                statement: "Gross profit = Revenue - Cost of sales",
              },
            ],
            steps: [
              {
                reasoning: "Apply the gross profit formula.",
                working: "240000 - 150000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "90000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the profit.",
                working: "90000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$90000$",
            commonErrors: ["Subtracting in the wrong order or adding instead."],
          },
        },
        {
          id: "bus-u4-acc-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a profitable business might still face cash-flow problems.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Profit vs cash",
                statement:
                  "Profit is an accounting measure; cash flow tracks actual money in and out.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Profit includes non-cash items like depreciation — expenses with no cash outflow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sales on credit create revenue before cash is received (debtors).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Timing gaps between paying suppliers and receiving customer payments can drain cash.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: profit and cash are different measures — both must be managed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Profit is earned on credit/timing; cash may not arrive when expenses fall due.",
            commonErrors: ["Claiming profit guarantees cash — it does not."],
          },
        },
        {
          id: "bus-u4-acc-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A firm's balance sheet shows: non-current assets 400,000; current assets 150,000; non-current liabilities 200,000; current liabilities 100,000.",
          parts: [
            { label: "a", prompt: "Calculate total assets.", marks: 2 },
            {
              label: "b",
              prompt: "Calculate total capital (net worth).",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain one sign that this business might have liquidity problems.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Accounting equation",
                statement: "Assets = Liabilities + Capital",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add non-current and current assets.",
                working: "400000+150000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Total assets = 550,000.",
                working: "550000",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Total liabilities = 200,000 + 100,000 = 300,000.",
                working: "300000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Capital = assets - liabilities.",
                working: "550000-300000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Capital = 250,000.",
                working: "250000",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Current assets (150,000) only just exceed current liabilities (100,000) — thin liquidity buffer.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Any valid liquidity concern explained.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 550,000 (b) 250,000 (c) Current assets barely cover current liabilities.",
            commonErrors: ["Forgetting to add both asset categories."],
          },
        },
        {
          id: "bus-u4-acc-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The balance sheet shows a business's position:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Before any transactions occur" },
              { id: "b", text: "Over a whole year" },
              { id: "c", text: "Only when the business makes a profit" },
              { id: "d", text: "At a point in time" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Balance sheet",
                statement:
                  "A statement of assets, liabilities and capital at a point in time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The balance sheet is a snapshot — it shows position at one moment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** At a point in time",
            commonErrors: [
              "Confusing the balance sheet (point in time) with the P&L (a period).",
            ],
          },
        },
        {
          id: "bus-u4-acc-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Gross profit is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Revenue - Overheads" },
              { id: "b", text: "Revenue - Interest - Tax" },
              { id: "c", text: "Assets - Liabilities" },
              { id: "d", text: "Revenue - Cost of sales" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross profit",
                statement: "Gross profit = Revenue - Cost of sales",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gross profit strips out only the direct cost of sales.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Revenue - Cost of sales",
            commonErrors: [
              "Subtracting all expenses — that gives net profit, not gross profit.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Net profit is found after deducting which of the following from gross profit?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Depreciation only" },
              { id: "b", text: "Only cost of sales" },
              { id: "c", text: "Overheads, interest and tax" },
              { id: "d", text: "Only tax" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit",
                statement:
                  "Net profit = Gross profit - Overheads - Interest - Tax",
              },
            ],
            steps: [
              {
                reasoning:
                  "Net profit deducts all remaining expenses from gross profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Overheads, interest and tax",
            commonErrors: [
              "Forgetting interest — it is deducted before profit is taxed.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Revenue is $350,000; cost of sales is $210,000; overheads are $90,000; interest is $8,000. Calculate net profit.",
          response: {
            type: "numeric",
            parts: [{ label: "Net profit", answer: 42000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit",
                statement:
                  "Net profit = Revenue - Cost of sales - Overheads - Interest - Tax",
              },
            ],
            steps: [
              {
                reasoning: "Gross profit = 350,000 - 210,000 = 140,000.",
                working: "140000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Deduct overheads and interest: 140,000 - 90,000 - 8,000.",
                working: "140000-90000-8000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net profit = $42,000.",
                working: "42000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$42000$",
            commonErrors: [
              "Forgetting to deduct interest, or deducting cost of sales twice.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the difference between gross profit and net profit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Profit measures",
                statement:
                  "Gross profit = revenue - cost of sales; net profit deducts all other expenses too.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gross profit covers only the direct cost of producing goods (cost of sales).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Net profit deducts overheads, interest and tax as well — it is the final profit figure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Net profit is always smaller than gross profit because more costs are deducted.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: gross profit tests production efficiency; net profit shows overall performance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gross profit = revenue - cost of sales; net profit = gross profit minus all other expenses.",
            commonErrors: [
              "Saying net profit is 'before tax' — tax is already deducted in the standard IB definition.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A firm's profit and loss account shows: revenue $600,000; cost of sales $420,000; overheads $120,000; interest $15,000; tax $10,000.",
          parts: [
            { label: "a", prompt: "Calculate gross profit.", marks: 2 },
            { label: "b", prompt: "Calculate net profit.", marks: 3 },
            {
              label: "c",
              prompt:
                "Explain which figure best indicates the firm's overall performance and why.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Profit chain",
                statement:
                  "Gross profit = revenue - cost of sales; net profit = gross profit - overheads - interest - tax",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gross profit = 600,000 - 420,000.",
                working: "180000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Gross profit = $180,000.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Net profit = 180,000 - 120,000 - 15,000 - 10,000.",
                working: "180000-120000-15000-10000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Net profit = $35,000.",
                working: "35000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Final answer stated correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Net profit is the better measure — it reflects all costs including overheads, interest and tax.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Gross profit only shows trading efficiency before overheads.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 180,000 (b) 35,000 (c) Net profit — it accounts for all expenses.",
            commonErrors: [
              "Deducting cost of sales again when finding net profit.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which item appears on the balance sheet but NOT in the profit and loss account?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Interest paid" },
              { id: "b", text: "Wages paid" },
              { id: "c", text: "Machinery owned" },
              { id: "d", text: "Rent paid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Statement contents",
                statement:
                  "The balance sheet lists assets, liabilities and capital; the P&L lists revenue and expenses over a period.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Machinery is an asset — it appears on the balance sheet, not the P&L.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rent, wages and interest are expenses in the P&L.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Machinery owned",
            commonErrors: [
              "Thinking depreciation of machinery appears as 'machinery' in the P&L — only the depreciation charge does.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A firm's profit has risen every year for five years, yet its balance sheet shows current assets falling and current liabilities rising.",
          parts: [
            {
              label: "a",
              prompt: "Explain what this balance-sheet trend suggests.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain why rising profit does not guarantee a healthy balance sheet.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Profit vs position",
                statement:
                  "Profit measures performance over a period; the balance sheet measures financial position at a point in time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Falling current assets and rising current liabilities mean liquidity is deteriorating.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The current ratio is likely falling towards or below 1 — short-term debts may become hard to cover.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The firm may struggle to pay bills on time despite being profitable.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Profit includes non-cash items (e.g. depreciation) and credit sales (debtors) — it is not cash.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Profits may be reinvested in non-current assets or tied up in growing debtors and stock.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Liabilities can rise through borrowing to fund expansion, weakening the position.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: profitability and liquidity are different — both statements must be monitored together.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Liquidity is weakening — current assets fall while short-term debts rise. (b) Profit is not cash and may be locked in assets or debtors; position can deteriorate independently.",
            commonErrors: [
              "Assuming rising profit means the balance sheet must improve.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Current assets on a balance sheet typically include:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Property and machinery" },
              { id: "b", text: "Share capital" },
              { id: "c", text: "Long-term loans" },
              { id: "d", text: "Stock, debtors and cash" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Current assets",
                statement:
                  "Short-term assets expected to be converted to cash within a year: stock, debtors, cash.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Current assets are short-term — stock, amounts owed by customers, and cash.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Stock, debtors and cash",
            commonErrors: ["Listing property — that is a non-current asset."],
          },
        },
        {
          id: "bus-u4-acc-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A balance sheet shows total assets of $500,000 and total liabilities of $300,000. Calculate capital (net worth).",
          response: {
            type: "numeric",
            parts: [{ label: "Capital", answer: 200000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Accounting equation",
                statement: "Capital = Assets - Liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Apply the rearranged accounting equation.",
                working: "500000-300000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract liabilities from assets.",
                working: "200000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Capital = $200,000.",
                working: "200000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$200000$",
            commonErrors: [
              "Adding instead of subtracting — capital is assets minus liabilities.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why profit is not the same as cash received by a business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Profit vs cash",
                statement:
                  "Profit is an accounting measure over a period; cash flow tracks actual money movements.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sales on credit create revenue and profit before any cash arrives — it sits in debtors.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Non-cash expenses like depreciation reduce profit without any cash outflow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Timing differences mean cash may arrive after bills are due.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: a firm can be profitable yet unable to pay its debts on time.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Revenue is recognised when earned, not when cash arrives; depreciation has no cash effect — profit and cash diverge.",
            commonErrors: ["Claiming cash received always equals profit."],
          },
        },
        {
          id: "bus-u4-acc-q16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A business makes a loss in its profit and loss account when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Assets equal liabilities" },
              { id: "b", text: "Total expenses exceed revenue" },
              { id: "c", text: "Cash flow is positive" },
              { id: "d", text: "Revenue equals cost of sales" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Loss",
                statement:
                  "A loss occurs when total expenses exceed revenue in the P&L account.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expenses above revenue means the business spent more than it earned.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Total expenses exceed revenue",
            commonErrors: [
              "Confusing break-even (revenue = cost) with a loss — a loss needs expenses above revenue.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a CURRENT asset on a balance sheet?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stock (inventory)" },
              { id: "b", text: "Delivery van" },
              { id: "c", text: "Long-term bank loan" },
              { id: "d", text: "Share capital" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Current assets",
                statement:
                  "Short-term assets such as stock, debtors and cash — convertible within a year.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stock is a short-term asset expected to be sold within a year.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Stock (inventory)",
            commonErrors: [
              "Classifying a van as current — vehicles are non-current assets.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Revenue is $620,000; cost of sales is $430,000; overheads are $110,000; interest is $20,000; tax is $15,000. Calculate net profit.",
          response: {
            type: "numeric",
            parts: [{ label: "Net profit", answer: 45000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit",
                statement:
                  "Net profit = Revenue - Cost of sales - Overheads - Interest - Tax",
              },
            ],
            steps: [
              {
                reasoning: "Gross profit = 620,000 - 430,000 = 190,000.",
                working: "620000-430000=190000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Deduct all other expenses: 190,000 - 110,000 - 20,000 - 15,000.",
                working: "190000-110000-20000-15000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net profit = $45,000.",
                working: "45000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$45000$",
            commonErrors: ["Forgetting to deduct tax or interest."],
          },
        },
        {
          id: "bus-u4-acc-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why depreciation appears in the profit and loss account but does not appear as a cash payment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Depreciation",
                statement:
                  "Depreciation spreads the cost of a non-current asset over its life — an accounting expense, not a cash outflow.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The P&L matches expenses to the period — depreciation allocates the asset's cost across years of use.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The cash was paid once, when the asset was bought — depreciation records no new cash outflow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is why profit differs from cash flow: depreciation lowers profit but not cash.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: depreciation is an accruals concept — it affects profit, not cash.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Depreciation is a non-cash allocation of an asset's historic cost — it reduces profit but involves no current cash payment.",
            commonErrors: [
              "Saying depreciation is a cash cost each year — the cash left when the asset was purchased.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A business's balance sheet must always satisfy which condition?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Assets equal liabilities plus capital" },
              { id: "b", text: "Profit equals cash flow" },
              { id: "c", text: "Revenue equals expenses" },
              { id: "d", text: "Current assets equal current liabilities" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Accounting equation",
                statement:
                  "Assets = Liabilities + Capital — the balance sheet must balance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The accounting equation must hold for every balance sheet.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Assets equal liabilities plus capital",
            commonErrors: [
              "Confusing the P&L break-even condition (revenue = costs) with the balance-sheet equation.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q21",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm reports: total assets $480,000; total liabilities $290,000. Calculate capital (net worth).",
          response: {
            type: "numeric",
            parts: [{ label: "Capital", answer: 190000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Accounting equation",
                statement: "Capital = Assets - Liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Apply the rearranged equation.",
                working: "480000 - 290000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "190000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Capital = $190,000.",
                working: "190000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$190000$",
            commonErrors: ["Adding liabilities instead of subtracting."],
          },
        },
        {
          id: "bus-u4-acc-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Revenue $450,000; cost of sales $270,000. Calculate gross profit and the gross profit margin.",
          response: {
            type: "numeric",
            parts: [
              { label: "Gross profit ($)", answer: 180000, unit: "$" },
              { label: "Gross margin (%)", answer: 40, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross profit",
                statement: "Gross profit = Revenue - Cost of sales",
              },
              {
                kind: "formula",
                name: "Gross margin",
                statement: "(Gross profit / Revenue) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Gross profit = 450,000 - 270,000 = $180,000.",
                working: "450000-270000=180000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gross margin = 180,000 / 450,000 x 100 = 40%.",
                working: "\\frac{180000}{450000} \\times 100 = 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both answers stated.",
                working: "180000; 40\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gross profit = $180,000; gross margin = 40%",
            commonErrors: ["Forgetting to multiply the margin by 100."],
          },
        },
        {
          id: "bus-u4-acc-q23",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which statement correctly distinguishes the balance sheet from the profit and loss account?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both cover the same one-year period" },
              { id: "b", text: "The P&L lists assets and liabilities" },
              { id: "c", text: "The balance sheet shows revenue and expenses" },
              {
                id: "d",
                text: "The balance sheet shows position at a point in time; the P&L shows performance over a period",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Financial statements",
                statement:
                  "Balance sheet = position at a point in time; P&L = performance over a period.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The balance sheet is a snapshot of assets, liabilities and capital at one moment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The P&L covers a period and ends in profit or loss.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Balance sheet = point in time; P&L = period performance",
            commonErrors: [
              "Saying both cover 'a year' — the balance sheet is at a point in time.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q24",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which item would appear as a LIABILITY on the balance sheet?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cash in the bank" },
              { id: "b", text: "Unsold stock" },
              { id: "c", text: "Amount owed to suppliers (creditors)" },
              { id: "d", text: "Delivery vehicles owned" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Liabilities",
                statement:
                  "Amounts the business owes — creditors, loans and other payables.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Money owed to suppliers is a liability — the business must pay it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cash, vehicles and stock are assets.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Amount owed to suppliers (creditors)",
            commonErrors: [
              "Listing stock as a liability — it is a current asset.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q25",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A firm's balance sheet shows: non-current assets $500,000; current assets $140,000; non-current liabilities $250,000; current liabilities $110,000.",
          parts: [
            {
              label: "a",
              prompt: "Calculate total assets and total capital.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the current ratio and comment on liquidity.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State one sign that the firm is financially secure.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Accounting equation",
                statement: "Assets = Liabilities + Capital",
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
                reasoning: "Total assets = 500,000 + 140,000 = $640,000.",
                working: "640000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Total liabilities = 250,000 + 110,000 = 360,000; capital = 640,000 - 360,000 = $280,000.",
                working: "640000-360000=280000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Capital stated as $280,000.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Current ratio = 140,000 / 110,000 ≈ 1.27.",
                working: "\\frac{140000}{110000} \\approx 1.27",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Above 1 — current assets cover short-term debts, though the buffer is moderate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Capital of $280,000 means owners' equity is substantial — the business is solvent.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Any valid sign, e.g. positive capital or current assets exceeding current liabilities.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Assets $640,000; capital $280,000. (b) Current ratio ≈1.27 — adequate liquidity. (c) Positive capital / assets exceed liabilities.",
            commonErrors: [
              "Forgetting to include non-current liabilities when computing capital.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A shop has revenue of $300,000 and cost of sales of $195,000. Calculate gross profit.",
          response: {
            type: "numeric",
            parts: [{ label: "Gross profit", answer: 105000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gross profit",
                statement: "Gross profit = Revenue - Cost of sales",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "300000 - 195000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "105000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gross profit = $105,000.",
                working: "105000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$105000$",
            commonErrors: ["Adding cost of sales instead of subtracting."],
          },
        },
        {
          id: "bus-u4-acc-q27",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A business is profitable but its customers take 90 days to pay while it pays suppliers in 30 days.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why this payment-terms mismatch could cause cash-flow problems.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Suggest two ways the business could improve its cash position.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow timing",
                statement:
                  "Profit is earned on credit; cash problems arise when outflows precede inflows.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The firm pays suppliers every 30 days but waits 90 days for customer cash — a 60-day funding gap.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It must finance stock and wages for two months before sales revenue arrives.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Growing sales worsen the gap — more stock and wages are needed before more cash returns.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Tighten credit terms — offer discounts for early payment or reduce the credit period.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Arrange an overdraft or short-term finance to bridge the gap, or negotiate longer supplier terms.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: matching payment terms or financing the gap prevents a profitable firm running out of cash.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 60-day funding gap — pay suppliers before customers pay. (b) Faster collections/discounts, overdraft, or longer supplier terms.",
            commonErrors: [
              "Saying the business cannot be profitable — it can be; the issue is timing of cash.",
            ],
          },
        },
        {
          id: "bus-u4-acc-q28",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Net profit is calculated by deducting which items from gross profit?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Overheads, interest and tax" },
              { id: "b", text: "Only depreciation" },
              { id: "c", text: "Revenue only" },
              { id: "d", text: "Cost of sales only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net profit",
                statement:
                  "Net profit = Gross profit - Overheads - Interest - Tax",
              },
            ],
            steps: [
              {
                reasoning:
                  "All remaining expenses are deducted from gross profit to reach net profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Overheads, interest and tax",
            commonErrors: [
              "Deducting cost of sales again — it was already removed to get gross profit.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u4-cashflow",
      title: "Cash-flow forecasting",
      skill:
        "Construct and interpret a simple cash-flow forecast and explain its importance.",
      lesson: {
        sections: [
          {
            heading: "What a cash-flow forecast shows",
            body: "A **cash-flow forecast** lists expected **receipts** (cash in: sales, loans) and **payments** (cash out: wages, rent, stock) month by month, giving the **net cash flow** and **closing balance** for each period. It reveals when cash will be short — even if the business is profitable on paper.",
          },
          {
            heading: "Building the forecast",
            body: "Start with the **opening balance** (cash in bank). Add receipts, subtract payments to get the period's net flow, then the **closing balance** becomes next month's opening balance. A negative closing balance signals the need for finance — an overdraft or loan must be arranged before the shortfall occurs.",
          },
          {
            heading: "Why forecasts matter",
            body: "Many businesses fail not from lack of profit but from **cash-flow crises**: growth itself consumes cash (more stock, more wages before customers pay). Forecasts let managers plan finance, control spending and spot problems early. Lenders require forecasts before approving loans.",
          },
        ],
        keyFormulas: [
          { name: "Net cash flow", statement: "Receipts - Payments" },
          {
            name: "Closing balance",
            statement: "Opening balance + Net cash flow",
          },
          {
            name: "Negative balance",
            statement: "Signals need for overdraft or other short-term finance",
          },
        ],
        workedExample: {
          problem:
            "Opening balance $10,000; receipts $25,000; payments $30,000. Find the closing balance.",
          solution:
            "Net flow = 25,000 - 30,000 = -5,000. Closing balance = 10,000 - 5,000 = 5,000.",
        },
      },
      questions: [
        {
          id: "bus-u4-cf-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In a cash-flow forecast, 'net cash flow' is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Receipts - Payments" },
              { id: "b", text: "Payments - Receipts" },
              { id: "c", text: "Receipts + Payments" },
              { id: "d", text: "Opening balance - Closing balance" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net cash flow",
                statement: "Net cash flow = Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Net flow is money in minus money out.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Receipts - Payments",
            commonErrors: ["Reversing the subtraction."],
          },
        },
        {
          id: "bus-u4-cf-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Opening balance 8,000; receipts 40,000; payments 35,000. Calculate the closing balance.",
          response: {
            type: "numeric",
            parts: [{ label: "Closing balance", answer: 13000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Compute net cash flow first.",
                working: "40000-35000=5000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add to the opening balance.",
                working: "8000+5000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the closing balance.",
                working: "13000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$13000$",
            commonErrors: ["Forgetting to add the opening balance."],
          },
        },
        {
          id: "bus-u4-cf-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a growing business might need more cash even when it is profitable.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Growth and cash",
                statement:
                  "Growth consumes working capital before new revenue arrives.",
              },
            ],
            steps: [
              {
                reasoning:
                  "More sales mean more stock, wages and supplies must be paid for in advance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Customers often pay on credit — revenue is earned before cash is received.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Expansion costs (equipment, premises) require cash upfront while returns take time.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: growth creates cash-flow pressure even as profit rises.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Growth demands upfront spending and credit sales delay receipts — cash lags profit.",
            commonErrors: ["Assuming growth always improves cash position."],
          },
        },
        {
          id: "bus-u4-cf-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A shop's cash-flow forecast shows a negative closing balance of $4,000 in month 3, but the owner expects profit by year-end.",
          parts: [
            {
              label: "a",
              prompt: "Explain what a negative closing balance means.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe two actions the owner could take before month 3.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the forecast changes the owner's plan to expand.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow management",
                statement:
                  "Negative balances require finance or spending adjustments before they occur.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The business will have spent more cash than it has — payments cannot be met.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It signals an overdraft or other finance is needed.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Arrange an overdraft or short-term loan in advance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Delay non-essential spending or speed up customer collections.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Renegotiate supplier payment terms (trade credit).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Expansion would worsen the cash gap — expansion should wait or be financed.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Balanced judgement: expansion possible only with adequate finance arranged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Insufficient cash to meet payments. (b) Overdraft, delay spending, collect faster. (c) Expansion risky unless finance secured.",
            commonErrors: [
              "Ignoring the forecast because 'profit comes later'.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In a cash-flow forecast, the closing balance is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Receipts - Payments" },
              { id: "b", text: "Payments - Receipts" },
              { id: "c", text: "Opening balance + Net cash flow" },
              { id: "d", text: "Opening balance - Net cash flow" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning:
                  "The closing balance carries forward: opening balance plus the period's net flow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Opening balance + Net cash flow",
            commonErrors: [
              "Forgetting the opening balance — net cash flow alone is not the closing balance.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following would appear as a receipt in a cash-flow forecast?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cash received from a bank loan" },
              { id: "b", text: "Rent for premises" },
              { id: "c", text: "Wages paid to staff" },
              { id: "d", text: "Purchase of stock" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cash-flow forecast",
                statement:
                  "Lists expected cash inflows (receipts) and outflows (payments) period by period.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Receipts are money coming in — loan proceeds count as receipts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wages, rent and stock purchases are payments.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Cash received from a bank loan",
            commonErrors: [
              "Listing expenses as receipts — only money in counts.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Opening balance $6,000; receipts $30,000; payments $34,000. Calculate the closing balance.",
          response: {
            type: "numeric",
            parts: [{ label: "Closing balance", answer: 2000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Net cash flow = 30,000 - 34,000 = -4,000.",
                working: "-4000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the net flow to the opening balance.",
                working: "6000-4000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = $2,000.",
                working: "2000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2000$",
            commonErrors: [
              "Reporting -4,000 — that is net flow, not the closing balance.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Month 1 closes with a balance of $12,000. In month 2 the business forecasts net cash flow of -$9,000. Calculate the month 2 closing balance.",
          response: {
            type: "numeric",
            parts: [
              { label: "Month 2 closing balance", answer: 3000, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement: "Closing balance = Opening balance + Net cash flow",
              },
            ],
            steps: [
              {
                reasoning:
                  "Month 1's closing balance becomes month 2's opening balance.",
                working: "12000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the net cash flow.",
                working: "12000-9000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Month 2 closing balance = $3,000.",
                working: "3000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3000$",
            commonErrors: [
              "Adding instead of subtracting the negative net flow.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why even a profitable business needs a cash-flow forecast.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow forecasting",
                statement:
                  "Forecasts reveal when cash will be short so finance can be arranged in advance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Profit does not equal cash — credit sales delay receipts while bills fall due.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The forecast shows exactly which months cash will be tight, allowing early action.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It lets managers plan overdrafts, delay spending or speed up collections before a crisis.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: forecasting protects liquidity and can prevent failure of profitable firms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Profit and cash differ in timing; forecasts identify shortfalls early so finance or spending adjustments can be made.",
            commonErrors: [
              "Saying forecasts are only needed by loss-making businesses.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A café starts January with $20,000 cash. Forecast receipts are $25,000 and payments are $28,000 each month for the first quarter.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the net cash flow and closing balance for January.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Identify the first month in which the café would run out of cash without action.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Suggest two actions the owner could take to avoid the shortfall.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net cash flow",
                statement:
                  "Net cash flow = receipts - payments; closing = opening + net flow",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Net cash flow = 25,000 - 28,000 = -3,000.",
                working: "-3000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "January closing = 20,000 - 3,000 = $17,000.",
                working: "17000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both figures correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Each month loses $3,000; $20,000 lasts about 6.7 months — but the question asks within the quarter shown.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Within Jan-Mar the balance stays positive; cash runs out in month 7 (August) without action.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Arrange an overdraft or short-term loan in advance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Increase receipts (promotions, faster collections) or cut payments (delay spending).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Net -3,000; closing 17,000. (b) Cash runs out around month 7. (c) Overdraft, faster collections or cost cuts.",
            commonErrors: [
              "Saying January goes negative — the loss is only $3,000 against $20,000 opening.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Explain three ways a business can improve its cash-flow position.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow management",
                statement:
                  "Improve inflows, delay outflows and arrange backup finance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Speed up receipts — offer early-payment discounts or tighten credit terms for customers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Delay payments — negotiate longer terms with suppliers within agreed limits.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Reduce stock holdings or match purchasing to sales to free up cash.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Arrange an overdraft or short-term loan as a buffer for seasonal gaps.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Each action has a cost — discounts reduce margin, overdrafts cost interest.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: combine several techniques; monitoring the forecast keeps the firm ahead of problems.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Faster collections, slower supplier payments, lower stock, or backup finance — each carries a trade-off cost.",
            commonErrors: [
              "Listing only cost-cutting — improving inflow timing is equally valid.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A negative closing balance in a cash-flow forecast signals that:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The forecast was prepared correctly" },
              { id: "b", text: "The business has made a profit" },
              {
                id: "c",
                text: "The business cannot cover its payments without extra finance",
              },
              { id: "d", text: "Revenue has exceeded costs" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Negative balance",
                statement:
                  "A negative closing balance means payments cannot be met without overdraft or other finance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Negative balance = outflows exceed available cash — bills cannot be paid.",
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
              "**(c)** Payments cannot be covered without extra finance",
            commonErrors: [
              "Interpreting a negative balance as a loss — it is a cash shortage, not necessarily a loss.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which forecast result is most dangerous for a business?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Receipts slightly higher than payments" },
              { id: "b", text: "A steadily rising positive balance" },
              { id: "c", text: "An opening balance of zero" },
              {
                id: "d",
                text: "A large negative balance in month 2 despite forecast annual profit",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow risk",
                statement:
                  "Timing matters: a cash shortfall can bankrupt a profitable firm.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A large early negative balance means bills cannot be paid — insolvency risk is immediate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Annual profit does not help if cash runs out in month 2.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Large negative balance early despite forecast profit",
            commonErrors: [
              "Choosing the zero opening balance — a firm can start at zero and still forecast positive flows.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business forecasts receipts of $45,000 and payments of $52,000 with an opening balance of $10,000. Calculate the closing balance.",
          response: {
            type: "numeric",
            parts: [{ label: "Closing balance", answer: -7000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Net cash flow = 45,000 - 52,000 = -7,000.",
                working: "-7000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = 10,000 - 7,000.",
                working: "10000-7000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Closing balance = -$7,000 — the business is short of cash.",
                working: "-7000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-$7000$",
            commonErrors: [
              "Dropping the negative sign — direction of the cash position matters.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the difference between cash flow and profit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash vs profit",
                statement:
                  "Profit measures revenue minus costs over a period; cash flow tracks actual money in and out.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Profit is an accounting figure — it includes credit sales and non-cash items like depreciation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cash flow only counts money actually received and paid during the period.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Timing differences — credit terms, stock purchases, loan repayments — make the two diverge.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: both must be managed; profit without cash still leads to failure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Profit = earned revenue minus costs (accounting); cash flow = actual money movements (timing).",
            commonErrors: ["Treating them as interchangeable measures."],
          },
        },
        {
          id: "bus-u4-cf-q16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Cash-flow forecasts are most useful because they:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Calculate the firm's tax liability" },
              {
                id: "b",
                text: "Identify when the business may run short of cash",
              },
              { id: "c", text: "Guarantee the business will be profitable" },
              { id: "d", text: "Replace the need for accounting records" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cash-flow forecast",
                statement:
                  "A projection of expected cash inflows and outflows used to plan liquidity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The forecast's key purpose is spotting cash shortfalls before they happen.",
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
              "**(b)** Identify when the business may run short of cash",
            commonErrors: [
              "Thinking forecasts measure profit — they measure cash timing.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In a cash-flow forecast, receipts represent:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Money coming into the business" },
              { id: "b", text: "Money the business pays out" },
              { id: "c", text: "The profit earned in the period" },
              { id: "d", text: "Total liabilities at year end" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Receipts",
                statement:
                  "Cash inflows — money received from sales, loans and other sources.",
              },
            ],
            steps: [
              {
                reasoning: "Receipts are cash inflows; payments are outflows.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Money coming into the business",
            commonErrors: [
              "Confusing receipts (cash in) with revenue (which may be on credit).",
            ],
          },
        },
        {
          id: "bus-u4-cf-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Opening balance is $5,000; receipts are $38,000; payments are $44,000. Calculate the closing balance.",
          response: {
            type: "numeric",
            parts: [{ label: "Closing balance", answer: -1000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Net cash flow = 38,000 - 44,000 = -6,000.",
                working: "38000-44000=-6000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = 5,000 - 6,000.",
                working: "5000-6000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Closing balance = -$1,000 — the business is overdrawn.",
                working: "-1000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-$1000$",
            commonErrors: [
              "Dropping the negative sign — a negative balance signals a cash shortfall.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two reasons why a cash-flow forecast is essential for a growing business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow forecasting",
                statement:
                  "Growth consumes cash — more stock, wages and credit given before cash returns.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Growth needs more working capital — stock purchases and wages rise before customers pay, draining cash.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The forecast reveals when cash will be short so finance (overdraft, loan) can be arranged in advance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It supports planning — timing purchases, controlling spending and avoiding insolvency.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: profitable growth can still fail without cash-flow planning.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reveals timing of cash needs so finance can be planned; prevents liquidity crises during growth.",
            commonErrors: [
              "Saying the forecast measures profit — it tracks cash timing only.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The closing balance in one month becomes:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The opening balance of the following month" },
              { id: "b", text: "A fixed amount set by the bank" },
              { id: "c", text: "The firm's capital on the balance sheet" },
              { id: "d", text: "The total annual profit" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cash-flow linkage",
                statement:
                  "Each month's closing balance carries forward as the next month's opening balance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cash carries forward — this month's closing balance is next month's opening balance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The opening balance of the following month",
            commonErrors: [
              "Treating each month as independent — balances link across periods.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q21",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business forecasts monthly receipts of $55,000 and payments of $48,000 with an opening balance of $12,000. Calculate the closing balance.",
          response: {
            type: "numeric",
            parts: [{ label: "Closing balance", answer: 19000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Net cash flow = 55,000 - 48,000 = 7,000.",
                working: "55000-48000=7000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = 12,000 + 7,000.",
                working: "12000+7000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = $19,000.",
                working: "19000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$19000$",
            commonErrors: [
              "Subtracting receipts from payments in the wrong order.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "In February the forecast shows receipts $30,000, payments $41,000, opening balance $8,000. Calculate the closing balance.",
          response: {
            type: "numeric",
            parts: [{ label: "Closing balance", answer: -3000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Net flow = 30,000 - 41,000 = -11,000.",
                working: "30000-41000=-11000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing = 8,000 - 11,000.",
                working: "8000-11000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = -$3,000 — finance is needed.",
                working: "-3000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-$3000$",
            commonErrors: [
              "Reporting $3,000 without the minus sign — direction matters.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q23",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which is a key difference between a cash-flow forecast and a profit and loss account?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The forecast covers a whole year only" },
              { id: "b", text: "The P&L tracks cash received and paid" },
              { id: "c", text: "They measure exactly the same thing" },
              {
                id: "d",
                text: "The forecast is forward-looking and tracks cash timing; the P&L is historical and includes non-cash items",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash vs profit",
                statement:
                  "The forecast tracks expected cash timing; the P&L measures actual profit over a period.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The forecast projects future cash inflows and outflows — it is forward-looking.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The P&L is historical and includes credit sales and non-cash items like depreciation.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Forecast = expected cash timing; P&L = historical profit including non-cash items",
            commonErrors: ["Saying they are interchangeable measures."],
          },
        },
        {
          id: "bus-u4-cf-q24",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A forecast shows a negative closing balance in month 3 but positive balances in months 4-12. What should management do?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Issue new shares immediately" },
              { id: "b", text: "Ignore it — the year ends positive" },
              {
                id: "c",
                text: "Arrange short-term finance such as an overdraft to cover the month-3 gap",
              },
              { id: "d", text: "Stop paying suppliers permanently" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Forecast action",
                statement:
                  "A predicted negative balance means bills cannot be paid — arrange finance in advance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A negative balance in any month means the firm cannot meet payments then — insolvency risk is immediate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "An overdraft or short-term loan bridges the gap; later positive months repay it.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Arrange short-term finance to cover the gap",
            commonErrors: [
              "Ignoring a temporary negative balance because the year is profitable overall.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q25",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A growing business's cash-flow forecast shows a negative closing balance of $15,000 in month 4, improving to positive by month 8.",
          parts: [
            {
              label: "a",
              prompt: "Explain what the forecast reveals about the business.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Recommend two actions the business could take.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow management",
                statement:
                  "Forecasts reveal timing gaps — action must be taken before cash runs out.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The business will be unable to pay bills in month 4 — a liquidity gap despite later recovery.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Growth is consuming cash — inflows lag behind the outflows needed to expand.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Without action the firm risks defaulting on payments and possibly failing.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Arrange an overdraft or short-term loan to bridge the month-4 gap.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Accelerate inflows — offer early-payment discounts, chase debtors — or delay discretionary payments.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: act early on the forecast rather than waiting for the shortfall.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Liquidity gap in month 4 — bills can't be paid though year improves. (b) Overdraft/short-term finance plus faster collections or delayed spending.",
            commonErrors: [
              "Waiting until cash actually runs out — the forecast exists to act early.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm forecasts receipts of $70,000 and payments of $58,000 in a month, with an opening balance of $4,000. Calculate the closing balance.",
          response: {
            type: "numeric",
            parts: [{ label: "Closing balance", answer: 16000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Closing balance",
                statement:
                  "Closing balance = Opening balance + Receipts - Payments",
              },
            ],
            steps: [
              {
                reasoning: "Net flow = 70,000 - 58,000 = 12,000.",
                working: "70000-58000=12000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing = 4,000 + 12,000.",
                working: "4000+12000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = $16,000.",
                working: "16000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$16000$",
            commonErrors: ["Forgetting to add the opening balance."],
          },
        },
        {
          id: "bus-u4-cf-q27",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a cash OUTFLOW in a cash-flow forecast?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Wages paid to staff" },
              { id: "b", text: "A bank loan received" },
              { id: "c", text: "Sales paid in cash" },
              { id: "d", text: "Cash received from customers" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Outflows",
                statement:
                  "Payments — money leaving the business such as wages, rent and raw materials.",
              },
            ],
            steps: [
              {
                reasoning: "Wages are paid out — a cash outflow.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "The others are inflows.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(a)** Wages paid to staff",
            commonErrors: [
              "Counting credit sales as cash inflow — only cash received counts.",
            ],
          },
        },
        {
          id: "bus-u4-cf-q28",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A cash-flow forecast is most likely to be REQUIRED by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Employees applying for jobs" },
              { id: "b", text: "Customers buying products" },
              { id: "c", text: "A bank deciding whether to lend" },
              { id: "d", text: "Suppliers offering trade credit" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Forecast use",
                statement:
                  "Lenders require cash-flow forecasts to assess whether repayments can be met.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Banks assess repayment ability using projected cash flows before lending.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** A bank deciding whether to lend",
            commonErrors: [
              "Thinking forecasts are only for internal use — lenders demand them too.",
            ],
          },
        },
      ],
    },
  ],
};
