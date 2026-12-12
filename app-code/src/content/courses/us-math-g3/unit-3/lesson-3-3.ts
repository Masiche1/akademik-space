import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "m3-u3-lesson-3-3",
  code: "3-3",
  title: "Division Strategies",
  goal: "I CAN use strategies to divide larger numbers.",
  standards: ["3.OA.A.2"],
  vocabulary: [
    { term: "Strategy", definition: "Way to solve." },
    { term: "Break apart", definition: "Split into easier parts." },
    {
      term: "Repeated subtraction",
      definition: "Subtract divisor repeatedly.",
    },
    { term: "Array", definition: "Rows and columns." },
    { term: "Think multiplication", definition: "Use inverse fact." },
    { term: "Partial quotient", definition: "Part of the answer." },
    { term: "Estimate", definition: "Close guess." },
    { term: "Check", definition: "Verify with multiplication." },
  ],
  concepts: [
    {
      id: "m3-u3-divide-strategies",
      title: "Division strategies",
      skill:
        "Use break-apart, repeated subtraction and multiplication facts for division.",
      lesson: {
        sections: [
          {
            heading: "Think multiplication",
            body: "The easiest strategy: what times the divisor equals the dividend? $84 \\div 7 = 12$ because $7 \\times 12 = 84$.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 10], y: [-5, 3.5] },
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 1],
                    [8, 1],
                    [8, 3],
                    [0, 3],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [0, -3],
                    [2, -3],
                    [2, -1],
                    [0, -1],
                  ],
                  fill: "url(#g-green)",
                },
                {
                  t: "label",
                  at: [4, 2],
                  text: "$80 \\div 8 = 10$",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [1, -2],
                  text: "$16 \\div 8 = 2$",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [4.5, 0],
                  text: "$96 = 80 + 16$",
                  anchor: "middle",
                },
              ],
              caption: "Break $96 \\div 8$ into $80 \\div 8$ and $16 \\div 8$.",
            },
          },
          {
            heading: "Break apart",
            body: "Break the dividend into easier parts: $96 \\div 8 = (80 \\div 8) + (16 \\div 8) = 10 + 2 = 12$.",
          },
        ],
        keyFormulas: [
          {
            name: "Think multiply",
            statement: "a \\div b = c when b x c = a.",
          },
          { name: "Break apart", statement: "Split dividend into parts." },
        ],
        workedExample: {
          problem: "Solve $96 \\div 8$ using break-apart.",
          solution: "$96 \\div 8 = (80 \\div 8) + (16 \\div 8) = 10 + 2 = 12$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 10], y: [-5, 3.5] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 1],
                  [8, 1],
                  [8, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, -3],
                  [2, -3],
                  [2, -1],
                  [0, -1],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "label",
                at: [4, 2],
                text: "$80 \\div 8 = 10$",
                anchor: "middle",
              },
              {
                t: "label",
                at: [1, -2],
                text: "$16 \\div 8 = 2$",
                anchor: "middle",
              },
              {
                t: "label",
                at: [4.5, 0],
                text: "$10 + 2 = 12$",
                anchor: "middle",
              },
            ],
            caption: "$96 \\div 8 = 10 + 2 = 12$.",
          },
        },
      },
      questions: [
        {
          id: "m3-u3-divide-strategies-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To solve $84 \\div 7$, think...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "84 - 7",
              },
              {
                id: "b",
                text: "what times 7 equals 84",
              },
              {
                id: "c",
                text: "84 + 7",
              },
              {
                id: "d",
                text: "7 x 84",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Think multiplication inverse.",
              },
            ],
            steps: [
              {
                reasoning: "Think multiplication inverse.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "times 7",
            commonErrors: ["Wrong strategy."],
          },
        },
        {
          id: "m3-u3-divide-strategies-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "$96 \\div 8$ using break-apart = ...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "80/8 + 16/8 = 12",
              },
              {
                id: "b",
                text: "96/8 = 12 only",
              },
              {
                id: "c",
                text: "90/8 + 6/8",
              },
              {
                id: "d",
                text: "8 x 96",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "80/8 + 16/8 = 10 + 2 = 12.",
              },
            ],
            steps: [
              {
                reasoning: "80/8 + 16/8 = 10 + 2 = 12.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "break apart",
            commonErrors: ["Wrong method."],
          },
        },
        {
          id: "m3-u3-divide-strategies-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $84 \\div 7$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 12,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "7 x 12 = 84.",
              },
            ],
            steps: [
              {
                reasoning: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
            commonErrors: ["Wrong quotient."],
          },
        },
        {
          id: "m3-u3-divide-strategies-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $91 \\div 7$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 13,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "7 x 13 = 91.",
              },
            ],
            steps: [
              {
                reasoning: "13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "13",
            commonErrors: ["Wrong quotient."],
          },
        },
        {
          id: "m3-u3-divide-strategies-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Solve $88 \\div 8$ using break-apart and check with multiplication.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Divide strategies",
                statement: "88/8 = 11.",
              },
            ],
            steps: [
              {
                reasoning: "Solves with break-apart.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Checks with multiplication.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**11 (8 x 11 = 88)**",
            commonErrors: ["Wrong answer.", "No check."],
          },
        },
        {
          id: "m3-u3-divide-strategies-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Strategy" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Split into easier parts.",
              },
              {
                id: "b",
                text: "Way to solve.",
              },
              {
                id: "c",
                text: "Subtract divisor repeatedly.",
              },
              {
                id: "d",
                text: "Rows and columns.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Strategy" means Way to solve.',
              },
            ],
            steps: [
              {
                reasoning: '"Strategy" means Way to solve.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Strategy** = Way to solve.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u3-divide-strategies-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Break apart" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Subtract divisor repeatedly.",
              },
              {
                id: "b",
                text: "Rows and columns.",
              },
              {
                id: "c",
                text: "Use inverse fact.",
              },
              {
                id: "d",
                text: "Split into easier parts.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Break apart" means Split into easier parts.',
              },
            ],
            steps: [
              {
                reasoning: '"Break apart" means Split into easier parts.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Break apart** = Split into easier parts.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u3-divide-strategies-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Repeated subtraction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Rows and columns.",
              },
              {
                id: "b",
                text: "Subtract divisor repeatedly.",
              },
              {
                id: "c",
                text: "Use inverse fact.",
              },
              {
                id: "d",
                text: "Part of the answer.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  '"Repeated subtraction" means Subtract divisor repeatedly.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Repeated subtraction" means Subtract divisor repeatedly.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Repeated subtraction** = Subtract divisor repeatedly.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u3-divide-strategies-qf1",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram splits $72 \\div 8$ into $40 \\div 8$ and $32 \\div 8$. What is $72 \\div 8$?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 10], y: [-5, 3.5] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 1],
                  [5, 1],
                  [5, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, -3],
                  [4, -3],
                  [4, -1],
                  [0, -1],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "label",
                at: [2.5, 2],
                text: "$40 \\div 8 = 5$",
                anchor: "middle",
              },
              {
                t: "label",
                at: [2, -2],
                text: "$32 \\div 8 = 4$",
                anchor: "middle",
              },
              {
                t: "label",
                at: [4.5, 0],
                text: "$72 = 40 + 32$",
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Break-apart strategy",
                statement:
                  "Split the dividend into friendly parts, divide each, then add.",
              },
            ],
            steps: [
              {
                reasoning: "$40 \\div 8 = 5$ and $32 \\div 8 = 4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$5 + 4 = 9$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "9",
            commonErrors: [
              "Dividing 72 by 8 directly but mis-adding, or splitting into parts that are not multiples of 8.",
            ],
          },
        },
        {
          id: "m3-u3-divide-strategies-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows $84 \\div 7$ broken apart. What is the final quotient?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Break-apart for $84 \\div 7$",
                columns: ["Step", "Calculation", "Value"],
                rows: [
                  ["Step 1", "$70 \\div 7$", "10"],
                  ["Step 2", "$14 \\div 7$", "2"],
                  ["Total", "$10 + 2$", "?"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Quotient", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Break-apart strategy",
                statement: "84 = 70 + 14; divide each part by 7 and add.",
              },
            ],
            steps: [
              {
                reasoning: "$10 + 2 = 12$, so $84 \\div 7 = 12$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "12",
            commonErrors: [
              "Stopping at $10 + 2$ without combining, or dividing 84 by 7 incorrectly.",
            ],
          },
        },
      ],
    },
  ],
};
