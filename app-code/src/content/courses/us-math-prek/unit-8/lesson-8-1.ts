import type { Lesson } from "../../../types.ts";

export const lesson81: Lesson = {
  id: "mpk-u8-lesson-8-1",
  code: "8-1",
  title: "Review: Counting and Comparing",
  goal: "I CAN count, match and compare groups confidently.",
  standards: ["ELOF-PK.MATH.REVIEW.1"],
  vocabulary: [
    { term: "Review", definition: "Practice what you learned." },
    { term: "Mixed", definition: "Different kinds together." },
    { term: "Confident", definition: "Sure of yourself." },
    { term: "Master", definition: "Know it well." },
    { term: "Practice", definition: "Do again to get better." },
  ],
  concepts: [
    {
      id: "mpk-u8-review-counting",
      title: "Counting review",
      skill: "Apply counting and comparing in mixed situations.",
      lesson: {
        sections: [
          {
            heading: "Put it together",
            body: "Counting, matching and comparing all use the same idea: **one-to-one**. Touch each object once, say one number name, and the last number is the total.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                { t: "circle", cx: 60, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 100, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 140, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 180, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 220, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 60, cy: 105, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 100, cy: 105, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 140, cy: 105, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 180, cy: 105, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 220, cy: 105, r: 13, fill: "url(#g-rose)" },
                {
                  t: "line",
                  x1: 60,
                  y1: 58,
                  x2: 60,
                  y2: 92,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 100,
                  y1: 58,
                  x2: 100,
                  y2: 92,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 140,
                  y1: 58,
                  x2: 140,
                  y2: 92,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 180,
                  y1: 58,
                  x2: 180,
                  y2: 92,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 220,
                  y1: 58,
                  x2: 220,
                  y2: 92,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
              ],
              labels: [
                { text: "5 objects", at: [140, 25], anchor: "middle" },
                { text: "5 objects", at: [140, 135], anchor: "middle" },
                { text: "1, 2, 3, 4, 5", at: [320, 75], anchor: "middle" },
              ],
              caption: "Match one to one: each pair gets one number.",
            },
          },
          {
            heading: "Compare two ways",
            body: "You can compare by matching (leftovers show more) or by counting (bigger number wins). Use whichever is easier.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 160 },
              shapes: [
                { t: "circle", cx: 60, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 105, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 150, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 195, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 240, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 285, cy: 45, r: 13, fill: "url(#g-cyan)" },
                { t: "circle", cx: 60, cy: 110, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 105, cy: 110, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 150, cy: 110, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 195, cy: 110, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 240, cy: 110, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 285, cy: 110, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 330, cy: 110, r: 13, fill: "url(#g-rose)" },
                { t: "circle", cx: 375, cy: 110, r: 13, fill: "url(#g-rose)" },
              ],
              labels: [
                { text: "A: 6", at: [152, 25], anchor: "middle" },
                { text: "B: 8", at: [218, 145], anchor: "middle" },
                { text: "2 leftovers", at: [352, 85], anchor: "middle" },
              ],
              caption: "Group B has 2 leftovers after matching, so B has more.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Review",
            statement: "Count -> match -> compare; one-to-one is the key.",
          },
        ],
        workedExample: {
          problem: "A has 7 dots, B has 5 dots. How many more does A have?",
          solution: "7 - 5 = **2 more**.",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 105, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 150, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 195, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 240, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 285, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 330, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 60, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 105, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 150, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 195, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 240, cy: 105, r: 13, fill: "url(#g-rose)" },
            ],
            labels: [
              { text: "A: 7", at: [195, 25], anchor: "middle" },
              { text: "B: 5", at: [152, 140], anchor: "middle" },
              { text: "2 more", at: [352, 75], anchor: "middle" },
            ],
            caption: "A has 7 dots and B has 5 dots; A has 2 more.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u8-review-counting-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 6 dots. Group B has 9 dots. Which group has more?",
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
                statement: "Count each group: 9 > 6, so Group B has more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 9 > 6, so Group B has more.",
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
          id: "mpk-u8-review-counting-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 6 dots. Group B has 9 dots. How many more does the larger group have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "More",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "9 - 6 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "9 - 6 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Adds the two groups instead of subtracting."],
          },
        },
        {
          id: "mpk-u8-review-counting-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A: 5 dots   B: 7 dots. Which has fewer?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A",
              },
              {
                id: "b",
                text: "B",
              },
              {
                id: "c",
                text: "Same",
              },
              {
                id: "d",
                text: "Cannot tell",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "A has 5, B has 7; A has fewer.",
              },
            ],
            steps: [
              {
                reasoning: "A has 5, B has 7; A has fewer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group A**",
            commonErrors: ["Picks the bigger group."],
          },
        },
        {
          id: "mpk-u8-review-counting-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Count: 15 stars. How many?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Stars",
                answer: 15,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count to 15.",
              },
            ],
            steps: [
              {
                reasoning: "Count to 15.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15$",
            commonErrors: ["Loses count in teens."],
          },
        },
        {
          id: "mpk-u8-review-counting-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "Match A: 3 triangles   B: 4 triangles. Leftovers are in...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A",
              },
              {
                id: "b",
                text: "B",
              },
              {
                id: "c",
                text: "Neither",
              },
              {
                id: "d",
                text: "Both",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "B has 4, A has 3; B has 1 leftover.",
              },
            ],
            steps: [
              {
                reasoning: "B has 4, A has 3; B has 1 leftover.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group B**",
            commonErrors: ["Thinks leftovers are always in A."],
          },
        },
        {
          id: "mpk-u8-review-counting-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "You have two groups of objects. Describe two different ways to find which group has more.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Match or count",
                statement:
                  "Matching: leftovers show more. Counting: bigger number wins.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Describes matching method.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Describes counting method.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**Match one-to-one OR count each group and compare numbers.**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: ["Only describes one way.", "Gives wrong methods."],
          },
        },
        {
          id: "mpk-u8-review-counting-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Review" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Different kinds together.",
              },
              {
                id: "b",
                text: "Practice what you learned.",
              },
              {
                id: "c",
                text: "Sure of yourself.",
              },
              {
                id: "d",
                text: "Know it well.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Review" means Practice what you learned.',
              },
            ],
            steps: [
              {
                reasoning: '"Review" means Practice what you learned.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Review** = Practice what you learned.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-counting-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mixed" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Sure of yourself.",
              },
              {
                id: "b",
                text: "Know it well.",
              },
              {
                id: "c",
                text: "Do again to get better.",
              },
              {
                id: "d",
                text: "Different kinds together.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mixed" means Different kinds together.',
              },
            ],
            steps: [
              {
                reasoning: '"Mixed" means Different kinds together.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mixed** = Different kinds together.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-counting-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Count the dots in the picture. How many more dots does Group A have than Group B?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 60, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 105, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 150, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 195, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 240, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 285, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 330, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 375, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 60, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 105, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 150, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 195, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 240, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 285, cy: 105, r: 13, fill: "url(#g-rose)" },
            ],
            labels: [
              { text: "A", at: [40, 50], anchor: "middle" },
              { text: "B", at: [40, 110], anchor: "middle" },
            ],
            caption: "Count each group, then compare.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "More", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Compare by counting",
                statement:
                  "Count each group, then subtract the smaller from the larger.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Group A has 8 dots and Group B has 6 dots. 8 - 6 = 2.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**2**",
            commonErrors: ["Adding the groups instead of subtracting."],
          },
        },
        {
          id: "mpk-u8-review-counting-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows two groups matched one-to-one. Which group has more objects?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 80, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 125, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 170, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 215, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 260, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 305, cy: 45, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 80, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 125, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 170, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 215, cy: 105, r: 13, fill: "url(#g-rose)" },
            ],
            labels: [
              { text: "Top group", at: [192, 25], anchor: "middle" },
              { text: "Bottom group", at: [148, 140], anchor: "middle" },
            ],
            caption: "Matched pairs plus leftovers in the top group.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The top group" },
              { id: "b", text: "The bottom group" },
              { id: "c", text: "They are the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Compare by matching",
                statement:
                  "Match one-to-one; leftovers show which group has more.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After matching 4 pairs, the top group still has 2 leftovers, so the top group has more.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**The top group**",
            commonErrors: [
              "Picking the bottom group without checking leftovers.",
            ],
          },
        },
      ],
    },
  ],
};
