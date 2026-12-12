import type { Lesson } from "../../../types.ts";

export const lesson43: Lesson = {
  id: "mpk-u4-lesson-4-3",
  code: "4-3",
  title: "Sort and Classify",
  goal: "I CAN sort objects into groups by a property.",
  standards: ["ELOF-PK.MATH.DATA.1"],
  vocabulary: [
    { term: "Sort", definition: "Group objects that are alike." },
    { term: "Classify", definition: "Put things into categories." },
    { term: "Group", definition: "A set of objects that share a feature." },
    { term: "Alike", definition: "Sharing the same feature." },
    {
      term: "Category",
      definition: "A named group like 'red things' or 'round things'.",
    },
  ],
  concepts: [
    {
      id: "mpk-u4-sort-classify",
      title: "Sorting and classifying",
      skill: "Sort objects by color, shape, size or type.",
      lesson: {
        sections: [
          {
            heading: "Choose a rule",
            body: "Pick one feature to sort by: **color**, **shape**, **size**, or **type**. All red blocks go together; all round blocks go together.",
            figure: {
              kind: "labeled",
              view: { width: 420, height: 160 },
              shapes: [
                { t: "circle", cx: 60, cy: 55, r: 18, fill: "url(#g-rose)" },
                { t: "circle", cx: 115, cy: 55, r: 18, fill: "url(#g-rose)" },
                {
                  t: "rect",
                  x: 45,
                  y: 105,
                  w: 36,
                  h: 36,
                  rx: 5,
                  fill: "url(#g-blue)",
                },
                {
                  t: "rect",
                  x: 105,
                  y: 105,
                  w: 36,
                  h: 36,
                  rx: 5,
                  fill: "url(#g-blue)",
                },
                {
                  t: "rect",
                  x: 165,
                  y: 105,
                  w: 36,
                  h: 36,
                  rx: 5,
                  fill: "url(#g-blue)",
                },
                {
                  t: "path",
                  d: "M250 90 L285 45 L320 90 Z",
                  fill: "url(#g-green)",
                },
                {
                  t: "path",
                  d: "M345 90 L380 45 L415 90 Z",
                  fill: "url(#g-green)",
                },
              ],
              labels: [
                { text: "sort by color", at: [90, 20], anchor: "middle" },
                { text: "sort by shape", at: [285, 120], anchor: "middle" },
              ],
              caption: "The same toys can be sorted by color or by shape.",
            },
          },
          {
            heading: "Count each group",
            body: "After sorting, count how many are in each group. '3 red, 2 blue' is data about your collection.",
          },
        ],
        keyFormulas: [
          {
            name: "Sorting",
            statement:
              "Choose one rule (color/shape/size/type); group objects that share it.",
          },
        ],
        workedExample: {
          problem: "Sort: 3 red, 2 blue, 1 green. How many red? How many blue?",
          solution: "Red: 3, Blue: 2. **3 red, 2 blue.**",
          figure: {
            kind: "labeled",
            view: { width: 380, height: 160 },
            shapes: [
              { t: "circle", cx: 60, cy: 50, r: 16, fill: "url(#g-rose)" },
              { t: "circle", cx: 115, cy: 50, r: 16, fill: "url(#g-rose)" },
              { t: "circle", cx: 170, cy: 50, r: 16, fill: "url(#g-rose)" },
              { t: "circle", cx: 255, cy: 50, r: 16, fill: "url(#g-blue)" },
              { t: "circle", cx: 310, cy: 50, r: 16, fill: "url(#g-blue)" },
              { t: "circle", cx: 200, cy: 120, r: 16, fill: "url(#g-green)" },
            ],
            labels: [
              { text: "red: 3", at: [115, 20], anchor: "middle" },
              { text: "blue: 2", at: [282, 20], anchor: "middle" },
              { text: "green: 1", at: [200, 155], anchor: "middle" },
            ],
            caption: "Sorted by color: 3 red, 2 blue, 1 green.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u4-sort-classify-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "You sort blocks by color. Where does a blue block go?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "With the red blocks",
              },
              {
                id: "b",
                text: "With the blue blocks",
              },
              {
                id: "c",
                text: "With the round blocks",
              },
              {
                id: "d",
                text: "Anywhere",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Sort by color: blue goes with blue.",
              },
            ],
            steps: [
              {
                reasoning: "Sort by color: blue goes with blue.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**With blue**",
            commonErrors: ["Mixes colors together."],
          },
        },
        {
          id: "mpk-u4-sort-classify-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a way to sort these shapes? triangle, circle, triangle, circle",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "By color",
              },
              {
                id: "b",
                text: "By shape",
              },
              {
                id: "c",
                text: "By name only",
              },
              {
                id: "d",
                text: "Randomly",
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
                  "Triangles together, circles together — sorting by shape.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Triangles together, circles together — sorting by shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**By shape**",
            commonErrors: ["Cannot see shape differences."],
          },
        },
        {
          id: "mpk-u4-sort-classify-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sort: 4 red blocks, 2 blue blocks. How many blocks total?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Total",
                answer: 6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "4 + 2 = 6.",
              },
            ],
            steps: [
              {
                reasoning: "4 + 2 = 6.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: ["Counts only one color."],
          },
        },
        {
          id: "mpk-u4-sort-classify-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "After sorting by size, the 'big' group has...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "small objects",
              },
              {
                id: "b",
                text: "big objects",
              },
              {
                id: "c",
                text: "mixed objects",
              },
              {
                id: "d",
                text: "no objects",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Each group holds objects sharing the sort feature.",
              },
            ],
            steps: [
              {
                reasoning: "Each group holds objects sharing the sort feature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Big objects**",
            commonErrors: ["Thinks groups mix sizes."],
          },
        },
        {
          id: "mpk-u4-sort-classify-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "You have buttons in red, blue and green. Explain how you would sort them and what you would count.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Choose a rule",
                statement: "Sort by color: red, blue, green groups.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Make one group per color.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning:
                      "Count each group: e.g., 3 red, 2 blue, 4 green.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**Sort by color into 3 groups, then count each group.**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Sorts by two rules at once.",
              "Does not count the groups.",
            ],
          },
        },
        {
          id: "mpk-u4-sort-classify-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sort" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Put things into categories.",
              },
              {
                id: "b",
                text: "Group objects that are alike.",
              },
              {
                id: "c",
                text: "A set of objects that share a feature.",
              },
              {
                id: "d",
                text: "Sharing the same feature.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sort" means Group objects that are alike.',
              },
            ],
            steps: [
              {
                reasoning: '"Sort" means Group objects that are alike.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sort** = Group objects that are alike.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u4-sort-classify-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Classify" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A set of objects that share a feature.",
              },
              {
                id: "b",
                text: "Sharing the same feature.",
              },
              {
                id: "c",
                text: "A named group like 'red things' or 'round things'.",
              },
              {
                id: "d",
                text: "Put things into categories.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Classify" means Put things into categories.',
              },
            ],
            steps: [
              {
                reasoning: '"Classify" means Put things into categories.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Classify** = Put things into categories.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u4-sort-classify-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Group" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Sharing the same feature.",
              },
              {
                id: "b",
                text: "A set of objects that share a feature.",
              },
              {
                id: "c",
                text: "A named group like 'red things' or 'round things'.",
              },
              {
                id: "d",
                text: "Group objects that are alike.",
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
                  '"Group" means A set of objects that share a feature.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Group" means A set of objects that share a feature.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group** = A set of objects that share a feature.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u4-sort-classify-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows a pile of shapes. How many triangles are in the pile?",
          figure: {
            kind: "labeled",
            view: { width: 420, height: 160 },
            shapes: [
              { t: "circle", cx: 55, cy: 55, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 115, cy: 55, r: 18, fill: "url(#g-blue)" },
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
                t: "path",
                d: "M230 95 L270 40 L310 95 Z",
                fill: "url(#g-rose)",
              },
              {
                t: "path",
                d: "M345 95 L385 40 L425 95 Z",
                fill: "url(#g-rose)",
              },
            ],
            labels: [{ text: "shape pile", at: [210, 15], anchor: "middle" }],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Triangles", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Shape names",
                statement: "A triangle has 3 sides; count only the triangles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the shapes with 3 sides: there are 2 triangles (the red ones).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: [
              "Counts every shape in the pile instead of only triangles.",
            ],
          },
        },
        {
          id: "mpk-u4-sort-classify-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows shapes sorted by type. Which shape is there the most of?",
          figure: {
            kind: "labeled",
            view: { width: 420, height: 160 },
            shapes: [
              { t: "circle", cx: 55, cy: 55, r: 17, fill: "url(#g-blue)" },
              { t: "circle", cx: 110, cy: 55, r: 17, fill: "url(#g-blue)" },
              { t: "circle", cx: 165, cy: 55, r: 17, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 230,
                y: 37,
                w: 34,
                h: 34,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 280,
                y: 37,
                w: 34,
                h: 34,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "path",
                d: "M355 95 L385 50 L415 95 Z",
                fill: "url(#g-rose)",
              },
            ],
            labels: [
              { text: "circles", at: [110, 20], anchor: "middle" },
              { text: "squares", at: [272, 20], anchor: "middle" },
              { text: "triangle", at: [385, 120], anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Circles" },
              { id: "b", text: "Squares" },
              { id: "c", text: "Triangles" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count each group",
                statement:
                  "3 circles, 2 squares, 1 triangle — circles are the most.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each shape: 3 circles, 2 squares, 1 triangle. Circles have the biggest count.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Circles**",
            commonErrors: [
              "Picks the shape that looks biggest instead of counting.",
            ],
          },
        },
      ],
    },
  ],
};
