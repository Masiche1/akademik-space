import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "cipm-u2-lesson-2-3",
  code: "2-3",
  title: "Stage 6 — Ratio, Algebra and Geometry",
  goal: "I CAN use simple ratio, write expressions and apply geometry rules.",
  standards: [
    "Cambridge Primary Mathematics 0096 Stage 6: number and geometry",
    "Cambridge Primary Mathematics 0096 framework substrands: 6Nf, 6Gg",
  ],
  stage: 6,
  vocabulary: [
    { term: "Ratio", definition: "A comparison of two quantities, e.g. 2:3." },
    {
      term: "Expression",
      definition:
        "A mathematical phrase with numbers and symbols, e.g. $3n + 2$.",
    },
    { term: "Perimeter", definition: "The distance around a shape." },
    {
      term: "Area",
      definition: "The space inside a shape, measured in square units.",
    },
    {
      term: "Symmetry",
      definition: "When a shape can be folded so both halves match.",
    },
  ],
  concepts: [
    {
      id: "cipm-u2-s6-ratio-algebra",
      title: "Ratio and simple algebra",
      skill: "Use simple ratios and write expressions at Stage 6 level.",
      lesson: {
        sections: [
          {
            heading: "Ratio",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Juice in ratio $2:3$",
                  columns: ["", "Orange", "Water", "Total"],
                  rows: [
                    ["Parts", "2", "3", "5 parts"],
                    ["If 1 part = 100 ml", "200 ml", "300 ml", "500 ml"],
                  ],
                },
              ],
            },
            body: "Ratio compares quantities. A juice made from 2 parts orange to 3 parts water has ratio $2:3$. To share in a ratio, add the parts, find one share, then multiply.",
          },
          {
            heading: "Algebra",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Expressions",
                  columns: ["Expression", "When $n = 3$", "Simplified"],
                  rows: [
                    ["$n + 5$", "$3 + 5 = 8$", "$n + 5$"],
                    ["$2n$", "$2 \\times 3 = 6$", "$2n$"],
                    ["$2n + 3n$", "$6 + 9 = 15$", "$5n$"],
                  ],
                },
              ],
            },
            body: "A letter stands for an unknown number. $n + 5$ means add 5 to $n$. If $n = 3$, then $n + 5 = 8$. Expressions can be simplified: $2n + 3n = 5n$.",
          },
        ],
        keyFormulas: [
          {
            name: "Ratio",
            statement: "$a:b$ compare parts; total parts $= a + b$",
          },
          { name: "Expressions", statement: "$2n + 3n = 5n$" },
        ],
        workedExample: {
          problem: "Share $\\$20$ in the ratio $1:3$.",
          solution:
            "Total parts $= 1 + 3 = 4$; one share $= 20 \\div 4 = 5$. Shares: $\\$5$ and $\\$15$.",
          figure: {
            kind: "labeled",
            view: { width: 360, height: 120 },
            shapes: [
              { t: "rect", x: 20, y: 35, w: 80, h: 50, rx: 6, fill: "#60a5fa" },
              {
                t: "rect",
                x: 110,
                y: 35,
                w: 230,
                h: 50,
                rx: 6,
                fill: "#34d399",
              },
            ],
            labels: [
              { text: "$\\$5$ (1 part)", at: [60, 62], anchor: "middle" },
              { text: "$\\$15$ (3 parts)", at: [225, 62], anchor: "middle" },
            ],
            caption: "$\\$20$ shared in ratio $1:3$.",
          },
        },
      },
      questions: [
        {
          id: "cipm-u2-s6-ra-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows $30$ shared in the ratio $2:3$. What is the larger share?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Share $30$ in ratio $2:3$",
                columns: ["Step", "Working"],
                rows: [
                  ["Total parts", "$2 + 3 = 5$"],
                  ["One share", "$30 \\div 5 = 6$"],
                  ["Smaller share", "$2 \\times 6 = 12$"],
                  ["Larger share", "$3 \\times 6 =$ ?"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Larger share", answer: 18 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sharing in a ratio",
                statement: "Total parts → one share → scale each part.",
              },
            ],
            steps: [
              {
                reasoning: "$3 \\times 6 = 18$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 18.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "18",
          },
        },
        {
          id: "cipm-u2-s6-ra-q18",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The table shows values of $n$ and the expression $2n + 1$. What is the missing value?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Values of $2n + 1$",
                columns: ["$n$", "$2n + 1$"],
                rows: [
                  ["1", "3"],
                  ["2", "5"],
                  ["4", "?"],
                ],
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "Value", answer: 9 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Replace $n$ with 4: $2 \\times 4 + 1$.",
              },
            ],
            steps: [
              {
                reasoning: "$2 \\times 4 + 1 = 9$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9",
          },
        },
        {
          id: "cipm-u2-s6-ra-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Simplify the ratio $4:8$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2:4" },
              { id: "b", text: "1:2" },
              { id: "c", text: "4:2" },
              { id: "d", text: "1:4" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simplifying ratio",
                statement: "Divide both parts by common factor.",
              },
            ],
            steps: [
              {
                reasoning: "$4:8$ divided by 4 gives $1:2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1:2",
          },
        },
        {
          id: "cipm-u2-s6-ra-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "If $n = 7$, what is the value of $n + 4$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 11 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Replace the letter with its value.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n = 7$: $7 + 4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$7 + 4 = 11$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "11",
          },
        },
        {
          id: "cipm-u2-s6-ra-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Simplify $3n + 2n + 5$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simplifying expressions",
                statement: "Add like terms.",
              },
            ],
            steps: [
              { reasoning: "$3n + 2n = 5n$.", marks: 1, markCode: "M" },
              {
                reasoning: "The $+5$ is a different term and stays.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$3n + 2n + 5 = 5n + 5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$5n + 5$",
          },
        },
        {
          id: "cipm-u2-s6-ra-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Red and blue marbles are in the ratio $2:5$. There are 35 marbles altogether. How many are blue?",
          response: { type: "numeric", parts: [{ label: "a", answer: 25 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ratio sharing",
                statement: "Find one share then scale.",
              },
            ],
            steps: [
              {
                reasoning: "Total parts $= 2 + 5 = 7$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One share $= 35 \\div 7 = 5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Blue is 5 parts: $5 \\times 5 = 25$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are 25 blue marbles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25",
          },
        },
        {
          id: "cipm-u2-s6-ra-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Simplify the ratio $6:9$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6:3" },
              { id: "b", text: "1:3" },
              { id: "c", text: "2:3" },
              { id: "d", text: "3:2" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simplifying ratio",
                statement: "Divide both parts by common factor.",
              },
            ],
            steps: [
              {
                reasoning: "$6:9$ divided by 3 gives $2:3$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2:3",
          },
        },
        {
          id: "cipm-u2-s6-ra-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "If $n = 5$, what is the value of $3n$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 15 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Replace the letter with its value.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n = 5$: $3 \\times 5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$3 \\times 5 = 15$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "15",
          },
        },
        {
          id: "cipm-u2-s6-ra-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the total number of parts in the ratio $2:3:5$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "15" },
              { id: "b", text: "8" },
              { id: "c", text: "6" },
              { id: "d", text: "10" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ratio",
                statement: "Total parts = sum of the parts.",
              },
            ],
            steps: [
              { reasoning: "$2 + 3 + 5 = 10$ parts.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "cipm-u2-s6-ra-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Simplify $4n + n$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simplifying expressions",
                statement: "Add like terms.",
              },
            ],
            steps: [
              { reasoning: "$4n + n = 5n$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: $5n$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$5n$",
          },
        },
        {
          id: "cipm-u2-s6-ra-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Share $\\$30$ in the ratio $1:2$. How much does the larger share get?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "\\$10" },
              { id: "b", text: "\\$20" },
              { id: "c", text: "\\$12" },
              { id: "d", text: "\\$15" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ratio sharing",
                statement: "Total parts = 3; one share = 10.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One share $= 30 \\div 3 = 10$; larger share $= 2 \\times 10 = \\$20$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\\$20",
          },
        },
        {
          id: "cipm-u2-s6-ra-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "If $n = 8$, find the value of $2n + 5$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 21 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Replace letters, then evaluate.",
              },
            ],
            steps: [
              {
                reasoning: "$2 \\times 8 + 5 = 16 + 5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 21.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "21",
          },
        },
        {
          id: "cipm-u2-s6-ra-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Simplify $7n - 3n + 2n$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simplifying expressions",
                statement: "Combine like terms.",
              },
            ],
            steps: [
              {
                reasoning: "$7n - 3n = 4n$; $4n + 2n = 6n$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $6n$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$6n$",
          },
        },
        {
          id: "cipm-u2-s6-ra-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Pens and pencils are in the ratio $3:7$. There are 40 items altogether. How many are pencils?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "28" },
              { id: "b", text: "12" },
              { id: "c", text: "30" },
              { id: "d", text: "10" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ratio sharing",
                statement: "Total parts = 10; one share = 4.",
              },
            ],
            steps: [
              {
                reasoning: "Pencils $= 7$ parts $= 7 \\times 4 = 28$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "28",
          },
        },
        {
          id: "cipm-u2-s6-ra-q13",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Simplify $5m + 2m - m$. (b) If $m = 4$, find the value of your answer to (a). (c) Share $\\$45$ in the ratio $2:3$ — what are the two shares? Show all working.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Algebra and ratio",
                statement: "Like terms; substitution; ratio sharing.",
              },
            ],
            steps: [
              { reasoning: "(a) $5m + 2m - m = 6m$.", marks: 1, markCode: "M" },
              { reasoning: "(b) $6 \\times 4 = 24$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "(c) Total parts $= 5$; one share $= 9$; shares $\\$18$ and $\\$27$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "All answers correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $6m$ (b) 24 (c) \\$18 and \\$27",
          },
        },
        {
          id: "cipm-u2-s6-ra-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an expression like $4x$, the letter $x$ stands for…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a multiplication sign" },
              { id: "b", text: "always the number 4" },
              { id: "c", text: "an unknown number" },
              { id: "d", text: "the answer to the problem" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variable",
                statement: "A letter stands for an unknown number.",
              },
            ],
            steps: [
              {
                reasoning: "Letters in algebra represent unknown numbers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "an unknown number",
          },
        },
        {
          id: "cipm-u2-s6-ra-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Juice is made by mixing concentrate and water in the ratio $1:4$. How much concentrate is needed for 500 ml of juice?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 100, unit: "ml" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ratio sharing",
                statement: "Total parts = 5; one share = 100 ml.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total parts $= 1 + 4 = 5$; one share $= 500 \\div 5 = 100$ ml.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Concentrate is 1 part = 100 ml.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100 ml",
          },
        },
        {
          id: "cipm-u2-s6-ra-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "(a) Simplify $8y - 3y + y$. (b) If $y = 6$, evaluate your answer to (a). (c) A class has boys and girls in the ratio $3:5$. There are 32 students. How many are girls? (d) Write an expression for '5 more than 4 times $n$'. Show all working.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Algebra and ratio",
                statement:
                  "Combine like terms; substitute; ratio sharing; write expressions.",
              },
            ],
            steps: [
              { reasoning: "(a) $8y - 3y + y = 6y$.", marks: 1, markCode: "M" },
              { reasoning: "(b) $6 \\times 6 = 36$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "(c) Total parts $= 8$; one share $= 4$; girls $= 5 \\times 4 = 20$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "(d) $4n + 5$.", marks: 1, markCode: "M" },
              {
                reasoning: "Working shown for each part.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "All parts correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) $6y$ (b) 36 (c) 20 (d) $4n + 5$",
          },
        },
      ],
    },
    {
      id: "cipm-u2-s6-geometry",
      title: "Perimeter, area and symmetry",
      skill: "Find perimeter and area and identify symmetry at Stage 6 level.",
      lesson: {
        sections: [
          {
            heading: "Perimeter",
            figure: {
              kind: "geometry",
              view: { x: [-1, 9], y: [-1, 6] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [8, 0],
                    [8, 5],
                    [0, 5],
                  ],
                },
                { t: "label", at: [4, -0.7], text: "8 cm", anchor: "middle" },
                { t: "label", at: [-0.9, 2.5], text: "5 cm", anchor: "middle" },
              ],
              caption: "$P = 2 \\times (8 + 5) = 26$ cm.",
            },
            body: "Perimeter is the distance around a shape. For a rectangle: $P = 2 \\times (\\text{length} + \\text{width})$. For a square with side $s$: $P = 4s$.",
          },
          {
            heading: "Area and symmetry",
            figure: {
              kind: "geometry",
              view: { x: [-0.5, 4.5], y: [-0.5, 3.5] },
              grid: true,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [4, 0],
                    [4, 3],
                    [0, 3],
                  ],
                },
                {
                  t: "label",
                  at: [2, -0.7],
                  text: "4 units",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-0.6, 1.5],
                  text: "3 units",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [2, 1.5],
                  text: "$A = 12$",
                  anchor: "middle",
                },
              ],
              caption: "Area counts the squares inside: $4 \\times 3 = 12$.",
            },
            body: "Area of a rectangle $= \\text{length} \\times \\text{width}$, measured in square units. A shape has line symmetry if a mirror line makes both halves match.",
          },
        ],
        keyFormulas: [
          { name: "Perimeter of rectangle", statement: "$P = 2(l + w)$" },
          { name: "Area of rectangle", statement: "$A = l \\times w$" },
          { name: "Square perimeter", statement: "$P = 4s$" },
        ],
        workedExample: {
          problem: "Find the area of a rectangle 8 cm by 5 cm.",
          solution: "$A = 8 \\times 5 = 40\\ \\text{cm}^2$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 9], y: [-1, 6] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [8, 0],
                  [8, 5],
                  [0, 5],
                ],
              },
              { t: "label", at: [4, -0.7], text: "8 cm", anchor: "middle" },
              { t: "label", at: [-0.9, 2.5], text: "5 cm", anchor: "middle" },
              {
                t: "label",
                at: [4, 2.5],
                text: "$A = 8 \\times 5$",
                anchor: "middle",
              },
            ],
            caption: "Area = length × width.",
          },
        },
      },
      questions: [
        {
          id: "cipm-u2-s6-geo-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The rectangle has length 6 cm and width 4 cm. What is its perimeter?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 7], y: [-1, 5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [6, 0],
                  [6, 4],
                  [0, 4],
                ],
              },
              { t: "label", at: [3, -0.7], text: "6 cm", anchor: "middle" },
              { t: "label", at: [-0.9, 2], text: "4 cm", anchor: "middle" },
            ],
            caption: "Add all four sides.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Perimeter", answer: 20 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rectangle perimeter",
                statement: "$P = 2 \\times (l + w)$.",
              },
            ],
            steps: [
              {
                reasoning: "$P = 2 \\times (6 + 4) = 20$ cm.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 20 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q18",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The triangle shown has one dashed mirror line. How many lines of symmetry does it have?",
          figure: {
            kind: "geometry",
            view: { x: [-3, 3], y: [-2.5, 2.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 2],
                  [-2, -1.4],
                  [2, -1.4],
                ],
              },
              { t: "segment", from: [0, 2], to: [0, -1.4], dashed: true },
            ],
            caption: "The dashed line folds the triangle onto itself.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0" },
              { id: "b", text: "1" },
              { id: "c", text: "2" },
              { id: "d", text: "3" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Line of symmetry",
                statement: "A mirror line making two matching halves.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only the vertical dashed line works — 1 line of symmetry.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "cipm-u2-s6-geo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the perimeter of a square with side 7 cm?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "14 cm" },
              { id: "b", text: "28 cm" },
              { id: "c", text: "21 cm" },
              { id: "d", text: "49 cm" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Square perimeter",
                statement: "$P = 4s$.",
              },
            ],
            steps: [
              { reasoning: "$4 \\times 7 = 28$ cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "28 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the area of a rectangle 9 cm by 4 cm.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 36, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rectangle area",
                statement: "$A = l \\times w$.",
              },
            ],
            steps: [
              { reasoning: "$9 \\times 4 = 36$.", marks: 1, markCode: "M" },
              {
                reasoning: "Area is $36\\ \\text{cm}^2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$36\\ \\text{cm}^2$",
          },
        },
        {
          id: "cipm-u2-s6-geo-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "A rectangle is 12 cm long and 5 cm wide. Find its perimeter.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 34, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rectangle perimeter",
                statement: "$P = 2(l + w)$.",
              },
            ],
            steps: [
              { reasoning: "$l + w = 12 + 5 = 17$.", marks: 1, markCode: "M" },
              { reasoning: "$2 \\times 17 = 34$.", marks: 1, markCode: "M" },
              { reasoning: "Perimeter is 34 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "34 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "A square tile has area $49\\ \\text{cm}^2$. What is the length of one side?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 7, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Square area",
                statement: "$A = s^2$; find side by factoring.",
              },
            ],
            steps: [
              {
                reasoning: "Area $= s \\times s = 49$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$7 \\times 7 = 49$, so $s = 7$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Side length is 7 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the perimeter of a square with side 5 cm?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "15 cm" },
              { id: "b", text: "10 cm" },
              { id: "c", text: "25 cm" },
              { id: "d", text: "20 cm" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Square perimeter",
                statement: "$P = 4s$.",
              },
            ],
            steps: [
              { reasoning: "$4 \\times 5 = 20$ cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the area of a rectangle 7 cm by 6 cm.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 42, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rectangle area",
                statement: "$A = l \\times w$.",
              },
            ],
            steps: [
              { reasoning: "$7 \\times 6 = 42$.", marks: 1, markCode: "M" },
              {
                reasoning: "Area is $42\\ \\text{cm}^2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$42\\ \\text{cm}^2$",
          },
        },
        {
          id: "cipm-u2-s6-geo-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The perimeter is the distance…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "inside a shape" },
              { id: "b", text: "all the way around a shape" },
              { id: "c", text: "across the middle of a shape" },
              { id: "d", text: "between two corners" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Perimeter",
                statement: "Distance around the outside.",
              },
            ],
            steps: [
              {
                reasoning: "Perimeter is the distance around a shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "all the way around a shape",
          },
        },
        {
          id: "cipm-u2-s6-geo-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A rectangle has length 11 cm and width 4 cm. Find its perimeter.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 30, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rectangle perimeter",
                statement: "$P = 2(l + w)$.",
              },
            ],
            steps: [
              {
                reasoning: "$2 \\times (11 + 4) = 2 \\times 15 = 30$ cm.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Perimeter is 30 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "30 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The area of a rectangle is measured in…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "cm²" },
              { id: "b", text: "cm³" },
              { id: "c", text: "g" },
              { id: "d", text: "cm" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Area units",
                statement: "Square units.",
              },
            ],
            steps: [
              {
                reasoning: "Area is measured in square units, e.g. cm².",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "cm²",
          },
        },
        {
          id: "cipm-u2-s6-geo-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "A rectangle is 15 cm long and 3 cm wide. Find (a) its perimeter and (b) its area. Show your working.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter and area",
                statement: "$P = 2(l+w)$; $A = l \\times w$.",
              },
            ],
            steps: [
              {
                reasoning: "(a) $P = 2 \\times (15 + 3) = 36$ cm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) $A = 15 \\times 3 = 45\\ \\text{cm}^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answers correct with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 36 cm (b) $45\\ \\text{cm}^2$",
          },
        },
        {
          id: "cipm-u2-s6-geo-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A rectangle has area $60\\ \\text{cm}^2$ and width 5 cm. What is its length?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 cm" },
              { id: "b", text: "55 cm" },
              { id: "c", text: "300 cm" },
              { id: "d", text: "12 cm" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rectangle area",
                statement: "$A = l \\times w$, so $l = A \\div w$.",
              },
            ],
            steps: [
              { reasoning: "$60 \\div 5 = 12$ cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "12 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A shape has line symmetry if…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "it has an even area" },
              { id: "b", text: "it is a square" },
              { id: "c", text: "a mirror line makes both halves match" },
              { id: "d", text: "it has four sides" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Line symmetry",
                statement: "Fold gives matching halves.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A mirror line divides the shape into two matching halves.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a mirror line makes both halves match",
          },
        },
        {
          id: "cipm-u2-s6-geo-q13",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Find the perimeter of a square with side 9 cm. (b) Find the area of a rectangle 8 cm by 6 cm. (c) A square has perimeter 24 cm — find its side length. Show all working.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter and area",
                statement: "$P = 4s$; $P = 2(l+w)$; $A = l \\times w$.",
              },
            ],
            steps: [
              {
                reasoning: "(a) $4 \\times 9 = 36$ cm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) $8 \\times 6 = 48\\ \\text{cm}^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(c) Side $= 24 \\div 4 = 6$ cm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answers correct with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 36 cm (b) $48\\ \\text{cm}^2$ (c) 6 cm",
          },
        },
        {
          id: "cipm-u2-s6-geo-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which has the greater perimeter: a square of side 4 cm or a rectangle 6 cm by 2 cm?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are equal" },
              { id: "b", text: "The square" },
              { id: "c", text: "Cannot tell" },
              { id: "d", text: "The rectangle" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter",
                statement: "Compute both and compare.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Square: $4 \\times 4 = 16$ cm; rectangle: $2(6+2) = 16$ cm — equal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "They are equal",
          },
        },
        {
          id: "cipm-u2-s6-geo-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the area of a square with side 12 cm.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 144, unit: "cm²" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Square area", statement: "$A = s^2$." },
            ],
            steps: [
              { reasoning: "$12 \\times 12 = 144$.", marks: 1, markCode: "M" },
              {
                reasoning: "Area is $144\\ \\text{cm}^2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$144\\ \\text{cm}^2$",
          },
        },
        {
          id: "cipm-u2-s6-geo-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "(a) A rectangle is 10 cm by 7 cm — find its perimeter and area. (b) A square has area $81\\ \\text{cm}^2$ — find its side length. (c) Two rectangles both have perimeter 20 cm: one is 6 cm by 4 cm, the other is 7 cm by 3 cm. Do they have the same area? Show all working.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter and area",
                statement: "$P = 2(l+w)$; $A = l \\times w$; $A = s^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) $P = 2(10+7) = 34$ cm; $A = 10 \\times 7 = 70\\ \\text{cm}^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) $9 \\times 9 = 81$, so side $= 9$ cm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) Areas: $6 \\times 4 = 24$ and $7 \\times 3 = 21$ — not the same.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Working shown for each part.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Units correct (cm for perimeter, cm² for area).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "All parts correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) 34 cm, $70\\ \\text{cm}^2$ (b) 9 cm (c) no, 24 vs 21",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cipm-u2-s6-ratio-notes",
      title: "Stage 6 ratio and algebra — revision notes",
      summary: "Simple ratios, expressions, perimeter, area and symmetry.",
      sections: [
        {
          heading: "Ratio",
          body: "Ratio compares parts. To share in ratio $a:b$, total parts $= a + b$; find one share, then scale.",
        },
        {
          heading: "Geometry",
          body: "Rectangle perimeter $= 2(l + w)$; area $= l \\times w$. Check units: perimeter in cm, area in cm².",
        },
      ],
    },
  ],
};
