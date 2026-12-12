import type { Lesson } from "../../../types.ts";

export const lesson62: Lesson = {
  id: "m0-u6-lesson-6-2",
  code: "6-2",
  title: "Compare Weights",
  goal: "I CAN compare two objects by weight using a balance scale.",
  standards: ["K.MD.A.2"],
  vocabulary: [
    { term: "Weight", definition: "How heavy something is." },
    { term: "Heavy", definition: "Weighs a lot." },
    { term: "Light", definition: "Weighs a little." },
    { term: "Balance", definition: "A scale that compares weight." },
    { term: "Heavier", definition: "Weighs more." },
    { term: "Lighter", definition: "Weighs less." },
    { term: "Sink", definition: "Go down in water due to weight." },
  ],
  concepts: [
    {
      id: "m0-u6-compare-weight",
      title: "Comparing weights",
      skill: "Compare objects by weight using a balance scale or by lifting.",
      lesson: {
        sections: [
          {
            heading: "Heavy and light",
            body: "**Weight** is how heavy something is. A rock is **heavy**; a feather is **light**. You can compare by lifting or with a **balance scale**.",
          },
          {
            heading: "Using a balance",
            body: "On a balance scale, the **heavier** object makes its side go **down**; the **lighter** side goes **up**. This shows which weighs more.",
          },
        ],
        keyFormulas: [
          {
            name: "Compare weight",
            statement: "Heavier side goes down on balance scale.",
          },
        ],
        workedExample: {
          problem:
            "On a balance, a rock side goes down and a feather side goes up. Which is heavier?",
          solution: "The **rock** is heavier — its side went down.",
          figure: {
            kind: "labeled",
            view: { width: 240, height: 236 },
            shapes: [
              {
                t: "line",
                x1: 41.66240789170031,
                y1: 142.23265694622984,
                x2: 120,
                y2: 118,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 120,
                y1: 118,
                x2: 198.3375921082997,
                y2: 93.76734305377016,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "path",
                d: "M120 122 L96 184 L144 184 Z",
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              { t: "rect", x: 78, y: 184, w: 84, h: 9, rx: 3, fill: "#64748b" },
              {
                t: "line",
                x1: 41.66240789170031,
                y1: 142.23265694622984,
                x2: 41.66240789170031,
                y2: 166.23265694622984,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 22.662407891700312,
                y1: 166.23265694622984,
                x2: 60.66240789170031,
                y2: 166.23265694622984,
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "ellipse",
                cx: 41.66240789170031,
                cy: 170.23265694622984,
                rx: 19,
                ry: 6,
                fill: "#cbd5e1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 30.662407891700312,
                y: 144.23265694622984,
                w: 22,
                h: 14,
                rx: 3,
                fill: "#e07b39",
                stroke: "#334155",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 198.3375921082997,
                y1: 93.76734305377016,
                x2: 198.3375921082997,
                y2: 117.76734305377016,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 179.3375921082997,
                y1: 117.76734305377016,
                x2: 217.3375921082997,
                y2: 117.76734305377016,
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "ellipse",
                cx: 198.3375921082997,
                cy: 121.76734305377016,
                rx: 19,
                ry: 6,
                fill: "#cbd5e1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 187.3375921082997,
                y: 95.76734305377016,
                w: 22,
                h: 14,
                rx: 3,
                fill: "#e07b39",
                stroke: "#334155",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "rock",
                at: [41.66240789170031, 192.23265694622984],
                anchor: "middle",
              },
              {
                text: "feather",
                at: [198.3375921082997, 143.76734305377016],
                anchor: "middle",
              },
            ],
            caption: "The rock side goes down",
          },
        },
      },
      questions: [
        {
          id: "m0-u6-compare-weight-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is heavier: a rock or a feather?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "feather",
              },
              {
                id: "b",
                text: "rock",
              },
              {
                id: "c",
                text: "they weigh the same",
              },
              {
                id: "d",
                text: "cannot tell",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Rock is much heavier than feather.",
              },
            ],
            steps: [
              {
                reasoning: "Rock is much heavier than feather.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**rock**",
            commonErrors: ["Picks feather."],
          },
        },
        {
          id: "m0-u6-compare-weight-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "On a balance scale, the heavier object makes its side...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "go up",
              },
              {
                id: "b",
                text: "go down",
              },
              {
                id: "c",
                text: "stay level",
              },
              {
                id: "d",
                text: "disappear",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Heavier side goes down.",
              },
            ],
            steps: [
              {
                reasoning: "Heavier side goes down.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**go down**",
            commonErrors: ["Reverses rule."],
          },
        },
        {
          id: "m0-u6-compare-weight-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Compare two objects by weight (lift them or use a balance). Which is heavier? Which is lighter?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["skill", "Compare weight", "Heavier = weighs more."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["skill", "Compare weight", "Heavier = weighs more."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Compares weights correctly.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            commonErrors: ["**e.g., 'Book is heavier than pencil.'**"],
          },
        },
        {
          id: "m0-u6-compare-weight-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Light' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "weighs a lot",
              },
              {
                id: "b",
                text: "weighs a little",
              },
              {
                id: "c",
                text: "very big",
              },
              {
                id: "d",
                text: "very hard",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Light = weighs a little.",
              },
            ],
            steps: [
              {
                reasoning: "Light = weighs a little.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**weighs a little**",
            commonErrors: ["Confuses with heavy."],
          },
        },
        {
          id: "m0-u6-compare-weight-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Use a balance scale to compare two objects. Which side went down? What does that tell you?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Balance scale",
                statement: "Down side = heavier.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "Uses scale correctly.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "Interprets result.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "**Heavier side went down = that object weighs more**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: ["Cannot use scale.", "Wrong interpretation."],
          },
        },
        {
          id: "m0-u6-compare-weight-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Weight" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Weighs a lot.",
              },
              {
                id: "b",
                text: "How heavy something is.",
              },
              {
                id: "c",
                text: "Weighs a little.",
              },
              {
                id: "d",
                text: "A scale that compares weight.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Weight" means How heavy something is.',
              },
            ],
            steps: [
              {
                reasoning: '"Weight" means How heavy something is.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Weight** = How heavy something is.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u6-compare-weight-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Heavy" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Weighs a little.",
              },
              {
                id: "b",
                text: "A scale that compares weight.",
              },
              {
                id: "c",
                text: "Weighs more.",
              },
              {
                id: "d",
                text: "Weighs a lot.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Heavy" means Weighs a lot.',
              },
            ],
            steps: [
              {
                reasoning: '"Heavy" means Weighs a lot.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Heavy** = Weighs a lot.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u6-compare-weight-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Light" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A scale that compares weight.",
              },
              {
                id: "b",
                text: "Weighs a little.",
              },
              {
                id: "c",
                text: "Weighs more.",
              },
              {
                id: "d",
                text: "Weighs less.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Light" means Weighs a little.',
              },
            ],
            steps: [
              {
                reasoning: '"Light" means Weighs a little.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Light** = Weighs a little.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u6-compare-weight-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows a balance. Which side is heavier?",
          figure: {
            kind: "labeled",
            view: {
              width: 240,
              height: 236,
            },
            shapes: [
              {
                t: "line",
                x1: 41.66240789170031,
                y1: 93.76734305377016,
                x2: 120,
                y2: 118,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 120,
                y1: 118,
                x2: 198.3375921082997,
                y2: 142.23265694622984,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "path",
                d: "M120 122 L96 184 L144 184 Z",
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 78,
                y: 184,
                w: 84,
                h: 9,
                rx: 3,
                fill: "#64748b",
              },
              {
                t: "line",
                x1: 41.66240789170031,
                y1: 93.76734305377016,
                x2: 41.66240789170031,
                y2: 117.76734305377016,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 22.662407891700312,
                y1: 117.76734305377016,
                x2: 60.66240789170031,
                y2: 117.76734305377016,
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "ellipse",
                cx: 41.66240789170031,
                cy: 121.76734305377016,
                rx: 19,
                ry: 6,
                fill: "#cbd5e1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 30.662407891700312,
                y: 95.76734305377016,
                w: 22,
                h: 14,
                rx: 3,
                fill: "#e07b39",
                stroke: "#334155",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 198.3375921082997,
                y1: 142.23265694622984,
                x2: 198.3375921082997,
                y2: 166.23265694622984,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 179.3375921082997,
                y1: 166.23265694622984,
                x2: 217.3375921082997,
                y2: 166.23265694622984,
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "ellipse",
                cx: 198.3375921082997,
                cy: 170.23265694622984,
                rx: 19,
                ry: 6,
                fill: "#cbd5e1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 187.3375921082997,
                y: 144.23265694622984,
                w: 22,
                h: 14,
                rx: 3,
                fill: "#e07b39",
                stroke: "#334155",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "book",
                at: [41.66240789170031, 143.76734305377016],
                anchor: "middle",
              },
              {
                text: "feather",
                at: [198.3375921082997, 192.23265694622984],
                anchor: "middle",
              },
            ],
            caption: "A balance scale",
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Side A",
              },
              {
                id: "b",
                text: "Side B",
              },
              {
                id: "c",
                text: "They weigh the same",
              },
              {
                id: "d",
                text: "You cannot tell",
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
                  "The right side went down, and the heavier side of a balance goes down — so side B is heavier.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Look at which side of the beam is lower. The right side is lower, so side B is heavier.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Side B",
          },
        },
        {
          id: "m0-u6-compare-weight-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows a balance that is level. What does that tell us about the two objects?",
          figure: {
            kind: "labeled",
            view: {
              width: 240,
              height: 236,
            },
            shapes: [
              {
                t: "line",
                x1: 38,
                y1: 118,
                x2: 120,
                y2: 118,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 120,
                y1: 118,
                x2: 202,
                y2: 118,
                stroke: "#334155",
                strokeWidth: 4,
              },
              {
                t: "path",
                d: "M120 122 L96 184 L144 184 Z",
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 78,
                y: 184,
                w: 84,
                h: 9,
                rx: 3,
                fill: "#64748b",
              },
              {
                t: "line",
                x1: 38,
                y1: 118,
                x2: 38,
                y2: 142,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 19,
                y1: 142,
                x2: 57,
                y2: 142,
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "ellipse",
                cx: 38,
                cy: 146,
                rx: 19,
                ry: 6,
                fill: "#cbd5e1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 27,
                y: 120,
                w: 22,
                h: 14,
                rx: 3,
                fill: "#e07b39",
                stroke: "#334155",
                strokeWidth: 1,
              },
              {
                t: "line",
                x1: 202,
                y1: 118,
                x2: 202,
                y2: 142,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 183,
                y1: 142,
                x2: 221,
                y2: 142,
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "ellipse",
                cx: 202,
                cy: 146,
                rx: 19,
                ry: 6,
                fill: "#cbd5e1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 191,
                y: 120,
                w: 22,
                h: 14,
                rx: 3,
                fill: "#e07b39",
                stroke: "#334155",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "apple",
                at: [38, 168],
                anchor: "middle",
              },
              {
                text: "orange",
                at: [202, 168],
                anchor: "middle",
              },
            ],
            caption: "A level balance",
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They weigh the same",
              },
              {
                id: "b",
                text: "Side A is heavier",
              },
              {
                id: "c",
                text: "Side B is heavier",
              },
              {
                id: "d",
                text: "You cannot tell",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "A level balance means both sides weigh the same.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The beam is level (horizontal). Both pans are at the same height, so the objects weigh the same.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** They weigh the same",
          },
        },
      ],
    },
  ],
};
