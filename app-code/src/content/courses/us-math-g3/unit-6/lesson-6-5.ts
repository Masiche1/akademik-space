import type { Lesson } from "../../../types.ts";

export const lesson65: Lesson = {
  id: "m3-u6-lesson-6-5",
  code: "6-5",
  title: "Measurement Review",
  goal: "I CAN use all time and mass skills.",
  standards: ["3.MD.A.1", "3.MD.B.4"],
  vocabulary: [
    { term: "Time", definition: "Hour and minute." },
    { term: "Elapsed", definition: "Time that passes." },
    { term: "Mass", definition: "How much matter." },
    { term: "Gram", definition: "Small unit." },
    { term: "Kilogram", definition: "1000 g." },
    { term: "Clock", definition: "Shows time." },
    { term: "Scale", definition: "Measures mass." },
    { term: "Convert", definition: "Change units." },
  ],
  concepts: [
    {
      id: "m3-u6-measurement-review",
      title: "Measurement review",
      skill: "Combine time and mass skills.",
      lesson: {
        sections: [
          {
            heading: "All measurement skills",
            body: "Tell time to the **minute**, find **elapsed time**, measure **mass** in grams/kilograms, and **convert** between units.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Measurement facts",
                  columns: ["Fact", "Equivalent"],
                  rows: [
                    ["60 seconds", "1 minute"],
                    ["60 minutes", "1 hour"],
                    ["1000 grams", "1 kilogram"],
                    ["100 centimetres", "1 metre"],
                  ],
                },
              ],
              caption: "Know your conversions before solving problems.",
            },
          },
          {
            heading: "Put it together",
            body: "Use all measurement skills together.",
          },
        ],
        keyFormulas: [
          {
            name: "Measurement",
            statement: "Time + mass + convert = all skills.",
          },
        ],
        workedExample: {
          problem: "Tell time, find elapsed time, and convert mass.",
          solution: "All measurement skills = complete understanding.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Mixed measurement",
                columns: ["Quantity", "Convert to"],
                rows: [
                  ["2 kg", "2000 g"],
                  ["90 minutes", "1 hour 30 minutes"],
                  ["150 cm", "1 m 50 cm"],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "m3-u6-measurement-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Measurement skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only time",
              },
              {
                id: "b",
                text: "time, elapsed, mass, convert",
              },
              {
                id: "c",
                text: "only mass",
              },
              {
                id: "d",
                text: "only clocks",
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
          id: "m3-u6-measurement-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Tell the time on a clock, find elapsed time between two times, and convert 2 kg to grams.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["skill", "All measurement", "Time + elapsed + mass."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["skill", "All measurement", "Time + elapsed + mass."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all three.",
                marks: 1,
                markCode: "M1",
              },
            ],
            commonErrors: ["**e.g., '3:45; 1h30m; 2000 g'**"],
          },
        },
        {
          id: "m3-u6-measurement-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The long hand on a clock shows...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "hours",
              },
              {
                id: "b",
                text: "minutes",
              },
              {
                id: "c",
                text: "seconds",
              },
              {
                id: "d",
                text: "days",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Long hand = minutes.",
              },
            ],
            steps: [
              {
                reasoning: "Long hand = minutes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "minutes",
            commonErrors: ["Wrong hand."],
          },
        },
        {
          id: "m3-u6-measurement-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Time" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Time that passes.",
              },
              {
                id: "b",
                text: "Hour and minute.",
              },
              {
                id: "c",
                text: "How much matter.",
              },
              {
                id: "d",
                text: "Small unit.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Time" means Hour and minute.',
              },
            ],
            steps: [
              {
                reasoning: '"Time" means Hour and minute.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Time** = Hour and minute.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-measurement-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Elapsed" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How much matter.",
              },
              {
                id: "b",
                text: "Small unit.",
              },
              {
                id: "c",
                text: "1000 g.",
              },
              {
                id: "d",
                text: "Time that passes.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Elapsed" means Time that passes.',
              },
            ],
            steps: [
              {
                reasoning: '"Elapsed" means Time that passes.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Elapsed** = Time that passes.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-measurement-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mass" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Small unit.",
              },
              {
                id: "b",
                text: "How much matter.",
              },
              {
                id: "c",
                text: "1000 g.",
              },
              {
                id: "d",
                text: "Shows time.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mass" means How much matter.',
              },
            ],
            steps: [
              {
                reasoning: '"Mass" means How much matter.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mass** = How much matter.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-measurement-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Gram" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1000 g.",
              },
              {
                id: "b",
                text: "Shows time.",
              },
              {
                id: "c",
                text: "Measures mass.",
              },
              {
                id: "d",
                text: "Small unit.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Gram" means Small unit.',
              },
            ],
            steps: [
              {
                reasoning: '"Gram" means Small unit.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Gram** = Small unit.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-measurement-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Kilogram" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Shows time.",
              },
              {
                id: "b",
                text: "1000 g.",
              },
              {
                id: "c",
                text: "Measures mass.",
              },
              {
                id: "d",
                text: "Change units.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Kilogram" means 1000 g.',
              },
            ],
            steps: [
              {
                reasoning: '"Kilogram" means 1000 g.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Kilogram** = 1000 g.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-measurement-review-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What time does the clock show?",
          figure: {
            kind: "labeled",
            view: { width: 200, height: 215 },
            shapes: [
              {
                t: "circle",
                cx: 100,
                cy: 105,
                r: 82,
                fill: "#fef9c3",
                stroke: "#334155",
                strokeWidth: 3,
              },
              {
                t: "line",
                x1: 100,
                y1: 105,
                x2: 74.13170272056783,
                y2: 141.94375719743354,
                stroke: "#1e3a8a",
                strokeWidth: 6,
              },
              {
                t: "line",
                x1: 100,
                y1: 105,
                x2: 156.81126648825918,
                y2: 72.19999999999999,
                stroke: "#b91c1c",
                strokeWidth: 4,
              },
              { t: "circle", cx: 100, cy: 105, r: 6, fill: "#1e3a8a" },
              { t: "circle", cx: 100, cy: 31, r: 4, fill: "#334155" },
              { t: "circle", cx: 174, cy: 105, r: 4, fill: "#334155" },
              { t: "circle", cx: 100, cy: 179, r: 4, fill: "#334155" },
              { t: "circle", cx: 26, cy: 105, r: 4, fill: "#334155" },
            ],
            labels: [
              { text: "12", at: [100, 9], anchor: "middle" },
              { text: "3", at: [194, 109], anchor: "middle" },
              { text: "6", at: [100, 203], anchor: "middle" },
              { text: "9", at: [6, 109], anchor: "middle" },
            ],
            caption: "Read the hour hand first, then the minute hand.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7:10" },
              { id: "b", text: "8:10" },
              { id: "c", text: "7:02" },
              { id: "d", text: "6:10" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reading a clock",
                statement: "Hour hand past 7, minute hand on 2 → 7:10.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Minute hand on 2 means 10 minutes; hour hand past 7 → 7:10.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 7:10",
            commonErrors: ["Reading 2 as 2 minutes or the hour as 8."],
          },
        },
        {
          id: "m3-u6-measurement-review-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows a conversion. How many grams are in 6 kg?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Mass conversion",
                columns: ["Kilograms", "Grams"],
                rows: [
                  ["1 kg", "1000 g"],
                  ["4 kg", "4000 g"],
                  ["5 kg", "5000 g"],
                  ["6 kg", "?"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Grams", answer: 6000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metric conversion",
                statement: "1 kg = 1000 g — multiply by 1000.",
              },
            ],
            steps: [
              {
                reasoning: "$6 \\times 1000 = 6000$ g.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6000 g",
            commonErrors: ["Multiplying by 100 or reading the wrong row."],
          },
        },
      ],
    },
  ],
};
