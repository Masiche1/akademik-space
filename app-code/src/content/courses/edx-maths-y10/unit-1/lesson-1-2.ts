import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "edm10-u1-lesson-1-2",
  code: "1-2",
  title: "Percentages and Ratio",
  goal: "I CAN solve percentage change, reverse percentage and compound interest problems, and solve ratio and proportion problems.",
  standards: ["4MA1 1.7", "4MA1 1.10", "4MA1 1.11", "4MA1 1.12"],
  vocabulary: [
    {
      term: "Multiplier",
      definition:
        "The number you multiply by to apply a percentage change. An increase of $15\\%$ has multiplier $1.15$; a decrease of $15\\%$ has multiplier $0.85$.",
    },
    {
      term: "Reverse percentage",
      definition:
        "A problem where you know the amount after a percentage change and must find the original amount.",
    },
    {
      term: "Compound interest",
      definition:
        "Interest calculated on the original amount plus any interest already added.",
    },
    {
      term: "Depreciation",
      definition:
        "A fall in value over time, often by a fixed percentage each year.",
    },
    {
      term: "Ratio",
      definition:
        "A comparison of quantities showing how many parts of one there are for each part of another, e.g. $2:3$.",
    },
    {
      term: "Direct proportion",
      definition:
        "Two quantities are in direct proportion if their ratio stays constant, so doubling one doubles the other.",
    },
  ],
  concepts: [
    {
      id: "edm10-u1-percentage-change",
      title: "Percentage change, reverse percentages and compound interest",
      skill:
        "Use multipliers for percentage change, reverse percentages, compound growth and depreciation.",
      lesson: {
        sections: [
          {
            heading: "Multipliers",
            body: "To increase by $p\\%$ multiply by $1+\\frac{p}{100}$. To decrease by $p\\%$ multiply by $1-\\frac{p}{100}$. A $12\\%$ decrease uses the multiplier $0.88$.\n\nPercentage change is $\\frac{\\text{change}}{\\text{original}}\\times100$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Percentage change and multiplier",
                  columns: ["Change", "Multiplier"],
                  rows: [
                    ["Increase by $15\\%$", "$1.15$"],
                    ["Decrease by $15\\%$", "$0.85$"],
                    ["Decrease by $18\\%$", "$0.82$"],
                  ],
                },
              ],
              caption:
                "The multiplier is what you **multiply** the original amount by.",
            },
          },
          {
            heading: "Reverse percentages",
            body: "If the amount after a change is known, **divide** by the multiplier to find the original. A price of £68 after a $15\\%$ reduction is $85\\%$ of the original, so the original is $68\\div0.85$.",
          },
          {
            heading: "Compound change",
            body: "For repeated percentage changes use the multiplier raised to a power: final value $=\\text{original}\\times(\\text{multiplier})^n$. This applies to compound interest (growth) and depreciation (decay).",
          },
        ],
        keyFormulas: [
          {
            name: "Percentage change",
            statement:
              "$\\frac{\\text{new}-\\text{original}}{\\text{original}}\\times100$",
          },
          {
            name: "Compound change",
            statement:
              "$\\text{final}=\\text{original}\\times\\left(1\\pm\\frac{r}{100}\\right)^n$",
          },
        ],
        workedExample: {
          problem:
            "£2000 is invested at $4\\%$ compound interest per year. Work out the value after 3 years.",
          solution:
            "Multiplier $1.04$. $2000\\times1.04^3=2000\\times1.124864=\\text{£}2249.73$ (to the nearest penny).",
        },
      },
      questions: [
        {
          id: "edm10-u1-percentage-change-q1",
          difficulty: "foundation",
          tier: "foundation",
          totalMarks: 2,
          stem: "A shop reduces the price of a jacket that costs £250 by $12\\%$. Work out the new price.",
          response: {
            type: "numeric",
            parts: [{ label: "New price", answer: 220, unit: "£" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage decrease",
                statement:
                  "A decrease of $p\\%$ leaves $(100-p)\\%$ of the original.",
              },
            ],
            steps: [
              {
                reasoning: "Find $12\\%$ of £250 or use the multiplier $0.88$.",
                working:
                  "0.12\\times250=30\\quad\\text{or}\\quad 0.88\\times250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract the reduction (or multiply).",
                working: "250-30=220",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "£220",
            commonErrors: [
              "Adding the 12% instead of subtracting.",
              "Giving the reduction (£30) as the new price.",
            ],
          },
        },
        {
          id: "edm10-u1-percentage-change-q2",
          difficulty: "core",
          tier: "foundation",
          totalMarks: 3,
          stem: "In a sale, all prices are reduced by $15\\%$. A coat costs £68 in the sale. Work out the original price of the coat.",
          response: {
            type: "numeric",
            parts: [{ label: "Original price", answer: 80, unit: "£" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reverse percentage",
                statement:
                  "New value $=$ original $\\times$ multiplier, so original $=$ new value $\\div$ multiplier.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After a $15\\%$ reduction the sale price is $85\\%$ of the original.",
                working: "85\\%\\ \\text{of original}=68",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Divide by the multiplier $0.85$.",
                working: "68\\div0.85",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "=80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "£80",
            commonErrors: [
              "Finding $15\\%$ of 68 and adding it, giving £78.20.",
            ],
            examinerNote:
              "£78.20 (68 × 1.15) scores B1 only for the idea of 85%.",
          },
        },
        {
          id: "edm10-u1-percentage-change-q3",
          difficulty: "challenge",
          tier: "higher",
          totalMarks: 3,
          stem: "Anita invests £4000 in an account paying $3\\%$ compound interest per year. Work out the value of her investment after 5 years. Give your answer to the nearest penny.",
          response: {
            type: "numeric",
            parts: [
              { label: "Value", answer: 4637.1, tolerance: 0.01, unit: "£" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "Final value $=P\\left(1+\\frac{r}{100}\\right)^n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The multiplier for a $3\\%$ increase is $1.03$, applied 5 times.",
                working: "4000\\times1.03^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $1.03^5=1.1592740743$.",
                working: "4000\\times1.1592740743=4637.096\\ldots",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to the nearest penny.",
                working: "\\text{£}4637.10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "£4637.10",
            commonErrors: [
              "Using simple interest: $4000\\times1.15=4600$.",
              "Using $1.3^5$ instead of $1.03^5$.",
            ],
          },
        },
        {
          id: "edm10-u1-percentage-change-q5",
          difficulty: "core",
          tier: "foundation",
          totalMarks: 2,
          stem: "The table shows the value of a car at the end of each year after it is bought new for £15 000. The value falls by the same percentage each year. Work out the annual percentage depreciation.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Value of the car (£)",
                columns: ["Year", "Value (£)"],
                rows: [
                  ["$0$", "$15\\ 000$"],
                  ["$1$", "$12\\ 300$"],
                  ["$2$", "$10\\ 086$"],
                  ["$3$", "$8\\ 270.52$"],
                ],
              },
            ],
            caption:
              "Each value is the previous value multiplied by the same number.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Annual depreciation (%)", answer: 18, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage change",
                statement:
                  "Percentage change $=\\frac{\\text{change}}{\\text{original}}\\times100$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the multiplier from any two consecutive years, e.g. year 0 to year 1.",
                working: "12300\\div15000=0.82",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A multiplier of $0.82$ means a decrease of $18\\%$.",
                working: "1-0.82=0.18\\Rightarrow 18\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$18\\%$ per year",
            commonErrors: [
              "Giving the multiplier $0.82$ as the answer.",
              "Dividing the wrong way round to get $122\\%$.",
            ],
          },
        },
        {
          id: "edm10-u1-percentage-change-q6",
          difficulty: "challenge",
          tier: "higher",
          totalMarks: 3,
          stem: "A price of £92 after a percentage increase is $115\\%$ of the original price. The table shows values tried for the original price. Which value is correct?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Tried value (£)", "$92\\div1.15$"],
                rows: [
                  ["$92\\times1.15$", "$105.80$"],
                  ["$92\\div0.85$", "$108.24$"],
                  ["$92\\div1.15$", "$80$"],
                  ["$92-15$", "$77$"],
                ],
              },
            ],
            caption: "For a reverse percentage, divide by the multiplier.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "£105.80" },
              { id: "b", text: "£108.24" },
              { id: "c", text: "£80" },
              { id: "d", text: "£77" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reverse percentage",
                statement: "Original $=$ new value $\\div$ multiplier.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The new price is $115\\%$ of the original, so divide £92 by $1.15$.",
                working: "92\\div1.15=80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Match the row in the table that gives £80.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** £80",
            commonErrors: [
              "Multiplying £92 by $1.15$, which applies the increase twice.",
            ],
          },
        },
        {
          id: "edm10-u1-percentage-change-q4",
          difficulty: "challenge",
          tier: "higher",
          totalMarks: 10,
          stem: "A new car costs £15 000. Its value falls by $18\\%$ each year. Give money answers to the nearest penny.",
          parts: [
            {
              label: "a",
              prompt: "Work out the value of the car after 1 year.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Work out the value of the car after 3 years.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Work out the total percentage loss in value over the 3 years. Give your answer to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the smallest whole number of years after which the car is worth less than £5000.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) value after 1 year (£)",
                answer: 12300,
                tolerance: 0.01,
              },
              {
                label: "(b) value after 3 years (£)",
                answer: 8270.52,
                tolerance: 0.01,
              },
              {
                label: "(c) percentage loss (%)",
                answer: 44.9,
                tolerance: 0.05,
              },
              { label: "(d) years", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Depreciation",
                statement:
                  "Value after $n$ years $=P\\times(1-\\frac{r}{100})^n$.",
              },
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "$\\frac{\\text{change}}{\\text{original}}\\times100$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The multiplier for an $18\\%$ decrease is $0.82$.",
                working: "15000\\times0.82",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "12300",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the multiplier three times.",
                working: "15000\\times0.82^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$0.82^3=0.551368$.",
                working: "15000\\times0.551368=8270.52",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State the value in pounds.",
                working: "\\text{£}8270.52",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Compare the loss with the original value.",
                working: "\\frac{15000-8270.52}{15000}\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$(1-0.551368)\\times100=44.8632$.",
                working: "44.9\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Find the first $n$ with $15000\\times0.82^n<5000$, i.e. $0.82^n<0.3333$. Try $n=5$: $0.82^5=0.3707$, value £5561.10, still too high.",
                working: "15000\\times0.82^5=5561.1\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Try $n=6$.",
                working: "15000\\times0.82^6=4560.1\\ldots<5000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the conclusion.",
                working: "6\\text{ years}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) £12 300 (b) £8270.52 (c) $44.9\\%$ (d) 6 years",
            commonErrors: [
              "Taking $3\\times18=54\\%$ as the total loss.",
              "Using $0.18$ as the multiplier.",
            ],
            examinerNote: "In (c), $54\\%$ is a common wrong answer scoring 0.",
          },
        },
      ],
    },
    {
      id: "edm10-u1-ratio-proportion",
      title: "Ratio and proportion problems",
      skill:
        "Share quantities in a ratio, combine ratios and solve proportion problems.",
      lesson: {
        sections: [
          {
            heading: "Sharing in a ratio",
            body: "To share in the ratio $a:b:c$, add the parts to get the total number of parts, divide the amount by this total to get the value of one part, then multiply.",
          },
          {
            heading: "Combining ratios",
            body: "If $a:b=3:4$ and $b:c=6:5$, make the common term equal. Multiply the first ratio by 3 and the second by 2 so that $b=12$ in both: $a:b=9:12$ and $b:c=12:10$, so $a:b:c=9:12:10$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Making the shared term equal",
                  columns: ["Ratio", "Scaled form"],
                  rows: [
                    ["$a:b=3:4$", "$a:b=9:12$ (×3)"],
                    ["$b:c=6:5$", "$b:c=12:10$ (×2)"],
                    ["$a:b:c$", "$9:12:10$"],
                  ],
                },
              ],
              caption:
                "Scale each ratio until the shared quantity ($b$) matches, then join them.",
            },
          },
          {
            heading: "Proportion",
            body: "In direct proportion, find the value of one unit (the unitary method) then scale up. Always check that the answer is sensible: more items should cost more.",
          },
        ],
        keyFormulas: [
          {
            name: "One part",
            statement: "$\\text{amount}\\div\\text{total parts}$",
          },
          {
            name: "Common term",
            statement: "Scale each ratio so the shared quantity is the same.",
          },
        ],
        workedExample: {
          problem: "Share £420 in the ratio $2:3:7$.",
          solution:
            "Total parts $=12$. One part $=420\\div12=35$. Shares: $2\\times35=70$, $3\\times35=105$, $7\\times35=245$. Check: $70+105+245=420$.",
        },
      },
      questions: [
        {
          id: "edm10-u1-ratio-proportion-q1",
          difficulty: "foundation",
          tier: "foundation",
          totalMarks: 2,
          stem: "Sam and Jo share £60 in the ratio $2:3$. How much does Sam get?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "£36" },
              { id: "b", text: "£20" },
              { id: "c", text: "£24" },
              { id: "d", text: "£30" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sharing in a ratio",
                statement:
                  "Divide by the total number of parts, then multiply by each part.",
              },
            ],
            steps: [
              {
                reasoning: "There are $2+3=5$ parts, so one part is £12.",
                working: "60\\div5=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sam has 2 parts.",
                working: "2\\times12=24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** £24",
            commonErrors: [
              "Giving Jo's share of £36.",
              "Dividing by 2 and 3 separately to get £30 or £20.",
            ],
          },
        },
        {
          id: "edm10-u1-ratio-proportion-q2",
          difficulty: "core",
          tier: "foundation",
          totalMarks: 3,
          stem: "Work out the largest share when £420 is divided in the ratio $2:3:7$.",
          response: {
            type: "numeric",
            parts: [{ label: "Largest share", answer: 245, unit: "£" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sharing in a ratio",
                statement: "One part $=$ total $\\div$ number of parts.",
              },
            ],
            steps: [
              {
                reasoning: "Add the parts of the ratio.",
                working: "2+3+7=12",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Find the value of one part.",
                working: "420\\div12=35",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The largest share is 7 parts.",
                working: "7\\times35=245",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "£245",
            commonErrors: [
              "Dividing by 3 (number of shares) instead of 12.",
              "Finding the smallest share (£70).",
            ],
            examinerNote:
              "Check that the three shares add to £420: 70 + 105 + 245.",
          },
        },
        {
          id: "edm10-u1-ratio-proportion-q3",
          difficulty: "challenge",
          tier: "higher",
          totalMarks: 3,
          stem: "$a:b=3:4$ and $b:c=6:5$. Work out the ratio $a:b:c$ in whole numbers. Enter the three numbers.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 9 },
              { label: "b", answer: 12 },
              { label: "c", answer: 10 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equivalent ratios",
                statement:
                  "Multiplying every part of a ratio by the same number gives an equivalent ratio.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Make the value of $b$ the same in both ratios (the LCM of 4 and 6 is 12).",
                working: "a:b=9:12,\\quad b:c=12:10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Combine through the common term.",
                working: "a:b:c=9:12:10",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Check that the ratio has no common factor.",
                working: "\\gcd(9,12,10)=1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$9:12:10$",
            commonErrors: [
              "Writing $3:4:6:5$.",
              "Multiplying the first ratio by 4 and the second by 6.",
            ],
          },
        },
        {
          id: "edm10-u1-ratio-proportion-q4",
          difficulty: "challenge",
          tier: "higher",
          totalMarks: 9,
          stem: "A club has 96 members. The ratio of men to women is $5:7$. Each man pays a subscription of £18 per month and each woman pays £24 per month.",
          parts: [
            {
              label: "a",
              prompt: "Work out the number of women in the club.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "12 more women join the club. Write the new ratio of men to women in its simplest form.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Before the 12 women join, work out the total subscription paid in one month.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Work out the percentage of the total in part (c) that is paid by women. Give your answer to 1 decimal place.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) women", answer: 56 },
              { label: "(b) men part", answer: 10 },
              { label: "(b) women part", answer: 17 },
              { label: "(c) total (£)", answer: 2064 },
              { label: "(d) percentage (%)", answer: 65.1, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sharing in a ratio",
                statement: "One part $=$ total $\\div$ number of parts.",
              },
              {
                kind: "formula",
                name: "Percentage of a total",
                statement: "$\\frac{\\text{part}}{\\text{total}}\\times100$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$5+7=12$ parts, so one part is $96\\div12=8$ members.",
                working: "96\\div12=8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Women are 7 parts.",
                working: "7\\times8=56",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Men $=5\\times8=40$. New number of women is $56+12=68$.",
                working: "40:68",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Divide by the HCF, 4.",
                working: "10:17",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Multiply each group by its subscription and add.",
                working: "40\\times18+56\\times24=720+1344",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add.",
                working: "\\text{£}2064",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Women pay £1344 of the total.",
                working: "\\frac{1344}{2064}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Multiply by 100.",
                working: "0.65116\\ldots\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Round to 1 d.p.",
                working: "65.1\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 56 (b) $10:17$ (c) £2064 (d) $65.1\\%$",
            commonErrors: [
              "Using 7 parts out of 96 in (a).",
              "Forgetting to simplify the ratio in (b).",
            ],
          },
        },
        {
          id: "edm10-u1-ratio-proportion-q5",
          difficulty: "core",
          tier: "foundation",
          totalMarks: 2,
          stem: "The table shows the cost of buying different numbers of identical pens. Work out the cost of 7 pens.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Pens and cost",
                columns: ["Number of pens", "Cost (£)"],
                rows: [
                  ["$2$", "$1.60$"],
                  ["$5$", "$4.00$"],
                  ["$7$", "?"],
                ],
              },
            ],
            caption: "The cost is in direct proportion to the number of pens.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Cost of 7 pens (£)", answer: 5.6, unit: "£" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Direct proportion",
                statement: "Find the cost of one pen, then scale up.",
              },
            ],
            steps: [
              {
                reasoning: "One pen costs $1.60\\div2=£0.80$.",
                working: "1.60\\div2=0.80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Seven pens cost $7\\times0.80$.",
                working: "7\\times0.80=5.60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "£5.60",
            commonErrors: ["Adding £1.60 per extra pen instead of scaling."],
          },
        },
        {
          id: "edm10-u1-ratio-proportion-q6",
          difficulty: "challenge",
          tier: "higher",
          totalMarks: 3,
          stem: "In a bag there are red, blue and green counters in the ratio $3:5:2$. The table shows the number of blue counters. Work out the total number of counters in the bag.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Colour", "Ratio part", "Number of counters"],
                rows: [
                  ["Red", "$3$", "?"],
                  ["Blue", "$5$", "$40$"],
                  ["Green", "$2$", "?"],
                ],
              },
            ],
            caption:
              "All three colours share the same value for one ratio part.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Total counters", answer: 80 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sharing in a ratio",
                statement: "One part $=$ known amount $\\div$ its ratio part.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Blue is 5 parts and there are 40 blue counters, so one part is $40\\div5=8$.",
                working: "40\\div5=8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Total parts $=3+5+2=10$, so the total is $10\\times8$.",
                working: "10\\times8=80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the total.",
                working: "80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80 counters",
            commonErrors: [
              "Dividing 40 by 10 (the total parts) instead of by 5.",
              "Answering 40.",
            ],
          },
        },
      ],
    },
  ],
};
