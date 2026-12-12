import type { Lesson } from "../../../types.ts";

export const lesson65: Lesson = {
  id: "m1-u6-lesson-6-5",
  code: "6-5",
  title: "Measurement Review",
  goal: "I CAN measure length, tell time, and work with data.",
  standards: ["1.MD.A.1", "1.MD.A.2", "1.MD.B.3", "1.MD.C.4"],
  vocabulary: [
    { term: "Length", definition: "How long." },
    { term: "Measure", definition: "Find size." },
    { term: "Time", definition: "What time." },
    { term: "Hour", definition: "60 minutes." },
    { term: "Half hour", definition: "30 minutes." },
    { term: "Data", definition: "Collected info." },
    { term: "Graph", definition: "Picture of data." },
    { term: "Compare", definition: "More/less." },
  ],
  concepts: [
    {
      id: "m1-u6-measurement-review",
      title: "Measurement review",
      skill: "Combine length, time and data skills.",
      lesson: {
        sections: [
          {
            heading: "All measurement skills",
            body: "We **measure** **length**, tell **time** (hour/half hour), and work with **data** and **graphs**.",
          },
          {
            heading: "Put it together",
            body: "Use all measurement skills to solve problems.",
          },
        ],
        keyFormulas: [
          {
            name: "Measurement",
            statement: "Length + time + data = measurement skills.",
          },
        ],
        workedExample: {
          problem:
            "Measure a pencil, tell the time on a clock, and compare two graph categories.",
          solution: "Pencil=6 inches; clock=3:30; graph: compare bars.",
          figure: {
            kind: "labeled",
            view: { width: 334, height: 156 },
            shapes: [
              {
                t: "rect",
                x: 110,
                y: 40,
                w: 180,
                h: 22,
                rx: 4,
                fill: "#e8b64c",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 140,
                y1: 40,
                x2: 140,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 170,
                y1: 40,
                x2: 170,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 200,
                y1: 40,
                x2: 200,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 230,
                y1: 40,
                x2: 230,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 260,
                y1: 40,
                x2: 260,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "rect",
                x: 110,
                y: 86,
                w: 120,
                h: 22,
                rx: 4,
                fill: "#d96a9b",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 140,
                y1: 86,
                x2: 140,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 170,
                y1: 86,
                x2: 170,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 200,
                y1: 86,
                x2: 200,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
            ],
            labels: [
              { text: "pencil", at: [98, 52], anchor: "end" },
              { text: "6", at: [300, 52], anchor: "start" },
              { text: "crayon", at: [98, 98], anchor: "end" },
              { text: "4", at: [240, 98], anchor: "start" },
            ],
            caption: "Measured in inches",
          },
        },
      },
      questions: [
        {
          id: "m1-u6-measurement-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Measurement skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only length",
              },
              {
                id: "b",
                text: "length, time, data/graphs",
              },
              {
                id: "c",
                text: "only time",
              },
              {
                id: "d",
                text: "only math",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All measurement skills.",
              },
            ],
            steps: [
              {
                reasoning: "All measurement skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all skills**",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m1-u6-measurement-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Measure an object, tell the time shown on a clock, and compare two categories in a graph.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  [
                    "method",
                    "All measurement",
                    "Length + time + graph comparison.",
                  ],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  [
                    "method",
                    "All measurement",
                    "Length + time + graph comparison.",
                  ],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all three.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: ["**e.g., 'Pencil=5 in; time=2:30; graph: A>B'**"],
          },
        },
        {
          id: "m1-u6-measurement-review-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "If it is 4:30, where does the minute hand point?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Position",
                answer: 6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Minute hand at 6 = half past.",
              },
            ],
            steps: [
              {
                reasoning: "Minute hand at 6 = half past.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(6)**",
            commonErrors: ["Points to 12."],
          },
        },
        {
          id: "m1-u6-measurement-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Length" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Find size.",
              },
              {
                id: "b",
                text: "How long.",
              },
              {
                id: "c",
                text: "What time.",
              },
              {
                id: "d",
                text: "60 minutes.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Length" means How long.',
              },
            ],
            steps: [
              {
                reasoning: '"Length" means How long.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Length** = How long.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u6-measurement-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Measure" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What time.",
              },
              {
                id: "b",
                text: "60 minutes.",
              },
              {
                id: "c",
                text: "30 minutes.",
              },
              {
                id: "d",
                text: "Find size.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Measure" means Find size.',
              },
            ],
            steps: [
              {
                reasoning: '"Measure" means Find size.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Measure** = Find size.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u6-measurement-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Time" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "60 minutes.",
              },
              {
                id: "b",
                text: "What time.",
              },
              {
                id: "c",
                text: "30 minutes.",
              },
              {
                id: "d",
                text: "Collected info.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Time" means What time.',
              },
            ],
            steps: [
              {
                reasoning: '"Time" means What time.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Time** = What time.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u6-measurement-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hour" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "30 minutes.",
              },
              {
                id: "b",
                text: "Collected info.",
              },
              {
                id: "c",
                text: "Picture of data.",
              },
              {
                id: "d",
                text: "60 minutes.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hour" means 60 minutes.',
              },
            ],
            steps: [
              {
                reasoning: '"Hour" means 60 minutes.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hour** = 60 minutes.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u6-measurement-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Half hour" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Collected info.",
              },
              {
                id: "b",
                text: "30 minutes.",
              },
              {
                id: "c",
                text: "Picture of data.",
              },
              {
                id: "d",
                text: "More/less.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Half hour" means 30 minutes.',
              },
            ],
            steps: [
              {
                reasoning: '"Half hour" means 30 minutes.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Half hour** = 30 minutes.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u6-measurement-review-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The clock shows a time. What time is it?",
          figure: {
            kind: "labeled",
            view: {
              width: 220,
              height: 220,
            },
            shapes: [
              {
                t: "circle",
                cx: 110,
                cy: 110,
                r: 88,
                fill: "#ffffff",
                stroke: "#334155",
                strokeWidth: 3,
              },
              {
                t: "circle",
                cx: 110,
                cy: 110,
                r: 5,
                fill: "#334155",
              },
              {
                t: "line",
                x1: 110,
                y1: 110,
                x2: 110.00000000000001,
                y2: 178,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 110,
                y1: 110,
                x2: 77.4730880654188,
                y2: 142.5269119345812,
                stroke: "#e05252",
                strokeWidth: 5,
              },
            ],
            labels: [
              {
                text: "12",
                at: [110, 40],
                anchor: "middle",
              },
              {
                text: "3",
                at: [182, 115],
                anchor: "middle",
              },
              {
                text: "6",
                at: [110, 184],
                anchor: "middle",
              },
              {
                text: "9",
                at: [38, 115],
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7 o'clock",
              },
              {
                id: "b",
                text: "Half past 7",
              },
              {
                id: "c",
                text: "Quarter past 7",
              },
              {
                id: "d",
                text: "Half past 8",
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
                  "Minute hand on 6 = 30 minutes; hour hand between 7 and 8 = half past 7.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Minute hand on 6 means half past. The hour is 7, so half past 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Half past 7",
          },
        },
        {
          id: "m1-u6-measurement-review-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows two ribbons. How many units longer is ribbon A than ribbon B?",
          figure: {
            kind: "labeled",
            view: {
              width: 394,
              height: 156,
            },
            shapes: [
              {
                t: "rect",
                x: 110,
                y: 40,
                w: 240,
                h: 22,
                rx: 4,
                fill: "#e05252",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 140,
                y1: 40,
                x2: 140,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 170,
                y1: 40,
                x2: 170,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 200,
                y1: 40,
                x2: 200,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 230,
                y1: 40,
                x2: 230,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 260,
                y1: 40,
                x2: 260,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 290,
                y1: 40,
                x2: 290,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 320,
                y1: 40,
                x2: 320,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "rect",
                x: 110,
                y: 86,
                w: 150,
                h: 22,
                rx: 4,
                fill: "#3e7cb1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 140,
                y1: 86,
                x2: 140,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 170,
                y1: 86,
                x2: 170,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 200,
                y1: 86,
                x2: 200,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 230,
                y1: 86,
                x2: 230,
                y2: 108,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "A",
                at: [98, 52],
                anchor: "end",
              },
              {
                text: "8",
                at: [360, 52],
                anchor: "start",
              },
              {
                text: "B",
                at: [98, 98],
                anchor: "end",
              },
              {
                text: "5",
                at: [270, 98],
                anchor: "start",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Longer by",
                answer: 3,
                unit: "units",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "8 - 5 = 3, so ribbon A is 3 units longer.",
              },
            ],
            steps: [
              {
                reasoning: "Read the lengths: 8 and 5. 8 - 5 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$ units",
          },
        },
      ],
    },
  ],
};
