import type { Lesson } from "../../../types.ts";

export const lesson14: Lesson = {
  id: "m3-u1-lesson-1-4",
  code: "1-4",
  title: "Estimating Sums and Differences",
  goal: "I CAN estimate sums and differences by rounding.",
  standards: ["3.NBT.A.2"],
  vocabulary: [
    { term: "Estimate", definition: "Close guess." },
    { term: "Round", definition: "Change to nearest value." },
    { term: "Sum", definition: "Answer to addition." },
    { term: "Difference", definition: "Answer to subtraction." },
    { term: "Reasonable", definition: "Makes sense." },
    { term: "About", definition: "Approximately." },
    { term: "Exact", definition: "Precise answer." },
    { term: "Check", definition: "Verify answer." },
  ],
  concepts: [
    {
      id: "m3-u1-estimate-sums",
      title: "Estimating sums and differences",
      skill: "Estimate answers by rounding numbers first.",
      lesson: {
        sections: [
          {
            heading: "Why estimate?",
            body: "Estimating gives a quick **about** answer. Round each number first, then add or subtract the rounded numbers.",
            figure: {
              kind: "labeled",
              view: { width: 340, height: 170 },
              shapes: [
                {
                  t: "rect",
                  x: 20,
                  y: 30,
                  w: 140,
                  h: 50,
                  rx: 8,
                  fill: "url(#g-blue)",
                  stroke: "#1e3a8a",
                },
                {
                  t: "rect",
                  x: 180,
                  y: 30,
                  w: 140,
                  h: 50,
                  rx: 8,
                  fill: "url(#g-blue)",
                  stroke: "#1e3a8a",
                },
                {
                  t: "rect",
                  x: 100,
                  y: 105,
                  w: 140,
                  h: 50,
                  rx: 8,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
              ],
              labels: [
                { text: "347 rounds to 350", at: [90, 58], anchor: "middle" },
                { text: "285 rounds to 300", at: [250, 58], anchor: "middle" },
                {
                  text: "350 + 300 = about 650",
                  at: [170, 133],
                  anchor: "middle",
                },
              ],
              caption: "Round each number, then add the rounded numbers.",
            },
          },
          {
            heading: "Example",
            body: "$347 + 285$: round to $350 + 300 = 650$. The **exact** answer is $632$, which is **reasonable** (close to estimate).",
            figure: {
              kind: "geometry",
              view: { x: [-1, 11], y: [-2, 4] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [0, 0], to: [10, 0] },
                {
                  t: "ticks",
                  on: [
                    [0, 0],
                    [5, 0],
                  ],
                  count: 1,
                },
                {
                  t: "ticks",
                  on: [
                    [5, 0],
                    [10, 0],
                  ],
                  count: 1,
                },
                { t: "point", at: [3.2, 0] },
                { t: "point", at: [5, 0] },
                { t: "label", at: [0, -1], text: "600", anchor: "middle" },
                { t: "label", at: [10, -1], text: "700", anchor: "middle" },
                {
                  t: "label",
                  at: [3.2, 1],
                  text: "632 exact",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [5, 1],
                  text: "650 estimate",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [5, 2.5],
                  text: "close = reasonable",
                  anchor: "middle",
                },
              ],
              caption: "The exact answer 632 is close to the estimate 650.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Estimate",
            statement: "Round each number, then add/subtract.",
          },
        ],
        workedExample: {
          problem: "Estimate $347 + 285$ by rounding to nearest hundred.",
          solution: "$350 + 300 = 650$ — the estimate is about 650.",
          figure: {
            kind: "labeled",
            view: { width: 340, height: 170 },
            shapes: [
              {
                t: "rect",
                x: 20,
                y: 30,
                w: 140,
                h: 50,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#1e3a8a",
              },
              {
                t: "rect",
                x: 180,
                y: 30,
                w: 140,
                h: 50,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#1e3a8a",
              },
              {
                t: "rect",
                x: 100,
                y: 105,
                w: 140,
                h: 50,
                rx: 8,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
            ],
            labels: [
              { text: "347 -> 350", at: [90, 58], anchor: "middle" },
              { text: "285 -> 300", at: [250, 58], anchor: "middle" },
              { text: "about 650", at: [170, 133], anchor: "middle" },
            ],
            caption: "Estimate by rounding to the nearest hundred.",
          },
        },
      },
      questions: [
        {
          id: "m3-u1-estimate-sums-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To estimate $347 + 285$, you should...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "add exactly",
              },
              {
                id: "b",
                text: "round each number first",
              },
              {
                id: "c",
                text: "guess randomly",
              },
              {
                id: "d",
                text: "subtract",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Round first, then add.",
              },
            ],
            steps: [
              {
                reasoning: "Round first, then add.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "round first",
            commonErrors: ["Adds exactly."],
          },
        },
        {
          id: "m3-u1-estimate-sums-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Estimate $347 + 285$ by rounding to nearest hundred.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "600",
              },
              {
                id: "b",
                text: "650",
              },
              {
                id: "c",
                text: "700",
              },
              {
                id: "d",
                text: "632",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "350 + 300 = 650.",
              },
            ],
            steps: [
              {
                reasoning: "350 + 300 = 650.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "650",
            commonErrors: ["Wrong rounding."],
          },
        },
        {
          id: "m3-u1-estimate-sums-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Estimate $486 - 231$ by rounding to nearest hundred.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 300,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "500 - 200 = 300.",
              },
            ],
            steps: [
              {
                reasoning: "300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "300",
            commonErrors: ["Wrong estimate."],
          },
        },
        {
          id: "m3-u1-estimate-sums-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Estimate $678 + 123$ by rounding to nearest hundred.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 800,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "700 + 100 = 800.",
              },
            ],
            steps: [
              {
                reasoning: "800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "800",
            commonErrors: ["Wrong estimate."],
          },
        },
        {
          id: "m3-u1-estimate-sums-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Estimate $456 + 389$ and $672 - 345$. Show your rounding.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Estimate",
                statement: "Round then add/subtract.",
              },
            ],
            steps: [
              {
                reasoning: "Estimates both correctly.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Shows rounding work.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**456+389~900, 672-345~300**",
            commonErrors: ["Wrong estimates.", "No rounding shown."],
          },
        },
        {
          id: "m3-u1-estimate-sums-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Estimate" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Change to nearest value.",
              },
              {
                id: "b",
                text: "Close guess.",
              },
              {
                id: "c",
                text: "Answer to addition.",
              },
              {
                id: "d",
                text: "Answer to subtraction.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Estimate" means Close guess.',
              },
            ],
            steps: [
              {
                reasoning: '"Estimate" means Close guess.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Estimate** = Close guess.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u1-estimate-sums-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Round" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Answer to addition.",
              },
              {
                id: "b",
                text: "Answer to subtraction.",
              },
              {
                id: "c",
                text: "Makes sense.",
              },
              {
                id: "d",
                text: "Change to nearest value.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Round" means Change to nearest value.',
              },
            ],
            steps: [
              {
                reasoning: '"Round" means Change to nearest value.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Round** = Change to nearest value.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u1-estimate-sums-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sum" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Answer to subtraction.",
              },
              {
                id: "b",
                text: "Answer to addition.",
              },
              {
                id: "c",
                text: "Makes sense.",
              },
              {
                id: "d",
                text: "Approximately.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sum" means Answer to addition.',
              },
            ],
            steps: [
              {
                reasoning: '"Sum" means Answer to addition.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sum** = Answer to addition.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u1-estimate-sums-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "To estimate $462 + 385$, round each number to the nearest hundred and add. What is the best estimate?",
          figure: {
            kind: "labeled",
            view: { width: 340, height: 170 },
            shapes: [
              {
                t: "rect",
                x: 20,
                y: 30,
                w: 140,
                h: 50,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#1e3a8a",
              },
              {
                t: "rect",
                x: 180,
                y: 30,
                w: 140,
                h: 50,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#1e3a8a",
              },
              {
                t: "rect",
                x: 100,
                y: 105,
                w: 140,
                h: 50,
                rx: 8,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
            ],
            labels: [
              { text: "462 -> 500", at: [90, 58], anchor: "middle" },
              { text: "385 -> 400", at: [250, 58], anchor: "middle" },
              {
                text: "500 + 400 = about 900",
                at: [170, 133],
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "800" },
              { id: "b", text: "900" },
              { id: "c", text: "700" },
              { id: "d", text: "1000" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Estimate",
                statement: "Round to nearest hundred first: $500 + 400 = 900$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$462 \\to 500$ and $385 \\to 400$, so the estimate is $500+400=900$.",
                working: "500 + 400 = 900",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 900",
            commonErrors: [
              "Adding the exact numbers instead of the rounded ones.",
            ],
          },
        },
      ],
    },
  ],
};
