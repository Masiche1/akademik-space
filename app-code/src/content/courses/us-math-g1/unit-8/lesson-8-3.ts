import type { Lesson } from "../../../types.ts";

export const lesson83: Lesson = {
  id: "m1-u8-lesson-8-3",
  code: "8-3",
  title: "Review: Measurement",
  goal: "I CAN measure length, tell time and work with data.",
  standards: ["1.MD.A.1", "1.MD.A.2", "1.MD.B.3", "1.MD.C.4"],
  vocabulary: [
    { term: "Length", definition: "How long." },
    { term: "Measure", definition: "Find size." },
    { term: "Time", definition: "What time." },
    { term: "Hour", definition: "60 min." },
    { term: "Half hour", definition: "30 min." },
    { term: "Data", definition: "Info." },
    { term: "Graph", definition: "Picture of data." },
    { term: "Compare", definition: "More/less." },
  ],
  concepts: [
    {
      id: "m1-u8-review-measurement",
      title: "Measurement review",
      skill: "Combine length, time and data skills.",
      lesson: {
        sections: [
          {
            heading: "All measurement",
            body: "We **measure** **length**, tell **time**, and work with **data** and **graphs**.",
          },
          {
            heading: "Put it together",
            body: "Use all measurement skills.",
          },
        ],
        keyFormulas: [
          {
            name: "Measurement",
            statement: "Length + time + data = measurement.",
          },
        ],
        workedExample: {
          problem: "Measure an object, tell time, compare graph data.",
          solution: "Length + time + graph = all measurement.",
          figure: {
            kind: "labeled",
            view: { width: 394, height: 156 },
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
              { text: "ribbon A", at: [98, 52], anchor: "end" },
              { text: "8", at: [360, 52], anchor: "start" },
              { text: "ribbon B", at: [98, 98], anchor: "end" },
              { text: "5", at: [270, 98], anchor: "start" },
            ],
            caption: "Ribbon lengths",
          },
        },
      },
      questions: [
        {
          id: "m1-u8-review-measurement-q1",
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
                text: "length, time, data",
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
          id: "m1-u8-review-measurement-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Measure an object with units, tell the time on a clock, and compare two graph categories.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["method", "All measurement", "Length + time + graph."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["method", "All measurement", "Length + time + graph."],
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
            commonErrors: ["**e.g., 'Pencil=6 in; time=3:30; graph: A>B'**"],
          },
        },
        {
          id: "m1-u8-review-measurement-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "If minute hand is at 6, what time is it (hour hand between 2 and 3)?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Time",
                answer: 2.5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Half past 2 = 2:30.",
              },
            ],
            steps: [
              {
                reasoning: "Half past 2 = 2:30.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(2.5)**",
            commonErrors: ["Reads wrong."],
          },
        },
        {
          id: "m1-u8-review-measurement-q4",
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
                text: "60 min.",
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
          id: "m1-u8-review-measurement-q5",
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
                text: "60 min.",
              },
              {
                id: "c",
                text: "30 min.",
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
          id: "m1-u8-review-measurement-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Time" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "60 min.",
              },
              {
                id: "b",
                text: "What time.",
              },
              {
                id: "c",
                text: "30 min.",
              },
              {
                id: "d",
                text: "Info.",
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
          id: "m1-u8-review-measurement-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hour" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "30 min.",
              },
              {
                id: "b",
                text: "Info.",
              },
              {
                id: "c",
                text: "Picture of data.",
              },
              {
                id: "d",
                text: "60 min.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hour" means 60 min.',
              },
            ],
            steps: [
              {
                reasoning: '"Hour" means 60 min.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hour** = 60 min.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u8-review-measurement-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Half hour" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Info.",
              },
              {
                id: "b",
                text: "30 min.",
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
                statement: '"Half hour" means 30 min.',
              },
            ],
            steps: [
              {
                reasoning: '"Half hour" means 30 min.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Half hour** = 30 min.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u8-review-measurement-q9",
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
                x2: 178,
                y2: 110,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 110,
                y1: 110,
                x2: 67.5015415044808,
                y2: 127.60343788879412,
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
                text: "8 o'clock",
              },
              {
                id: "b",
                text: "Quarter past 8",
              },
              {
                id: "c",
                text: "Half past 8",
              },
              {
                id: "d",
                text: "Quarter to 9",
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
                  "Minute hand on 3 = 15 minutes; hour hand just past 8 = quarter past 8.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Minute hand on 3 means 15 minutes. 15 minutes past 8 is quarter past 8.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Quarter past 8",
          },
        },
        {
          id: "m1-u8-review-measurement-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows two ribbons. How many units longer is ribbon A than ribbon B?",
          figure: {
            kind: "labeled",
            view: {
              width: 424,
              height: 156,
            },
            shapes: [
              {
                t: "rect",
                x: 110,
                y: 40,
                w: 270,
                h: 22,
                rx: 4,
                fill: "#4c9a5f",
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
                t: "line",
                x1: 350,
                y1: 40,
                x2: 350,
                y2: 62,
                stroke: "rgba(255,255,255,0.7)",
                strokeWidth: 1,
              },
              {
                t: "rect",
                x: 110,
                y: 86,
                w: 180,
                h: 22,
                rx: 4,
                fill: "#e07b39",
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
              {
                t: "line",
                x1: 260,
                y1: 86,
                x2: 260,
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
                text: "9",
                at: [390, 52],
                anchor: "start",
              },
              {
                text: "B",
                at: [98, 98],
                anchor: "end",
              },
              {
                text: "6",
                at: [300, 98],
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
                statement: "9 - 6 = 3, so ribbon A is 3 units longer.",
              },
            ],
            steps: [
              {
                reasoning: "Read the lengths: 9 and 6. 9 - 6 = 3.",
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
