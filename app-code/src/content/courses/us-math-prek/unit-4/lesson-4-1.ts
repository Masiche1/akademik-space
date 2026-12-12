import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "mpk-u4-lesson-4-1",
  code: "4-1",
  title: "Compare Lengths",
  goal: "I CAN tell which object is longer or shorter.",
  standards: ["ELOF-PK.MATH.MEAS.1"],
  vocabulary: [
    { term: "Longer", definition: "Greater length; stretches farther." },
    { term: "Shorter", definition: "Less length." },
    { term: "Tall", definition: "Greater height." },
    {
      term: "Measure",
      definition: "Find out how long, tall or heavy something is.",
    },
    {
      term: "Compare",
      definition: "Look at two things and say how they are different.",
    },
  ],
  concepts: [
    {
      id: "mpk-u4-compare-length",
      title: "Comparing lengths",
      skill: "Directly compare two objects by length.",
      lesson: {
        sections: [
          {
            heading: "Line them up",
            body: "To compare lengths, **line up one end** of both objects and see which sticks out farther. The one that sticks out is **longer**.",
            figure: {
              kind: "labeled",
              view: { width: 400, height: 130 },
              shapes: [
                {
                  t: "rect",
                  x: 40,
                  y: 35,
                  w: 300,
                  h: 24,
                  rx: 12,
                  fill: "url(#g-rose)",
                },
                {
                  t: "rect",
                  x: 40,
                  y: 85,
                  w: 180,
                  h: 24,
                  rx: 12,
                  fill: "url(#g-blue)",
                },
              ],
              labels: [
                { text: "ribbon", at: [340, 30], anchor: "middle" },
                { text: "string", at: [230, 80], anchor: "middle" },
                { text: "same start", at: [40, 125], anchor: "middle" },
              ],
              caption:
                "Both start at the same end — the ribbon sticks out farther, so it is longer.",
            },
          },
          {
            heading: "Use words",
            body: "Say **longer than**, **shorter than**, or **the same length**. 'The pencil is longer than the crayon.'",
          },
        ],
        keyFormulas: [
          {
            name: "Compare length",
            statement: "Line up ends; the object that sticks out is longer.",
          },
        ],
        workedExample: {
          problem:
            "A ribbon is 5 blocks long. A string is 3 blocks long. Which is longer?",
          solution: "5 > 3, so the **ribbon is longer**.",
          figure: {
            kind: "labeled",
            view: { width: 400, height: 140 },
            shapes: [
              {
                t: "rect",
                x: 30,
                y: 30,
                w: 250,
                h: 24,
                rx: 6,
                fill: "url(#g-rose)",
              },
              {
                t: "rect",
                x: 30,
                y: 90,
                w: 150,
                h: 24,
                rx: 6,
                fill: "url(#g-blue)",
              },
            ],
            labels: [
              { text: "ribbon: 5 blocks", at: [280, 25], anchor: "middle" },
              { text: "string: 3 blocks", at: [180, 85], anchor: "middle" },
            ],
            caption: "5 blocks is more than 3 blocks — the ribbon is longer.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u4-compare-length-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is longer: a pencil or a crayon?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The crayon",
              },
              {
                id: "b",
                text: "The pencil",
              },
              {
                id: "c",
                text: "They are the same",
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
                statement: "A pencil is usually longer than a crayon.",
              },
            ],
            steps: [
              {
                reasoning: "A pencil is usually longer than a crayon.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**The pencil**",
            commonErrors: ["Picks the thicker-looking object."],
          },
        },
        {
          id: "mpk-u4-compare-length-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two sticks are lined up at one end. The red stick sticks out farther. The red stick is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "shorter",
              },
              {
                id: "b",
                text: "longer",
              },
              {
                id: "c",
                text: "the same",
              },
              {
                id: "d",
                text: "heavier",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Sticking out farther means longer.",
              },
            ],
            steps: [
              {
                reasoning: "Sticking out farther means longer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Longer**",
            commonErrors: ["Thinks sticking out means shorter."],
          },
        },
        {
          id: "mpk-u4-compare-length-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A train is 8 cubes long. A car is 4 cubes long. How many cubes longer is the train?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Longer by",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "8 - 4 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "8 - 4 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Adds 8 + 4."],
          },
        },
        {
          id: "mpk-u4-compare-length-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "To compare fairly, where should the objects start?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "At opposite ends",
              },
              {
                id: "b",
                text: "At the same end, lined up",
              },
              {
                id: "c",
                text: "Anywhere",
              },
              {
                id: "d",
                text: "On top of each other",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Lining up one end makes the comparison fair.",
              },
            ],
            steps: [
              {
                reasoning: "Lining up one end makes the comparison fair.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Same end, lined up**",
            commonErrors: ["Compares without lining up."],
          },
        },
        {
          id: "mpk-u4-compare-length-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "You have a short stick and a long stick. Explain how you would show which is longer.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Line up ends",
                statement:
                  "Put one end of each stick together and look at the other ends.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "The stick whose far end sticks out is longer.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Say 'longer than' or 'shorter than'.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**Line up the ends; the one that sticks out is longer.**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Just guesses without lining up.",
              "Compares the wrong ends.",
            ],
          },
        },
        {
          id: "mpk-u4-compare-length-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Longer" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Less length.",
              },
              {
                id: "b",
                text: "Greater length; stretches farther.",
              },
              {
                id: "c",
                text: "Greater height.",
              },
              {
                id: "d",
                text: "Find out how long, tall or heavy something is.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Longer" means Greater length; stretches farther.',
              },
            ],
            steps: [
              {
                reasoning: '"Longer" means Greater length; stretches farther.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Longer** = Greater length; stretches farther.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u4-compare-length-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Shorter" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Greater height.",
              },
              {
                id: "b",
                text: "Find out how long, tall or heavy something is.",
              },
              {
                id: "c",
                text: "Look at two things and say how they are different.",
              },
              {
                id: "d",
                text: "Less length.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Shorter" means Less length.',
              },
            ],
            steps: [
              {
                reasoning: '"Shorter" means Less length.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Shorter** = Less length.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u4-compare-length-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Tall" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Find out how long, tall or heavy something is.",
              },
              {
                id: "b",
                text: "Greater height.",
              },
              {
                id: "c",
                text: "Look at two things and say how they are different.",
              },
              {
                id: "d",
                text: "Greater length; stretches farther.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Tall" means Greater height.',
              },
            ],
            steps: [
              {
                reasoning: '"Tall" means Greater height.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tall** = Greater height.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u4-compare-length-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows two ribbons lined up at one end. Which ribbon is longer?",
          figure: {
            kind: "labeled",
            view: { width: 400, height: 130 },
            shapes: [
              {
                t: "rect",
                x: 40,
                y: 30,
                w: 290,
                h: 24,
                rx: 12,
                fill: "url(#g-rose)",
              },
              {
                t: "rect",
                x: 40,
                y: 85,
                w: 170,
                h: 24,
                rx: 12,
                fill: "url(#g-blue)",
              },
            ],
            labels: [
              { text: "Ribbon A", at: [200, 22], anchor: "middle" },
              { text: "Ribbon B", at: [125, 77], anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ribbon A" },
              { id: "b", text: "Ribbon B" },
              { id: "c", text: "They are the same length" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Compare lengths",
                statement:
                  "Lined up at one end, the object that sticks out farther is longer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both ribbons start at the same end. Ribbon A sticks out farther, so Ribbon A is longer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Ribbon A**",
            commonErrors: [
              "Picks the ribbon that looks thicker instead of longer.",
            ],
          },
        },
        {
          id: "mpk-u4-compare-length-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows three sticks lined up. How many sticks are shorter than the longest stick?",
          figure: {
            kind: "labeled",
            view: { width: 400, height: 180 },
            shapes: [
              {
                t: "rect",
                x: 40,
                y: 30,
                w: 300,
                h: 22,
                rx: 11,
                fill: "url(#g-slate)",
              },
              {
                t: "rect",
                x: 40,
                y: 80,
                w: 210,
                h: 22,
                rx: 11,
                fill: "url(#g-slate)",
              },
              {
                t: "rect",
                x: 40,
                y: 130,
                w: 120,
                h: 22,
                rx: 11,
                fill: "url(#g-slate)",
              },
            ],
            labels: [
              { text: "stick 1", at: [190, 22], anchor: "middle" },
              { text: "stick 2", at: [145, 72], anchor: "middle" },
              { text: "stick 3", at: [100, 122], anchor: "middle" },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Shorter", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Compare lengths",
                statement:
                  "The top stick is longest; the other two are shorter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stick 1 is the longest. Sticks 2 and 3 are both shorter, so 2 sticks are shorter.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Counts the longest stick itself."],
          },
        },
      ],
    },
  ],
};
