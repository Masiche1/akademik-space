import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "edm7-u1-lesson-1-2",
  code: "1-2",
  title: "Factors, Multiples and Primes",
  goal: "I CAN find factors and multiples, identify prime numbers and use prime factorisation.",
  standards: ["Edexcel KS3 Maths — Number"],
  vocabulary: [
    {
      term: "Factor",
      definition:
        "A number that divides exactly into another — e.g. 3 is a factor of 12.",
    },
    {
      term: "Multiple",
      definition:
        "The result of multiplying a number by an integer — e.g. 15 is a multiple of 5.",
    },
    {
      term: "Prime number",
      definition:
        "A number greater than 1 with exactly two factors: 1 and itself.",
    },
    {
      term: "Prime factorisation",
      definition:
        "Writing a number as a product of prime factors, e.g. $12 = 2^2 \\times 3$.",
    },
  ],
  concepts: [
    {
      id: "edm7-u1-factors",
      title: "Factors and Multiples",
      skill: "Find factors, multiples, HCF and LCM of integers.",
      lesson: {
        sections: [
          {
            heading: "Factors and multiples",
            body: "**Factors** divide exactly into a number: factors of 12 are $1, 2, 3, 4, 6, 12$ — found in pairs $(1 \\times 12), (2 \\times 6), (3 \\times 4)$. **Multiples** are the times-table results: multiples of 4 are $4, 8, 12, 16, \\ldots$ — infinite.\n\n**HCF** (highest common factor): the largest factor shared by two numbers — HCF of 12 and 18 is 6. **LCM** (lowest common multiple): the smallest multiple shared — LCM of 4 and 6 is 12. Factor pairs help find all factors systematically.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Factor pairs of 24",
                  columns: ["Pair", "Product"],
                  rows: [
                    ["$1 \\times 24$", "$24$"],
                    ["$2 \\times 12$", "$24$"],
                    ["$3 \\times 8$", "$24$"],
                    ["$4 \\times 6$", "$24$"],
                  ],
                },
              ],
              caption:
                "Reading factor pairs off a table gives all the factors: $1, 2, 3, 4, 6, 8, 12, 24$.",
            },
          },
          {
            heading: "Primes and prime factorisation",
            body: "**Prime numbers** have exactly two factors: $2, 3, 5, 7, 11, 13, \\ldots$ — 1 is NOT prime (only one factor), 2 is the only even prime. **Prime factorisation** breaks numbers into primes: $60 = 2 \\times 2 \\times 3 \\times 5 = 2^2 \\times 3 \\times 5$.\n\n**Prime factor trees** find this visually — split numbers into factor pairs until all primes remain. Useful for HCF/LCM and simplifying fractions.",
            figure: {
              kind: "geometry",
              view: { x: [-5, 5], y: [-3.5, 5.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "label", at: [0, 4.6], text: "60", anchor: "middle" },
                { t: "label", at: [-2.6, 2.6], text: "6", anchor: "middle" },
                { t: "label", at: [2.6, 2.6], text: "10", anchor: "middle" },
                { t: "label", at: [-3.8, 0.6], text: "2", anchor: "middle" },
                { t: "label", at: [-1.4, 0.6], text: "3", anchor: "middle" },
                { t: "label", at: [1.4, 0.6], text: "2", anchor: "middle" },
                { t: "label", at: [3.8, 0.6], text: "5", anchor: "middle" },
                { t: "segment", from: [0, 4.2], to: [-2.6, 3] },
                { t: "segment", from: [0, 4.2], to: [2.6, 3] },
                { t: "segment", from: [-2.6, 2.2], to: [-3.8, 1] },
                { t: "segment", from: [-2.6, 2.2], to: [-1.4, 1] },
                { t: "segment", from: [2.6, 2.2], to: [1.4, 1] },
                { t: "segment", from: [2.6, 2.2], to: [3.8, 1] },
              ],
              caption:
                "Prime factor tree for $60$: $60 = 2^2 \\times 3 \\times 5$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Prime definition",
            statement:
              "Exactly two factors: 1 and itself (2 is the only even prime).",
          },
          {
            name: "HCF/LCM",
            statement:
              "HCF = largest shared factor; LCM = smallest shared multiple.",
          },
        ],
        workedExample: {
          problem: "Find HCF and LCM of 12 and 18.",
          solution:
            "Factors of 12: $1,2,3,4,6,12$; of 18: $1,2,3,6,9,18$. Shared: $1,2,3,6$ → HCF $= 6$. Multiples of 12: $12,24,36$; of 18: $18,36$ → LCM $= 36$.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Number", "Factors", "Multiples (first 3)"],
                rows: [
                  ["$12$", "$1,2,3,4,6,12$", "$12,24,36$"],
                  ["$18$", "$1,2,3,6,9,18$", "$18,36,54$"],
                ],
              },
            ],
            caption:
              "Shared factors give the HCF ($6$); the first shared multiple gives the LCM ($36$).",
          },
        },
      },
      questions: [
        {
          id: "edm7-u1-factors-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Which is a prime number?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "9" },
              { id: "b", text: "21" },
              { id: "c", text: "17" },
              { id: "d", text: "15" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Prime",
                statement: "Exactly two factors: 1 and itself.",
              },
            ],
            steps: [
              {
                reasoning:
                  "17 has only factors 1 and 17 — the others have more.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 17",
            commonErrors: ["Choosing 15 — odd doesn't mean prime."],
          },
        },
        {
          id: "edm7-u1-factors-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write 48 as a product of prime factors.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Prime factorisation",
                statement:
                  "Break into factor pairs until all primes: $48 = 2^4 \\times 3$.",
              },
            ],
            steps: [
              {
                reasoning: "$48 = 2 \\times 24$ or $6 \\times 8$ etc.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Continue splitting: $48 = 2^4 \\times 3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "All factors prime, correct product.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$48 = 2^4 \\times 3$",
            commonErrors: [
              "Leaving a composite factor like 6.",
              "Wrong prime powers.",
            ],
          },
        },
        {
          id: "edm7-u1-factors-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the HCF of 36 and 54.",
          response: {
            type: "numeric",
            parts: [{ label: "HCF", answer: 18 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "HCF via factors or primes",
                statement:
                  "List factors or use prime factorisation — largest shared factor.",
              },
            ],
            steps: [
              {
                reasoning: "Factors of 36: $1,2,3,4,6,9,12,18,36$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Factors of 54: $1,2,3,6,9,18,27,54$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shared factors: $1,2,3,6,9,18$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Largest = $18$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$18$",
            commonErrors: ["Answering 6 — not checking all shared factors."],
          },
        },
        {
          id: "edm7-u1-factors-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Two ropes measure 48 cm and 72 cm. They must be cut into equal pieces as long as possible.",
          parts: [
            {
              label: "a",
              prompt: "Explain why the HCF gives the piece length.",
              marks: 2,
            },
            { label: "b", prompt: "Calculate the piece length.", marks: 2 },
            {
              label: "c",
              prompt: "Calculate how many pieces each rope gives.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "HCF problems",
                statement:
                  "HCF = largest equal piece; divide each length by HCF for piece count.",
              },
            ],
            steps: [
              {
                reasoning:
                  "HCF is largest factor of both → longest equal piece.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Both lengths divide exactly by HCF.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "HCF of 48 and 72 = 24 cm.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Correct value.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "$48 \\div 24 = 2$ pieces.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "$72 \\div 24 = 3$ pieces.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Division shown for both ropes.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Answers with units/context.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer:
              "(a) HCF = longest common piece (b) 24 cm (c) 2 and 3 pieces",
            commonErrors: [
              "Using LCM instead of HCF.",
              "Not dividing by piece length.",
            ],
          },
        },
        {
          id: "edm7-u1-factors-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The prime factor tree shows how 72 is split into primes. Write 72 as a product of prime factors.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-3.5, 5.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "label", at: [0, 4.6], text: "72", anchor: "middle" },
              { t: "label", at: [-2.6, 2.6], text: "8", anchor: "middle" },
              { t: "label", at: [2.6, 2.6], text: "9", anchor: "middle" },
              { t: "label", at: [-3.9, 0.6], text: "2", anchor: "middle" },
              { t: "label", at: [-1.3, 0.6], text: "4", anchor: "middle" },
              { t: "label", at: [1.8, 0.6], text: "3", anchor: "middle" },
              { t: "label", at: [3.5, 0.6], text: "3", anchor: "middle" },
              { t: "label", at: [-1.9, -1.8], text: "2", anchor: "middle" },
              { t: "label", at: [-0.7, -1.8], text: "2", anchor: "middle" },
              { t: "segment", from: [0, 4.2], to: [-2.6, 3] },
              { t: "segment", from: [0, 4.2], to: [2.6, 3] },
              { t: "segment", from: [-2.6, 2.2], to: [-3.9, 1] },
              { t: "segment", from: [-2.6, 2.2], to: [-1.3, 1] },
              { t: "segment", from: [2.6, 2.2], to: [1.8, 1] },
              { t: "segment", from: [2.6, 2.2], to: [3.5, 1] },
              { t: "segment", from: [-1.3, 0.2], to: [-1.9, -1.4] },
              { t: "segment", from: [-1.3, 0.2], to: [-0.7, -1.4] },
            ],
            caption: "Every branch ends at a prime.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Prime factor tree",
                statement:
                  "Multiply all the prime leaves: $72 = 2^3 \\times 3^2$.",
              },
            ],
            steps: [
              {
                reasoning: "The prime leaves are $2, 2, 2, 3, 3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$72 = 2^3 \\times 3^2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$72 = 2^3 \\times 3^2$",
            commonErrors: [
              "Leaving $8$ or $9$ as factors — they are not prime.",
            ],
          },
        },
        {
          id: "edm7-u1-factors-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table lists every factor pair of a number $N$. What is $N$?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Factor pairs",
                columns: ["Factor pair", "Product"],
                rows: [
                  ["$1 \\times 36$", "$36$"],
                  ["$2 \\times 18$", "$36$"],
                  ["$3 \\times 12$", "$36$"],
                  ["$4 \\times 9$", "$36$"],
                  ["$6 \\times 6$", "$36$"],
                ],
              },
            ],
            caption: "All factor pairs multiply to the same number.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "N", answer: 36 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Factor pair",
                statement: "Two factors that multiply to give the number.",
              },
            ],
            steps: [
              {
                reasoning: "Any pair works: e.g. $6 \\times 6 = 36$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$N = 36$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$36$",
            commonErrors: [
              "Reading the factors instead of the product column.",
            ],
          },
        },
      ],
    },
    {
      id: "edm7-u1-rounding",
      title: "Rounding, Estimation and BIDMAS",
      skill:
        "Round numbers to given places, estimate calculations and apply order of operations.",
      lesson: {
        sections: [
          {
            heading: "Rounding and estimation",
            body: "**Rounding**: look at the digit after the target place — 5 or more rounds up, less stays. $347$ to nearest 10 = $350$ (7 ≥ 5); to nearest 100 = $300$ (4 < 5). **Estimation** rounds first, then calculates — useful for checking answers.\n\n**Upper/lower bounds**: rounding gives a range — $3.4$ rounded to 1 d.p. could be $3.35$ to $3.45$. Useful in real measurements where exact values are unknown.",
            figure: {
              kind: "geometry",
              view: { x: [338, 352], y: [-1.5, 3] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "line",
                  through: [
                    [339, 0],
                    [351, 0],
                  ],
                },
                {
                  t: "point",
                  at: [340, 0],
                  label: "340",
                  labelOffset: [0, -0.8],
                },
                {
                  t: "point",
                  at: [345, 0],
                  label: "345",
                  labelOffset: [0, -0.8],
                },
                {
                  t: "point",
                  at: [347, 0],
                  label: "347",
                  labelOffset: [0, -0.8],
                },
                {
                  t: "point",
                  at: [350, 0],
                  label: "350",
                  labelOffset: [0, -0.8],
                },
                {
                  t: "segment",
                  from: [345, -0.6],
                  to: [345, 0.6],
                  dashed: true,
                },
                {
                  t: "label",
                  at: [345, 1.3],
                  text: "midpoint",
                  anchor: "middle",
                },
              ],
              caption:
                "$347$ is past the midpoint $345$, so it rounds up to $350$.",
            },
          },
          {
            heading: "BIDMAS",
            body: "**Order of operations**: **B**rackets, **I**ndices (powers), **D**ivision and **M**ultiplication (left to right), **A**ddition and **S**ubtraction (left to right).\n\n$3 + 4 \\times 2 = 3 + 8 = 11$ (not 14!). Brackets override: $(3 + 4) \\times 2 = 14$. Indices before ×/÷: $2 + 3^2 = 2 + 9 = 11$. When unsure, evaluate step by step showing each stage.",
            figure: {
              kind: "process",
              layout: "column",
              stages: [
                {
                  title: "Brackets",
                  detail: "$(\\ldots)$ first",
                  icon: "calculator",
                },
                {
                  title: "Indices",
                  detail: "Powers and roots",
                  icon: "calculator",
                },
                {
                  title: "Division & Multiplication",
                  detail: "Left to right",
                  icon: "calculator",
                },
                {
                  title: "Addition & Subtraction",
                  detail: "Left to right",
                  icon: "calculator",
                },
              ],
              caption: "BIDMAS — the order of operations.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "BIDMAS",
            statement:
              "Brackets → Indices → Division/Multiplication → Addition/Subtraction.",
          },
          {
            name: "Rounding rule",
            statement: "Digit ≥ 5 rounds up, < 5 stays.",
          },
        ],
        workedExample: {
          problem: "Evaluate $20 - 3 \\times (4 + 1)$.",
          solution: "Brackets first: $20 - 3 \\times 5 = 20 - 15 = 5$.",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Operation", "Working"],
                rows: [
                  ["1", "Brackets", "$(4 + 1) = 5$"],
                  ["2", "Multiplication", "$3 \\times 5 = 15$"],
                  ["3", "Subtraction", "$20 - 15 = 5$"],
                ],
                strongRows: [2],
              },
            ],
            caption:
              "BIDMAS order: brackets before multiplication before subtraction.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u1-rounding-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Round 467 to the nearest 10.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 470 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Rounding",
                statement: "Look at ones digit: 7 ≥ 5 → round tens up.",
              },
            ],
            steps: [
              {
                reasoning: "7 ≥ 5 so $460 \\to 470$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$470$",
            commonErrors: ["Answering 460 — ignoring rounding rule."],
          },
        },
        {
          id: "edm7-u1-rounding-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Evaluate $15 - 2 \\times 4$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "BIDMAS",
                statement: "Multiplication before subtraction.",
              },
            ],
            steps: [
              {
                reasoning: "$2 \\times 4 = 8$ first.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$15 - 8$.", marks: 1, markCode: "M" },
              { reasoning: "$= 7$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$7$",
            commonErrors: ["Answering 52 — doing $15 - 2$ first."],
          },
        },
        {
          id: "edm7-u1-rounding-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate $3 + 4 \\times (10 - 6) \\div 2$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 11 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "BIDMAS multi-step",
                statement: "Brackets → division → multiplication → addition.",
              },
            ],
            steps: [
              {
                reasoning: "$(10 - 6) = 4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$4 \\div 2 = 2$ then $4 \\times 2 = 8$ (or $4 \\times 4 \\div 2 = 8$).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$3 + 8$.", marks: 1, markCode: "M" },
              { reasoning: "$= 11$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$11$",
            commonErrors: ["Wrong order — adding before multiplying."],
          },
        },
        {
          id: "edm7-u1-rounding-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Estimate $48.7 \\times 5.2$ by rounding each number to 1 significant figure.",
          parts: [
            {
              label: "a",
              prompt: "Round each number to 1 significant figure.",
              marks: 2,
            },
            { label: "b", prompt: "Calculate the estimate.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why estimation is useful.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Estimation",
                statement:
                  "Round first, then calculate — checks reasonableness of exact answers.",
              },
            ],
            steps: [
              {
                reasoning: "$48.7 \\to 50$, $5.2 \\to 5$.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Both rounded correctly to 1 s.f.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "$50 \\times 5 = 250$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Correct multiplication.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Estimate stated clearly.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Checks if exact answer is reasonable.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Quick mental check without calculator.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Catches gross errors.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer:
              "(a) $50 \\times 5$ (b) $250$ (c) sanity check on exact answers",
            commonErrors: ["Rounding to wrong s.f.", "No purpose explained."],
          },
        },
        {
          id: "edm7-u1-rounding-q5",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The number line shows where 467 lies between 460 and 470. What is 467 rounded to the nearest 10?",
          figure: {
            kind: "geometry",
            view: { x: [455, 475], y: [-1.5, 3] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [456, 0],
                  [474, 0],
                ],
              },
              {
                t: "point",
                at: [460, 0],
                label: "460",
                labelOffset: [0, -0.8],
              },
              {
                t: "point",
                at: [465, 0],
                label: "465",
                labelOffset: [0, -0.8],
              },
              {
                t: "point",
                at: [467, 0],
                label: "467",
                labelOffset: [0, -0.8],
              },
              {
                t: "point",
                at: [470, 0],
                label: "470",
                labelOffset: [0, -0.8],
              },
              { t: "segment", from: [465, -0.6], to: [465, 0.6], dashed: true },
              {
                t: "label",
                at: [465, 1.3],
                text: "midpoint",
                anchor: "middle",
              },
            ],
            caption: "$467$ is past the midpoint $465$, so it rounds up.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Rounded value", answer: 470 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Rounding to nearest 10",
                statement:
                  "The midpoint between 460 and 470 is 465; 467 is above it.",
              },
            ],
            steps: [
              {
                reasoning: "$467 > 465$, so it is closer to $470$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$467$ rounds to $470$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$470$",
            commonErrors: ["Answering 460 — not comparing with the midpoint."],
          },
        },
        {
          id: "edm7-u1-rounding-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the BIDMAS steps used to evaluate an expression. What is the final answer?",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Step", "Operation", "Working"],
                rows: [
                  ["1", "Brackets", "$(8 - 4) = 4$"],
                  ["2", "Multiplication", "$3 \\times 4 = 12$"],
                  ["3", "Addition", "$2 + 12 = ?$"],
                ],
              },
            ],
            caption: "The expression is $2 + 3 \\times (8 - 4)$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "BIDMAS",
                statement:
                  "Brackets first, then multiplication, then addition.",
              },
            ],
            steps: [
              {
                reasoning: "Follow the working column: $2 + 12$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$2 + 12 = 14$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14$",
            commonErrors: [
              "Adding before multiplying: $2 + 3 = 5$ then $5 \\times 4 = 20$.",
            ],
          },
        },
      ],
    },
  ],
};
