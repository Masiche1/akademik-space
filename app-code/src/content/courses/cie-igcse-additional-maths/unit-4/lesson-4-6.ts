import type { Lesson } from "../../../types.ts";

export const lesson46: Lesson = {
  id: "ciam-u4-lesson-4-6",
  code: "4-6",
  title: "Sequences and Recurrence Relations",
  goal: "I CAN work with sequences defined by recurrence relations and iteration.",
  standards: ["0606: sequences"],
  vocabulary: [
    {
      term: "Sequence",
      definition: "Ordered list of numbers $u_1,u_2,u_3,\\ldots$",
    },
    {
      term: "Recurrence relation",
      definition: "Rule giving $u_{n+1}$ in terms of $u_n$ (and possibly $n$).",
    },
    {
      term: "Iteration",
      definition: "Repeatedly applying a rule to generate terms.",
    },
    {
      term: "Convergent sequence",
      definition: "Terms approach a fixed limit $L$.",
    },
  ],
  concepts: [
    {
      id: "ciam-u4-s6-recurrence",
      title: "Recurrence relations",
      skill:
        "Generate and analyse sequences defined recursively at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Reading the notation",
            body: "$u_{n+1}=2u_n+1$ with $u_1=3$ means: each term is twice the previous plus 1. Compute terms in order — you cannot jump ahead without computing intermediates. Iteration is just repeated substitution: $u_2=2(3)+1=7$, $u_3=15$, $u_4=31$, and so on. Always state the first term you use clearly.",
            figure: {
              kind: "geometry",
              view: {
                x: [-1, 10],
                y: [-1.5, 3],
              },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [-0.5, -0.8],
                    [2.5, -0.8],
                    [2.5, 0.8],
                    [-0.5, 0.8],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [7.5, -0.8],
                    [10.5, -0.8],
                    [10.5, 0.8],
                    [7.5, 0.8],
                  ],
                  fill: "url(#g-green)",
                },
                {
                  t: "segment",
                  from: [2.7, 0],
                  to: [7.3, 0],
                  arrow: true,
                },
                {
                  t: "label",
                  at: [1, 0],
                  text: "$u_n$",
                },
                {
                  t: "label",
                  at: [9, 0],
                  text: "$u_{n+1}$",
                },
                {
                  t: "label",
                  at: [5, 1.5],
                  text: "$u_{n+1}=u_n^2-1$",
                },
              ],
              caption:
                "Each term feeds back into the rule to produce the next.",
            },
          },
          {
            heading: "Recognising patterns",
            body: "After computing several terms, look for structure: constant difference suggests arithmetic, constant ratio suggests geometric, and the recurrence itself may hint at the closed form. For $u_{n+1}=u_n+4$ the sequence is arithmetic with $d=4$; for $u_{n+1}=3u_n$ it is geometric with $r=3$. Matching a recurrence to its closed form lets you find $u_{50}$ without iterating 49 times.",
          },
        ],
        keyFormulas: [
          { name: "Recurrence", statement: "$u_{n+1}=f(u_n)$, given $u_1$" },
        ],
        workedExample: {
          problem: "Given $u_1=2$ and $u_{n+1}=u_n^2-1$, find $u_4$.",
          solution:
            "$u_2=2^2-1=3$; $u_3=3^2-1=8$; $u_4=8^2-1=63$. Note terms grow very fast — squaring makes sequences explode quickly.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$u_1=2$,\\quad $u_{n+1}=u_n^2-1$",
                columns: ["$n$", "$u_n$"],
                rows: [
                  ["1", "2"],
                  ["2", "3"],
                  ["3", "8"],
                  ["4", "63"],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "ciam-u4-s6-re-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the first four terms of a sequence defined by $u_1=1$ and $u_{n+1}=2u_n+1$. Find $u_5$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Sequence terms",
                columns: ["$n$", "$u_n$"],
                rows: [
                  ["1", "1"],
                  ["2", "3"],
                  ["3", "7"],
                  ["4", "15"],
                ],
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "u₅", answer: 31 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iterate the rule",
                statement: "Apply $u_{n+1}=2u_n+1$ repeatedly.",
              },
            ],
            steps: [
              { reasoning: "$u_5=2(15)+1=31$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: $31$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "31",
            commonErrors: ["Adding 1 instead of doubling: $15+1=16$."],
          },
        },
        {
          id: "ciam-u4-s6-re-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Given $u_1=5$ and $u_{n+1}=u_n-3$, the first four terms are…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5, 2, 1, -2" },
              { id: "b", text: "5, 15, 45, 135" },
              { id: "c", text: "5, 8, 11, 14" },
              { id: "d", text: "5, 2, -1, -4" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Apply rule repeatedly.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=2$, $u_3=-1$, $u_4=-4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5, 2, -1, -4",
          },
        },
        {
          id: "ciam-u4-s6-re-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Given $u_{n+1}=2u_n+1$, $u_1=1$, find $u_3$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Step by step.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=2(1)+1=3$; $u_3=2(3)+1=7$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 7.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7",
          },
        },
        {
          id: "ciam-u4-s6-re-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "The sequence defined by $u_1=1$, $u_{n+1}=u_n+5$ is arithmetic. Find $u_{10}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Match to arithmetic",
                statement: "Use closed form.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Constant difference 5 → $a=1$, $d=5$. $u_{10}=1+9\\times5=46$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Verify: $u_2=6$, $u_3=11$, ..., $u_{10}=1+45=46$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "46",
          },
        },
        {
          id: "ciam-u4-s6-re-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "A sequence is defined by $u_{n+1}=\\frac{u_n}{2}+3$ with $u_1=8$. Find $u_4$ and describe what happens to the terms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration + behaviour",
                statement: "Compute and observe.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=4+3=7$; $u_3=3.5+3=6.5$; $u_4=3.25+3=6.25$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Terms: 8, 7, 6.5, 6.25 — decreasing but the decrease is shrinking.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Suggests convergence to a limit $L$ where $L=\\frac{L}{2}+3$ → $L=6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $u_4=6.25$, converging towards 6.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$u_4=6.25$, converges to 6",
          },
        },
        {
          id: "ciam-u4-s6-re-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Given $u_1=4$ and $u_{n+1}=u_n+6$, the first four terms are…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4,24,144,864" },
              { id: "b", text: "4,10,16,22" },
              { id: "c", text: "4,-2,-8,-14" },
              { id: "d", text: "4,6,8,10" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Apply rule.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=10$, $u_3=16$, $u_4=22$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4,10,16,22",
          },
        },
        {
          id: "ciam-u4-s6-re-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Given $u_1=2$ and $u_{n+1}=3u_n-1$, find $u_3$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 14 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Step by step.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=3(2)-1=5$; $u_3=3(5)-1=14$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 14.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "14",
          },
        },
        {
          id: "ciam-u4-s6-re-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Given $u_1=1$ and $u_{n+1}=2u_n+3$, find $u_4$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Compute terms.",
              },
            ],
            steps: [
              { reasoning: "$u_2=5$, $u_3=13$.", marks: 1, markCode: "M" },
              { reasoning: "$u_4=2(13)+3=29$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "29",
          },
        },
        {
          id: "ciam-u4-s6-re-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which recurrence defines an arithmetic sequence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$u_{n+1}=u_n^2$" },
              { id: "b", text: "$u_{n+1}=\\frac{u_n}{2}$" },
              { id: "c", text: "$u_{n+1}=u_n+5$" },
              { id: "d", text: "$u_{n+1}=2u_n$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Arithmetic",
                statement: "Constant difference.",
              },
            ],
            steps: [
              {
                reasoning: "Adding constant 5 each time.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$u_{n+1}=u_n+5$",
          },
        },
        {
          id: "ciam-u4-s6-re-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Given $u_1=10$ and $u_{n+1}=\\frac{u_n}{2}+1$, find $u_3$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Step by step.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=\\frac{10}{2}+1=6$; $u_3=\\frac62+1=4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u4-s6-re-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Given $u_1=4$ and $u_{n+1}=2u_n-5$, find the first four terms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Compute terms.",
              },
            ],
            steps: [
              { reasoning: "$u_2=3$, $u_3=1$.", marks: 1, markCode: "M" },
              { reasoning: "$u_4=2(1)-5=-3$.", marks: 1, markCode: "M" },
              { reasoning: "Terms: 4,3,1,-3.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4,3,1,-3",
          },
        },
        {
          id: "ciam-u4-s6-re-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For $u_1=1$ and $u_{n+1}=4-u_n$, the terms repeat as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1,3,1,3" },
              { id: "b", text: "1,3,5,7" },
              { id: "c", text: "1,4,16,64" },
              { id: "d", text: "1,5,9,13" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iteration",
                statement: "Observe cycle.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=3$, $u_3=1$, $u_4=3$ — period 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1,3,1,3",
          },
        },
        {
          id: "ciam-u4-s6-re-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Given $u_1=3$ and $u_{n+1}=u_n+4$, find $u_6$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 23 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Arithmetic",
                statement: "Use closed form.",
              },
            ],
            steps: [
              {
                reasoning: "Arithmetic with $d=4$; $u_6=3+5\\times4=23$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 23.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "23",
          },
        },
        {
          id: "ciam-u4-s6-re-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Given $u_1=5$ and $u_{n+1}=\\frac{u_n}{2}$, list the first five terms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "technique", name: "Iteration", statement: "Halving." },
            ],
            steps: [
              { reasoning: "$u_2=2.5$, $u_3=1.25$.", marks: 1, markCode: "M" },
              {
                reasoning: "$u_4=0.625$, $u_5=0.3125$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5,2.5,1.25,0.625,0.3125",
          },
        },
        {
          id: "ciam-u4-s6-re-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which recurrence defines a geometric sequence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$u_{n+1}=u_n-3$" },
              { id: "b", text: "$u_{n+1}=u_n+3$" },
              { id: "c", text: "$u_{n+1}=3-u_n$" },
              { id: "d", text: "$u_{n+1}=3u_n$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Geometric",
                statement: "Constant ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Multiplying by 3 each term.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$u_{n+1}=3u_n$",
          },
        },
        {
          id: "ciam-u4-s6-re-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Given $u_1=1$ and $u_{n+1}=u_n+7$, find $u_8$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 50 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Arithmetic",
                statement: "Use closed form.",
              },
            ],
            steps: [
              { reasoning: "$u_8=1+7\\times7=50$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 50.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "50",
          },
        },
        {
          id: "ciam-u4-s6-re-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Given $u_1=3$ and $u_{n+1}=u_n+4$, find a formula for $u_n$ and hence $u_{20}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Closed form",
                statement: "Arithmetic $a=3,d=4$.",
              },
            ],
            steps: [
              { reasoning: "$u_n=3+(n-1)4=4n-1$.", marks: 1, markCode: "M" },
              { reasoning: "$u_{20}=4(20)-1=79$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$u_n=4n-1$, $u_{20}=79$",
          },
        },
      ],
    },
    {
      id: "ciam-u4-s6-converge",
      title: "Convergence and limits",
      skill: "Identify convergent sequences and fixed points at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Fixed points",
            body: "A convergent sequence settles on a limit $L$ satisfying $L=f(L)$ — the fixed point of the recurrence. For $u_{n+1}=\\frac{u_n}{2}+3$, solve $L=\\frac{L}{2}+3$ to get $L=6$. Computing terms shows whether the sequence actually approaches it: if terms get closer each step, it converges; if they oscillate or diverge, the fixed point is unstable.",
            figure: {
              kind: "graph",
              x: [0, 7],
              y: [7.5, 10.5],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 10],
                    [2, 9],
                    [3, 8.5],
                    [4, 8.25],
                    [5, 8.125],
                    [6, 8.0625],
                  ],
                  label: "iterates",
                },
                {
                  kind: "fn",
                  fn: {
                    name: "linear",
                    a: 0,
                    b: 8,
                    c: 0,
                  },
                  label: "limit $8$",
                  dashed: true,
                },
              ],
              caption:
                "Iterates of $u_{n+1}=0.5u_n+4$ close in on the fixed point $8$.",
            },
          },
          {
            heading: "Convergence test",
            body: "Compute $u_2,u_3,u_4,\\ldots$ numerically. If the differences $|u_{n+1}-u_n|$ shrink towards zero and terms approach a value, the sequence converges. For $|r|<1$ geometric sequences converge to 0; for recurrences like $u_{n+1}=au_n+b$, convergence requires $|a|<1$ and the limit is $L=\\frac{b}{1-a}$.",
          },
        ],
        keyFormulas: [
          { name: "Fixed point", statement: "$L=f(L)$" },
          {
            name: "Linear recurrence limit",
            statement: "$L=\\frac{b}{1-a}$ for $u_{n+1}=au_n+b$, $|a|<1$",
          },
        ],
        workedExample: {
          problem: "Find the limit of $u_{n+1}=0.5u_n+4$, $u_1=10$.",
          solution:
            "$L=0.5L+4$ → $0.5L=4$ → $L=8$. Check: $u_2=9$, $u_3=8.5$, $u_4=8.25$ — approaching 8 ✓.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "$u_1=10$,\\quad $u_{n+1}=0.5u_n+4$",
                columns: ["$n$", "$u_n$"],
                rows: [
                  ["1", "10"],
                  ["2", "9"],
                  ["3", "8.5"],
                  ["4", "8.25"],
                  ["5", "8.125"],
                  ["6", "8.0625"],
                  ["7", "8.03125"],
                ],
                strongRows: [6],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "ciam-u4-s6-co-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph shows iterates of a recurrence relation approaching a dashed horizontal line. State the value the sequence is converging to.",
          figure: {
            kind: "graph",
            x: [0, 7],
            y: [7.5, 10.5],
            series: [
              {
                kind: "points",
                points: [
                  [1, 10],
                  [2, 9],
                  [3, 8.5],
                  [4, 8.25],
                  [5, 8.125],
                  [6, 8.0625],
                ],
                label: "iterates",
              },
              {
                kind: "fn",
                fn: {
                  name: "linear",
                  a: 0,
                  b: 8,
                  c: 0,
                },
                dashed: true,
              },
            ],
            caption: "The iterates level off at the dashed line.",
          },
          response: { type: "numeric", parts: [{ label: "limit", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Convergence",
                statement:
                  "A convergent recurrence approaches its fixed point $L$ where $L=f(L)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The iterates approach the dashed line at $y=8$, so the limit is $8$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "8",
            commonErrors: [
              "Reading the last plotted value $8.0625$ instead of the limit.",
            ],
          },
        },
        {
          id: "ciam-u4-s6-co-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A sequence converges when its terms…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Approach a fixed limit" },
              { id: "b", text: "Repeat exactly" },
              { id: "c", text: "Grow without bound" },
              { id: "d", text: "Become negative" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Convergence",
                statement: "Approaches limit.",
              },
            ],
            steps: [{ reasoning: "Definition.", marks: 1, markCode: "A" }],
            finalAnswer: "Approach a fixed limit",
          },
        },
        {
          id: "ciam-u4-s6-co-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the limit of $u_{n+1}=\\frac{u_n}{3}+2$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fixed point",
                statement: "Solve $L=f(L)$.",
              },
            ],
            steps: [
              {
                reasoning: "$L=\\frac{L}{3}+2$ → $\\frac{2L}{3}=2$ → $L=3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 3.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "ciam-u4-s6-co-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Does $u_{n+1}=1.2u_n-1$ converge? Explain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Convergence condition",
                statement: "$|a|<1$ required.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Here $a=1.2$, and $|1.2|>1$ → diverges (unless $u_1$ exactly at fixed point).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fixed point: $L=1.2L-1$ → $0.2L=1$ → $L=5$; only $u_1=5$ stays, anything else diverges.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Answer: no, diverges for almost all starting values.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "No — $|a|>1$",
          },
        },
        {
          id: "ciam-u4-s6-co-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Given $u_1=20$, $u_{n+1}=0.8u_n+4$, find $u_3$ and the limiting value.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iterate + limit",
                statement: "Both parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$u_2=0.8(20)+4=20$; $u_3=0.8(20)+4=20$ — stays at 20? Check: $u_2=16+4=20$ ✓ so all terms are 20.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Limit: $L=0.8L+4$ → $0.2L=4$ → $L=20$ — consistent since $u_1=20=L$ already.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $u_3=20$, limit 20.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Note: starting at the fixed point means constant sequence. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$u_3=20$, limit 20",
          },
        },
        {
          id: "ciam-u4-s6-co-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The limit $L$ of a recurrence $u_{n+1}=f(u_n)$ satisfies…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$L=f'(L)$" },
              { id: "b", text: "$L=f(L)$" },
              { id: "c", text: "$L=0$" },
              { id: "d", text: "$L=u_1$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fixed point",
                statement: "Solve $L=f(L)$.",
              },
            ],
            steps: [
              { reasoning: "Fixed-point equation.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$L=f(L)$",
          },
        },
        {
          id: "ciam-u4-s6-co-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the limit of $u_{n+1}=\\frac{u_n}{4}+6$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fixed point",
                statement: "Solve $L=f(L)$.",
              },
            ],
            steps: [
              {
                reasoning: "$L=\\frac{L}{4}+6$ → $\\frac{3L}{4}=6$ → $L=8$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 8.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8",
          },
        },
        {
          id: "ciam-u4-s6-co-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Does $u_{n+1}=0.5u_n+10$ converge? State its limit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "technique", name: "Convergence", statement: "$|a|<1$." },
            ],
            steps: [
              {
                reasoning: "$a=0.5$, $|a|<1$ → converges.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$L=0.5L+10$ → $0.5L=10$ → $L=20$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: yes, limit 20.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Yes, limit 20",
          },
        },
        {
          id: "ciam-u4-s6-co-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $u_{n+1}=au_n+b$, convergence requires…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$a=1$" },
              { id: "b", text: "$b=0$" },
              { id: "c", text: "$|a|>1$" },
              { id: "d", text: "$|a|<1$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convergence",
                statement: "Coefficient condition.",
              },
            ],
            steps: [{ reasoning: "Need $|a|<1$.", marks: 1, markCode: "A" }],
            finalAnswer: "$|a|<1$",
          },
        },
        {
          id: "ciam-u4-s6-co-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the limit of $u_{n+1}=0.75u_n+5$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 20 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fixed point",
                statement: "$L=b/(1-a)$.",
              },
            ],
            steps: [
              {
                reasoning: "$L=\\frac{5}{1-0.75}=\\frac{5}{0.25}=20$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 20.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20",
          },
        },
        {
          id: "ciam-u4-s6-co-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Given $u_1=8$ and $u_{n+1}=0.5u_n+2$, find $u_3$ and the limit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iterate + limit",
                statement: "Both parts.",
              },
            ],
            steps: [
              {
                reasoning: "$u_2=0.5(8)+2=6$; $u_3=0.5(6)+2=5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$L=0.5L+2$ → $0.5L=2$ → $L=4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Terms approach 4 from above. ✓",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $u_3=5$, limit 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$u_3=5$, limit 4",
          },
        },
        {
          id: "ciam-u4-s6-co-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The recurrence $u_{n+1}=2u_n+1$ …",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Always converges to 1" },
              { id: "b", text: "Is constant" },
              { id: "c", text: "Has period 2" },
              { id: "d", text: "Diverges for most starting values" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Convergence", statement: "$|a|>1$." },
            ],
            steps: [
              {
                reasoning:
                  "$a=2$; $|a|>1$ → diverges except at fixed point $-1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Diverges",
          },
        },
        {
          id: "ciam-u4-s6-co-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the limit of $u_{n+1}=\\frac{u_n}{5}-2$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -2.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fixed point",
                statement: "Solve $L=f(L)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$L=\\frac{L}{5}-2$ → $\\frac{4L}{5}=-2$ → $L=-2.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: -2.5.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-2.5",
          },
        },
        {
          id: "ciam-u4-s6-co-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why $u_{n+1}=1.5u_n-1$ does not converge for most starting values.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "technique", name: "Convergence", statement: "$|a|>1$." },
            ],
            steps: [
              {
                reasoning:
                  "$a=1.5$, $|a|>1$ → terms move away from fixed point unless exactly on it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fixed point $L=1.5L-1$ → $L=2$; only $u_1=2$ stays constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: diverges for $u_1\\neq2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Diverges for most $u_1$",
          },
        },
        {
          id: "ciam-u4-s6-co-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The sequence 1, 0.5, 0.25, 0.125,… …",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oscillates" },
              { id: "b", text: "Is arithmetic" },
              { id: "c", text: "Converges to 0" },
              { id: "d", text: "Diverges" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Geometric",
                statement: "$r=\\frac12<1$.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio $\\frac12$; terms tend to 0.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Converges to 0",
          },
        },
        {
          id: "ciam-u4-s6-co-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the limit of $u_{n+1}=0.2u_n+8$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 10 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fixed point",
                statement: "$L=b/(1-a)$.",
              },
            ],
            steps: [
              {
                reasoning: "$L=\\frac{8}{1-0.2}=\\frac{8}{0.8}=10$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 10.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "ciam-u4-s6-co-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Given $u_1=12$ and $u_{n+1}=\\frac{u_n}{3}+4$, find $u_4$ and the limit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Iterate + limit",
                statement: "Both parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$u_2=8$, $u_3=\\frac{20}{3}$, $u_4=\\frac{56}{9}\\approx6.22$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$L=\\frac{L}{3}+4$ → $\\frac{2L}{3}=4$ → $L=6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Terms decrease towards 6. ✓",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $u_4=\\frac{56}{9}$, limit 6.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$u_4=\\frac{56}{9}$, limit 6",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciam-u4-s6-seq-notes",
      title: "Sequences and convergence — notes",
      summary: "Recurrence relations and limits.",
      sections: [
        {
          heading: "Recurrence",
          body: "$u_{n+1}=f(u_n)$ — iterate to generate terms; match to arithmetic/geometric for closed forms.",
        },
        {
          heading: "Convergence",
          body: "Limit $L$ satisfies $L=f(L)$; linear recurrence $au_n+b$ converges iff $|a|<1$, limit $\\frac{b}{1-a}$.",
        },
      ],
    },
  ],
};
