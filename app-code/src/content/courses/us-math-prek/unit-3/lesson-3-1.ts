import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "mpk-u3-lesson-3-1",
  code: "3-1",
  title: "Join Groups to Add",
  goal: "I CAN put two groups together and say how many in all.",
  standards: ["ELOF-PK.MATH.ADD.1"],
  vocabulary: [
    { term: "Add", definition: "Put groups together to find how many in all." },
    { term: "Join", definition: "Combine two groups into one." },
    { term: "In all", definition: "The total after joining." },
    { term: "Plus", definition: "The addition sign: +" },
    { term: "Sum", definition: "The answer to an addition problem." },
  ],
  concepts: [
    {
      id: "mpk-u3-join-groups",
      title: "Joining groups",
      skill: "Add two small groups within 10.",
      lesson: {
        sections: [
          {
            heading: "Put together",
            body: "When we add, we **join** two groups into one big group. 2 apples + 1 apple = 3 apples. Count all the objects to check.",
            figure: {
              kind: "labeled",
              view: { width: 380, height: 120 },
              shapes: [
                { t: "circle", cx: 60, cy: 60, r: 18, fill: "url(#g-rose)" },
                { t: "circle", cx: 110, cy: 60, r: 18, fill: "url(#g-rose)" },
                { t: "circle", cx: 200, cy: 60, r: 18, fill: "url(#g-green)" },
                { t: "circle", cx: 250, cy: 60, r: 18, fill: "url(#g-green)" },
                { t: "circle", cx: 300, cy: 60, r: 18, fill: "url(#g-green)" },
              ],
              labels: [
                { text: "2", at: [85, 20], anchor: "middle" },
                { text: "+", at: [155, 60], anchor: "middle" },
                { text: "3", at: [250, 20], anchor: "middle" },
                { text: "= ?", at: [330, 60], anchor: "middle" },
              ],
              caption: "2 + 3 = 5 in all.",
            },
          },
          {
            heading: "Use fingers or objects",
            body: "Hold up fingers for the first group, then add fingers for the second. Count all your fingers to find the sum.",
          },
        ],
        keyFormulas: [
          { name: "Addition", statement: "part + part = whole (in all)" },
        ],
        workedExample: {
          problem: "2 birds + 2 birds = ?",
          solution: "Join: 2 + 2 = **4 birds**.",
          figure: {
            kind: "labeled",
            view: { width: 280, height: 110 },
            shapes: [
              { t: "circle", cx: 60, cy: 55, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 120, cy: 55, r: 18, fill: "url(#g-blue)" },
              { t: "circle", cx: 180, cy: 55, r: 18, fill: "url(#g-green)" },
              { t: "circle", cx: 240, cy: 55, r: 18, fill: "url(#g-green)" },
            ],
            labels: [
              { text: "2 + 2", at: [150, 15], anchor: "middle" },
              { text: "= 4", at: [150, 100], anchor: "middle" },
            ],
            caption: "Two birds join two birds — 4 birds in all.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u3-join-groups-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 1 + 2?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count on from 1: 2, ..., 3. 1 + 2 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Count on from 1: 2, ..., 3. 1 + 2 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Counts both numbers again instead of counting on."],
          },
        },
        {
          id: "mpk-u3-join-groups-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 1 + 2?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3",
              },
              {
                id: "b",
                text: "4",
              },
              {
                id: "c",
                text: "1",
              },
              {
                id: "d",
                text: "6",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Make a ten or count on: 1 + 2 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Make a ten or count on: 1 + 2 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**3**",
            commonErrors: ["Adds the digits instead of the quantities."],
          },
        },
        {
          id: "mpk-u3-join-groups-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 2 + 2?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count on from 2: 3, ..., 4. 2 + 2 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "Count on from 2: 3, ..., 4. 2 + 2 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Counts both numbers again instead of counting on."],
          },
        },
        {
          id: "mpk-u3-join-groups-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "3 bears + 1 bear = ?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3",
              },
              {
                id: "b",
                text: "4",
              },
              {
                id: "c",
                text: "5",
              },
              {
                id: "d",
                text: "2",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "3 + 1 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "3 + 1 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**4**",
            commonErrors: ["Adds the wrong numbers."],
          },
        },
        {
          id: "mpk-u3-join-groups-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "1 red ball + 3 blue balls = ? balls in all",
          response: {
            type: "numeric",
            parts: [
              {
                label: "In all",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "1 + 3 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 3 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Counts only the red ball."],
          },
        },
        {
          id: "mpk-u3-join-groups-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "You have 2 crayons. Your friend gives you 2 more. How many crayons do you have now?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Join groups",
                statement: "Put both groups together and count all.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "2 + 2 = 4 crayons.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Counted all 4 crayons to check.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "**4 crayons**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: ["Adds 2 + 2 but says 3.", "Counts only one color."],
          },
        },
        {
          id: "mpk-u3-join-groups-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Add" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Combine two groups into one.",
              },
              {
                id: "b",
                text: "Put groups together to find how many in all.",
              },
              {
                id: "c",
                text: "The total after joining.",
              },
              {
                id: "d",
                text: "The addition sign: +",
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
                  '"Add" means Put groups together to find how many in all.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Add" means Put groups together to find how many in all.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Add** = Put groups together to find how many in all.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u3-join-groups-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Join" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The total after joining.",
              },
              {
                id: "b",
                text: "The addition sign: +",
              },
              {
                id: "c",
                text: "The answer to an addition problem.",
              },
              {
                id: "d",
                text: "Combine two groups into one.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Join" means Combine two groups into one.',
              },
            ],
            steps: [
              {
                reasoning: '"Join" means Combine two groups into one.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Join** = Combine two groups into one.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u3-join-groups-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows two groups of dots joined together. How many dots are there in all?",
          figure: {
            kind: "labeled",
            view: { width: 440, height: 130 },
            shapes: [
              { t: "circle", cx: 55, cy: 65, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 110, cy: 65, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 165, cy: 65, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 240, cy: 65, r: 16, fill: "url(#g-violet)" },
              { t: "circle", cx: 295, cy: 65, r: 16, fill: "url(#g-violet)" },
              { t: "circle", cx: 350, cy: 65, r: 16, fill: "url(#g-violet)" },
              { t: "circle", cx: 405, cy: 65, r: 16, fill: "url(#g-violet)" },
            ],
            labels: [
              { text: "Group A", at: [110, 20], anchor: "middle" },
              { text: "Group B", at: [325, 20], anchor: "middle" },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "In all", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Join groups",
                statement: "3 + 4 = 7 in all.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count all the dots: 3 in Group A and 4 in Group B, so 3 + 4 = 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7$",
            commonErrors: ["Counts only one group instead of both together."],
          },
        },
        {
          id: "mpk-u3-join-groups-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the picture. How many stars are there altogether?",
          figure: {
            kind: "labeled",
            view: { width: 400, height: 130 },
            shapes: [
              {
                t: "path",
                d: "M60 30 L68 52 L92 53 L74 68 L80 92 L60 78 L40 92 L46 68 L28 53 L52 52 Z",
                fill: "url(#g-amber)",
              },
              {
                t: "path",
                d: "M150 30 L158 52 L182 53 L164 68 L170 92 L150 78 L130 92 L136 68 L118 53 L142 52 Z",
                fill: "url(#g-amber)",
              },
              {
                t: "path",
                d: "M240 30 L248 52 L272 53 L254 68 L260 92 L240 78 L220 92 L226 68 L208 53 L232 52 Z",
                fill: "url(#g-amber)",
              },
              {
                t: "path",
                d: "M330 30 L338 52 L362 53 L344 68 L350 92 L330 78 L310 92 L316 68 L298 53 L322 52 Z",
                fill: "url(#g-amber)",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "4" },
              { id: "c", text: "5" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Join groups",
                statement: "Count all the stars: 4.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each star: 1, 2, 3, 4. There are 4 stars altogether.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**4**",
            commonErrors: ["Counts the points of a star instead of the stars."],
          },
        },
      ],
    },
  ],
};
