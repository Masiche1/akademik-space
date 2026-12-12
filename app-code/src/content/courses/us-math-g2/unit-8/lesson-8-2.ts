import type { Lesson } from "../../../types.ts";

export const lesson82: Lesson = {
  id: "m2-u8-lesson-8-2",
  code: "8-2",
  title: "Measurement Review",
  goal: "I CAN measure length, tell time and count money.",
  standards: ["2.MD.A.1", "2.MD.C.7", "2.MD.C.8"],
  vocabulary: [
    { term: "Length", definition: "How long." },
    { term: "Measure", definition: "Find size." },
    { term: "Inch", definition: "Unit of length." },
    { term: "Time", definition: "What time it is." },
    { term: "Hour", definition: "60 minutes." },
    { term: "Minute", definition: "60 seconds." },
    { term: "Money", definition: "Coins and bills." },
    { term: "Cent", definition: "Small money unit." },
  ],
  concepts: [
    {
      id: "m2-u8-review-measurement",
      title: "Measurement review",
      skill: "Combine length, time and money measurement.",
      lesson: {
        sections: [
          {
            heading: "All measurement",
            body: "We **measure** **length**, tell **time**, and count **money**.",
            figure: {
              kind: "labeled",
              view: { width: 360, height: 190 },
              shapes: [
                {
                  t: "rect",
                  x: 20,
                  y: 80,
                  w: 140,
                  h: 28,
                  fill: "url(#g-blue)",
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 30,
                  y1: 80,
                  x2: 30,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 44,
                  y1: 80,
                  x2: 44,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 58,
                  y1: 80,
                  x2: 58,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 72,
                  y1: 80,
                  x2: 72,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 86,
                  y1: 80,
                  x2: 86,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 100,
                  y1: 80,
                  x2: 100,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 114,
                  y1: 80,
                  x2: 114,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 128,
                  y1: 80,
                  x2: 128,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "line",
                  x1: 142,
                  y1: 80,
                  x2: 142,
                  y2: 92,
                  stroke: "#1e3a8a",
                },
                {
                  t: "circle",
                  cx: 240,
                  cy: 55,
                  r: 35,
                  fill: "url(#g-violet)",
                  stroke: "#4c1d95",
                },
                {
                  t: "line",
                  x1: 240,
                  y1: 55,
                  x2: 240,
                  y2: 30,
                  stroke: "#1e1b4b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 240,
                  y1: 55,
                  x2: 262,
                  y2: 70,
                  stroke: "#1e1b4b",
                  strokeWidth: 3,
                },
                {
                  t: "circle",
                  cx: 318,
                  cy: 130,
                  r: 18,
                  fill: "url(#g-amber)",
                  stroke: "#92400e",
                },
                {
                  t: "circle",
                  cx: 350,
                  cy: 136,
                  r: 18,
                  fill: "url(#g-amber)",
                  stroke: "#92400e",
                },
              ],
              labels: [
                { text: "length", at: [90, 125], anchor: "middle" },
                { text: "time", at: [240, 110], anchor: "middle" },
                { text: "money", at: [334, 175], anchor: "middle" },
              ],
              caption: "Measure length, tell time, count money.",
            },
          },
          {
            heading: "Put it together",
            body: "Use all measurement skills.",
          },
        ],
        keyFormulas: [
          {
            name: "Measurement",
            statement: "Length + time + money = measurement mastery.",
          },
        ],
        workedExample: {
          problem: "Measure, tell time, count money.",
          solution: "All measurement skills demonstrated.",
          figure: {
            kind: "labeled",
            view: { width: 300, height: 220 },
            shapes: [
              {
                t: "circle",
                cx: 150,
                cy: 110,
                r: 80,
                fill: "url(#g-violet)",
                stroke: "#4c1d95",
              },
              {
                t: "line",
                x1: 150,
                y1: 110,
                x2: 150,
                y2: 55,
                stroke: "#1e1b4b",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 150,
                y1: 110,
                x2: 196,
                y2: 110,
                stroke: "#1e1b4b",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 70,
                y1: 110,
                x2: 85,
                y2: 110,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 235,
                y1: 110,
                x2: 220,
                y2: 110,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 150,
                y1: 30,
                x2: 150,
                y2: 45,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 150,
                y1: 175,
                x2: 150,
                y2: 190,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
            ],
            labels: [{ text: "3:00", at: [150, 215], anchor: "middle" }],
            caption: "The clock shows 3:00: minute hand up, hour hand right.",
          },
        },
      },
      questions: [
        {
          id: "m2-u8-review-measurement-q1",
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
                text: "length, time, money",
              },
              {
                id: "c",
                text: "only time",
              },
              {
                id: "d",
                text: "only money",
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
            finalAnswer: "All measurement skills.",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m2-u8-review-measurement-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Measure an object, tell time, count coins.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["measure", "All skills", "Length + time + money."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["measure", "All skills", "Length + time + money."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Measures length.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Tells time.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Counts money.",
                marks: 1,
                markCode: "A",
              },
            ],
            commonErrors: ["e.g., 7 in; 3:30; 60¢"],
          },
        },
        {
          id: "m2-u8-review-measurement-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A dime is worth...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1¢",
              },
              {
                id: "b",
                text: "5¢",
              },
              {
                id: "c",
                text: "10¢",
              },
              {
                id: "d",
                text: "25¢",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Dime = 10¢.",
              },
            ],
            steps: [
              {
                reasoning: "Dime = 10¢.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10¢",
            commonErrors: ["Picks wrong coin."],
          },
        },
        {
          id: "m2-u8-review-measurement-q4",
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
                text: "Unit of length.",
              },
              {
                id: "d",
                text: "What time it is.",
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
          id: "m2-u8-review-measurement-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Measure" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Unit of length.",
              },
              {
                id: "b",
                text: "What time it is.",
              },
              {
                id: "c",
                text: "60 minutes.",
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
          id: "m2-u8-review-measurement-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Inch" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What time it is.",
              },
              {
                id: "b",
                text: "Unit of length.",
              },
              {
                id: "c",
                text: "60 minutes.",
              },
              {
                id: "d",
                text: "60 seconds.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Inch" means Unit of length.',
              },
            ],
            steps: [
              {
                reasoning: '"Inch" means Unit of length.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Inch** = Unit of length.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-measurement-q7",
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
                text: "60 seconds.",
              },
              {
                id: "c",
                text: "Coins and bills.",
              },
              {
                id: "d",
                text: "What time it is.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Time" means What time it is.',
              },
            ],
            steps: [
              {
                reasoning: '"Time" means What time it is.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Time** = What time it is.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-measurement-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hour" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "60 seconds.",
              },
              {
                id: "b",
                text: "60 minutes.",
              },
              {
                id: "c",
                text: "Coins and bills.",
              },
              {
                id: "d",
                text: "Small money unit.",
              },
            ],
            correctChoiceId: "b",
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
          id: "m2-u8-review-measurement-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What time does the clock show?",
          figure: {
            kind: "labeled",
            view: { width: 240, height: 260 },
            shapes: [
              {
                t: "circle",
                cx: 120,
                cy: 120,
                r: 95,
                fill: "url(#g-violet)",
                stroke: "#4c1d95",
              },
              {
                t: "line",
                x1: 120,
                y1: 120,
                x2: 120,
                y2: 55,
                stroke: "#1e1b4b",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 120,
                y1: 120,
                x2: 55,
                y2: 120,
                stroke: "#1e1b4b",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 40,
                y1: 120,
                x2: 55,
                y2: 120,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 200,
                y1: 120,
                x2: 185,
                y2: 120,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 120,
                y1: 40,
                x2: 120,
                y2: 55,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 120,
                y1: 195,
                x2: 120,
                y2: 210,
                stroke: "#4c1d95",
                strokeWidth: 2,
              },
            ],
            labels: [
              { text: "12", at: [120, 32], anchor: "middle" },
              { text: "3", at: [212, 124], anchor: "middle" },
              { text: "6", at: [120, 226], anchor: "middle" },
              { text: "9", at: [28, 124], anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "9:00" },
              { id: "b", text: "3:00" },
              { id: "c", text: "6:00" },
              { id: "d", text: "12:00" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Time",
                statement:
                  "The hour hand points to the hour; the minute hand at 12 means o'clock.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Minute hand points to 12 and hour hand points to 9, so the time is 9:00.",
                working: "Hour hand at 9, minute at 12 → 9:00",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 9:00",
            commonErrors: ["Reading the hour hand position backwards."],
          },
        },
      ],
    },
  ],
};
