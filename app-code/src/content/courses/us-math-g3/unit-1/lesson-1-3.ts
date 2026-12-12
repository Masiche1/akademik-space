import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "m3-u1-lesson-1-3",
  code: "1-3",
  title: "Rounding to the Nearest Hundred",
  goal: "I CAN round numbers to the nearest hundred.",
  standards: ["3.NBT.A.1"],
  vocabulary: [
    { term: "Nearest hundred", definition: "Closest multiple of 100." },
    { term: "Tens digit", definition: "The middle digit." },
    { term: "Hundreds digit", definition: "The first digit." },
    { term: "Five or more", definition: "Round up." },
    { term: "Less than five", definition: "Round down." },
    { term: "Estimate", definition: "Close guess." },
    { term: "Benchmark", definition: "Nearby easy number." },
    { term: "Round", definition: "Change to nearest value." },
  ],
  concepts: [
    {
      id: "m3-u1-rounding-hundreds",
      title: "Rounding to nearest hundred",
      skill: "Round numbers to the nearest hundred using the tens digit.",
      lesson: {
        sections: [
          {
            heading: "How to round",
            body: "Look at the **tens digit**: if it's **5 or more**, round **up**; if **less than 5**, round **down**. 528 -> 500 (2 < 5); 572 -> 600 (7 >= 5).",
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
                { t: "point", at: [2.8, 0] },
                { t: "point", at: [7.2, 0] },
                { t: "label", at: [0, -1], text: "500", anchor: "middle" },
                { t: "label", at: [10, -1], text: "600", anchor: "middle" },
                { t: "label", at: [2.8, 1], text: "528", anchor: "middle" },
                { t: "label", at: [7.2, 1], text: "572", anchor: "middle" },
                {
                  t: "label",
                  at: [1.4, 2.5],
                  text: "528 -> 500",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [8.6, 2.5],
                  text: "572 -> 600",
                  anchor: "middle",
                },
              ],
              caption: "Round to the nearest hundred using the tens digit.",
            },
          },
          {
            heading: "Both at once",
            body: "You can round to **both** tens and hundreds: 463 -> 460 (nearest ten) and 500 (nearest hundred).",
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
                { t: "point", at: [3.15, 0] },
                { t: "point", at: [3, 0] },
                { t: "point", at: [5, 0] },
                { t: "label", at: [0, -1], text: "400", anchor: "middle" },
                { t: "label", at: [10, -1], text: "600", anchor: "middle" },
                { t: "label", at: [3.15, 1], text: "463", anchor: "middle" },
                { t: "label", at: [3, -1.8], text: "460", anchor: "middle" },
                { t: "label", at: [5, -1.8], text: "500", anchor: "middle" },
              ],
              caption: "463 rounds to 460 (ten) and 500 (hundred).",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Nearest hundred",
            statement: "Tens digit >= 5 -> up; < 5 -> down.",
          },
        ],
        workedExample: {
          problem: "Round 528 to the nearest hundred.",
          solution: "Tens digit 2 < 5, round down to **500**.",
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
              { t: "point", at: [2.8, 0] },
              { t: "label", at: [0, -1], text: "500", anchor: "middle" },
              { t: "label", at: [10, -1], text: "600", anchor: "middle" },
              { t: "label", at: [2.8, 1], text: "528", anchor: "middle" },
              {
                t: "label",
                at: [1.4, 2.5],
                text: "nearest hundred = 500",
                anchor: "middle",
              },
            ],
            caption: "528 is closer to 500 than to 600.",
          },
        },
      },
      questions: [
        {
          id: "m3-u1-rounding-hundreds-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Round 528 to the nearest hundred.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "500",
              },
              {
                id: "b",
                text: "600",
              },
              {
                id: "c",
                text: "530",
              },
              {
                id: "d",
                text: "400",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Tens digit 2 < 5, round down.",
              },
            ],
            steps: [
              {
                reasoning: "Tens digit 2 < 5, round down.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "500",
            commonErrors: ["Rounds up."],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Round 572 to the nearest hundred.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "500",
              },
              {
                id: "b",
                text: "600",
              },
              {
                id: "c",
                text: "570",
              },
              {
                id: "d",
                text: "700",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Tens digit 7 >= 5, round up.",
              },
            ],
            steps: [
              {
                reasoning: "Tens digit 7 >= 5, round up.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "600",
            commonErrors: ["Rounds down."],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Round 386 to the nearest hundred.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 400,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "Tens digit 8 >= 5, round up.",
              },
            ],
            steps: [
              {
                reasoning: "400",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "400",
            commonErrors: ["Rounds down."],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Round 249 to the nearest hundred.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 200,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "Tens digit 4 < 5, round down.",
              },
            ],
            steps: [
              {
                reasoning: "200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200",
            commonErrors: ["Rounds up."],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Round 463 to the nearest ten AND nearest hundred. Explain which digits you look at.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Rounding",
                statement: "463->460 (tens), 463->500 (hundreds).",
              },
            ],
            steps: [
              {
                reasoning: "Rounds both correctly.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Explains different digits used.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**460 (nearest ten), 500 (nearest hundred)**",
            commonErrors: ["Wrong rounding.", "Same digit used."],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Nearest hundred" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The middle digit.",
              },
              {
                id: "b",
                text: "Closest multiple of 100.",
              },
              {
                id: "c",
                text: "The first digit.",
              },
              {
                id: "d",
                text: "Round up.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Nearest hundred" means Closest multiple of 100.',
              },
            ],
            steps: [
              {
                reasoning: '"Nearest hundred" means Closest multiple of 100.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Nearest hundred** = Closest multiple of 100.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Tens digit" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The first digit.",
              },
              {
                id: "b",
                text: "Round up.",
              },
              {
                id: "c",
                text: "Round down.",
              },
              {
                id: "d",
                text: "The middle digit.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Tens digit" means The middle digit.',
              },
            ],
            steps: [
              {
                reasoning: '"Tens digit" means The middle digit.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tens digit** = The middle digit.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hundreds digit" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Round up.",
              },
              {
                id: "b",
                text: "The first digit.",
              },
              {
                id: "c",
                text: "Round down.",
              },
              {
                id: "d",
                text: "Close guess.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hundreds digit" means The first digit.',
              },
            ],
            steps: [
              {
                reasoning: '"Hundreds digit" means The first digit.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hundreds digit** = The first digit.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u1-rounding-hundreds-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line shows 572 between 500 and 600. What is 572 rounded to the nearest hundred?",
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
              { t: "point", at: [7.2, 0] },
              { t: "label", at: [0, -1], text: "500", anchor: "middle" },
              { t: "label", at: [10, -1], text: "600", anchor: "middle" },
              { t: "label", at: [7.2, 1], text: "572", anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "500" },
              { id: "b", text: "600" },
              { id: "c", text: "572" },
              { id: "d", text: "570" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Rounding",
                statement:
                  "Tens digit 7 >= 5, so round up to the nearer hundred.",
              },
            ],
            steps: [
              {
                reasoning: "572 is closer to 600 than to 500: $572 \\to 600$.",
                working: "572 -> 600",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 600",
            commonErrors: [
              "Rounding to the nearest ten (570) instead of hundred.",
            ],
          },
        },
      ],
    },
  ],
};
