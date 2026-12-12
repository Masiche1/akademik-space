import type { Lesson } from "../../../types.ts";

export const lesson74: Lesson = {
  id: "mpk-u7-lesson-7-4",
  code: "7-4",
  title: "Count On Strategy",
  goal: "I CAN count on from a bigger number to add.",
  standards: ["ELOF-PK.MATH.ADD.3"],
  vocabulary: [
    {
      term: "Count on",
      definition: "Start from the bigger number and count up.",
    },
    { term: "Start at", definition: "The number where counting begins." },
    { term: "Add on", definition: "Add by counting forward." },
    { term: "Faster way", definition: "A strategy that saves time." },
    { term: "Anchor", definition: "A number you start counting from." },
  ],
  concepts: [
    {
      id: "mpk-u7-count-on-strategy",
      title: "Counting on to add",
      skill: "Use count-on strategy for addition within 20.",
      lesson: {
        sections: [
          {
            heading: "Start big, count small",
            body: "For 6 + 2, start at 6 and count on 2: 7, 8. Answer is 8. This is faster than counting all objects from 1.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                {
                  t: "rect",
                  x: 15,
                  y: 15,
                  w: 150,
                  h: 55,
                  rx: 8,
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                { t: "circle", cx: 40, cy: 42, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 70, cy: 42, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 100, cy: 42, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 130, cy: 42, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 160, cy: 42, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 215, cy: 42, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 255, cy: 42, r: 13, fill: "url(#g-rose)" },
                {
                  t: "line",
                  x1: 178,
                  y1: 42,
                  x2: 200,
                  y2: 42,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "path",
                  d: "M 200 42 L 208 38 L 208 46 Z",
                  fill: "#64748b",
                },
              ],
              labels: [
                { text: "6", at: [92, 92], anchor: "middle" },
                { text: "+2", at: [238, 92], anchor: "middle" },
                { text: "7, 8", at: [235, 18], anchor: "middle" },
                { text: "= 8", at: [160, 140], anchor: "middle" },
              ],
              caption: "Start at 6 and count on 2: 7, 8.",
            },
          },
          {
            heading: "When it helps",
            body: "Count on works best when one number is bigger. For 2 + 6, start at 6 (the bigger) and count on 2.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 140 },
              shapes: [
                { t: "circle", cx: 60, cy: 70, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 105, cy: 70, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 210, cy: 42, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 255, cy: 42, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 300, cy: 42, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 345, cy: 42, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 390, cy: 42, r: 13, fill: "url(#g-cyan)" },
                {
                  t: "line",
                  x1: 168,
                  y1: 42,
                  x2: 198,
                  y2: 42,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "path",
                  d: "M 198 42 L 206 38 L 206 46 Z",
                  fill: "#64748b",
                },
              ],
              labels: [
                { text: "2", at: [82, 105], anchor: "middle" },
                { text: "6 — start here!", at: [300, 18], anchor: "middle" },
                { text: "count on 2", at: [230, 85], anchor: "middle" },
              ],
              caption: "Start at the bigger number, 6, and count on 2.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Count on",
            statement: "Start at bigger number; count up by smaller number.",
          },
        ],
        workedExample: {
          problem: "4 + 3 = ? Use count on.",
          solution: "Start at 4, count on 3: 5, 6, 7. **4 + 3 = 7.**",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 55, cy: 60, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 100, cy: 60, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 145, cy: 60, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 190, cy: 60, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 235, cy: 60, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 280, cy: 60, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 325, cy: 60, r: 13, fill: "url(#g-rose)" },
            ],
            labels: [
              { text: "4 — start", at: [122, 95], anchor: "middle" },
              { text: "+3", at: [280, 95], anchor: "middle" },
              { text: "5, 6, 7", at: [280, 30], anchor: "middle" },
            ],
            caption: "Start at 4 and count on 3 to get 7.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u7-count-on-strategy-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Use count on: 5 + 2 = ?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "6",
              },
              {
                id: "b",
                text: "7",
              },
              {
                id: "c",
                text: "8",
              },
              {
                id: "d",
                text: "5",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Start at 5, count on 2: 6, 7.",
              },
            ],
            steps: [
              {
                reasoning: "Start at 5, count on 2: 6, 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**7**",
            commonErrors: ["Starts at 2 instead of 5."],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For 3 + 7, which number should you start counting on from?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3",
              },
              {
                id: "b",
                text: "7",
              },
              {
                id: "c",
                text: "10",
              },
              {
                id: "d",
                text: "1",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Start from the bigger number: 7.",
              },
            ],
            steps: [
              {
                reasoning: "Start from the bigger number: 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**7**",
            commonErrors: ["Starts from the smaller number."],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "7 + 2 = ? (count on from 7)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 9,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7, 8, 9 — count on 2 lands on 9.",
              },
            ],
            steps: [
              {
                reasoning: "7, 8, 9 — count on 2 lands on 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: ["Counts 7, 8 and stops."],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 6 + 3?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 9,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count on from 6: 7, ..., 9. 6 + 3 = 9.",
              },
            ],
            steps: [
              {
                reasoning: "Count on from 6: 7, ..., 9. 6 + 3 = 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: ["Counts both numbers again instead of counting on."],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Solve 8 + 2 using count on. Explain why you started at 8, not 2.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count on from bigger",
                statement: "8 is bigger, so start there.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "8 + 2 = 10 (count on: 9, 10).",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Started at 8 because it is the bigger number.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "**8 + 2 = 10**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Starts at 2 and counts to 8.",
              "Counts both numbers fully.",
            ],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Count on" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The number where counting begins.",
              },
              {
                id: "b",
                text: "Start from the bigger number and count up.",
              },
              {
                id: "c",
                text: "Add by counting forward.",
              },
              {
                id: "d",
                text: "A strategy that saves time.",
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
                  '"Count on" means Start from the bigger number and count up.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Count on" means Start from the bigger number and count up.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Count on** = Start from the bigger number and count up.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Start at" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Add by counting forward.",
              },
              {
                id: "b",
                text: "A strategy that saves time.",
              },
              {
                id: "c",
                text: "A number you start counting from.",
              },
              {
                id: "d",
                text: "The number where counting begins.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Start at" means The number where counting begins.',
              },
            ],
            steps: [
              {
                reasoning: '"Start at" means The number where counting begins.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Start at** = The number where counting begins.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Add on" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A strategy that saves time.",
              },
              {
                id: "b",
                text: "Add by counting forward.",
              },
              {
                id: "c",
                text: "A number you start counting from.",
              },
              {
                id: "d",
                text: "Start from the bigger number and count up.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Add on" means Add by counting forward.',
              },
            ],
            steps: [
              {
                reasoning: '"Add on" means Add by counting forward.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Add on** = Add by counting forward.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows 5 apples and 3 more being added on. Use count on: what is 5 + 3?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 55, cy: 60, r: 14, fill: "url(#g-rose)" },
              { t: "circle", cx: 105, cy: 60, r: 14, fill: "url(#g-rose)" },
              { t: "circle", cx: 155, cy: 60, r: 14, fill: "url(#g-rose)" },
              { t: "circle", cx: 205, cy: 60, r: 14, fill: "url(#g-rose)" },
              { t: "circle", cx: 255, cy: 60, r: 14, fill: "url(#g-rose)" },
              { t: "circle", cx: 330, cy: 60, r: 14, fill: "url(#g-cyan)" },
              { t: "circle", cx: 375, cy: 60, r: 14, fill: "url(#g-cyan)" },
              { t: "circle", cx: 420, cy: 60, r: 14, fill: "url(#g-cyan)" },
            ],
            labels: [
              { text: "5", at: [155, 100], anchor: "middle" },
              { text: "+3", at: [375, 100], anchor: "middle" },
            ],
            caption: "Five apples plus three more apples.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Sum", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count on",
                statement:
                  "Start at the bigger number and count up by the smaller.",
              },
            ],
            steps: [
              {
                reasoning: "Start at 5 and count on 3: 6, 7, 8.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**8**",
            commonErrors: [
              "Counting all the dots from 1 instead of counting on.",
            ],
          },
        },
        {
          id: "mpk-u7-count-on-strategy-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture. Which way is the best way to solve 3 + 7 using count on?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 140 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 105, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 150, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 250, cy: 45, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 295, cy: 45, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 340, cy: 45, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 385, cy: 45, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 430, cy: 45, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 475, cy: 45, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 520, cy: 45, r: 13, fill: "url(#g-rose)" },
            ],
            labels: [
              { text: "3", at: [105, 80], anchor: "middle" },
              { text: "7 — start here!", at: [385, 18], anchor: "middle" },
            ],
            caption: "Start at the bigger group, 7, and count on 3.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Start at 3 and count on 7" },
              { id: "b", text: "Start at 7 and count on 3: 8, 9, 10" },
              { id: "c", text: "Count all the dots from 1" },
              { id: "d", text: "Start at 3 and count back 7" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count on",
                statement:
                  "Start at the bigger number; count up by the smaller.",
              },
            ],
            steps: [
              {
                reasoning:
                  "7 is bigger, so start at 7 and count on 3: 8, 9, 10. Answer is 10.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**Start at 7 and count on 3**",
            commonErrors: [
              "Starting at the smaller number makes counting on longer.",
            ],
          },
        },
      ],
    },
  ],
};
