import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "mpk-u6-lesson-6-3",
  code: "6-3",
  title: "Sort by Attributes",
  goal: "I CAN sort objects by color, shape, size and type.",
  standards: ["ELOF-PK.MATH.SORT.1"],
  vocabulary: [
    { term: "Attribute", definition: "A feature like color, shape or size." },
    { term: "Color sort", definition: "Group by color." },
    { term: "Shape sort", definition: "Group by shape." },
    { term: "Size sort", definition: "Group by big/small." },
    { term: "Type sort", definition: "Group by what kind of thing it is." },
  ],
  concepts: [
    {
      id: "mpk-u6-sort-attributes",
      title: "Sorting by attributes",
      skill: "Sort the same collection by different attributes.",
      lesson: {
        sections: [
          {
            heading: "Different sorts",
            body: "The same blocks can be sorted by **color** (reds together), **shape** (squares together), **size** (big together) or **type** (animals together). Each sort uses one attribute.",
            figure: {
              kind: "labeled",
              view: { width: 440, height: 170 },
              shapes: [
                { t: "circle", cx: 60, cy: 50, r: 18, fill: "url(#g-rose)" },
                { t: "circle", cx: 115, cy: 50, r: 18, fill: "url(#g-rose)" },
                {
                  t: "rect",
                  x: 175,
                  y: 32,
                  w: 36,
                  h: 36,
                  rx: 5,
                  fill: "url(#g-blue)",
                },
                {
                  t: "rect",
                  x: 225,
                  y: 32,
                  w: 36,
                  h: 36,
                  rx: 5,
                  fill: "url(#g-blue)",
                },
                {
                  t: "path",
                  d: "M300 80 L330 35 L360 80 Z",
                  fill: "url(#g-rose)",
                },
                { t: "circle", cx: 60, cy: 125, r: 26, fill: "url(#g-rose)" },
                {
                  t: "rect",
                  x: 150,
                  y: 100,
                  w: 52,
                  h: 52,
                  rx: 6,
                  fill: "url(#g-blue)",
                },
                {
                  t: "path",
                  d: "M250 130 L290 75 L330 130 Z",
                  fill: "url(#g-rose)",
                },
                {
                  t: "path",
                  d: "M360 130 L400 75 L440 130 Z",
                  fill: "url(#g-rose)",
                },
              ],
              labels: [
                { text: "by color", at: [190, 15], anchor: "middle" },
                { text: "by shape", at: [330, 155], anchor: "middle" },
              ],
              caption: "The same objects sorted two different ways.",
            },
          },
          {
            heading: "Re-sort",
            body: "Try sorting the same objects two ways: first by color, then by shape. The groups change but the objects stay the same.",
          },
        ],
        keyFormulas: [
          {
            name: "Sort",
            statement: "Pick ONE attribute; group objects sharing it.",
          },
        ],
        workedExample: {
          problem: "Sort by color: red, blue, red, blue, red.",
          solution: "Red group: 3, Blue group: 2. **3 red, 2 blue.**",
          figure: {
            kind: "labeled",
            view: { width: 380, height: 160 },
            shapes: [
              { t: "circle", cx: 60, cy: 50, r: 16, fill: "url(#g-rose)" },
              { t: "circle", cx: 115, cy: 50, r: 16, fill: "url(#g-rose)" },
              { t: "circle", cx: 170, cy: 50, r: 16, fill: "url(#g-rose)" },
              {
                t: "rect",
                x: 230,
                y: 34,
                w: 32,
                h: 32,
                rx: 5,
                fill: "url(#g-blue)",
              },
              {
                t: "rect",
                x: 280,
                y: 34,
                w: 32,
                h: 32,
                rx: 5,
                fill: "url(#g-blue)",
              },
            ],
            labels: [
              { text: "red: 3", at: [115, 20], anchor: "middle" },
              { text: "blue: 2", at: [256, 20], anchor: "middle" },
            ],
            caption: "Sorted by color: 3 red and 2 blue.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u6-sort-attributes-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sort by shape: triangle, circle, triangle, circle, triangle. Which group has triangles?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Positions 1, 3, 5",
              },
              {
                id: "b",
                text: "Positions 2, 4",
              },
              {
                id: "c",
                text: "All of them",
              },
              {
                id: "d",
                text: "None",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Triangles at positions 1, 3, 5.",
              },
            ],
            steps: [
              {
                reasoning: "Triangles at positions 1, 3, 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Positions 1, 3, 5**",
            commonErrors: ["Cannot track positions."],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Sorting by color means grouping objects that...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "are the same shape",
              },
              {
                id: "b",
                text: "are the same color",
              },
              {
                id: "c",
                text: "are the same size",
              },
              {
                id: "d",
                text: "are the same type",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Color sort groups by color.",
              },
            ],
            steps: [
              {
                reasoning: "Color sort groups by color.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Same color**",
            commonErrors: ["Confuses attributes."],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sort by size: big, small, big, small, big. How many big objects?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Big",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count big: positions 1,3,5 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Count big: positions 1,3,5 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Counts all objects."],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "You sorted blocks by color, then by shape. What changed?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The blocks themselves",
              },
              {
                id: "b",
                text: "The groups they are in",
              },
              {
                id: "c",
                text: "Nothing",
              },
              {
                id: "d",
                text: "The colors",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Same blocks, different grouping rule.",
              },
            ],
            steps: [
              {
                reasoning: "Same blocks, different grouping rule.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**The groups**",
            commonErrors: ["Thinks sorting changes the objects."],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Take 6 objects. Sort them by color, then re-sort by shape. Describe what stayed the same and what changed.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Two sorts",
                statement: "Same objects, different attribute each time.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Objects stayed the same; groups changed.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Correctly describes both sorts.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "**Objects same; groups differ by attribute**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Thinks objects change when re-sorted.",
              "Only does one sort.",
            ],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Attribute" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Group by color.",
              },
              {
                id: "b",
                text: "A feature like color, shape or size.",
              },
              {
                id: "c",
                text: "Group by shape.",
              },
              {
                id: "d",
                text: "Group by big/small.",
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
                  '"Attribute" means A feature like color, shape or size.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Attribute" means A feature like color, shape or size.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Attribute** = A feature like color, shape or size.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Color sort" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Group by shape.",
              },
              {
                id: "b",
                text: "Group by big/small.",
              },
              {
                id: "c",
                text: "Group by what kind of thing it is.",
              },
              {
                id: "d",
                text: "Group by color.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Color sort" means Group by color.',
              },
            ],
            steps: [
              {
                reasoning: '"Color sort" means Group by color.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Color sort** = Group by color.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Shape sort" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Group by big/small.",
              },
              {
                id: "b",
                text: "Group by shape.",
              },
              {
                id: "c",
                text: "Group by what kind of thing it is.",
              },
              {
                id: "d",
                text: "A feature like color, shape or size.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Shape sort" means Group by shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Shape sort" means Group by shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Shape sort** = Group by shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows a mixed-up pile of shapes. How many RED shapes are in the pile?",
          figure: {
            kind: "labeled",
            view: { width: 440, height: 160 },
            shapes: [
              { t: "circle", cx: 55, cy: 55, r: 18, fill: "url(#g-rose)" },
              {
                t: "rect",
                x: 40,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-blue)",
              },
              { t: "circle", cx: 125, cy: 55, r: 18, fill: "url(#g-blue)" },
              {
                t: "path",
                d: "M190 95 L222 40 L254 95 Z",
                fill: "url(#g-rose)",
              },
              {
                t: "rect",
                x: 275,
                y: 105,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-blue)",
              },
              { t: "circle", cx: 345, cy: 55, r: 18, fill: "url(#g-rose)" },
              {
                t: "path",
                d: "M390 95 L422 40 L454 95 Z",
                fill: "url(#g-rose)",
              },
            ],
            labels: [{ text: "mixed pile", at: [220, 15], anchor: "middle" }],
          },
          response: { type: "numeric", parts: [{ label: "Red", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sort by color",
                statement:
                  "Red shapes are the rose-coloured ones: circle, triangle, circle, triangle = 4.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find every red shape: 1 circle, 1 triangle, 1 circle, 1 triangle — 4 red shapes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: [
              "Counts all the shapes instead of only the red ones.",
            ],
          },
        },
        {
          id: "mpk-u6-sort-attributes-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows shapes sorted by SHAPE. Which group has more shapes — circles or squares?",
          figure: {
            kind: "labeled",
            view: { width: 440, height: 160 },
            shapes: [
              { t: "circle", cx: 60, cy: 55, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 115, cy: 55, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 170, cy: 55, r: 18, fill: "url(#g-blue)" },
              {
                t: "rect",
                x: 250,
                y: 37,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
              {
                t: "rect",
                x: 305,
                y: 37,
                w: 36,
                h: 36,
                rx: 5,
                fill: "url(#g-green)",
              },
            ],
            labels: [
              { text: "circles", at: [115, 20], anchor: "middle" },
              { text: "squares", at: [278, 20], anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Circles" },
              { id: "b", text: "Squares" },
              { id: "c", text: "They have the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count each group",
                statement: "3 circles and 2 squares — circles have more.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each group: 3 circles, 2 squares. Circles have the bigger group.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Circles**",
            commonErrors: ["Picks squares because each square looks bigger."],
          },
        },
      ],
    },
  ],
};
