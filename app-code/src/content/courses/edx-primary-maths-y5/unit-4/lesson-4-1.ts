import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "edpm5-u4-lesson-4-1",
  code: "4-1",
  title: "Algebra: Expressions and Equations",
  goal: "I CAN use algebra to solve problems.",
  standards: ["Year 5 Algebra"],
  vocabulary: [
    {
      term: "Expression",
      definition: "A mathematical phrase using numbers and letters.",
    },
    {
      term: "Equation",
      definition: "A statement that two expressions are equal.",
    },
    {
      term: "Variable",
      definition: "A letter standing for an unknown number.",
    },
    {
      term: "Inverse operation",
      definition: "An operation that undoes another.",
    },
  ],
  concepts: [
    {
      id: "edpm5-u4-expressions",
      title: "Writing and Simplifying Expressions",
      skill: "Write expressions from word problems and simplify them.",
      lesson: {
        sections: [
          {
            heading: "Expressions",
            body: "An expression like '3 more than a number' is n + 3; '4 times a number' is 4n; 'half of a number' is n/2. Expressions have no equals sign. You can evaluate them by substituting a value: 3n + 2 when n = 5 gives 17.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Words to algebra",
                  columns: ["Words", "Expression"],
                  rows: [
                    ["3 more than n", "$n + 3$"],
                    ["4 times n", "$4n$"],
                    ["half of n", "$\\frac{n}{2}$"],
                    ["5 less than n", "$n - 5$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Simplifying",
            body: "Combine like terms: 2n + 3n = 5n; 7n - 2n = 5n. You cannot combine unlike terms: 2n + 3 stays as 2n + 3. Factorising reverses expanding: 4n + 8 = 4(n + 2).",
          },
        ],
        keyFormulas: [
          {
            name: "Like terms",
            statement: "2n + 3n = 5n; unlike terms cannot combine",
          },
        ],
        workedExample: {
          problem: "Simplify 5n + 3n - 2n",
          solution: "5n + 3n = 8n; 8n - 2n = 6n.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Combining like terms",
                columns: ["Step", "Working", "Result"],
                rows: [
                  ["Start", "$5n + 3n - 2n$", ""],
                  ["Add n terms", "$5n + 3n$", "$8n - 2n$"],
                  ["Subtract", "$8n - 2n$", "$6n$"],
                ],
                strongRows: [2],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "edpm5-u4-ex-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Write an expression for '7 more than a number n'.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7n" },
              { id: "b", text: "n + 7" },
              { id: "c", text: "n - 7" },
              { id: "d", text: "7 ÷ n" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Algebra",
                statement: "More than = add.",
              },
            ],
            steps: [
              { reasoning: "7 more than n = n + 7.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** n + 7",
            commonErrors: ["Wrong operation."],
          },
        },
        {
          id: "edpm5-u4-ex-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Evaluate 4n + 1 when n = 6.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "25" },
              { id: "b", text: "24" },
              { id: "c", text: "21" },
              { id: "d", text: "30" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Substitution",
                statement: "4(6)+1 = 25.",
              },
            ],
            steps: [
              {
                reasoning: "4 × 6 = 24; 24 + 1 = 25.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 25",
            commonErrors: ["Wrong substitution."],
          },
        },
        {
          id: "edpm5-u4-ex-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Simplify: 6n + 2n - n",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "skill", name: "Like terms", statement: "6n+2n-n = 7n." },
            ],
            steps: [
              { reasoning: "6n + 2n = 8n.", marks: 1, markCode: "M" },
              { reasoning: "8n - n = 7n.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 7n.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7n",
            commonErrors: ["Wrong combining."],
          },
        },
        {
          id: "edpm5-u4-ex-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Factorise: 12n + 18",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "skill", name: "Factorising", statement: "6(2n + 3)." },
            ],
            steps: [
              {
                reasoning: "Find HCF of 12 and 18 = 6.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "12n ÷ 6 = 2n; 18 ÷ 6 = 3.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 6(2n + 3).", marks: 2, markCode: "A" },
            ],
            finalAnswer: "6(2n + 3)",
            commonErrors: ["Wrong factor."],
          },
        },
        {
          id: "edpm5-u4-ex-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows values of the expression $3n + 2$ for different values of $n$. What is the value of the expression when $n = 6$?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Values of 3n + 2",
                columns: ["n", "1", "2", "3", "4"],
                rows: [["3n + 2", "5", "8", "11", "14"]],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 20, tolerance: 0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Substitution",
                statement: "Pattern increases by 3; $3 \\times 6 + 2 = 20$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The expression adds 3 each time n increases by 1, so for n = 6: 14 + 3 + 3 = 20 (or 3 × 6 + 2).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$3 \\times 6 + 2 = 20$.",
                working: "3 × 6 + 2 = 20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20",
            commonErrors: [
              "Answering 18 (3 × 6, forgetting +2) or 23 (adding 3 nine times).",
            ],
          },
        },
      ],
    },
    {
      id: "edpm5-u4-equations",
      title: "Solving Equations",
      skill: "Solve one-step and two-step equations.",
      lesson: {
        sections: [
          {
            heading: "One-step equations",
            body: "Solve x + 7 = 15 by subtracting 7: x = 8. Solve 3x = 21 by dividing by 3: x = 7. Always use the inverse operation and do the same to both sides. Check by substituting back.",
          },
          {
            heading: "Two-step equations",
            body: "Solve 2x + 5 = 17: first subtract 5 → 2x = 12; then divide by 2 → x = 6. Work in reverse order of operations. For 4x - 3 = 13: add 3 → 4x = 16; divide by 4 → x = 4.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Solving 2x + 5 = 17",
                  columns: ["Step", "Operation", "Equation"],
                  rows: [
                    ["Start", "", "$2x + 5 = 17$"],
                    ["1", "Subtract 5", "$2x = 12$"],
                    ["2", "Divide by 2", "$x = 6$"],
                    ["Check", "Substitute", "$2(6) + 5 = 17$ ✓"],
                  ],
                  strongRows: [2],
                },
              ],
              caption:
                "Undo operations in reverse order: addition/subtraction first, then multiplication/division.",
            },
          },
        ],
        keyFormulas: [
          { name: "Inverse order", statement: "Undo +/− first, then ×/÷" },
        ],
        workedExample: {
          problem: "Solve 5x - 8 = 22",
          solution: "5x = 30; x = 6.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Solving 5x - 8 = 22",
                columns: ["Step", "Operation", "Result"],
                rows: [
                  ["1", "Add 8", "$5x = 30$"],
                  ["2", "Divide by 5", "$x = 6$"],
                  ["Check", "$5(6) - 8$", "$= 22$ ✓"],
                ],
                strongRows: [1],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "edpm5-u4-eq-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Solve: x + 15 = 28",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "13" },
              { id: "b", text: "43" },
              { id: "c", text: "12" },
              { id: "d", text: "11" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Equations",
                statement: "x = 28 - 15 = 13.",
              },
            ],
            steps: [{ reasoning: "28 - 15 = 13.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** 13",
            commonErrors: ["Wrong operation."],
          },
        },
        {
          id: "edpm5-u4-eq-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Solve: 7x = 56",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "8" },
              { id: "c", text: "9" },
              { id: "d", text: "49" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Equations",
                statement: "x = 56 ÷ 7 = 8.",
              },
            ],
            steps: [{ reasoning: "56 ÷ 7 = 8.", marks: 2, markCode: "B" }],
            finalAnswer: "**(b)** 8",
            commonErrors: ["Wrong division."],
          },
        },
        {
          id: "edpm5-u4-eq-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve: 3x + 4 = 25",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "skill", name: "Two-step", statement: "3x = 21; x = 7." },
            ],
            steps: [
              { reasoning: "3x = 25 - 4 = 21.", marks: 1, markCode: "M" },
              { reasoning: "x = 21 ÷ 3 = 7.", marks: 1, markCode: "M" },
              { reasoning: "x = 7.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "x = 7",
            commonErrors: ["Wrong order."],
          },
        },
        {
          id: "edpm5-u4-eq-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Solve: 2(x + 3) = 20",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Brackets",
                statement: "x + 3 = 10; x = 7.",
              },
            ],
            steps: [
              {
                reasoning: "Divide both sides by 2: x + 3 = 10.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "x = 10 - 3 = 7.", marks: 1, markCode: "M" },
              { reasoning: "Check: 2(7+3) = 20.", marks: 2, markCode: "A" },
            ],
            finalAnswer: "x = 7",
            commonErrors: ["Wrong expansion."],
          },
        },
        {
          id: "edpm5-u4-eq-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the steps for solving $4x - 3 = 13$, but the final answer is missing. What is $x$?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Solving 4x - 3 = 13",
                columns: ["Step", "Operation", "Equation"],
                rows: [
                  ["Start", "", "$4x - 3 = 13$"],
                  ["1", "Add 3", "$4x = 16$"],
                  ["2", "Divide by 4", "$x = ?$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 4, tolerance: 0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Two-step equations",
                statement: "$4x = 16 \\Rightarrow x = 16 \\div 4 = 4$.",
              },
            ],
            steps: [
              {
                reasoning: "Read the last equation from the table: $4x = 16$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$x = 16 \\div 4 = 4$.",
                working: "16 ÷ 4 = 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x = 4$",
            commonErrors: [
              "Dividing 13 by 4 instead of using the rearranged equation.",
            ],
          },
        },
      ],
    },
    {
      id: "edpm5-u4-ratio",
      title: "Ratio and Proportion",
      skill: "Use ratio to solve problems.",
      lesson: {
        sections: [
          {
            heading: "Ratio",
            body: "A ratio compares quantities: 'red to blue is 3:5' means 3 red for every 5 blue. Write as 3:5 or '3 parts red, 5 parts blue'. Total parts = 8. To find one part: divide total by total parts.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 20], y: [-1, 4] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "region",
                  points: [
                    [0, 1.5],
                    [6, 1.5],
                    [6, 2.5],
                    [0, 2.5],
                  ],
                  fill: "url(#g-rose)",
                },
                {
                  t: "region",
                  points: [
                    [8, 1.5],
                    [18, 1.5],
                    [18, 2.5],
                    [8, 2.5],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "segment", from: [2, 1.5], to: [2, 2.5] },
                { t: "segment", from: [4, 1.5], to: [4, 2.5] },
                { t: "segment", from: [10, 1.5], to: [10, 2.5] },
                { t: "segment", from: [12, 1.5], to: [12, 2.5] },
                { t: "segment", from: [14, 1.5], to: [14, 2.5] },
                { t: "segment", from: [16, 1.5], to: [16, 2.5] },
                { t: "label", at: [3, 1.1], text: "Red", offset: [0, 0] },
                { t: "label", at: [13, 1.1], text: "Blue", offset: [0, 0] },
                { t: "label", at: [3, 3.1], text: "3 parts", offset: [0, 0] },
                { t: "label", at: [13, 3.1], text: "5 parts", offset: [0, 0] },
                {
                  t: "label",
                  at: [9, 0.4],
                  text: "Red : Blue = $3 : 5$",
                  offset: [0, 0],
                },
              ],
              caption:
                "The bars are split into equal parts: red has 3 parts, blue has 5 parts.",
            },
          },
          {
            heading: "Sharing in ratio",
            body: "To share £40 in ratio 3:5: total parts = 8; one part = £5; red gets 3 × 5 = £15, blue gets 5 × 5 = £25. Always check the parts add back to the total.",
          },
        ],
        keyFormulas: [
          {
            name: "Ratio parts",
            statement: "One part = total ÷ (sum of parts)",
          },
        ],
        workedExample: {
          problem: "Share 60 sweets in ratio 2:3",
          solution: "Total parts = 5; one part = 12; shares are 24 and 36.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Sharing 60 sweets in 2:3",
                columns: ["Step", "Working", "Value"],
                rows: [
                  ["Total parts", "$2 + 3$", "5"],
                  ["One part", "$60 \\div 5$", "12"],
                  ["First share", "$2 \\times 12$", "24 sweets"],
                  ["Second share", "$3 \\times 12$", "36 sweets"],
                  ["Check", "$24 + 36$", "$= 60$ ✓"],
                ],
                strongRows: [2, 3],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "edpm5-u4-ra-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the ratio '2 red pens to 5 blue pens'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5:2" },
              { id: "b", text: "2:5" },
              { id: "c", text: "2+5" },
              { id: "d", text: "7:2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Ratio",
                statement: "First mentioned first.",
              },
            ],
            steps: [{ reasoning: "Red:blue = 2:5.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** 2:5",
            commonErrors: ["Reversed ratio."],
          },
        },
        {
          id: "edpm5-u4-ra-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Share £30 in the ratio 1:2. How much does the first person get?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "£10" },
              { id: "b", text: "£15" },
              { id: "c", text: "£20" },
              { id: "d", text: "£6" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ratio share",
                statement: "Parts=3; one=£10; first=£10.",
              },
            ],
            steps: [
              {
                reasoning: "One part = 30 ÷ 3 = £10.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** £10",
            commonErrors: ["Wrong parts."],
          },
        },
        {
          id: "edpm5-u4-ra-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Share 48 counters in the ratio 1:3. How many does the second person get?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ratio share",
                statement: "One part = 12; second = 3 × 12 = 36.",
              },
            ],
            steps: [
              {
                reasoning: "Total parts = 4; one part = 48 ÷ 4 = 12.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Second share = 3 × 12.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 36 counters.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "36",
            commonErrors: ["Wrong calculation."],
          },
        },
        {
          id: "edpm5-u4-ra-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A recipe uses flour and sugar in the ratio 5:2. If you use 350 g of flour, how much sugar do you need?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ratio scaling",
                statement: "350 ÷ 5 = 70; 70 × 2 = 140 g.",
              },
            ],
            steps: [
              {
                reasoning: "5 parts = 350 g, so 1 part = 70 g.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sugar = 2 parts = 140 g.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 140 g.", marks: 2, markCode: "A" },
            ],
            finalAnswer: "140 g",
            commonErrors: ["Wrong scaling."],
          },
        },
        {
          id: "edpm5-u4-ra-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The bar model shows 50 counters shared between Jo and Sam in the ratio 2 : 3. How many counters does Sam get?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 24], y: [-1, 8] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "region",
                points: [
                  [0, 5.4],
                  [8, 5.4],
                  [8, 6.2],
                  [0, 6.2],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "region",
                points: [
                  [10, 5.4],
                  [22, 5.4],
                  [22, 6.2],
                  [10, 6.2],
                ],
                fill: "url(#g-amber)",
              },
              { t: "segment", from: [4, 5.4], to: [4, 6.2] },
              { t: "segment", from: [14, 5.4], to: [14, 6.2] },
              { t: "segment", from: [18, 5.4], to: [18, 6.2] },
              { t: "label", at: [4, 6.8], text: "Jo $?$", offset: [0, 0] },
              { t: "label", at: [16, 6.8], text: "Sam $?$", offset: [0, 0] },
              {
                t: "label",
                at: [11, 4.8],
                text: "50 counters shared in the ratio $2 : 3$",
                offset: [0, 0],
              },
              { t: "label", at: [4, 0.9], text: "2 parts", offset: [0, 0] },
              { t: "label", at: [16, 0.9], text: "3 parts", offset: [0, 0] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Sam's counters", answer: 30, tolerance: 0 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ratio share",
                statement:
                  "Total parts $= 5$; one part $= 50 \\div 5 = 10$; Sam gets $3 \\times 10 = 30$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The figure shows Jo has 2 parts and Sam has 3 parts, so total parts = 5.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "One part $= 50 \\div 5 = 10$; Sam's share $= 3 \\times 10 = 30$ counters.",
                working: "50 ÷ 5 = 10; 3 × 10 = 30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 counters",
            commonErrors: [
              "Sharing equally (25 each) or using 2 parts for Sam.",
            ],
          },
        },
      ],
    },
    {
      id: "edpm5-u4-problems",
      title: "Problem Solving",
      skill: "Apply multi-step reasoning across Year 5 topics.",
      lesson: {
        sections: [
          {
            heading: "Multi-step problems",
            body: "Break problems into stages: identify what's asked, plan the steps, work through them, then check the answer is sensible. Watch for hidden steps: 'total cost' may need unit price × quantity plus delivery; 'remaining' means subtract.",
          },
          {
            heading: "Reasoning",
            body: "Explain your thinking with words like 'because', 'so', 'therefore'. Estimate first — if your exact answer is wildly different, recheck. Common traps: reading 'more than' as 'less than', mixing up units, forgetting to convert.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A box holds 24 eggs. 7 cartons are bought. 15 eggs are used. How many remain?",
          solution: "7 × 24 = 168. 168 - 15 = 153 remain.",
        },
      },
      questions: [
        {
          id: "edpm5-u4-pr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 15% of 200?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "15" },
              { id: "b", text: "20" },
              { id: "c", text: "30" },
              { id: "d", text: "25" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Percentages",
                statement: "10% = 20, 5% = 10, total 30.",
              },
            ],
            steps: [{ reasoning: "15% of 200 = 30.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** 30",
            commonErrors: ["Wrong percentage."],
          },
        },
        {
          id: "edpm5-u4-pr-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A train travels 60 km in 1 hour. How far in 3.5 hours?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "180 km" },
              { id: "b", text: "200 km" },
              { id: "c", text: "210 km" },
              { id: "d", text: "240 km" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Speed", statement: "60 × 3.5 = 210 km." },
            ],
            steps: [{ reasoning: "60 × 3.5 = 210.", marks: 2, markCode: "B" }],
            finalAnswer: "**(c)** 210 km",
            commonErrors: ["Wrong multiplication."],
          },
        },
        {
          id: "edpm5-u4-pr-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "A rectangle's length is twice its width. Its perimeter is 36 cm. Find the width.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Perimeter algebra",
                statement: "2(w + 2w) = 36; w = 6.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Let width = w; length = 2w. Perimeter = 2(w + 2w) = 6w.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "6w = 36 → w = 6.", marks: 1, markCode: "M" },
              { reasoning: "Width = 6 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 cm",
            commonErrors: ["Wrong equation."],
          },
        },
        {
          id: "edpm5-u4-pr-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A shopkeeper buys 50 kg of apples at £1.20/kg and sells them at £1.80/kg. What is the profit?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Profit",
                statement: "Revenue - cost = profit.",
              },
            ],
            steps: [
              { reasoning: "Cost: 50 × £1.20 = £60.", marks: 1, markCode: "M" },
              {
                reasoning: "Revenue: 50 × £1.80 = £90.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Profit: £90 - £60 = £30.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "£30",
            commonErrors: ["Wrong calculation."],
          },
        },
      ],
    },
    {
      id: "edpm5-u4-stats",
      title: "Statistics and Interpretation",
      skill: "Interpret and analyse data sets.",
      lesson: {
        sections: [
          {
            heading: "Interpreting data",
            body: "Read charts carefully: check the scale, key, and units first. Find totals, compare categories ('how many more?'), identify most/least, and spot trends over time. For line graphs, look at the steepest parts for fastest change.",
          },
          {
            heading: "Mean, range and mode",
            body: "Year 5 introduces the mean (average): add all values then divide by how many. Mode = most frequent; range = largest minus smallest. These help summarise data in one number.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Data: 4, 8, 6, 10, 2",
                  columns: ["Statistic", "Working", "Value"],
                  rows: [
                    ["Sum", "$4+8+6+10+2$", "30"],
                    ["Mean", "$30 \\div 5$", "6"],
                    ["Range", "$10 - 2$", "8"],
                    ["Mode", "no repeats", "none"],
                  ],
                  strongRows: [1],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          { name: "Mean", statement: "Sum of values ÷ number of values" },
          { name: "Range", statement: "Largest - smallest" },
        ],
        workedExample: {
          problem: "Find the mean of 4, 8, 6, 10, 2",
          solution: "Sum = 30; count = 5; mean = 6.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Mean of 4, 8, 6, 10, 2",
                columns: ["Step", "Working", "Result"],
                rows: [
                  ["Add all values", "$4+8+6+10+2$", "30"],
                  ["Count values", "", "5"],
                  ["Divide", "$30 \\div 5$", "6"],
                ],
                strongRows: [2],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "edpm5-u4-st-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the 'mode' of a data set tell you?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The average" },
              { id: "b", text: "The most frequent value" },
              { id: "c", text: "The largest value" },
              { id: "d", text: "The smallest value" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Mode", statement: "Most frequent." },
            ],
            steps: [
              {
                reasoning: "Mode = most common value.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Most frequent",
            commonErrors: ["Wrong definition."],
          },
        },
        {
          id: "edpm5-u4-st-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the range of: 3, 7, 5, 12, 9",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5" },
              { id: "b", text: "9" },
              { id: "c", text: "12" },
              { id: "d", text: "15" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Range", statement: "12 - 3 = 9." },
            ],
            steps: [
              {
                reasoning: "Largest = 12, smallest = 3; range = 9.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 9",
            commonErrors: ["Wrong values."],
          },
        },
        {
          id: "edpm5-u4-st-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the mean of: 6, 10, 8, 12, 4",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "skill", name: "Mean", statement: "Sum = 40; mean = 8." },
            ],
            steps: [
              { reasoning: "Sum = 6+10+8+12+4 = 40.", marks: 1, markCode: "M" },
              { reasoning: "Count = 5 values.", marks: 1, markCode: "M" },
              { reasoning: "Mean = 40 ÷ 5 = 8.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8",
            commonErrors: ["Wrong sum or count."],
          },
        },
        {
          id: "edpm5-u4-st-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A line graph shows temperature rising from 10°C to 16°C over 4 hours, then falling to 14°C. Describe the trend and find the range.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Data interpretation",
                statement: "Range = 16 - 10 = 6.",
              },
            ],
            steps: [
              {
                reasoning: "Trend: rises to 4h then falls.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Highest = 16°C, lowest = 10°C.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Range = 16 - 10 = 6°C.", marks: 2, markCode: "A" },
            ],
            finalAnswer: "Rises then falls; range 6°C",
            commonErrors: ["Wrong trend or range."],
          },
        },
        {
          id: "edpm5-u4-st-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows the temperature at six times during the day. What is the range of the temperatures recorded?",
          figure: {
            kind: "graph",
            x: [0, 5],
            y: [8, 18],
            series: [
              {
                kind: "points",
                points: [
                  [0, 10],
                  [1, 12],
                  [2, 14],
                  [3, 16],
                  [4, 14],
                  [5, 12],
                ],
              },
            ],
            points: [
              { at: [0, 10], label: "10" },
              { at: [3, 16], label: "16" },
              { at: [5, 12], label: "12" },
            ],
            caption: "Temperatures (°C) at six times of day, against time.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Range", answer: 6, tolerance: 0, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Range",
                statement:
                  "Highest = 16°C, lowest = 10°C; range $= 16 - 10 = 6$°C.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the graph, the highest point is 16°C and the lowest is 10°C.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range $= 16 - 10 = 6$°C.",
                working: "16 − 10 = 6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6°C",
            commonErrors: [
              "Finding the mean instead of the range, or subtracting wrong values.",
            ],
          },
        },
      ],
    },
  ],
};
