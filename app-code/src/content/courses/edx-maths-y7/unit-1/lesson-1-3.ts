import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "edm7-u1-lesson-1-3",
  code: "1-3",
  title: "Number Problems and Contexts",
  goal: "I CAN solve multi-step number problems involving integers, factors and operations in real contexts.",
  standards: ["Edexcel KS3 Maths — Number"],
  vocabulary: [
    {
      term: "Index notation",
      definition:
        "Writing repeated multiplication as a power — e.g. $3^4 = 3 \\times 3 \\times 3 \\times 3 = 81$.",
    },
    {
      term: "Square number",
      definition: "A number multiplied by itself — e.g. $7^2 = 49$.",
    },
    {
      term: "Cube number",
      definition:
        "A number multiplied by itself three times — e.g. $4^3 = 64$.",
    },
    {
      term: "Order of magnitude",
      definition: "Rough size of a number — powers of 10 used for estimation.",
    },
  ],
  concepts: [
    {
      id: "edm7-u1-indices",
      title: "Indices and Powers",
      skill: "Calculate with indices, square numbers and cube numbers.",
      lesson: {
        sections: [
          {
            heading: "Indices",
            body: "An **index** (power/superscript) shows repeated multiplication: $3^4 = 3 \\times 3 \\times 3 \\times 3$. The base is the number being multiplied; the index counts how many times. $5^3 = 125$.\n\n**Square numbers**: $n^2 = n \\times n$ — $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, \\ldots$ **Cube numbers**: $n^3$ — $1, 8, 27, 64, 125, \\ldots$ Knowing these helps factorising and estimation. $2^{10} = 1024$ — powers grow fast.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Squares and cubes",
                  columns: ["$n$", "$n^2$", "$n^3$"],
                  rows: [
                    ["$1$", "$1$", "$1$"],
                    ["$2$", "$4$", "$8$"],
                    ["$3$", "$9$", "$27$"],
                    ["$4$", "$16$", "$64$"],
                    ["$5$", "$25$", "$125$"],
                  ],
                },
              ],
              caption:
                "Square numbers grow faster than the number itself; cubes faster still.",
            },
          },
          {
            heading: "Using powers",
            body: "Indices combine with operations via BIDMAS — indices before ×/÷. $2^3 + 4 = 8 + 4 = 12$. $(2 + 3)^2 = 25$ — brackets change everything.\n\n**Squares and cubes of negatives**: $(-3)^2 = 9$ (positive — two negatives multiply), $(-3)^3 = -27$ (negative — three negatives). Square roots reverse squares: $\\sqrt{49} = 7$ (principal root).",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Powers of $-2$",
                  columns: ["$n$", "$(-2)^n$", "Sign"],
                  rows: [
                    ["$1$", "$-2$", "negative"],
                    ["$2$", "$4$", "positive"],
                    ["$3$", "$-8$", "negative"],
                    ["$4$", "$16$", "positive"],
                  ],
                },
              ],
              caption:
                "Even powers of a negative are positive; odd powers stay negative.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Index",
            statement: "$a^n$ = $a$ multiplied by itself $n$ times.",
          },
          {
            name: "Sign of powers",
            statement:
              "Even power of negative = positive; odd power = negative.",
          },
        ],
        workedExample: {
          problem: "Evaluate $(-2)^4$ and $(-2)^3$.",
          solution:
            "$(-2)^4 = 16$ (even → positive), $(-2)^3 = -8$ (odd → negative).",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Power", "Expansion", "Value"],
                rows: [
                  [
                    "$(-2)^4$",
                    "$(-2)\\times(-2)\\times(-2)\\times(-2)$",
                    "$16$",
                  ],
                  ["$(-2)^3$", "$(-2)\\times(-2)\\times(-2)$", "$-8$"],
                ],
                strongRows: [2],
              },
            ],
            caption: "Even index → positive; odd index → negative.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u1-indices-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is $4^3$?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 64 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Index",
                statement: "$4^3 = 4 \\times 4 \\times 4$.",
              },
            ],
            steps: [
              {
                reasoning: "$4 \\times 4 \\times 4 = 64$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$64$",
            commonErrors: ["Answering 12 — adding instead of multiplying."],
          },
        },
        {
          id: "edm7-u1-indices-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Which of these is a square number: 18, 25, 30, 42?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "18" },
              { id: "b", text: "30" },
              { id: "c", text: "42" },
              { id: "d", text: "25" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Square number",
                statement: "$n^2 = n \\times n$ — 25 = $5^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$5 \\times 5 = 25$ — only 25 is a perfect square.",
                marks: 3,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 25",
            commonErrors: ["Choosing 18 — even isn't square."],
          },
        },
        {
          id: "edm7-u1-indices-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate $(-3)^2$ and $(-3)^3$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sign of powers",
                statement: "Even index → positive; odd index → negative.",
              },
            ],
            steps: [
              {
                reasoning: "$(-3)^2 = (-3) \\times (-3) = 9$.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "$(-3)^3 = (-3) \\times (-3) \\times (-3) = -27$.",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer: "$9$ and $-27$",
            commonErrors: [
              "Both negative — forgetting even power is positive.",
            ],
          },
        },
        {
          id: "edm7-u1-indices-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A computer virus doubles the number of infected files every hour. Starting from 1 file:",
          parts: [
            {
              label: "a",
              prompt: "How many files are infected after 4 hours?",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Express this using index notation.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "After how many hours will there be 64 infected files?",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exponential growth",
                statement:
                  "Doubling = powers of 2: $2^n$ files after $n$ hours.",
              },
            ],
            steps: [
              {
                reasoning: "$2^4 = 16$ files.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "$2^4$ or $2^n$ notation.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Index explained as hours.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "$2^6 = 64$ → 6 hours.",
                marks: 2,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Recognises powers of 2.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Correct answer 6 hours.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer: "(a) 16 (b) $2^4$ (c) 6 hours",
            commonErrors: ["Linear thinking (4→8 files).", "Wrong power."],
          },
        },
        {
          id: "edm7-u1-indices-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the first four powers of 3. Following the pattern, what is $3^5$?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Power", "Value"],
                rows: [
                  ["$3^1$", "$3$"],
                  ["$3^2$", "$9$"],
                  ["$3^3$", "$27$"],
                  ["$3^4$", "$81$"],
                ],
              },
            ],
            caption: "Each power of 3 is 3 times the previous value.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 243 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Pattern of powers",
                statement: "$3^5 = 3 \\times 3^4 = 3 \\times 81 = 243$.",
              },
            ],
            steps: [
              {
                reasoning: "Each step multiplies by 3: $81 \\times 3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$3^5 = 243$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$243$",
            commonErrors: ["Adding 3 instead of multiplying by 3."],
          },
        },
        {
          id: "edm7-u1-indices-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table lists powers of 2. Which power of 2 equals 32?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Power", "Value"],
                rows: [
                  ["$2^1$", "$2$"],
                  ["$2^2$", "$4$"],
                  ["$2^3$", "$8$"],
                  ["$2^4$", "$16$"],
                  ["$2^5$", "$32$"],
                  ["$2^6$", "$64$"],
                ],
              },
            ],
            caption: "Read across to find the power that gives 32.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2^4$" },
              { id: "b", text: "$2^5$" },
              { id: "c", text: "$2^6$" },
              { id: "d", text: "$5^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Index",
                statement:
                  "The index counts how many times the base is multiplied.",
              },
            ],
            steps: [
              {
                reasoning: "The table shows $2^5 = 32$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $2^5$",
            commonErrors: ["Confusing the value column with the power column."],
          },
        },
      ],
    },
    {
      id: "edm7-u1-problems",
      title: "Multi-Step Number Problems",
      skill:
        "Solve problems combining integers, factors, indices and BIDMAS in contexts.",
      lesson: {
        sections: [
          {
            heading: "Reading problems",
            body: "KS3 problems combine several skills: identify what's being asked, list given values, choose operations, check units. Key phrases: 'how much more' → subtraction, 'shared equally' → division, 'product of' → multiplication, 'sum of' → addition.\n\n**Negative contexts**: temperature changes, bank balances, elevation below sea level, golf scores. **Factor contexts**: tiling, grouping, packaging — HCF finds equal groups, LCM finds when events coincide.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Problem keywords",
                  columns: ["Phrase in question", "Operation"],
                  rows: [
                    ["sum of, total, altogether", "addition $+$"],
                    ["difference, how much more, change", "subtraction $-$"],
                    [
                      "product of, times, multiplied by",
                      "multiplication $\\times$",
                    ],
                    ["shared equally, per, quotient", "division $\\div$"],
                  ],
                },
              ],
              caption:
                "Translate the words into operations before calculating.",
            },
          },
          {
            heading: "Structured problem solving",
            body: "Break problems into steps: 1) Understand — what's given/asked? 2) Plan — which operations/order? 3) Solve — show working. 4) Check — does the answer make sense? Units? Reasonable size?\n\n**Estimation first**: approximate the answer mentally — if exact answer is wildly different, recheck. This catches most errors.",
            figure: {
              kind: "process",
              layout: "column",
              stages: [
                {
                  title: "Understand",
                  detail: "What is given and what is asked?",
                  icon: "book-open",
                },
                {
                  title: "Plan",
                  detail: "Which operations and in what order?",
                  icon: "calculator",
                },
                {
                  title: "Solve",
                  detail: "Show each step of working.",
                  icon: "ruler",
                },
                {
                  title: "Check",
                  detail: "Units, size and estimation.",
                  icon: "check-circle",
                },
              ],
              caption: "Four steps for any multi-step number problem.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Problem keywords",
            statement: "Sum=+, difference=−, product=×, quotient=÷.",
          },
          {
            name: "Check step",
            statement: "Does the answer make sense? Units? Reasonable size?",
          },
        ],
        workedExample: {
          problem:
            "A diver is at $-12$ m. She ascends 7 m, descends 15 m, then ascends 4 m. Final depth?",
          solution: "$-12 + 7 - 15 + 4 = -16$ m — 16 m below surface.",
          figure: {
            kind: "geometry",
            view: { x: [-2, 6], y: [-22, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [2, 2],
                  [2, -20],
                ],
              },
              {
                t: "label",
                at: [2.4, 1.4],
                text: "surface (0 m)",
                anchor: "start",
              },
              {
                t: "point",
                at: [2, -12],
                label: "start -12",
                labelOffset: [-0.4, 0.3],
              },
              {
                t: "point",
                at: [2, -5],
                label: "-5",
                labelOffset: [-0.4, 0.3],
              },
              {
                t: "point",
                at: [2, -20],
                label: "-20",
                labelOffset: [-0.4, -0.3],
              },
              {
                t: "point",
                at: [2, -16],
                label: "final -16",
                labelOffset: [0.6, -0.3],
              },
              { t: "segment", from: [1.2, -12], to: [1.2, -5], arrow: true },
              { t: "segment", from: [1.2, -5], to: [1.2, -20], arrow: true },
              { t: "segment", from: [1.2, -20], to: [1.2, -16], arrow: true },
            ],
            caption: "$-12 + 7 - 15 + 4 = -16$ m — below the surface.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u1-problems-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is the product of $-4$ and $9$?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: -36 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Product",
                statement: "Product = result of multiplication.",
              },
            ],
            steps: [
              {
                reasoning: "$-4 \\times 9 = -36$ (different signs → negative).",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$-36$",
            commonErrors: ["Answering 36 — forgetting sign."],
          },
        },
        {
          id: "edm7-u1-problems-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A shop has a promotion: buy 3 get 1 free. How many items must you buy to get 16 free?",
          response: {
            type: "numeric",
            parts: [{ label: "Items to buy", answer: 48 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Ratio reasoning",
                statement:
                  "3 paid → 1 free; 16 free needs $16 \\times 3$ paid items.",
              },
            ],
            steps: [
              {
                reasoning: "Each group of 4 gives 1 free.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "16 free groups need 16 sets of 3 paid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$16 \\times 3 = 48$ items.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$48$ items",
            commonErrors: ["Answering 64 — confusing paid/free counts."],
          },
        },
        {
          id: "edm7-u1-problems-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate $-5 \\times 4 + 3 \\times -2$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: -26 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "BIDMAS with negatives",
                statement: "Multiplications first, then add.",
              },
            ],
            steps: [
              {
                reasoning: "$-5 \\times 4 = -20$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$3 \\times -2 = -6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$-20 + (-6) = -26$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final answer $-26$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-26$",
            commonErrors: [
              "Wrong sign somewhere.",
              "Adding before multiplying.",
            ],
          },
        },
        {
          id: "edm7-u1-problems-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Three friends share £90 in the ratio 2 : 3 : 4.",
          parts: [
            {
              label: "a",
              prompt: "Find the total number of shares.",
              marks: 2,
            },
            { label: "b", prompt: "Calculate each person's share.", marks: 4 },
            { label: "c", prompt: "Check your answer.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Sharing in ratio",
                statement:
                  "Total parts = sum of ratio; each share = total ÷ parts × ratio term.",
              },
            ],
            steps: [
              {
                reasoning: "$2 + 3 + 4 = 9$ shares.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "$90 \\div 9 = £10$ per share.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning:
                  "Shares: $2 \\times 10 = £20$, $3 \\times 10 = £30$, $4 \\times 10 = £40$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "All three shares calculated.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Correct values.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "$20 + 30 + 40 = £90$ — sums correctly.",
                marks: 2,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer: "(a) 9 shares (b) £20, £30, £40 (c) sums to £90",
            commonErrors: [
              "Not dividing by total parts.",
              "Multiplying wrong ratio terms.",
            ],
          },
        },
        {
          id: "edm7-u1-problems-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows the overnight temperature each night this week. What is the range of the temperatures?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Overnight temperatures",
                columns: ["Night", "Temperature ($^\\circ\\text{C}$)"],
                rows: [
                  ["Monday", "$-2$"],
                  ["Tuesday", "$3$"],
                  ["Wednesday", "$-5$"],
                  ["Thursday", "$1$"],
                  ["Friday", "$4$"],
                ],
              },
            ],
            caption: "Range = highest minus lowest.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Range in °C", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Range",
                statement: "Range = maximum − minimum.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Highest is $4$ (Friday), lowest is $-5$ (Wednesday).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$4 - (-5) = 4 + 5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range $= 9\\,^\\circ\\text{C}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9\\,^\\circ\\text{C}$",
            commonErrors: [
              "Answering $-1$ by computing $4 - 5$ instead of $4 - (-5)$.",
            ],
          },
        },
        {
          id: "edm7-u1-problems-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows how many goals a hockey team scored each month. How many more goals were scored in the best month than in the worst month?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Goals per month",
                columns: ["Month", "Goals"],
                rows: [
                  ["September", "$3$"],
                  ["October", "$5$"],
                  ["November", "$2$"],
                  ["December", "$6$"],
                  ["January", "$4$"],
                ],
              },
            ],
            caption: "Compare the highest and lowest values.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Difference in goals", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Compare extremes",
                statement: "Best month minus worst month: $6 - 2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Best month: December with $6$; worst: November with $2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$6 - 2 = 4$ goals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$ goals",
            commonErrors: ["Adding all goals instead of comparing extremes."],
          },
        },
      ],
    },
  ],
};
