import type { Lesson } from "../../../types.ts";

export const lesson44: Lesson = {
  id: "bus-u4-lesson-4-4",
  code: "4-4",
  title: "Cash Flow and Investment Appraisal",
  goal: "I CAN explain cash flow forecasting and working capital, and use payback, ARR and NPV concepts to appraise investment decisions.",
  standards: ["Paper 1", "Paper 2", "Topic 4.4"],
  vocabulary: [
    {
      term: "Cash flow",
      definition:
        "The movement of money into and out of a business over a period.",
    },
    {
      term: "Cash flow forecast",
      definition:
        "A projection of expected cash inflows and outflows used to plan liquidity.",
    },
    {
      term: "Working capital",
      definition:
        "Current assets minus current liabilities — the funds available for day-to-day operations.",
    },
    {
      term: "Liquidity",
      definition:
        "The ability to meet short-term financial obligations as they fall due.",
    },
    {
      term: "Profitability",
      definition:
        "The ability to generate profit relative to sales or assets over a period.",
    },
    {
      term: "Payback period",
      definition:
        "The time taken for an investment's cash flows to recover the initial cost.",
    },
    {
      term: "Average rate of return (ARR)",
      definition:
        "Average annual profit as a percentage of the initial investment.",
    },
    {
      term: "Net present value (NPV)",
      definition:
        "The present value of future cash inflows minus the initial investment — positive NPV means value is created.",
    },
  ],
  concepts: [
    {
      id: "bus-u4-cash-flow",
      title: "Cash flow management",
      skill:
        "Explain cash flow forecasts, working capital, liquidity versus profitability, and why profitable businesses can still fail on cash.",
      lesson: {
        sections: [
          {
            heading: "The cash flow statement and forecast",
            body: "A **cash flow forecast** projects expected **inflows** (cash sales, customer payments) and **outflows** (wages, rent, raw materials, loan repayments) month by month. It shows when cash will be tight — even profitable businesses can fail if they cannot pay bills on time. Forecasts help plan borrowing, delay purchases or accelerate collections.",
          },
          {
            heading: "Working capital and liquidity",
            body: "**Working capital** = current assets − current liabilities (stock, debtors, cash minus creditors and short-term loans). Positive working capital means the business can meet short-term debts. **Liquidity** is the ability to pay bills as they fall due; **profitability** is earning profit over a period. A firm can be profitable but illiquid — e.g. profit tied up in slow-paying debtors while bills are due now.",
          },
          {
            heading: "Managing cash flow",
            body: "Techniques include delaying payments to suppliers (within terms), chasing debtors faster, holding optimal stock levels, arranging overdrafts for short-term gaps, and negotiating customer deposits. Monitoring the forecast regularly and acting early prevents liquidity crises.",
          },
        ],
        keyFormulas: [
          {
            name: "Working capital",
            statement: "Working capital = current assets − current liabilities",
          },
          {
            name: "Current ratio",
            statement: "Current ratio = current assets / current liabilities",
          },
          {
            name: "Net cash flow",
            statement: "Net cash flow = total inflows − total outflows",
          },
        ],
        workedExample: {
          problem:
            "A business expects monthly inflows of $50,000 and outflows of $62,000. What is the net cash flow and what does it signal?",
          solution:
            "Net cash flow = 50,000 − 62,000 = −$12,000. The business is spending $12,000 more than it earns each month — it will run out of cash unless it cuts costs, increases inflows, or borrows.",
        },
      },
      questions: [
        {
          id: "bus-u4-cfq1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A cash flow forecast is used primarily to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Value the business for sale" },
              {
                id: "b",
                text: "Project expected cash inflows and outflows over time",
              },
              { id: "c", text: "Calculate the profit for tax purposes" },
              { id: "d", text: "Pay suppliers on time" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cash flow forecast",
                statement:
                  "Projection of expected cash inflows and outflows to manage liquidity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The forecast tracks when cash comes in and goes out.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Project expected cash inflows and outflows",
            commonErrors: [
              "Confusing cash flow (timing of money) with profit (revenue minus costs).",
            ],
          },
        },
        {
          id: "bus-u4-cfq2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "In a month, a business receives $85,000 in cash and pays out $97,000. Calculate the net cash flow.",
          response: {
            type: "numeric",
            parts: [{ label: "Net cash flow ($)", answer: -12000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net cash flow",
                statement: "Net cash flow = inflows − outflows",
              },
            ],
            steps: [
              {
                reasoning: "Net cash flow = 85,000 − 97,000.",
                working: "85000 - 97000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The result is negative — outflows exceed inflows.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Net cash flow = −$12,000.",
                working: "-12000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "−$12,000",
            commonErrors: [
              "Quoting $12,000 without the negative sign — direction matters.",
            ],
          },
        },
        {
          id: "bus-u4-cfq3",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A business has current assets of $120,000 and current liabilities of $80,000.",
          response: {
            type: "numeric",
            parts: [
              { label: "Working capital ($)", answer: 40000, unit: "$" },
              { label: "Current ratio", answer: 1.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement: "Current assets − current liabilities",
              },
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / current liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Working capital = 120,000 − 80,000.",
                working: "120000 - 80000 = 40000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Working capital = $40,000 (positive — liquid).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Current ratio = 120,000 / 80,000.",
                working: "120000 \\div 80000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Current ratio = 1.5.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Working capital = $40,000; current ratio = 1.5",
            commonErrors: [
              "Inverting the ratio — liabilities over assets gives 0.67, not 1.5.",
            ],
          },
        },
        {
          id: "bus-u4-cfq4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A profitable café makes $8,000 profit each month but customers pay 60 days after purchase while suppliers must be paid in 30 days.",
          parts: [
            {
              label: "a",
              prompt:
                "Define working capital and explain its importance to this café.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain how the café can be profitable yet face a cash flow problem.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate two actions the owner could take to improve cash flow.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Working capital",
                statement:
                  "Current assets minus current liabilities — funds for day-to-day operations.",
              },
              {
                kind: "principle",
                name: "Profit vs cash",
                statement:
                  "Profit is earned; cash is received — timing differences can cause liquidity problems.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Working capital = current assets − current liabilities.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It funds daily operations; if negative or tied up, bills cannot be paid on time.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Profit is recorded when earned, but cash arrives 60 days later — revenue is not yet in the bank.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Suppliers are paid in 30 days, so outflows precede inflows every cycle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Repeated cycles drain cash reserves even though the P&L shows profit.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Actions: offer discounts for faster payment, negotiate longer supplier terms, arrange an overdraft, or reduce stock.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Discounts cost margin; overdrafts cost interest; supplier terms depend on bargaining power.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement: combine faster collections with an overdraft buffer; sustainable fix is matching payment terms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Day-to-day funds; negative/low working capital means bills unpaid. (b) Revenue booked before cash received while payments due sooner. (c) Faster collections, longer supplier terms or overdraft — each has a cost.",
            commonErrors: [
              "Claiming a profitable business cannot have cash problems — timing of receipts vs payments is the issue.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Working capital is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Receipts - Payments over a year" },
              { id: "b", text: "Revenue - Costs" },
              { id: "c", text: "Current assets - Current liabilities" },
              { id: "d", text: "Total assets - Total liabilities" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement:
                  "Working capital = current assets - current liabilities",
              },
            ],
            steps: [
              {
                reasoning:
                  "Working capital measures short-term funds available for day-to-day operations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Current assets - Current liabilities",
            commonErrors: [
              "Using total assets/liabilities — working capital only covers short-term items.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A business can be profitable yet illiquid because:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Liquidity and profitability are the same measure",
              },
              {
                id: "b",
                text: "Profit may be tied up in slow-paying debtors while bills fall due now",
              },
              { id: "c", text: "Profitable businesses never need cash" },
              {
                id: "d",
                text: "Profit is always paid out as dividends immediately",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Liquidity vs profitability",
                statement:
                  "Profitability measures earnings over a period; liquidity measures ability to pay short-term debts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Credit sales create profit before cash arrives — receipts lag behind expenses.",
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
              "**(b)** Profit tied up in debtors while bills are due",
            commonErrors: [
              "Assuming profit guarantees cash — timing differences break that link.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Current assets are $200,000 and current liabilities are $150,000. Calculate working capital.",
          response: {
            type: "numeric",
            parts: [{ label: "Working capital", answer: 50000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement: "Current assets - Current liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Apply the working capital formula.",
                working: "200000-150000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "50000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Working capital = $50,000 — positive, so the firm is liquid.",
                working: "50000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50000$",
            commonErrors: [
              "Subtracting in the wrong order — liabilities minus assets gives -50,000.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business expects cash inflows of $70,000 and outflows of $85,000 in a month. Calculate the net cash flow.",
          response: {
            type: "numeric",
            parts: [{ label: "Net cash flow", answer: -15000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net cash flow",
                statement: "Net cash flow = inflows - outflows",
              },
            ],
            steps: [
              {
                reasoning: "Net cash flow = 70,000 - 85,000.",
                working: "70000-85000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The result is negative — outflows exceed inflows by $15,000.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Net cash flow = -$15,000.",
                working: "-15000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-$15000$",
            commonErrors: [
              "Quoting +15,000 — the negative sign shows a cash drain.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two techniques a business can use to manage its working capital.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Working capital management",
                statement:
                  "Match the timing of receipts and payments to keep enough cash for operations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Speed up collections — offer early-payment discounts or tighten customer credit terms so debtors pay faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Delay payments — negotiate longer supplier terms so creditors are paid later, within agreed limits.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Hold optimal stock — too much ties up cash; too little risks stockouts.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: the goal is keeping enough liquidity without hoarding idle cash.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Faster debtor collection, delayed supplier payments, and right-sized stock levels.",
            commonErrors: [
              "Suggesting borrowing as the only answer — working capital management is about timing, not just finance.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A retailer's current assets are $180,000 (stock $90,000, debtors $70,000, cash $20,000) and current liabilities are $120,000.",
          parts: [
            {
              label: "a",
              prompt: "Calculate working capital and the current ratio.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Evaluate the firm's liquidity position.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement: "Current assets - Current liabilities",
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
                reasoning: "Working capital = 180,000 - 120,000 = $60,000.",
                working: "60000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Current ratio = 180,000 / 120,000 = 1.5.",
                working: "\\frac{180000}{120000}=1.5",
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
                  "Current assets cover current liabilities 1.5 times — the firm appears liquid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "However $90,000 of assets is stock — it may be slow to convert to cash.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "The acid test ratio excluding stock would be (180,000-90,000)/120,000 = 0.75 — weaker than it looks.",
                working: "\\frac{90000}{120000}=0.75",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Reasoned judgement: adequate on paper but stock-heavy liquidity is a risk.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Working capital 60,000; current ratio 1.5. (b) Appears liquid but heavy stock means the acid test is weaker at 0.75.",
            commonErrors: [
              "Ignoring that much of the current assets are illiquid stock.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Explain why negative working capital can be dangerous, and describe one situation where it might be acceptable.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Working capital",
                statement:
                  "Negative working capital means current liabilities exceed current assets — short-term debts may not be covered.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Negative working capital means the firm owes more in the short term than it holds in short-term assets.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bills and loan repayments fall due but there may not be enough cash or quickly-convertible assets to pay.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Persistent negative working capital risks default, damaged credit rating and supplier withdrawal of terms.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Acceptable exception: businesses that collect cash immediately (e.g. some retailers) and pay suppliers slowly — cash conversion is very fast.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Even then, a sudden fall in sales could quickly turn the position negative.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: dangerous when cash conversion is slow; tolerable only with very fast turnover.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Negative working capital risks unpaid bills and default — acceptable only where cash converts almost instantly (e.g. cash-only retail).",
            commonErrors: [
              "Saying negative working capital is always fatal — context of cash conversion speed matters.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Liquidity refers to a business's ability to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Borrow money cheaply" },
              { id: "b", text: "Generate profit over a year" },
              { id: "c", text: "Sell its assets quickly" },
              {
                id: "d",
                text: "Meet short-term financial obligations as they fall due",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Liquidity",
                statement:
                  "The ability to pay short-term debts as they fall due.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Liquidity is about short-term payment ability, not profitability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Meet short-term obligations as they fall due",
            commonErrors: [
              "Confusing liquidity with solvency (long-term survival) or profitability.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which action would most quickly improve a firm's liquidity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Taking out a 20-year mortgage" },
              {
                id: "b",
                text: "Collecting debtors faster and reducing slow-moving stock",
              },
              { id: "c", text: "Paying suppliers earlier than required" },
              { id: "d", text: "Increasing the price of products" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Liquidity improvement",
                statement:
                  "Convert debtors and stock to cash faster, or delay outflows.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Faster collection and lower stock directly increase cash and current assets.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A mortgage adds long-term debt; paying suppliers early reduces cash; higher prices take time to affect liquidity.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Collecting debtors faster and reducing stock",
            commonErrors: [
              "Choosing the mortgage — borrowing adds cash but also liabilities, and long-term debt is mismatched.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Current assets are $95,000 and current liabilities are $110,000. Calculate the current ratio.",
          response: {
            type: "numeric",
            parts: [{ label: "Current ratio", answer: 0.86, tolerance: 0.01 }],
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
                working: "\\frac{95000}{110000}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide.",
                working: "0.8636",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Current ratio ≈ 0.86 — below 1, so liquidity is strained.",
                working: "0.86",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.86$",
            commonErrors: [
              "Inverting the ratio to get 1.16 — current ratio is always assets over liabilities.",
            ],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the difference between liquidity and profitability.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Liquidity vs profitability",
                statement:
                  "Liquidity = ability to pay short-term debts; profitability = earning profit over a period.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Liquidity is measured by ratios like the current ratio — can bills be paid on time?",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Profitability is measured by margins and ROCE — how much profit is earned per sales dollar or per capital invested.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A firm can be one without the other — profitable but illiquid, or liquid but loss-making.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: both are needed for a healthy business — survival needs liquidity, success needs profit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Liquidity = short-term payment ability; profitability = earnings over time — distinct but both essential.",
            commonErrors: ["Using the terms interchangeably."],
          },
        },
        {
          id: "bus-u4-cf-mgmt-q16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The primary purpose of preparing a cash-flow forecast is to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Value the firm's assets for sale" },
              { id: "b", text: "Calculate the annual profit" },
              {
                id: "c",
                text: "Predict cash positions so liquidity problems can be planned for",
              },
              { id: "d", text: "Set the prices of products" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cash-flow forecast",
                statement:
                  "Projection of expected cash inflows and outflows used to manage liquidity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The forecast predicts when cash will be short so action can be taken early.",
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
              "**(c)** Predict cash positions to plan for liquidity problems",
            commonErrors: [
              "Confusing cash-flow forecasting with profit forecasting — it tracks money, not profit.",
            ],
          },
        },
        {
          id: "bus-u4-cfq17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Working capital equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Current assets minus current liabilities" },
              { id: "b", text: "Total assets minus total liabilities" },
              { id: "c", text: "Revenue minus total costs" },
              { id: "d", text: "Cash received minus profit earned" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement:
                  "Working capital = current assets - current liabilities",
              },
            ],
            steps: [
              {
                reasoning:
                  "Working capital measures the funds available for day-to-day operations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Current assets minus current liabilities",
            commonErrors: [
              "Using total assets and total liabilities — working capital uses only current items.",
            ],
          },
        },
        {
          id: "bus-u4-cfq18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business has current assets of $180,000 and current liabilities of $120,000. Calculate its working capital.",
          response: {
            type: "numeric",
            parts: [{ label: "Working capital", answer: 60000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement:
                  "Working capital = current assets - current liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "180000 - 120000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "60000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Working capital = $60,000 — positive, so short-term debts are covered.",
                working: "60000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60000$",
            commonErrors: ["Subtracting in the wrong order, giving -60,000."],
          },
        },
        {
          id: "bus-u4-cfq19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain the difference between liquidity and profitability.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Liquidity vs profitability",
                statement:
                  "Liquidity = ability to pay short-term debts; profitability = earning profit over a period.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Liquidity concerns meeting bills as they fall due — measured by working capital and the current ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Profitability concerns earning more revenue than costs over time — measured by profit margins and ROCE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A firm can be profitable but illiquid — profit tied up in debtors while bills are due now.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: survival needs liquidity; long-term success needs profitability — both must be managed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Liquidity = short-term payment ability; profitability = earning returns over time — distinct but both essential.",
            commonErrors: ["Using the terms interchangeably."],
          },
        },
        {
          id: "bus-u4-cfq20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Positive working capital means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The business has no liabilities" },
              {
                id: "b",
                text: "Current assets exceed current liabilities, so short-term debts can be covered",
              },
              { id: "c", text: "The business owns no stock" },
              { id: "d", text: "The business is making a profit" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Working capital",
                statement:
                  "Positive working capital = current assets exceed current liabilities — liquidity is adequate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Positive working capital means short-term assets cover short-term debts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Current assets exceed current liabilities",
            commonErrors: [
              "Thinking positive working capital guarantees profit — it only shows liquidity.",
            ],
          },
        },
        {
          id: "bus-u4-cfq21",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business has current assets of $95,000 and current liabilities of $80,000. Calculate working capital and the current ratio.",
          response: {
            type: "numeric",
            parts: [
              { label: "Working capital ($)", answer: 15000, unit: "$" },
              { label: "Current ratio", answer: 1.19, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement: "Current assets - Current liabilities",
              },
              {
                kind: "formula",
                name: "Current ratio",
                statement: "Current assets / Current liabilities",
              },
            ],
            steps: [
              {
                reasoning: "Working capital = 95,000 - 80,000 = $15,000.",
                working: "95000-80000=15000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Current ratio = 95,000 / 80,000 ≈ 1.19.",
                working: "\\frac{95000}{80000} \\approx 1.19",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both figures stated.",
                working: "15000; 1.19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Working capital = $15,000; current ratio ≈ 1.19",
            commonErrors: ["Inverting the current ratio."],
          },
        },
        {
          id: "bus-u4-cfq22",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "In a month, a business has cash inflows of $64,000 and outflows of $71,000. Calculate the net cash flow.",
          response: {
            type: "numeric",
            parts: [{ label: "Net cash flow", answer: -7000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Net cash flow",
                statement: "Net cash flow = inflows - outflows",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "64000 - 71000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "-7000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net cash flow = -$7,000 — outflows exceed inflows.",
                working: "-7000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-$7000$",
            commonErrors: ["Quoting +$7,000 — direction matters."],
          },
        },
        {
          id: "bus-u4-cfq23",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which technique most directly improves a business's cash inflows?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Paying all expenses immediately" },
              {
                id: "b",
                text: "Offering discounts for early customer payment and chasing debtors faster",
              },
              { id: "c", text: "Buying more non-current assets" },
              { id: "d", text: "Taking on more long-term debt" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cash-flow management",
                statement:
                  "Accelerating collections brings cash in sooner — improving liquidity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Discounts for early payment and faster debtor collection speed up cash inflows.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Other outflow-side techniques exist (supplier terms, stock control) but this best matches 'improving inflows'.",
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
              "**(b)** Discounts for early payment and faster debtor collection",
            commonErrors: [
              "Confusing cash inflow techniques with outflow techniques.",
            ],
          },
        },
        {
          id: "bus-u4-cfq24",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A business is profitable but its debtors take 120 days to pay. The MOST likely cash-flow problem is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Cash is tied up in unpaid invoices while bills fall due",
              },
              { id: "b", text: "Revenue will fall next year" },
              { id: "c", text: "Profits will be taxed immediately" },
              {
                id: "d",
                text: "Working capital will become negative automatically",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Debtor risk",
                statement:
                  "Slow-paying customers tie up cash — profit on paper is not cash in hand.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sales on long credit create debtors — cash is earned but not received for months.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bills and wages must be paid meanwhile — the gap can cause liquidity problems despite profit.",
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
              "**(a)** Cash tied up in unpaid invoices while bills fall due",
            commonErrors: [
              "Thinking profitability prevents cash problems — timing, not profit, drives liquidity.",
            ],
          },
        },
        {
          id: "bus-u4-cfq25",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A business has current assets of $200,000 (stock $80,000, debtors $70,000, cash $50,000) and current liabilities of $150,000.",
          parts: [
            {
              label: "a",
              prompt: "Calculate working capital and the current ratio.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Comment on the composition of current assets and any liquidity concerns.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Working capital",
                statement: "Current assets - Current liabilities",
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
                reasoning: "Working capital = 200,000 - 150,000 = $50,000.",
                working: "200000-150000=50000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Current ratio = 200,000 / 150,000 ≈ 1.33.",
                working: "\\frac{200000}{150000} \\approx 1.33",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both figures stated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Only $50,000 is liquid cash — $80,000 stock and $70,000 debtors may convert slowly.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The acid-test position (excl. stock) is 120,000/150,000 = 0.8 — below 1, a liquidity warning.",
                working: "\\frac{200000-80000}{150000} = 0.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "If debtors pay late or stock doesn't sell, the firm may struggle to meet short-term debts.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: adequate on paper but liquidity depends on stock and debtor conversion — monitor closely.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) WC $50,000; current ratio ≈1.33. (b) Heavy stock/debtor reliance — acid test ≈0.8 signals liquidity risk.",
            commonErrors: [
              "Treating all current assets as equally liquid — stock and debtors are slower than cash.",
            ],
          },
        },
        {
          id: "bus-u4-cfq26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Opening cash balance $9,000; inflows $42,000; outflows $38,000. Calculate the closing balance.",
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
                  "Closing balance = Opening balance + Inflows - Outflows",
              },
            ],
            steps: [
              {
                reasoning: "Net flow = 42,000 - 38,000 = 4,000.",
                working: "42000-38000=4000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing = 9,000 + 4,000.",
                working: "9000+4000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Closing balance = $13,000.",
                working: "13000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$13000$",
            commonErrors: ["Forgetting the opening balance."],
          },
        },
        {
          id: "bus-u4-cfq27",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Liquidity refers to a business's ability to:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Meet short-term financial obligations as they fall due",
              },
              { id: "b", text: "Pay dividends every year" },
              { id: "c", text: "Grow its market share" },
              { id: "d", text: "Generate high profits" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Liquidity",
                statement:
                  "The ability to meet short-term debts as they fall due.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Liquidity is about paying short-term obligations on time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Meet short-term obligations as they fall due",
            commonErrors: ["Confusing liquidity with profitability."],
          },
        },
        {
          id: "bus-u4-cfq28",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A cash-flow forecast helps a business MOST by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Replacing the need for financial statements" },
              { id: "b", text: "Guaranteeing sales will rise" },
              { id: "c", text: "Eliminating all business risk" },
              {
                id: "d",
                text: "Identifying future cash shortfalls so finance can be arranged in time",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Forecast purpose",
                statement:
                  "Forecasts are early-warning tools — they show when and how much finance is needed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The forecast's core value is spotting cash gaps before they become crises.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Identifying future cash shortfalls early",
            commonErrors: [
              "Thinking forecasts guarantee outcomes — they are projections based on assumptions.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u4-investment-appraisal",
      title: "Investment appraisal",
      skill:
        "Calculate and interpret payback period and ARR, explain NPV and discounting, and evaluate the risks of investment decisions.",
      lesson: {
        sections: [
          {
            heading: "Payback and ARR",
            body: "**Payback period** is the time for cumulative cash inflows to equal the initial investment — shorter is better, though it ignores cash flows after payback and the time value of money. **ARR** = average annual profit / initial investment × 100 — simple to calculate and compare with the cost of capital. Both are popular but crude measures.",
          },
          {
            heading: "Net present value",
            body: "**NPV** discounts future cash flows to today's values using a **discount rate** (the required rate of return), then subtracts the initial cost. Positive NPV means the investment earns more than the discount rate — it creates value. NPV accounts for the **time value of money** and all future cash flows, making it the most theoretically sound method.",
          },
          {
            heading: "Risks of investment decisions",
            body: "All appraisal methods rely on **forecasts** that may be wrong — demand, costs and competitor actions are uncertain. NPV is sensitive to the chosen discount rate. Managers may favour projects for prestige rather than returns (empire building), and sunk costs can distort decisions. Sensitivity analysis and scenario planning reduce risk.",
          },
        ],
        keyFormulas: [
          {
            name: "Payback",
            statement:
              "Payback = time until cumulative cash inflows = initial investment",
          },
          {
            name: "ARR",
            statement:
              "$ARR = \\frac{\\text{average annual profit}}{\\text{initial investment}} \\times 100$",
          },
          {
            name: "NPV",
            statement:
              "NPV = present value of future cash flows − initial investment",
          },
        ],
        workedExample: {
          problem:
            "A machine costs $60,000 and generates $20,000 net cash flow per year. What is the payback period?",
          solution:
            "Payback = initial cost / annual cash flow = 60,000 / 20,000 = 3 years. The investment is recovered after three years of operation.",
        },
      },
      questions: [
        {
          id: "bus-u4-invq1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The payback period of an investment measures:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Average annual return as a percentage" },
              { id: "b", text: "Present value of future cash flows" },
              { id: "c", text: "Total profit over the project's life" },
              {
                id: "d",
                text: "Time needed for cash inflows to recover the initial cost",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Payback period",
                statement:
                  "Time for cumulative cash inflows to equal the initial investment.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Payback focuses on how quickly the initial outlay is recovered.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Time to recover the initial cost",
            commonErrors: [
              "Confusing payback with ARR — payback is a time period, ARR is a percentage.",
            ],
          },
        },
        {
          id: "bus-u4-invq2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A project costs $50,000. It generates net cash flows of $20,000 in year 1, $25,000 in year 2 and $30,000 in year 3. Calculate the payback period.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Payback period (years)",
                answer: 2.17,
                tolerance: 0.01,
                unit: "years",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Payback",
                statement:
                  "Cumulative cash flows until initial cost is recovered; interpolate within the final year.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After year 1: $20,000 recovered. After year 2: $45,000 — still short of $50,000.",
                working: "20000 + 25000 = 45000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Remaining $5,000 must come from year 3's $30,000 flow: 5,000 / 30,000 = 0.167 years.",
                working: "5000 \\div 30000 \\approx 0.167",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Payback = 2 + 0.167 ≈ 2.17 years.",
                working: "2 + 0.167 = 2.167",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "≈ 2.17 years",
            commonErrors: [
              "Rounding to 3 years — that ignores that payback occurs early in year 3.",
            ],
          },
        },
        {
          id: "bus-u4-invq3",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A business invests $100,000 in equipment. Expected annual profits are $20,000, $30,000, $40,000 and $50,000 over four years.",
          response: {
            type: "numeric",
            parts: [
              { label: "Average annual profit ($)", answer: 35000, unit: "$" },
              { label: "ARR (%)", answer: 35, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ARR",
                statement:
                  "ARR = (average annual profit / initial investment) × 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "Average profit = (20,000 + 30,000 + 40,000 + 50,000) / 4.",
                working: "140000 \\div 4 = 35000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Average annual profit = $35,000.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "ARR = 35,000 / 100,000 × 100.",
                working: "35000 \\div 100000 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "ARR = 35%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Average profit = $35,000; ARR = 35%",
            commonErrors: [
              "Using total profit ($140,000) instead of the average when calculating ARR.",
            ],
          },
        },
        {
          id: "bus-u4-invq4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A manufacturer must choose between two machines: Machine A costs $80,000 with a 2-year payback; Machine B costs $120,000 with a 4-year payback but higher lifetime profits.",
          parts: [
            { label: "a", prompt: "Define payback period and ARR.", marks: 2 },
            {
              label: "b",
              prompt:
                "Explain one limitation of payback and one limitation of ARR.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Evaluate which machine the firm should choose.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Payback",
                statement:
                  "Time for cumulative cash inflows to recover initial cost.",
              },
              {
                kind: "definition",
                name: "ARR",
                statement: "Average annual profit as % of initial investment.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Payback: time until cumulative cash flows equal the initial investment.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "ARR: average annual profit / initial investment × 100.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Payback ignores cash flows after payback and the time value of money.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "ARR ignores the timing of profits and uses accounting profit, not cash flow.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Both can favour projects that look good short-term but create less long-term value.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Machine A recovers cost faster — lower risk if demand is uncertain.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Machine B's higher lifetime profits may give better long-run returns — NPV would settle it.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned judgement: choose A for lower risk/liquidity pressure, B if long-term capacity and cash flows justify the wait — ideally compare NPVs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Payback = recovery time; ARR = avg profit %. (b) Payback ignores post-payback flows; ARR ignores timing. (c) Depends on risk appetite and long-term returns — NPV comparison best.",
            commonErrors: [
              "Choosing purely on shortest payback without considering total return.",
            ],
          },
        },
        {
          id: "bus-u4-invq5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "ARR (average rate of return) is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total profit / Number of years" },
              {
                id: "b",
                text: "Average annual profit / Initial investment x 100",
              },
              {
                id: "c",
                text: "Initial investment / Average annual profit x 100",
              },
              { id: "d", text: "Cash inflow / Initial investment" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ARR",
                statement:
                  "ARR = (average annual profit / initial investment) x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "ARR expresses average yearly profit as a percentage of the money invested.",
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
              "**(b)** Average annual profit / Initial investment x 100",
            commonErrors: [
              "Inverting the formula — investment over profit gives a ratio, not a return percentage.",
            ],
          },
        },
        {
          id: "bus-u4-invq6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "An investment with a positive NPV means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The payback period is very short" },
              {
                id: "b",
                text: "The present value of future cash inflows exceeds the initial cost",
              },
              { id: "c", text: "The discount rate is zero" },
              { id: "d", text: "The project loses money overall" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NPV",
                statement:
                  "NPV = present value of future cash flows - initial investment; positive NPV means value is created.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Positive NPV means discounted inflows are worth more than the outlay.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** PV of inflows exceeds the initial cost",
            commonErrors: [
              "Thinking positive NPV means the cash flows are larger than the cost undiscounted — discounting is applied first.",
            ],
          },
        },
        {
          id: "bus-u4-invq7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A project costs $80,000 and is expected to earn $16,000 profit each year for five years. Calculate the ARR.",
          response: {
            type: "numeric",
            parts: [{ label: "ARR", answer: 20, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ARR",
                statement:
                  "ARR = (average annual profit / initial investment) x 100",
              },
            ],
            steps: [
              {
                reasoning:
                  "Average annual profit = (16,000 x 5) / 5 = $16,000.",
                working: "16000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ARR = 16,000 / 80,000 x 100.",
                working: "\\frac{16000}{80000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ARR = 20%.",
                working: "20\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20\\%$",
            commonErrors: [
              "Using total profit $80,000 as the numerator without averaging.",
            ],
          },
        },
        {
          id: "bus-u4-invq8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An investment costs $60,000 and generates net cash inflows of $25,000 per year. Calculate the payback period.",
          response: {
            type: "numeric",
            parts: [
              { label: "Payback", answer: 2.4, tolerance: 0.01, unit: "years" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Payback",
                statement:
                  "Payback = initial investment / annual cash inflow (when level)",
              },
            ],
            steps: [
              {
                reasoning: "Apply the payback formula for equal annual flows.",
                working: "\\frac{60000}{25000}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Divide.", working: "2.4", marks: 1, markCode: "M" },
              {
                reasoning: "Payback = 2.4 years.",
                working: "2.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.4$ years",
            commonErrors: [
              "Rounding to 3 years — payback falls partway through year 3.",
            ],
          },
        },
        {
          id: "bus-u4-invq9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two limitations of the payback method of investment appraisal.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Payback limitations",
                statement:
                  "Payback ignores cash flows after recovery and the time value of money.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It ignores all cash flows after the payback point — a project with huge late returns can look worse than one with early returns.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It treats a dollar received in year 1 the same as one in year 5 — it ignores the time value of money.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It says nothing about total profitability — a project can pay back fast yet earn little overall.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: useful as a quick risk/liquidity screen but inadequate alone for decisions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ignores post-payback cash flows and the time value of money — can reject high-value long-term projects.",
            commonErrors: [
              "Saying payback measures profit — it measures time to recover cost.",
            ],
          },
        },
        {
          id: "bus-u4-invq10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A project costs $90,000 and is forecast to generate net cash inflows of $30,000 in year 1, $35,000 in year 2, $40,000 in year 3 and $45,000 in year 4.",
          parts: [
            { label: "a", prompt: "Calculate the payback period.", marks: 3 },
            {
              label: "b",
              prompt: "Calculate the ARR, assuming profit equals cash inflow.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Comment on the project's risk profile.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Payback",
                statement:
                  "Cumulative cash inflows until initial cost is recovered",
              },
              {
                kind: "formula",
                name: "ARR",
                statement: "(average annual profit / initial investment) x 100",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "After year 2 cumulative inflows = 30,000 + 35,000 = 65,000 — still short of 90,000.",
                working: "65000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Remaining 25,000 comes from year 3's 40,000: 25,000/40,000 = 0.625 years.",
                working: "\\frac{25000}{40000}=0.625",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Payback = 2.625 years ≈ 2.63 years.",
                working: "2.625",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Total inflows = 150,000; average = 150,000/4 = 37,500.",
                working: "150000 \\div 4 = 37500",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "ARR = 37,500/90,000 x 100 = 41.7%.",
                working: "\\frac{37500}{90000} \\times 100 \\approx 41.7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Cash flows rise each year — back-loaded returns mean longer exposure to forecast risk.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned comment: decent payback but forecasts for years 3-4 drive most value — sensitivity matters.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ≈2.63 years (b) ARR ≈41.7% (c) Back-loaded returns — later years carry forecast risk.",
            commonErrors: [
              "Using 3 years as payback without interpolating into year 3.",
            ],
          },
        },
        {
          id: "bus-u4-invq11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Explain what NPV measures and why a project with positive NPV should be accepted.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NPV",
                statement:
                  "NPV = PV of future cash inflows - initial investment; positive NPV means the project earns above the required rate of return.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NPV discounts future cash flows to today's values using a required rate of return, then subtracts the initial cost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It accounts for the time value of money — a dollar next year is worth less than one today.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Positive NPV means the project generates more value than the discount rate requires — it increases shareholder wealth.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "It also considers all future cash flows, unlike payback or ARR.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Between acceptable projects, the one with the highest NPV should be chosen.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: positive-NPV projects should be accepted; the highest NPV projects preferred when capital is limited.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "NPV = discounted inflows minus initial cost; positive NPV means returns beat the required rate — accept and prefer the highest NPV.",
            commonErrors: [
              "Comparing raw cash flows without discounting when explaining NPV.",
            ],
          },
        },
        {
          id: "bus-u4-invq12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which is the most significant weakness of the NPV method?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It depends on forecasts and the chosen discount rate, which may be wrong",
              },
              { id: "b", text: "It ignores the time value of money" },
              { id: "c", text: "It cannot be used to compare projects" },
              { id: "d", text: "It only works for very short projects" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "NPV limitations",
                statement:
                  "NPV relies on estimated cash flows and a subjective discount rate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NPV is only as good as its inputs — demand, cost and competitor forecasts may prove wrong.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Small changes in the discount rate can flip a project's NPV sign.",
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
              "**(a)** Depends on uncertain forecasts and the chosen discount rate",
            commonErrors: [
              "Thinking NPV ignores time value — it is the method that handles it best.",
            ],
          },
        },
        {
          id: "bus-u4-invq13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The payback period ignores:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The number of years involved" },
              { id: "b", text: "The initial investment cost" },
              { id: "c", text: "Whether the project makes a profit" },
              {
                id: "d",
                text: "Cash flows after payback and the time value of money",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Payback limitations",
                statement:
                  "Payback only measures time to recover cost — it ignores later flows and discounting.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Once cost is recovered, payback says nothing about remaining cash flows or their timing value.",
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
              "**(d)** Cash flows after payback and the time value of money",
            commonErrors: [
              "Thinking payback considers total project profit — it stops at cost recovery.",
            ],
          },
        },
        {
          id: "bus-u4-invq14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two risks of basing investment decisions on cash-flow forecasts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Forecast risk",
                statement:
                  "Appraisal methods depend on estimates of future demand, costs and competitor actions that may prove wrong.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Demand may be overestimated — actual sales could be far below forecast, extending payback or wiping out NPV.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Costs may rise unexpectedly — materials, wages or interest rates can erode projected cash flows.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Competitors may react — new entrants or price cuts can destroy forecast returns.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: sensitivity analysis and scenario planning reduce, but cannot eliminate, forecast risk.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Forecasts of demand, costs and competitors may prove wrong — sensitivity analysis helps manage the risk.",
            commonErrors: [
              "Saying forecasts are 'always wrong' — the point is uncertainty, not inevitable error.",
            ],
          },
        },
        {
          id: "bus-u4-invq15",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Two projects have identical payback periods. The better choice between them should be based on:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Total cash flows, NPV or ARR — measures that capture returns beyond payback",
              },
              { id: "b", text: "Which was proposed first" },
              { id: "c", text: "Which has the lower initial cost" },
              { id: "d", text: "Which has the longer life" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Appraisal comparison",
                statement:
                  "When payback ties, use NPV/ARR or total cash flows to compare long-run returns.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Payback only measures recovery time — identical paybacks can hide very different total returns.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "NPV captures all discounted future flows; ARR captures average profitability.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Total cash flows, NPV or ARR",
            commonErrors: [
              "Choosing on initial cost alone — a cheaper project may return less overall.",
            ],
          },
        },
        {
          id: "bus-u4-invq16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In NPV calculations, the discount rate represents:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The project's profit margin" },
              {
                id: "b",
                text: "The required rate of return — the return investors could earn elsewhere",
              },
              { id: "c", text: "The rate of inflation only" },
              { id: "d", text: "The interest rate charged by the bank" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Discount rate",
                statement:
                  "The required rate of return used to discount future cash flows — reflects opportunity cost of capital.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The discount rate is the hurdle return the investment must beat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** The required rate of return",
            commonErrors: [
              "Confusing the discount rate with a loan's interest rate — it reflects opportunity cost, not borrowing cost.",
            ],
          },
        },
        {
          id: "bus-u4-invq17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The time value of money means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Money always increases in value" },
              { id: "b", text: "Interest is never paid on investments" },
              {
                id: "c",
                text: "Money loses its value over time, so future cash flows are worth less than today's",
              },
              {
                id: "d",
                text: "All cash flows are equal regardless of timing",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Time value of money",
                statement:
                  "A dollar received today is worth more than a dollar received later — discounting adjusts for this.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Money available now can earn returns, so future receipts are worth less today.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Future cash flows are worth less than today's money",
            commonErrors: [
              "Treating all cash flows as equal regardless of when they arrive.",
            ],
          },
        },
        {
          id: "bus-u4-invq18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A project costs $40,000 and generates net cash inflows of $16,000 per year. Calculate the payback period.",
          response: {
            type: "numeric",
            parts: [
              { label: "Payback", answer: 2.5, tolerance: 0.01, unit: "years" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Payback",
                statement:
                  "Payback = initial investment / annual cash inflow (level flows)",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{40000}{16000}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Divide.", working: "2.5", marks: 1, markCode: "M" },
              {
                reasoning: "Payback = 2.5 years.",
                working: "2.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.5$ years",
            commonErrors: ["Rounding to 3 years."],
          },
        },
        {
          id: "bus-u4-invq19",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An investment of $200,000 earns average annual profit of $30,000. Calculate the ARR.",
          response: {
            type: "numeric",
            parts: [{ label: "ARR", answer: 15, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ARR",
                statement:
                  "ARR = (average annual profit / initial investment) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{30000}{200000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "0.15 x 100 = 15.",
                working: "15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ARR = 15%.",
                working: "15\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15\\%$",
            commonErrors: ["Forgetting to multiply by 100."],
          },
        },
        {
          id: "bus-u4-invq20",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why NPV is considered a more reliable appraisal method than payback or ARR.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "NPV superiority",
                statement:
                  "NPV discounts all future cash flows and accounts for the time value of money.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NPV uses ALL future cash flows — payback ignores everything after cost recovery.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "NPV discounts flows to present values — payback and ARR ignore the time value of money.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "NPV gives a single value judgement — positive means the project beats the required return.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: NPV best captures true value creation, though it depends on forecast accuracy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "NPV considers all cash flows discounted to present value — payback stops at recovery and ARR ignores timing.",
            commonErrors: [
              "Claiming NPV is perfect — it still relies on uncertain forecasts and the discount rate.",
            ],
          },
        },
        {
          id: "bus-u4-invq21",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A project costs $90,000 with even annual net cash inflows of $30,000. Calculate the payback period.",
          response: {
            type: "numeric",
            parts: [
              { label: "Payback", answer: 3, tolerance: 0.01, unit: "years" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Payback",
                statement: "Payback = initial investment / annual cash inflow",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{90000}{30000}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Divide.", working: "3", marks: 1, markCode: "M" },
              {
                reasoning: "Payback = 3 years.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$ years",
            commonErrors: [
              "Adding an extra year unnecessarily — the cost is fully recovered at the end of year 3.",
            ],
          },
        },
        {
          id: "bus-u4-invq22",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Two projects have ARR of 18% and 12%. The firm's cost of capital is 15%. Which project should be preferred and why?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The 12% project — lower risk" },
              {
                id: "b",
                text: "The 18% project — its return exceeds the cost of capital",
              },
              { id: "c", text: "Both are equal" },
              {
                id: "d",
                text: "Neither — ARR cannot be compared to the cost of capital",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "ARR vs cost of capital",
                statement:
                  "Projects whose ARR exceeds the cost of capital create value; those below destroy it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "18% > 15% cost of capital — the project earns more than investors require.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "12% < 15% — the project underperforms the required return.",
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
              "**(b)** The 18% project — it beats the 15% cost of capital",
            commonErrors: [
              "Choosing the lower ARR thinking it is 'safer' — below-cost-of-capital returns destroy value.",
            ],
          },
        },
        {
          id: "bus-u4-invq23",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why a higher discount rate reduces a project's NPV.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Discounting",
                statement:
                  "Higher discount rate = lower present value of each future cash flow.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The discount rate shrinks future cash flows more heavily — each year's inflow is worth less today.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The present value of total inflows falls, so NPV = PV of inflows - initial cost declines.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A high enough rate can turn a positive NPV negative — the project no longer beats the required return.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: NPV is very sensitive to the discount rate chosen.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Higher discount rate reduces the present value of future inflows — NPV falls and can turn negative.",
            commonErrors: [
              "Thinking a higher discount rate increases NPV — it decreases it.",
            ],
          },
        },
        {
          id: "bus-u4-invq24",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "ARR is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total cash inflows over the project life" },
              { id: "b", text: "The time to recover the initial investment" },
              {
                id: "c",
                text: "Average annual profit as a percentage of the initial investment",
              },
              { id: "d", text: "The present value of future cash flows" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "ARR",
                statement:
                  "ARR = average annual profit / initial investment x 100.",
              },
            ],
            steps: [
              {
                reasoning:
                  "ARR expresses average yearly profit as a percentage return on the money invested.",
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
              "**(c)** Average annual profit as a percentage of initial investment",
            commonErrors: [
              "Confusing ARR with payback — one is a percentage, the other a time period.",
            ],
          },
        },
        {
          id: "bus-u4-invq25",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A project costs $120,000 and is forecast to generate net cash inflows of $50,000 in year 1, $45,000 in year 2 and $40,000 in year 3.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the total undiscounted cash inflows and the payback period.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the ARR, assuming profit equals cash inflow.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why NPV might give a different decision than payback for this project.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Payback",
                statement:
                  "Cumulative cash inflows until initial cost recovered",
              },
              {
                kind: "formula",
                name: "ARR",
                statement: "(average annual profit / initial investment) x 100",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Total inflows = 50,000 + 45,000 + 40,000 = $135,000.",
                working: "135000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "After year 2 cumulative = 95,000; remaining 25,000 from year 3's 40,000 = 0.625 years.",
                working: "\\frac{25000}{40000} = 0.625",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Payback ≈ 2.63 years.",
                working: "2.625",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Average inflow = 135,000 / 3 = 45,000; ARR = 45,000 / 120,000 x 100 = 37.5%.",
                working: "\\frac{45000}{120000} \\times 100 = 37.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "ARR = 37.5% stated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "NPV discounts the declining later flows — the back-loaded profile means NPV may be lower than payback suggests.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Payback ignores time value; NPV could be positive or negative depending on the discount rate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Total $135,000; payback ≈2.63 years. (b) ARR 37.5%. (c) NPV discounts flows — declining later inflows may yield lower NPV than payback implies.",
            commonErrors: [
              "Ignoring the declining cash-flow profile — later flows are worth less when discounted.",
            ],
          },
        },
        {
          id: "bus-u4-invq26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An investment of $150,000 generates average annual profit of $22,500 over five years. Calculate the ARR.",
          response: {
            type: "numeric",
            parts: [{ label: "ARR", answer: 15, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ARR",
                statement:
                  "ARR = (average annual profit / initial investment) x 100",
              },
            ],
            steps: [
              {
                reasoning: "Average annual profit = 22,500.",
                working: "22500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ARR = 22,500 / 150,000 x 100.",
                working: "\\frac{22500}{150000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ARR = 15%.",
                working: "15\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15\\%$",
            commonErrors: [
              "Using total five-year profit instead of the annual average.",
            ],
          },
        },
        {
          id: "bus-u4-invq27",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A firm's managers favour a prestige project with an NPV of -$20,000 over a smaller project with an NPV of +$50,000.",
          parts: [
            {
              label: "a",
              prompt: "Explain what the NPVs tell you about each project.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Suggest why managers might prefer the negative-NPV project and evaluate this decision.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NPV decision rule",
                statement:
                  "Accept positive NPV, reject negative NPV; choose highest NPV when capital is limited.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The +$50,000 project creates value — its discounted inflows exceed cost by $50,000.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The -$20,000 project destroys value — it earns less than the required return.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The value difference between them is $70,000 in favour of the smaller project.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Managers may prefer the prestige project for status, empire-building or personal ambition — not shareholder returns.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Or forecasts may be over-optimistic — the 'prestige' project might be assumed to have strategic benefits not captured in NPV.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: choosing the negative-NPV project sacrifices $70,000 of value — it should be rejected unless non-financial benefits clearly justify it.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) +$50k creates value; -$20k destroys it — $70k difference. (b) Prestige/emotional bias or unmodeled benefits — but the decision sacrifices clear value.",
            commonErrors: [
              "Accepting a negative-NPV project without strong non-financial justification.",
            ],
          },
        },
        {
          id: "bus-u4-invq28",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Between two acceptable projects, the one with the HIGHEST NPV should be chosen because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Has the lowest risk" },
              { id: "b", text: "Requires the least capital" },
              { id: "c", text: "Creates the most value for shareholders" },
              { id: "d", text: "Has the shortest payback" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "NPV ranking",
                statement:
                  "Highest NPV = greatest value creation — the financially optimal choice.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NPV measures value added — the highest NPV adds most to shareholder wealth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Creates the most value for shareholders",
            commonErrors: [
              "Choosing on lowest cost or shortest payback when NPV shows greater value elsewhere.",
            ],
          },
        },
      ],
    },
  ],
};
