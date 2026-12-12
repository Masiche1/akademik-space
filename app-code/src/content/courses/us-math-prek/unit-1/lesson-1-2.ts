import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "mpk-u1-lesson-1-2",
  code: "1-2",
  title: "Match Objects One-to-One",
  goal: "I CAN pair objects so each one has a partner.",
  standards: ["ELOF-PK.MATH.MATCH.1"],
  vocabulary: [
    { term: "Match", definition: "Pair objects so each has one partner." },
    { term: "Partner", definition: "The object paired with another." },
    { term: "Leftover", definition: "An object with no partner." },
    { term: "Pair", definition: "Two objects matched together." },
    {
      term: "Same number",
      definition: "When every object has a partner and none are left over.",
    },
  ],
  concepts: [
    {
      id: "mpk-u1-match-objects",
      title: "One-to-one matching",
      skill: "Pair two groups of objects and spot leftovers.",
      lesson: {
        sections: [
          {
            heading: "Pair them up",
            body: "Put one object from Group A next to one from Group B. Keep pairing until you cannot anymore. Objects with no partner are **leftovers**.",
            figure: {
              kind: "labeled",
              view: { width: 380, height: 160 },
              shapes: [
                { t: "circle", cx: 70, cy: 50, r: 20, fill: "url(#g-blue)" },
                { t: "circle", cx: 190, cy: 50, r: 20, fill: "url(#g-blue)" },
                { t: "circle", cx: 310, cy: 50, r: 20, fill: "url(#g-blue)" },
                {
                  t: "rect",
                  x: 48,
                  y: 110,
                  w: 44,
                  h: 44,
                  rx: 6,
                  fill: "url(#g-green)",
                },
                {
                  t: "rect",
                  x: 168,
                  y: 110,
                  w: 44,
                  h: 44,
                  rx: 6,
                  fill: "url(#g-green)",
                },
                {
                  t: "rect",
                  x: 288,
                  y: 110,
                  w: 44,
                  h: 44,
                  rx: 6,
                  fill: "url(#g-green)",
                },
              ],
              labels: [
                { text: "A", at: [30, 50], anchor: "middle" },
                { text: "B", at: [30, 132], anchor: "middle" },
              ],
              caption:
                "Each circle has a square partner — nobody is left over.",
            },
          },
          {
            heading: "What leftovers tell us",
            body: "If Group A has leftovers, it has **more**. If Group B has leftovers, it has **more**. If nobody is left over, the groups have the **same number**.",
          },
        ],
        keyFormulas: [
          {
            name: "Matching",
            statement: "Pair one-to-one; leftovers show which group has more.",
          },
        ],
        workedExample: {
          problem: "Match: A = 4 dots   B = 3 dots. Who has more?",
          solution:
            "Pair 3 with 3; Group A has 1 leftover. **Group A has more.**",
          figure: {
            kind: "labeled",
            view: { width: 360, height: 160 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 140, cy: 45, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 220, cy: 45, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 300, cy: 45, r: 18, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 42,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 122,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 202,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
            ],
            labels: [
              { text: "A", at: [25, 45], anchor: "middle" },
              { text: "B", at: [25, 123], anchor: "middle" },
            ],
            caption: "A has 4 dots, B has 3 dots — one dot in A is left over.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u1-match-objects-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Match the shapes. How many are left over? A: 4 triangles   B: 2 triangles",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "0",
              },
              {
                id: "b",
                text: "1",
              },
              {
                id: "c",
                text: "2",
              },
              {
                id: "d",
                text: "4",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Pair 2 Bs with 2 As; 2 As are left over.",
              },
            ],
            steps: [
              {
                reasoning: "Pair 2 Bs with 2 As; 2 As are left over.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**2**",
            commonErrors: ["Counts all objects instead of leftovers."],
          },
        },
        {
          id: "mpk-u1-match-objects-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A: 3 apples   B: 5 apples. Which has more?",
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
                statement: "B has 5, A has 3; B has more.",
              },
            ],
            steps: [
              {
                reasoning: "B has 5, A has 3; B has more.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group B**",
            commonErrors: ["Matches by color instead of counting."],
          },
        },
        {
          id: "mpk-u1-match-objects-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 2 dots. Group B has 4 dots. Which group has more?",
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
                statement: "Count each group: 4 > 2, so Group B has more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 4 > 2, so Group B has more.",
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
          id: "mpk-u1-match-objects-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 2 dots. Group B has 4 dots. How many more does the larger group have?",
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
                statement: "4 - 2 = 2.",
              },
            ],
            steps: [
              {
                reasoning: "4 - 2 = 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Adds the two groups instead of subtracting."],
          },
        },
        {
          id: "mpk-u1-match-objects-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "A has 5 buttons, B has 3 buttons. How many more does A have?",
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
                statement: "5 - 3 = 2.",
              },
            ],
            steps: [
              {
                reasoning: "5 - 3 = 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Adds 5 and 3."],
          },
        },
        {
          id: "mpk-u1-match-objects-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Match" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The object paired with another.",
              },
              {
                id: "b",
                text: "Pair objects so each has one partner.",
              },
              {
                id: "c",
                text: "An object with no partner.",
              },
              {
                id: "d",
                text: "Two objects matched together.",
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
                  '"Match" means Pair objects so each has one partner.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Match" means Pair objects so each has one partner.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Match** = Pair objects so each has one partner.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u1-match-objects-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Partner" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "An object with no partner.",
              },
              {
                id: "b",
                text: "Two objects matched together.",
              },
              {
                id: "c",
                text: "When every object has a partner and none are left over.",
              },
              {
                id: "d",
                text: "The object paired with another.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Partner" means The object paired with another.',
              },
            ],
            steps: [
              {
                reasoning: '"Partner" means The object paired with another.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Partner** = The object paired with another.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u1-match-objects-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Leftover" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Two objects matched together.",
              },
              {
                id: "b",
                text: "An object with no partner.",
              },
              {
                id: "c",
                text: "When every object has a partner and none are left over.",
              },
              {
                id: "d",
                text: "Pair objects so each has one partner.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Leftover" means An object with no partner.',
              },
            ],
            steps: [
              {
                reasoning: '"Leftover" means An object with no partner.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Leftover** = An object with no partner.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u1-match-objects-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Match each circle to a square. How many circles are left over?",
          figure: {
            kind: "labeled",
            view: { width: 380, height: 160 },
            shapes: [
              { t: "circle", cx: 70, cy: 50, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 170, cy: 50, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 270, cy: 50, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 350, cy: 50, r: 18, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 50,
                y: 105,
                w: 40,
                h: 40,
                rx: 6,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 150,
                y: 105,
                w: 40,
                h: 40,
                rx: 6,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 250,
                y: 105,
                w: 40,
                h: 40,
                rx: 6,
                fill: "url(#g-green)",
              },
            ],
            labels: [
              { text: "circles", at: [190, 15], anchor: "middle" },
              { text: "squares", at: [190, 155], anchor: "middle" },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Left over", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Match",
                statement:
                  "Pair one-to-one; objects with no partner are leftovers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "There are 4 circles and 3 squares. Pair 3 with 3; 1 circle has no partner.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$",
            commonErrors: [
              "Counts all 4 circles instead of only the unmatched one.",
            ],
          },
        },
        {
          id: "mpk-u1-match-objects-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the two groups in the picture. Which group has more?",
          figure: {
            kind: "labeled",
            view: { width: 380, height: 170 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 120, cy: 45, r: 16, fill: "url(#g-amber)" },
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
              { text: "Group A", at: [90, 15], anchor: "middle" },
              { text: "Group B", at: [190, 155], anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Group A" },
              { id: "b", text: "Group B" },
              { id: "c", text: "They are the same" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count and compare",
                statement: "A has 2 objects, B has 4 objects; 4 > 2.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each group: A has 2, B has 4. Group B has more.",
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
      ],
    },
  ],
};
