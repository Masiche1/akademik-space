import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "mpk-u1-lesson-1-3",
  code: "1-3",
  title: "More, Fewer and the Same",
  goal: "I CAN say which group has more, fewer or the same number.",
  standards: ["ELOF-PK.MATH.COMPARE.1"],
  vocabulary: [
    { term: "More", definition: "A greater number of objects." },
    { term: "Fewer", definition: "A smaller number of objects." },
    { term: "Same as", definition: "An equal number of objects." },
    {
      term: "Compare",
      definition: "Look at two groups and decide how they are different.",
    },
    { term: "Greater", definition: "More than another amount." },
  ],
  concepts: [
    {
      id: "mpk-u1-more-fewer-same",
      title: "Comparing groups",
      skill: "Use counting or matching to compare two groups.",
      lesson: {
        sections: [
          {
            heading: "Two ways to compare",
            body: "You can **match** the objects one-to-one, or **count** each group and compare the numbers. Both ways work — pick the one that feels easier.",
            figure: {
              kind: "labeled",
              view: { width: 380, height: 170 },
              shapes: [
                { t: "circle", cx: 60, cy: 50, r: 18, fill: "url(#g-blue)" },
                { t: "circle", cx: 120, cy: 50, r: 18, fill: "url(#g-blue)" },
                { t: "circle", cx: 180, cy: 50, r: 18, fill: "url(#g-blue)" },
                { t: "circle", cx: 240, cy: 50, r: 18, fill: "url(#g-blue)" },
                { t: "circle", cx: 300, cy: 50, r: 18, fill: "url(#g-blue)" },
                {
                  t: "rect",
                  x: 140,
                  y: 110,
                  w: 40,
                  h: 40,
                  rx: 6,
                  fill: "url(#g-green)",
                },
                {
                  t: "rect",
                  x: 220,
                  y: 110,
                  w: 40,
                  h: 40,
                  rx: 6,
                  fill: "url(#g-green)",
                },
              ],
              labels: [
                { text: "Group A", at: [170, 15], anchor: "middle" },
                { text: "Group B", at: [180, 165], anchor: "middle" },
              ],
              caption: "A has 5 objects, B has 2 objects — A has more.",
            },
          },
          {
            heading: "Say it clearly",
            body: "Use the words **more**, **fewer** and **the same as**. 'Group A has more than Group B' or 'They have the same number.'",
          },
        ],
        keyFormulas: [
          {
            name: "Compare",
            statement: "More / fewer / same — decided by matching or counting.",
          },
        ],
        workedExample: {
          problem: "A = 6 bears, B = 4 bears. Compare.",
          solution: "Count: 6 > 4, so **Group A has more**.",
          figure: {
            kind: "labeled",
            view: { width: 420, height: 160 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 15, fill: "url(#g-amber)" },
              { t: "circle", cx: 110, cy: 45, r: 15, fill: "url(#g-amber)" },
              { t: "circle", cx: 160, cy: 45, r: 15, fill: "url(#g-amber)" },
              { t: "circle", cx: 210, cy: 45, r: 15, fill: "url(#g-amber)" },
              { t: "circle", cx: 260, cy: 45, r: 15, fill: "url(#g-amber)" },
              { t: "circle", cx: 310, cy: 45, r: 15, fill: "url(#g-amber)" },
              {
                t: "rect",
                x: 180,
                y: 105,
                w: 34,
                h: 34,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 240,
                y: 105,
                w: 34,
                h: 34,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 300,
                y: 105,
                w: 34,
                h: 34,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 360,
                y: 105,
                w: 34,
                h: 34,
                rx: 5,
                fill: "url(#g-green)",
              },
            ],
            labels: [
              { text: "A", at: [20, 45], anchor: "middle" },
              { text: "B", at: [20, 122], anchor: "middle" },
            ],
            caption: "A has 6 bears, B has 4 bears — A has more.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u1-more-fewer-same-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 4 dots. Group B has 6 dots. Which group has more?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Group A",
              },
              {
                id: "b",
                text: "Group B",
              },
              {
                id: "c",
                text: "They are the same",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count each group: 6 > 4, so Group B has more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 6 > 4, so Group B has more.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group B**",
            commonErrors: [
              "Picks the group that looks bigger without counting.",
            ],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 4 dots. Group B has 6 dots. How many more does the larger group have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "More",
                answer: 2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "6 - 4 = 2.",
              },
            ],
            steps: [
              {
                reasoning: "6 - 4 = 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Adds the two groups instead of subtracting."],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which has fewer? A: 6 dots   B: 3 dots",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Group A",
              },
              {
                id: "b",
                text: "Group B",
              },
              {
                id: "c",
                text: "The same",
              },
              {
                id: "d",
                text: "Cannot tell",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "B has 3, A has 6; fewer means smaller number.",
              },
            ],
            steps: [
              {
                reasoning: "B has 3, A has 6; fewer means smaller number.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group B**",
            commonErrors: ["Thinks 'fewer' means 'more'."],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A: 3 stars   B: 3 stars. The groups are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A has more",
              },
              {
                id: "b",
                text: "B has more",
              },
              {
                id: "c",
                text: "The same",
              },
              {
                id: "d",
                text: "Cannot tell",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "3 and 3 match exactly.",
              },
            ],
            steps: [
              {
                reasoning: "3 and 3 match exactly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**The same**",
            commonErrors: ["Assumes groups always differ."],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "A has 7 shells, B has 5 shells. How many more does A have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "More",
                answer: 2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7 - 5 = 2.",
              },
            ],
            steps: [
              {
                reasoning: "7 - 5 = 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Adds 7 + 5 = 12."],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "More" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A smaller number of objects.",
              },
              {
                id: "b",
                text: "A greater number of objects.",
              },
              {
                id: "c",
                text: "An equal number of objects.",
              },
              {
                id: "d",
                text: "Look at two groups and decide how they are different.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"More" means A greater number of objects.',
              },
            ],
            steps: [
              {
                reasoning: '"More" means A greater number of objects.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**More** = A greater number of objects.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fewer" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "An equal number of objects.",
              },
              {
                id: "b",
                text: "Look at two groups and decide how they are different.",
              },
              {
                id: "c",
                text: "More than another amount.",
              },
              {
                id: "d",
                text: "A smaller number of objects.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fewer" means A smaller number of objects.',
              },
            ],
            steps: [
              {
                reasoning: '"Fewer" means A smaller number of objects.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fewer** = A smaller number of objects.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Same as" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Look at two groups and decide how they are different.",
              },
              {
                id: "b",
                text: "An equal number of objects.",
              },
              {
                id: "c",
                text: "More than another amount.",
              },
              {
                id: "d",
                text: "A greater number of objects.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Same as" means An equal number of objects.',
              },
            ],
            steps: [
              {
                reasoning: '"Same as" means An equal number of objects.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Same as** = An equal number of objects.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Look at the picture. Which group has fewer objects?",
          figure: {
            kind: "labeled",
            view: { width: 380, height: 170 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 16, fill: "url(#g-blue)" },
              { t: "circle", cx: 120, cy: 45, r: 16, fill: "url(#g-blue)" },
              { t: "circle", cx: 180, cy: 45, r: 16, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 40,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 100,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 160,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 220,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
            ],
            labels: [
              { text: "Group A", at: [120, 15], anchor: "middle" },
              { text: "Group B", at: [190, 155], anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Group A" },
              { id: "b", text: "Group B" },
              { id: "c", text: "They have the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count and compare",
                statement: "A has 3 objects, B has 4 objects; 3 < 4.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each group: A has 3, B has 4. Group A has fewer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group A**",
            commonErrors: [
              "Picks the group that looks bigger without counting.",
            ],
          },
        },
        {
          id: "mpk-u1-more-fewer-same-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Count the shapes in each group in the picture. How many more shapes are in Group B than Group A?",
          figure: {
            kind: "labeled",
            view: { width: 400, height: 170 },
            shapes: [
              { t: "circle", cx: 55, cy: 45, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 115, cy: 45, r: 16, fill: "url(#g-amber)" },
              {
                t: "rect",
                x: 35,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-violet)",
              },
              {
                t: "rect",
                x: 95,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-violet)",
              },
              {
                t: "rect",
                x: 155,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-violet)",
              },
              {
                t: "rect",
                x: 215,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-violet)",
              },
              {
                t: "rect",
                x: 275,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-violet)",
              },
            ],
            labels: [
              { text: "Group A", at: [85, 15], anchor: "middle" },
              { text: "Group B", at: [185, 155], anchor: "middle" },
            ],
          },
          response: { type: "numeric", parts: [{ label: "More", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count and compare",
                statement: "B has 5 shapes, A has 2 shapes; 5 - 2 = 3.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each group: A has 2, B has 5. The difference is 5 - 2 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: [
              "Adds the two groups instead of finding the difference.",
            ],
          },
        },
      ],
    },
  ],
};
