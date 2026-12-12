import type { Lesson } from "../../../types.ts";

export const lesson43: Lesson = {
  id: "m0-u4-lesson-4-3",
  code: "4-3",
  title: "Subtraction Word Problems",
  goal: "I CAN solve subtraction word problems within 10.",
  standards: ["K.OA.A.2", "K.OA.A.3"],
  vocabulary: [
    { term: "Word problem", definition: "A story problem with numbers." },
    { term: "Take away", definition: "Remove objects in a story." },
    { term: "Left", definition: "What remains." },
    { term: "Fewer", definition: "Less after taking away." },
    { term: "Equation", definition: "Write the math sentence." },
  ],
  concepts: [
    {
      id: "m0-u4-sub-word-problems",
      title: "Subtraction word problems",
      skill: "Solve subtraction stories within 10 and write the equation.",
      lesson: {
        sections: [
          {
            heading: "Read for 'take away'",
            body: "A **word problem** with words like 'take away', 'left', 'fewer', 'gone' signals **subtraction** — something is being removed.",
          },
          {
            heading: "Solve and write",
            body: "Start with the total, take away the amount, count what's **left**: '8 cookies, eat 3, 5 left' becomes 8 - 3 = 5.",
          },
        ],
        keyFormulas: [
          {
            name: "Subtraction problems",
            statement: "Find starting amount, take away, write a - b = left.",
          },
        ],
        workedExample: {
          problem: "There are 9 balloons. 4 pop. How many are left?",
          solution: "9 - 4 = **5 balloons left**.",
          figure: {
            kind: "labeled",
            view: { width: 234, height: 158 },
            shapes: [
              {
                t: "circle",
                cx: 50,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 86,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 122,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 158,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 194,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 68,
                cy: 94,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 104,
                cy: 94,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 140,
                cy: 94,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 176,
                cy: 94,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
            ],
            labels: [{ text: "balloons", at: [122, 142], anchor: "middle" }],
            caption: "9 balloons",
          },
        },
      },
      questions: [
        {
          id: "m0-u4-sub-word-problems-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "There are 9 balloons. 4 balloons leave. How many balloons are left?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Left",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Take away: 9 - 4 = 5.",
              },
            ],
            steps: [
              {
                reasoning: "Take away: 9 - 4 = 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Adds instead of subtracts."],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "There are 9 balloons. 4 balloons leave. How many balloons are left?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "5",
              },
              {
                id: "b",
                text: "6",
              },
              {
                id: "c",
                text: "3",
              },
              {
                id: "d",
                text: "8",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "9 - 4 = 5.",
              },
            ],
            steps: [
              {
                reasoning: "9 - 4 = 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**5**",
            commonErrors: ["Counts the ones that left as still there."],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "There are 7 pencils. 3 pencils leave. How many pencils are left?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Left",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Take away: 7 - 3 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "Take away: 7 - 3 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Adds instead of subtracts."],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "There are 7 pencils. 3 pencils leave. How many pencils are left?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4",
              },
              {
                id: "b",
                text: "5",
              },
              {
                id: "c",
                text: "2",
              },
              {
                id: "d",
                text: "7",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7 - 3 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "7 - 3 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**4**",
            commonErrors: ["Counts the ones that left as still there."],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Words like 'left' and 'take away' signal...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "addition",
              },
              {
                id: "b",
                text: "subtraction",
              },
              {
                id: "c",
                text: "comparison",
              },
              {
                id: "d",
                text: "nothing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "'Left'/'take away' = subtraction.",
              },
            ],
            steps: [
              {
                reasoning: "'Left'/'take away' = subtraction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**subtraction**",
            commonErrors: ["Thinks they signal addition."],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve: 'There are 6 apples. You eat 2. How many apples are left?' Write the equation.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "Subtraction problem", "6 - 2 = 4."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "Subtraction problem", "6 - 2 = 4."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Solves and writes 6 - 2 = 4.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            commonErrors: ["**6 - 2 = 4**"],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which equation matches '10 birds, 3 fly away'?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "10 + 3 = 13",
              },
              {
                id: "b",
                text: "10 - 3 = 7",
              },
              {
                id: "c",
                text: "3 - 10 = 7",
              },
              {
                id: "d",
                text: "10 - 3 = 13",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Birds leave = subtraction: 10 - 3 = 7.",
              },
            ],
            steps: [
              {
                reasoning: "Birds leave = subtraction: 10 - 3 = 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**10 - 3 = 7**",
            commonErrors: ["Uses addition or wrong answer."],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Word problem" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Remove objects in a story.",
              },
              {
                id: "b",
                text: "A story problem with numbers.",
              },
              {
                id: "c",
                text: "What remains.",
              },
              {
                id: "d",
                text: "Less after taking away.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Word problem" means A story problem with numbers.',
              },
            ],
            steps: [
              {
                reasoning: '"Word problem" means A story problem with numbers.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Word problem** = A story problem with numbers.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Take away" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What remains.",
              },
              {
                id: "b",
                text: "Less after taking away.",
              },
              {
                id: "c",
                text: "Write the math sentence.",
              },
              {
                id: "d",
                text: "Remove objects in a story.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Take away" means Remove objects in a story.',
              },
            ],
            steps: [
              {
                reasoning: '"Take away" means Remove objects in a story.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Take away** = Remove objects in a story.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Left" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Less after taking away.",
              },
              {
                id: "b",
                text: "What remains.",
              },
              {
                id: "c",
                text: "Write the math sentence.",
              },
              {
                id: "d",
                text: "A story problem with numbers.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Left" means What remains.',
              },
            ],
            steps: [
              {
                reasoning: '"Left" means What remains.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Left** = What remains.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u4-sub-word-problems-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "There are 8 cookies on the table. The picture shows the cookies that are left after some were eaten. How many cookies were eaten?",
          figure: {
            kind: "labeled",
            view: {
              width: 336,
              height: 174,
            },
            shapes: [
              {
                t: "rect",
                x: 40,
                y: 80,
                w: 90,
                h: 30,
                rx: 4,
                fill: "#e05252",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 130,
                y: 80,
                w: 150,
                h: 30,
                rx: 4,
                fill: "#4c9a5f",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 160,
                y1: 80,
                x2: 160,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 190,
                y1: 80,
                x2: 190,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 220,
                y1: 80,
                x2: 220,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 250,
                y1: 80,
                x2: 250,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
            ],
            labels: [
              {
                text: "eaten?",
                at: [85, 130],
                anchor: "middle",
              },
              {
                text: "left",
                at: [205, 130],
                anchor: "middle",
              },
              {
                text: "8",
                at: [296, 99],
                anchor: "start",
              },
            ],
            caption: "8 cookies in all",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Eaten",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "8 - 5 = 3 cookies were eaten.",
              },
            ],
            steps: [
              {
                reasoning: "The whole is 8 and 5 are left. 8 - 5 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
          },
        },
        {
          id: "m0-u4-sub-word-problems-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "There are 7 birds in a tree. 2 fly away. The picture shows the birds. How many birds are left?",
          figure: {
            kind: "labeled",
            view: {
              width: 306,
              height: 174,
            },
            shapes: [
              {
                t: "rect",
                x: 40,
                y: 80,
                w: 60,
                h: 30,
                rx: 4,
                fill: "#e07b39",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 70,
                y1: 80,
                x2: 70,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 100,
                y: 80,
                w: 150,
                h: 30,
                rx: 4,
                fill: "#4c9a5f",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 130,
                y1: 80,
                x2: 130,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 160,
                y1: 80,
                x2: 160,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 190,
                y1: 80,
                x2: 190,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 220,
                y1: 80,
                x2: 220,
                y2: 110,
                stroke: "rgba(255,255,255,0.75)",
                strokeWidth: 1.5,
              },
            ],
            labels: [
              {
                text: "flew away",
                at: [70, 130],
                anchor: "middle",
              },
              {
                text: "left",
                at: [175, 130],
                anchor: "middle",
              },
              {
                text: "7",
                at: [266, 99],
                anchor: "start",
              },
            ],
            caption: "7 birds in all",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Left",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7 - 2 = 5 birds left.",
              },
            ],
            steps: [
              {
                reasoning: "Start with 7 and take away 2. 7 - 2 = 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
          },
        },
      ],
    },
  ],
};
