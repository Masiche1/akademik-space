import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "bus-u4-lesson-4-1",
  code: "4-1",
  title: "Sources of business finance",
  goal: "I CAN distinguish internal and external sources of finance and match short-term and long-term needs to appropriate sources.",
  standards: ["Paper 1", "Paper 2", "Paper 3", "Topic 4.1"],
  vocabulary: [
    {
      term: "Finance",
      definition: "The funds a business needs to start, operate and grow.",
    },
    {
      term: "Internal finance",
      definition:
        "Funds generated inside the business: retained profit, owner's capital, asset sales.",
    },
    {
      term: "External finance",
      definition:
        "Funds from outside: bank loans, share issues, government grants.",
    },
    {
      term: "Working capital",
      definition:
        "Day-to-day funds for wages, stock and overheads — short-term finance.",
    },
    {
      term: "Loan capital",
      definition:
        "Borrowed money repaid with interest, e.g. bank loans and mortgages.",
    },
    {
      term: "Share capital",
      definition:
        "Money raised by selling shares to investors — permanent capital.",
    },
    {
      term: "Overdraft",
      definition:
        "A bank facility allowing a business to overdraw its current account up to a limit.",
    },
    {
      term: "Retained profit",
      definition:
        "Profit kept back in the business rather than paid out as dividends.",
    },
  ],
  concepts: [
    {
      id: "bus-u4-internal-external",
      title: "Internal and external sources",
      skill:
        "Distinguish internal finance (retained profit, capital) from external finance (loans, shares, grants) and their costs.",
      lesson: {
        sections: [
          {
            heading: "Internal sources",
            body: "**Retained profit** is the cheapest source — no interest and no loss of control — but limited by profitability. **Owner's capital** injections work for small firms but strain personal wealth. Selling **surplus assets** frees cash quickly. Internal finance is ideal where possible because it carries no repayment obligation and no dilution of ownership.",
          },
          {
            heading: "External sources: debt and equity",
            body: "**Debt** (bank loans, overdrafts, mortgages, hire purchase) must be repaid with interest but does not dilute ownership. **Equity** (share issues) gives permanent capital with no repayment but dilutes control and may require dividends. **Government grants and subsidies** are attractive — no repayment — but competitive and often restricted to specific purposes.",
          },
          {
            heading: "Choosing a source",
            body: "Match source to need: small, short-term gaps suit overdrafts; expansion suits loans or shares; risky start-ups may rely on grants. Cost matters (interest vs dividends), as do control (equity dilutes) and security (lenders may demand collateral). The firm's size, stage and risk profile determine the mix.",
          },
        ],
        keyFormulas: [
          {
            name: "Internal sources",
            statement: "Retained profit, owner's capital, sale of assets",
          },
          {
            name: "External sources",
            statement:
              "Debt: loans, overdrafts. Equity: shares. Grants: government support",
          },
          {
            name: "Debt vs equity",
            statement:
              "Debt = repay + interest, keeps control. Equity = no repay, dilutes control.",
          },
        ],
        workedExample: {
          problem:
            "A profitable Ltd wants to fund a new factory without losing control. Recommend two sources and justify.",
          solution:
            "Retained profit (cheap, no dilution) plus a bank loan (repayable but preserves ownership). Shares would raise more but dilute the owners' control.",
        },
      },
      questions: [
        {
          id: "bus-u4-src-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Profit kept back in the business instead of being paid as dividends is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Retained profit" },
              { id: "b", text: "Loan capital" },
              { id: "c", text: "Share capital" },
              { id: "d", text: "Working capital" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Retained profit",
                statement:
                  "Profit reinvested in the business rather than distributed to owners.",
              },
            ],
            steps: [
              {
                reasoning: "Profit kept in the business is retained profit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Retained profit",
            commonErrors: [
              "Confusing retained profit with revenue — it is profit after costs.",
            ],
          },
        },
        {
          id: "bus-u4-src-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business borrows $50,000 at 6% simple interest per year for one year. Calculate the interest payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Interest", answer: 3000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
            ],
            steps: [
              {
                reasoning: "Apply the simple interest formula.",
                working: "50000 \\times 0.06 \\times 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "3000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the interest.",
                working: "3000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3000$",
            commonErrors: ["Using 6 instead of 0.06."],
          },
        },
        {
          id: "bus-u4-src-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why equity finance may be more suitable than debt for a risky new venture.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Debt vs equity risk",
                statement:
                  "Debt requires fixed repayments; equity shares risk with investors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A risky venture may not generate reliable cash flow for fixed loan repayments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equity investors share the risk — no repayment is owed if profits fail.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Lenders are reluctant to fund unproven ideas without security.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: equity suits high-risk, high-growth start-ups.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "No fixed repayments; investors share the risk of failure.",
            commonErrors: ["Ignoring that equity dilutes ownership."],
          },
        },
        {
          id: "bus-u4-src-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A seasonal business needs cash every December for stock but has surplus cash in summer.",
          parts: [
            {
              label: "a",
              prompt: "Identify the type of finance need this describes.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Recommend two suitable sources of finance and justify each.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate whether the business should use long-term finance for this need.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Matching finance to need",
                statement:
                  "Short-term, fluctuating needs suit short-term finance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Short-term, seasonal working capital need — predictable and recurring.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Correctly identified as working capital/short-term finance.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Overdraft or short-term bank loan: flexible, repaid when stock sells.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Retained summer profits: cheapest, avoids borrowing costs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each source justified against the seasonal pattern.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Long-term finance (mortgage, shares) is unsuitable — interest continues year-round for a seasonal need.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Reasoned evaluation of mismatch between finance term and need.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Seasonal working capital. (b) Overdraft + retained profit. (c) No — long-term finance mismatches a short-term need.",
            commonErrors: [
              "Recommending mortgages or shares for a short-term seasonal gap.",
            ],
          },
        },
        {
          id: "bus-u4-src-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an internal source of finance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Retained profit" },
              { id: "b", text: "Share issue" },
              { id: "c", text: "Government grant" },
              { id: "d", text: "Bank loan" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Internal finance",
                statement:
                  "Funds generated inside the business, such as retained profit, owner's capital and asset sales.",
              },
            ],
            steps: [
              {
                reasoning: "Internal sources come from inside the business.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Retained profit is internal; the others are external.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Retained profit",
            commonErrors: [
              "Classifying bank loans as internal — they come from outside the business.",
            ],
          },
        },
        {
          id: "bus-u4-src-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A government grant is most attractive to a business because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is always available to any business" },
              { id: "b", text: "Requires no repayment or interest" },
              { id: "c", text: "Never has any conditions attached" },
              { id: "d", text: "Dilutes the owners' control" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Grants",
                statement:
                  "Government grants need no repayment but are competitive and often restricted to specific purposes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Grants do not have to be repaid and carry no interest.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Requires no repayment or interest",
            commonErrors: [
              "Assuming grants are unconditional — they are usually restricted to specific purposes.",
            ],
          },
        },
        {
          id: "bus-u4-src-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business takes a $120,000 bank loan at 5% simple interest for two years. Calculate the total interest payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Interest", answer: 12000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with time = 2 years.",
                working: "120000 \\times 0.05 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the product.",
                working: "12000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the interest payable.",
                working: "12000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12000$",
            commonErrors: [
              "Using 5 instead of 0.05 or forgetting the two-year period.",
            ],
          },
        },
        {
          id: "bus-u4-src-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Compare debt finance and equity finance for a growing Ltd company.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Debt vs equity",
                statement:
                  "Debt must be repaid with interest but keeps ownership; equity has no repayment but dilutes control.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Debt (loans, mortgages) requires fixed repayments with interest but does not dilute ownership.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equity (share issues) provides permanent capital with no repayment obligation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equity dilutes the existing owners' control and may require dividend payments.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: debt suits firms confident of repayments; equity suits those wanting to avoid repayment risk.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Debt: repayable + interest, keeps control. Equity: permanent but dilutes ownership and may need dividends.",
            commonErrors: [
              "Saying equity is 'free' money — it carries dividends and ownership dilution.",
            ],
          },
        },
        {
          id: "bus-u4-src-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 5,
          stem: "A profitable small business wants to expand its product range but does not want to borrow money.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify two internal sources of finance the business could use.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain one limitation of relying only on internal finance for expansion.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Internal finance",
                statement:
                  "Retained profit, owner's capital injections and sales of surplus assets.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Retained profit reinvested in the business.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Owner's capital injection or sale of surplus assets.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Internal finance is limited by the level of profit actually earned.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Expansion may need more funds than profits provide, so growth is constrained.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Owner's capital strains personal wealth; asset sales reduce the asset base.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) Retained profit, owner's capital, asset sales. (b) Limited by profitability — may not fund the full expansion.",
            commonErrors: ["Listing external sources for part (a)."],
          },
        },
        {
          id: "bus-u4-src-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A tech start-up with no trading history wants to raise $500,000 for product development. Evaluate two external sources of finance it might use.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Source suitability",
                statement:
                  "Risky start-ups struggle to borrow; equity investors share the risk but dilute control.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Bank loans are unlikely — lenders demand security and a trading record the start-up lacks.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equity (business angels, venture capital, share issues) is feasible — investors accept risk for growth potential.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Government grants or crowdfunding may supplement, though grants are competitive and restricted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equity avoids fixed repayments but gives up a share of ownership and future profits.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Debt would be cheap if available but the repayment burden could bankrupt an unproven venture.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: equity-based sources suit high-risk start-ups despite dilution.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Equity (angels/VC) fits risk but dilutes ownership; grants possible but limited; bank loans unlikely without a track record.",
            commonErrors: [
              "Recommending a standard bank loan for a business with no history or security.",
            ],
          },
        },
        {
          id: "bus-u4-src-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Two firms each need $50,000. Firm P is a stable, profitable manufacturer; Firm R is a risky new restaurant. Recommend a finance source for each and justify your choices.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Matching finance to risk",
                statement:
                  "Stable firms can service debt; risky ventures suit equity that shares risk.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Firm P: bank loan or mortgage — predictable profits can cover fixed interest and repayments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Debt preserves P's ownership and is cheap for a creditworthy firm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Firm R: equity finance or grants — no fixed repayments if the restaurant struggles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Restaurants face high failure risk; lenders would demand prohibitive security or refuse.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Equity investors share the risk but dilute R's ownership and may want dividends.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: risk profile determines whether debt or equity is appropriate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "P: bank loan (stable cash flow, keeps ownership). R: equity/grants (no fixed repayments, shares risk).",
            commonErrors: [
              "Giving both firms the same source without considering risk.",
            ],
          },
        },
        {
          id: "bus-u4-src-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A business sells a surplus delivery van for $15,000 and uses the proceeds to buy stock. The $15,000 is classified as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Trade credit" },
              { id: "b", text: "Internal finance" },
              { id: "c", text: "Loan capital" },
              { id: "d", text: "Share capital" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Internal finance",
                statement:
                  "Funds generated inside the business, including the sale of surplus assets.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Selling an asset the business already owns raises funds internally.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sale of assets is an internal source, so choice (b).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "No outside party provided the money.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Internal finance",
            commonErrors: [
              "Confusing the sale of assets with leasing — leasing is external finance for using assets.",
            ],
          },
        },
        {
          id: "bus-u4-src-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A family business needs $200,000 to build a second factory. The owners want to keep full control but have limited personal savings.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify and explain two sources of finance the business could use.",
              marks: 4,
            },
            {
              label: "b",
              prompt:
                "Evaluate the advantages and disadvantages of your recommended approach.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Finance choice",
                statement:
                  "Debt preserves control; equity raises more but dilutes it.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Bank loan or mortgage: provides the $200,000 while keeping ownership unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Debt carries interest and fixed repayments secured against the business.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Retained profit or asset sales supplement but may not reach $200,000 alone.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Share issue could raise the full amount but the family would lose control.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Advantage: loans keep control and interest is tax-deductible for a profitable firm.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Disadvantage: repayments continue even if the factory underperforms — bankruptcy risk.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Advantage of shares: no repayment pressure and risk shared with investors.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Disadvantage: dilution conflicts with the owners' stated wish to keep control.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Bank loan keeps control; shares raise funds but dilute it. (b) Loan: control kept but repayment risk; shares: no repayment but loss of control.",
            commonErrors: [
              "Ignoring the control requirement when recommending shares.",
            ],
          },
        },
        {
          id: "bus-u4-src-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which source of finance must be repaid with interest?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ordinary share issue" },
              { id: "b", text: "Retained profit" },
              { id: "c", text: "Bank loan" },
              { id: "d", text: "Government grant" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Loan capital",
                statement: "Borrowed money that must be repaid with interest.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only borrowed funds carry a repayment obligation with interest.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Bank loan is the only debt source listed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Bank loan",
            commonErrors: [
              "Thinking share issues require repayment — they do not, but they dilute ownership.",
            ],
          },
        },
        {
          id: "bus-u4-src-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two reasons why a business might prefer retained profit over a bank loan.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cost of internal finance",
                statement:
                  "Retained profit has no interest cost and no repayment obligation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "No interest payments — retained profit is the cheapest source of finance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No fixed repayments — the business is not committed to regular cash outflows.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No dilution of ownership and no need to provide security to a lender.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: preferred where profits are sufficient for the funding need.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "No interest cost and no repayment obligation; also no dilution or security required.",
            commonErrors: [
              "Claiming retained profit has no cost at all — using it means shareholders forgo dividends.",
            ],
          },
        },
        {
          id: "bus-u4-src-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A business is deciding between issuing shares and taking a bank loan to fund expansion. Analyse the factors it should consider.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Debt vs equity decision",
                statement:
                  "Choose based on cost, control, repayment risk and the firm's stage and profitability.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cost: loan interest is fixed and tax-deductible; shares may need dividends but have no repayment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Control: shares dilute existing owners' voting power and decision-making.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Repayment risk: loan repayments are due regardless of performance; shares only pay if profitable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The firm's profitability and cash flow determine whether it can service debt safely.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Size and stage matter — small firms may find equity hard to sell; lenders may demand security.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Consider gearing: more debt raises risk but can raise returns for shareholders.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: a balanced judgement weighing control, cost and risk is required.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weigh cost (interest vs dividends), control dilution, repayment risk, profitability and firm size — no single answer fits all firms.",
            commonErrors: [
              "One-sided answer recommending only one source without evaluating trade-offs.",
            ],
          },
        },
        {
          id: "bus-u4-src-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "An overdraft is best described as:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A facility allowing a business to overdraw its current account up to an agreed limit",
              },
              { id: "b", text: "A long-term loan from a bank" },
              { id: "c", text: "Money raised by selling shares" },
              { id: "d", text: "A government grant for expansion" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Overdraft",
                statement:
                  "A bank facility letting a business overdraw its current account up to a limit — flexible short-term finance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An overdraft lets the business spend more than its account balance up to a limit.",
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
              "**(a)** Facility to overdraw the current account up to a limit",
            commonErrors: [
              "Confusing an overdraft with a fixed-term loan — overdrafts are repayable on demand.",
            ],
          },
        },
        {
          id: "bus-u4-src-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business takes a $40,000 loan at 4% simple interest per year for three years. Calculate the total interest payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Interest", answer: 4800, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the simple interest formula with time = 3 years.",
                working: "40000 \\times 0.04 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "4800",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the interest payable.",
                working: "4800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4800$",
            commonErrors: [
              "Using 4 instead of 0.04, or forgetting the three-year period.",
            ],
          },
        },
        {
          id: "bus-u4-src-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two advantages of using retained profit as a source of finance.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Retained profit",
                statement:
                  "The cheapest internal source — no interest, no repayment obligation and no loss of control.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It carries no interest cost and no repayment obligation — the business is not committed to future payments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It does not dilute ownership — unlike a share issue, existing owners keep full control.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It avoids the scrutiny and conditions lenders or investors impose.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: retained profit is the most attractive source where profits are sufficient.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "No interest or repayment and no dilution of ownership — the cheapest and least risky source.",
            commonErrors: [
              "Saying retained profit is 'free' without noting it is limited by actual profitability.",
            ],
          },
        },
        {
          id: "bus-u4-src-q20",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Share capital differs from loan capital because share capital:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Is permanent finance that does not have to be repaid",
              },
              { id: "b", text: "Is only available to sole traders" },
              { id: "c", text: "Never affects the owners' control" },
              {
                id: "d",
                text: "Must be repaid with interest after a fixed term",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Share capital",
                statement:
                  "Money raised by selling shares — permanent capital with no repayment obligation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Shares represent permanent capital; the business never has to repay the money raised.",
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
              "**(a)** Permanent finance with no repayment obligation",
            commonErrors: [
              "Forgetting that share issues dilute the existing owners' control.",
            ],
          },
        },
        {
          id: "bus-u4-src-q21",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business pays $950 per month for equipment under a hire-purchase agreement for 30 months. Calculate the total amount payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Total payable", answer: 28500, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hire purchase cost",
                statement: "Total payable = monthly payment x number of months",
              },
            ],
            steps: [
              {
                reasoning: "Apply the total-cost formula.",
                working: "950 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "28500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the total payable.",
                working: "28500",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$28500$",
            commonErrors: [
              "Multiplying by 30 years instead of 30 months, or forgetting hire purchase usually adds interest/charges.",
            ],
          },
        },
        {
          id: "bus-u4-src-q22",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm borrows $75,000 at 6% simple interest for two years. Calculate the interest payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Interest", answer: 9000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "75000 \\times 0.06 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "9000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the interest.",
                working: "9000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9000$",
            commonErrors: ["Using 6 instead of 0.06."],
          },
        },
        {
          id: "bus-u4-src-q23",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Compare the cost of two sources for $50,000 for one year: a bank loan at 8% interest, or retained profit.",
          response: {
            type: "numeric",
            parts: [
              { label: "Loan interest ($)", answer: 4000, unit: "$" },
              { label: "Cost of retained profit ($)", answer: 0, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
            ],
            steps: [
              {
                reasoning: "Loan interest = 50,000 x 0.08 x 1.",
                working: "50000 \\times 0.08 \\times 1 = 4000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interest = $4,000.",
                working: "4000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Retained profit carries no interest or repayment — its cash cost is $0 (though it uses up profits).",
                working: "0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Loan interest = $4,000; retained profit costs $0 in interest.",
            commonErrors: [
              "Ignoring that retained profit is limited by the level of profit earned.",
            ],
          },
        },
        {
          id: "bus-u4-src-q24",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which source of finance would best suit a firm that needs a small, temporary overdraft-style gap each month and wants to avoid diluting ownership?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Overdraft or short-term bank loan" },
              { id: "b", text: "Issue of new shares" },
              { id: "c", text: "Mortgage on company headquarters" },
              { id: "d", text: "Sale of the entire business" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Matching finance to need",
                statement:
                  "Small, short-term gaps suit flexible short-term debt, not permanent equity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The need is short-term and small — a share issue or mortgage would be far too large and permanent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "An overdraft or short-term loan is flexible, repaid within months and preserves ownership.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Overdraft or short-term bank loan",
            commonErrors: [
              "Choosing shares — permanent equity is unsuitable for a temporary cash gap and dilutes control.",
            ],
          },
        },
        {
          id: "bus-u4-src-q25",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A profitable business wants to expand overseas but is unsure whether to use retained profit or issue shares.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain one advantage and one limitation of using retained profit for expansion.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain one advantage and one disadvantage of issuing shares for the same expansion.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Internal vs external finance",
                statement:
                  "Retained profit is cheap but limited; shares are permanent but dilute control.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Advantage: no interest, no repayment and no loss of control.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Limitation: limited to the profit actually earned — may not fund overseas expansion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Using all profits also leaves no buffer for unexpected costs.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Advantage: raises large permanent capital with no repayment obligation — good for risky expansion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Disadvantage: dilutes existing owners' control and may require dividend payments.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "New shareholders share in future profits and may influence decisions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Cheap and control-preserving but limited by profit; (b) large permanent capital but dilutes ownership and adds dividend expectations.",
            commonErrors: [
              "Saying shares must be repaid — they do not, unlike loans.",
            ],
          },
        },
        {
          id: "bus-u4-src-q26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A company takes a $200,000 loan at 7% simple interest for three years. Calculate the total interest payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Interest", answer: 42000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "200000 \\times 0.07 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Multiply step by step: 200,000 x 0.07 = 14,000 per year; x 3 = 42,000.",
                working: "14000 \\times 3 = 42000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the interest.",
                working: "42000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$42000$",
            commonErrors: ["Multiplying by 7 instead of 0.07."],
          },
        },
        {
          id: "bus-u4-src-q27",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A business qualifies for a government grant of $80,000 for new machinery, or it could take a $80,000 bank loan at 6% per year for five years.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the total interest the business would pay on the bank loan over five years.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Evaluate which source the business should choose, giving two reasons.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
              {
                kind: "principle",
                name: "Grants vs loans",
                statement:
                  "Grants need no repayment but are competitive and often restricted to specific purposes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Interest = 80,000 x 0.06 x 5.",
                working: "80000 \\times 0.06 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Total interest = $24,000.",
                working: "24000",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The grant avoids the $24,000 interest cost and any repayment burden — cheaper if conditions are met.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "But grants are competitive, may be restricted to specific purposes, and may require matching funds or reporting.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The loan is certain and flexible but adds fixed repayments that strain cash flow in poor years.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: prefer the grant if eligible and conditions are acceptable; otherwise the loan — possibly combined with retained profit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $24,000 interest. (b) Grant saves interest but is conditional/competitive; loan is certain but costly — choose by eligibility and cash-flow risk.",
            commonErrors: [
              "Ignoring grant conditions — they are rarely unconditional.",
            ],
          },
        },
        {
          id: "bus-u4-src-q28",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is an EXTERNAL source of finance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Retained profit" },
              { id: "b", text: "Sale of surplus assets" },
              { id: "c", text: "Owner's capital injection" },
              { id: "d", text: "Bank loan" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "External finance",
                statement:
                  "Funds from outside the business: loans, share issues, grants, trade credit.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A bank loan comes from outside the business — it is external finance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (d) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Bank loan",
            commonErrors: [
              "Classifying owner's capital as external — it comes from the owner, so it is internal.",
            ],
          },
        },
      ],
    },
    {
      id: "bus-u4-short-long",
      title: "Short-term vs long-term finance",
      skill:
        "Match short-term and long-term finance needs to appropriate sources and evaluate their costs and risks.",
      lesson: {
        sections: [
          {
            heading: "Short-term finance",
            body: "Short-term finance funds day-to-day operations — **working capital** for stock, wages and overheads, usually repaid within a year. Sources: **trade credit** (suppliers allow delayed payment — free but may strain relationships), **overdrafts** (flexible, interest only on amount used), **short-term loans**, **invoice discounting** (selling unpaid invoices for quick cash) and **hire purchase** for equipment.",
          },
          {
            heading: "Long-term finance",
            body: "Long-term finance funds growth and assets — repaid over years. **Bank loans and mortgages** are debt: fixed repayments and interest but no ownership loss. **Share issues** raise permanent capital but dilute ownership and may require dividends. **Leasing** spreads equipment costs over its life. **Retained profit** remains the cheapest source where available.",
          },
          {
            heading: "Matching finance to the need",
            body: "The golden rule: match the **term** of finance to the **life** of the asset or need. Long-term assets (buildings, machinery) deserve long-term finance; stock and wages need short-term finance. Mismatches are dangerous — a 20-year mortgage funding seasonal stock ties up cash and interest costs year-round. Exam questions test this matching constantly.",
          },
        ],
        keyFormulas: [
          {
            name: "Short-term sources",
            statement:
              "Trade credit, overdraft, short-term loan, invoice discounting",
          },
          {
            name: "Long-term sources",
            statement:
              "Bank loan, mortgage, share issue, leasing, retained profit",
          },
          {
            name: "Matching rule",
            statement:
              "Finance term should match the life of the asset or need",
          },
        ],
        workedExample: {
          problem:
            "A firm needs $10,000 to buy delivery vans and $5,000 for next month's wages. Match each need to a source.",
          solution:
            "Vans (long-term asset): hire purchase or a bank loan spread over years. Wages (short-term): overdraft or retained profit, repaid within months.",
        },
      },
      questions: [
        {
          id: "bus-u4-sl-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Allowing a customer to pay for goods 30 days after delivery is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Trade credit" },
              { id: "b", text: "Invoice discounting" },
              { id: "c", text: "Hire purchase" },
              { id: "d", text: "Leasing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trade credit",
                statement:
                  "Suppliers allow customers to pay after a delay, providing short-term finance.",
              },
            ],
            steps: [
              {
                reasoning: "Delayed payment to a supplier is trade credit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Trade credit",
            commonErrors: [
              "Confusing trade credit (delayed payment) with invoice discounting (selling invoices).",
            ],
          },
        },
        {
          id: "bus-u4-sl-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business needs finance for 5 years to buy machinery. Which is the most appropriate source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Overdraft" },
              { id: "b", text: "Bank loan" },
              { id: "c", text: "Trade credit" },
              { id: "d", text: "Invoice discounting" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Matching rule",
                statement: "Long-term assets need long-term finance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Machinery is a long-term asset needing finance over 5 years.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A bank loan can be repaid over years; overdrafts and trade credit are short-term.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Bank loan",
            commonErrors: [
              "Choosing an overdraft because it is flexible — it is meant for short-term gaps.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Explain why leasing equipment might suit a growing firm better than buying it outright.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Leasing",
                statement:
                  "Pay regular rentals instead of a large capital outlay; often includes maintenance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Leasing preserves cash — no large upfront purchase price.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Payments spread over the asset's life, matching finance term to asset life.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Upgrading or returning equipment at the end of the lease is easy.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: leasing suits firms wanting to preserve working capital and stay current.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Preserves cash, spreads costs, allows easy upgrading — at the price of no ownership.",
            commonErrors: ["Forgetting leasing means never owning the asset."],
          },
        },
        {
          id: "bus-u4-sl-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A restaurant needs 30,000 for a kitchen refurbishment (lasting 10 years) and 8,000 each month for ingredients.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify which need is long-term and which is short-term.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Recommend a source for each need and justify your choices.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain the danger of funding the ingredient costs with a 10-year loan.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Term matching",
                statement:
                  "Match finance term to asset life: 10-year asset → long-term finance; monthly costs → short-term.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Refurbishment = long-term (10 years); ingredients = short-term (monthly, working capital).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both correctly identified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Refurbishment: bank loan or mortgage spread over 10 years.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Ingredients: overdraft, trade credit or retained profit for monthly gaps.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Justifications linked to term matching and cost.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A 10-year loan keeps paying interest long after the ingredients are consumed — wasted cost.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Mismatched finance ties up cash and adds unnecessary interest.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Refurbishment long-term, ingredients short-term. (b) Loan/mortgage for works; overdraft/trade credit for stock. (c) Interest paid for years on consumed goods.",
            commonErrors: ["Using one source for both needs."],
          },
        },
        {
          id: "bus-u4-sl-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is a short-term source of finance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Trade credit" },
              { id: "b", text: "Mortgage" },
              { id: "c", text: "Leasing" },
              { id: "d", text: "Share issue" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Short-term finance",
                statement:
                  "Funds for day-to-day operations, repaid within about a year: trade credit, overdrafts, short-term loans.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Trade credit lets a business pay suppliers after a delay — short-term finance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mortgages, shares and leasing are long-term sources.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Trade credit",
            commonErrors: [
              "Choosing leasing — it spreads costs over years, so it is long-term finance.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "An overdraft is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Money raised by selling shares" },
              { id: "b", text: "A fixed-term loan with set repayments" },
              { id: "c", text: "An interest-free government payment" },
              {
                id: "d",
                text: "A facility allowing the business to overdraw its current account up to a limit",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Overdraft",
                statement:
                  "A bank facility allowing a business to overdraw its current account up to an agreed limit.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An overdraft is flexible short-term borrowing within a set limit.",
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
              "**(d)** Overdrawing the current account up to a limit",
            commonErrors: [
              "Confusing an overdraft with a fixed-term loan — overdrafts are repayable on demand.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business is overdrawn by $20,000 at an interest rate of 7% per year for six months. Calculate the interest payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Interest", answer: 700, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time (time in years)",
              },
            ],
            steps: [
              {
                reasoning: "Convert six months to 0.5 years.",
                working: "0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the formula.",
                working: "20000 \\times 0.07 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interest = $700.",
                working: "700",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$700$",
            commonErrors: [
              "Using 6 months as the time value instead of 0.5 years.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q8",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two advantages of trade credit for a small business.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Trade credit",
                statement:
                  "Suppliers allow delayed payment, providing free short-term finance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Trade credit is usually interest-free — it costs nothing unlike a bank loan.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It requires no application or security, so small firms can access it easily.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Payment terms can be renegotiated to match the firm's cash-flow cycle.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: cheap and accessible, but over-reliance can strain supplier relationships.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Free short-term finance that needs no security — but depends on supplier goodwill.",
            commonErrors: [
              "Claiming trade credit is always free — suppliers may charge for late payment or withdraw terms.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A retailer needs $10,000 to buy stock for the winter season, to be repaid when the stock sells in spring.",
          parts: [
            {
              label: "a",
              prompt: "Identify the term of this finance need.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Recommend two suitable sources of finance and justify each.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Evaluate using a mortgage to fund this purchase.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Term matching",
                statement:
                  "Finance term should match the life of the need — seasonal stock is short-term.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The need is short-term — a few months until winter stock sells in spring.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Correctly identified as short-term working capital finance.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Overdraft: flexible, interest only on amount used, repaid when stock sells.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Trade credit from suppliers or retained summer profits — cheap and matched to the season.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "A mortgage is long-term — interest and repayments continue for years after the stock is sold.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Mismatched finance wastes money and ties up cash; unsuitable for a seasonal need.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Short-term seasonal need. (b) Overdraft or trade credit. (c) Unsuitable — a mortgage pays interest for years on goods sold in months.",
            commonErrors: [
              "Recommending long-term finance for a clearly short-term seasonal need.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Explain why matching the term of finance to the life of the asset or need is important.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Term matching",
                statement:
                  "The finance term should equal the period over which the asset or need lasts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Long-term assets like buildings generate benefits for years, so long-term finance spreads the cost over that life.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Short-term needs like wages and stock are consumed quickly and should be funded short-term.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mismatches are costly: long finance for short needs wastes interest; short finance for long assets forces refinancing.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Mismatches also create risk — a 20-year loan funding seasonal stock could not be repaid if sales disappoint.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Well-matched finance also simplifies planning — repayments align with the period over which benefits are received.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: matching protects cash flow, reduces cost and lowers the risk of funding failure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Matching spreads cost over the benefit period, avoids wasted interest and reduces repayment risk.",
            commonErrors: [
              "Explaining what matching is without explaining why it matters — cost and risk must be addressed.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A gym buys equipment for $48,000 on hire purchase: a 20% deposit plus the balance with 6% interest, repaid in equal monthly instalments over 10 months. Calculate the monthly instalment.",
          response: {
            type: "numeric",
            parts: [{ label: "Monthly instalment", answer: 4752, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hire purchase",
                statement:
                  "Instalment = (balance financed + interest) / number of payments",
              },
            ],
            steps: [
              {
                reasoning:
                  "Balance financed = 80% of 48,000 = 38,400; interest = 6% of 38,400 = 2,304.",
                working: "38400 \\times 1.06 = 40704",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total repayable = 40,704.",
                working: "40704",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Monthly instalment = 40,704 / 10 = 4,752 (deposit paid upfront).",
                working: "40704 \\div 10 = 4752",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4752$ per month",
            commonErrors: [
              "Dividing the full price by 10 instead of the financed balance plus interest.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Which situation represents a dangerous mismatch of finance?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A bank loan over 10 years funding a new warehouse",
              },
              {
                id: "b",
                text: "Leasing machinery over its 5-year useful life",
              },
              { id: "c", text: "An overdraft funding next month's wages" },
              {
                id: "d",
                text: "A 25-year mortgage funding a one-month seasonal stock purchase",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Term matching",
                statement:
                  "Finance term should match the life of the asset or need.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A 25-year mortgage for stock sold within a month wastes interest for 24+ years.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Options a, b and d all match the finance term to the life of the need.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** 25-year mortgage for a one-month seasonal need",
            commonErrors: [
              "Picking the overdraft — short finance for short needs is correct matching.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Leasing equipment means the business:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Receives grants to fund the asset" },
              {
                id: "b",
                text: "Pays regular rentals to use the asset without owning it",
              },
              { id: "c", text: "Borrows money to buy the asset" },
              { id: "d", text: "Owns the asset outright after one payment" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Leasing",
                statement:
                  "Paying regular rentals to use an asset without taking ownership.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Leasing spreads the cost of using an asset over regular payments.",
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
              "**(b)** Pays regular rentals without owning the asset",
            commonErrors: [
              "Confusing leasing with hire purchase — HP ends with ownership, leasing does not.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A gym needs $60,000 to buy new fitness equipment with an expected life of 8 years, plus $4,000 each month for utilities and supplies.",
          parts: [
            {
              label: "a",
              prompt: "Classify each need as long-term or short-term finance.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Recommend a suitable source for each need and justify your choices.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain one risk of funding the equipment through leasing.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Term matching",
                statement:
                  "Long-term assets need long-term finance; monthly running costs need short-term finance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Equipment = long-term (8-year life); utilities and supplies = short-term (monthly working capital).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both correctly classified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Equipment: bank loan, mortgage or leasing spread over up to 8 years.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Utilities: overdraft, trade credit or retained profit for the monthly cycle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Justifications linked to term matching and cost.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Leasing means the gym never owns the equipment — it pays indefinitely for use.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Total rental payments may exceed the purchase price over the asset's life.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Equipment long-term; utilities short-term. (b) Loan/lease for equipment; overdraft/trade credit for utilities. (c) Never owns the asset; rentals may cost more than buying.",
            commonErrors: [
              "Funding monthly running costs with a long-term loan.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A café leases its coffee machine for $600 per month for 4 years. Calculate the total amount it will pay in rentals.",
          response: {
            type: "numeric",
            parts: [{ label: "Total rentals", answer: 28800, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Leasing cost",
                statement: "Total rentals = monthly payment x number of months",
              },
            ],
            steps: [
              {
                reasoning: "4 years = 48 months.",
                working: "4 \\times 12 = 48",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply monthly rental by months.",
                working: "600 \\times 48",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total rentals = $28,800.",
                working: "28800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$28800$",
            commonErrors: ["Multiplying by 4 years instead of 48 months."],
          },
        },
        {
          id: "bus-u4-sl-q16",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Explain two disadvantages of using an overdraft to fund long-term expansion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Short-term finance limits",
                statement:
                  "Overdrafts are repayable on demand and suit only short-term gaps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The bank can demand repayment at any time — the overdraft may be withdrawn during expansion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Interest rates on overdrafts are often higher and can rise, raising costs unpredictably.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Expansion creates a long-term need but overdrafts are designed for temporary gaps.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclusion: long-term assets deserve long-term, predictable finance such as loans or shares.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Repayable on demand and costly — mismatched with the long-term nature of expansion.",
            commonErrors: [
              "Saying overdrafts are 'free' — they charge interest and can be withdrawn.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Which of the following is a LONG-TERM source of finance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Overdraft" },
              { id: "b", text: "Trade credit" },
              { id: "c", text: "Share issue" },
              { id: "d", text: "Invoice discounting" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Finance terms",
                statement:
                  "Share capital is permanent — no repayment — making it long-term finance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Shares are never repaid, so the finance is permanent (long-term).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Trade credit, overdrafts and invoice discounting are all short-term.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Therefore choice (c) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Share issue",
            commonErrors: [
              "Treating an overdraft as long-term — it is repayable on demand.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Invoice discounting allows a business to raise cash quickly by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Leasing equipment from a supplier" },
              { id: "b", text: "Borrowing against future profits" },
              {
                id: "c",
                text: "Selling unpaid customer invoices to a finance company at a discount",
              },
              { id: "d", text: "Delaying payment to suppliers" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Invoice discounting",
                statement:
                  "Selling unpaid invoices to a finance house for immediate cash at a discount — short-term finance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Invoice discounting converts credit sales (debtors) into immediate cash.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The business pays a discount/fee for the early cash.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Selling unpaid invoices at a discount",
            commonErrors: [
              "Confusing invoice discounting with trade credit — discounting is about the firm's own customers' invoices.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q19",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A business buys a delivery van on hire purchase, paying a deposit plus monthly instalments. The main advantage is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The business never pays interest or charges" },
              { id: "b", text: "No deposit is required" },
              {
                id: "c",
                text: "The business spreads the cost over time and may own the van at the end",
              },
              {
                id: "d",
                text: "The business keeps the van at the end without paying anything more",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hire purchase",
                statement:
                  "Deposit plus instalments spread the cost; ownership usually passes after the final payment.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hire purchase spreads payments over the asset's life and ownership typically passes at the end.",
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
              "**(c)** Spreads the cost and may confer ownership at the end",
            commonErrors: [
              "Confusing hire purchase with leasing — with leasing the firm never owns the asset.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q20",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business needs $8,000 for stock it will sell within three months. Which source best matches this need?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mortgage on the business premises" },
              { id: "b", text: "Issue of new shares" },
              { id: "c", text: "Overdraft or short-term bank loan" },
              { id: "d", text: "Long-term hire purchase" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Matching rule",
                statement:
                  "Short-term needs (stock, wages) need short-term finance repaid within months.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stock for resale within three months is a short-term working capital need.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "An overdraft or short-term loan repays within months; shares and mortgages are permanent/long-term.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Overdraft or short-term bank loan",
            commonErrors: [
              "Recommending a mortgage or share issue for a three-month stock purchase.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q21",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A firm buys $12,000 of stock and pays the supplier after 60 days. The main advantage of this trade-credit arrangement is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The firm receives interest-free finance and keeps its cash for 60 days",
              },
              { id: "b", text: "The supplier must repay the firm" },
              { id: "c", text: "The stock becomes a non-current asset" },
              { id: "d", text: "The firm gains ownership of the supplier" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Trade credit",
                statement:
                  "Supplier allows delayed payment — free short-term finance but may strain supplier relationships.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Delayed payment gives the firm interest-free use of cash for the credit period.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The risk is over-reliance damaging the supplier relationship.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Interest-free finance for 60 days",
            commonErrors: [
              "Saying trade credit always costs interest — it is typically free within the credit period.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q22",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A business must choose how to finance a new $100,000 factory that will operate for 20 years.",
          parts: [
            {
              label: "a",
              prompt: "Identify two long-term sources it could use.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why long-term finance is appropriate for this asset.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Evaluate one risk of using a bank loan for this purchase.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Matching finance to asset life",
                statement:
                  "A 20-year asset should be funded by finance repaid over years, not months.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Bank loan or mortgage.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Share issue (equity).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The factory generates returns over 20 years — repayments spread over a similar period match costs to benefits.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Short-term finance would force repayment within a year while the asset earns for decades — a dangerous mismatch.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Risk: fixed repayments continue even if the factory underperforms — interest plus principal strain cash flow.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Lenders may also demand security (the factory or other assets) and impose covenants.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Conclusion: loan is suitable if the firm is confident of stable earnings to service debt.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Bank loan/mortgage or shares. (b) 20-year asset needs 20-year finance. (c) Fixed repayments are a risk if earnings disappoint; security may be demanded.",
            commonErrors: [
              "Suggesting an overdraft or trade credit for a factory purchase.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q23",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business leases a photocopier for $400 per month for 3 years. Calculate the total rental cost.",
          response: {
            type: "numeric",
            parts: [{ label: "Total rentals", answer: 14400, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Leasing cost",
                statement: "Total rentals = monthly payment x number of months",
              },
            ],
            steps: [
              {
                reasoning: "3 years = 36 months.",
                working: "3 \\times 12 = 36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 400 x 36.",
                working: "400 \\times 36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total rentals = $14,400.",
                working: "14400",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14400$",
            commonErrors: ["Multiplying by 3 instead of 36 months."],
          },
        },
        {
          id: "bus-u4-sl-q24",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A firm needs $30,000 to buy a delivery van expected to last 8 years, plus $6,000 for next month's wages.",
          parts: [
            {
              label: "a",
              prompt: "Recommend a suitable source for each need.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain the matching principle behind your recommendations.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Matching principle",
                statement:
                  "Match the term of finance to the life of the asset or need.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Van (8-year asset): bank loan or hire purchase spread over several years.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Wages (one month): overdraft or retained profit — short-term finance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Both recommendations clearly matched to their needs.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The van earns returns over 8 years, so finance repaid over years matches cost to benefit.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Wages are a recurring short-term cost — an overdraft or profit covers them within weeks.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: correct term-matching avoids paying long-term interest on short-term needs or short-term pressure on long-term assets.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Van: bank loan/hire purchase; wages: overdraft/retained profit. (b) Finance term must match asset life — long for the van, short for wages.",
            commonErrors: [
              "Using one source for both needs — they have different time horizons.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q25",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Leasing differs from buying an asset outright because with a lease:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No payments are made until the lease ends" },
              {
                id: "b",
                text: "The business pays regular rentals and does not own the asset",
              },
              { id: "c", text: "The business owns the asset from day one" },
              { id: "d", text: "The asset is always cheaper than buying" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Leasing",
                statement:
                  "Paying regular rentals to use an asset — ownership stays with the lessor.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Under a lease the firm pays rentals and never owns the asset (unlike hire purchase).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (b) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Pays rentals and does not own the asset",
            commonErrors: [
              "Confusing leasing with hire purchase — hire purchase can lead to ownership.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q26",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A business uses an overdraft of $20,000 at 6% simple interest for three months (0.25 of a year) to cover a cash shortfall. Calculate the interest payable.",
          response: {
            type: "numeric",
            parts: [{ label: "Interest", answer: 300, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simple interest",
                statement: "Interest = principal x rate x time",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with time = 0.25 years.",
                working: "20000 \\times 0.06 \\times 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Multiply: 20,000 x 0.06 = 1,200 per year; x 0.25 = 300.",
                working: "1200 \\times 0.25 = 300",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interest payable = $300.",
                working: "300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$300$",
            commonErrors: ["Using 3 months as 3 years, or 6 instead of 0.06."],
          },
        },
        {
          id: "bus-u4-sl-q27",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A business is comparing leasing and buying a $50,000 machine outright with a bank loan.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain two financial advantages of leasing over buying.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain one disadvantage of leasing.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Leasing vs buying",
                statement:
                  "Leasing preserves cash and spreads costs but the firm never owns the asset.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "No large capital outlay — preserves cash for working capital and emergencies.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Payments spread over the asset's life, matching finance term to asset life.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Easy upgrading — return the machine and lease newer technology at lease end.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The firm never owns the asset — total rental payments usually exceed the purchase price over time.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The business may face restrictions on use, modification or resale of leased equipment.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Conclusion: leasing suits firms prioritising cash flow and flexibility; buying suits those needing long-term ownership and lower total cost.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Preserves cash, spreads cost, easy upgrading. (b) Never owns the asset and total rentals can exceed purchase price.",
            commonErrors: [
              "Claiming leasing is always cheaper — total rentals often exceed the asset's price.",
            ],
          },
        },
        {
          id: "bus-u4-sl-q28",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which arrangement lets a supplier provide short-term finance to a customer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mortgage" },
              { id: "b", text: "Trade credit" },
              { id: "c", text: "Share issue" },
              { id: "d", text: "Retained profit" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trade credit",
                statement:
                  "Suppliers allow customers to pay after a delay — a form of short-term finance from supplier to customer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Trade credit is finance supplied by the supplier through delayed payment.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore choice (a) is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Trade credit",
            commonErrors: [
              "Confusing trade credit with invoice discounting — discounting sells the firm's own invoices.",
            ],
          },
        },
      ],
    },
  ],
};
