import type { Lesson } from "../../../types.ts";

export const lesson81: Lesson = {
  id: "m2-u8-lesson-8-1",
  code: "8-1",
  title: "Numbers Review",
  goal: "I CAN count, decompose, compare, add and subtract within 1000.",
  standards: ["2.NBT.A.1", "2.NBT.A.2", "2.NBT.A.4", "2.NBT.B.7", "2.OA.A.1"],
  vocabulary: [
    { term: "Count", definition: "Say numbers in order." },
    { term: "Place value", definition: "What digit is worth." },
    { term: "Compare", definition: "See which is more." },
    { term: "Add", definition: "Combine amounts." },
    { term: "Subtract", definition: "Take away." },
    { term: "Regroup", definition: "Carry or borrow." },
    { term: "Hundreds", definition: "Groups of hundred." },
    { term: "Tens", definition: "Groups of ten." },
  ],
  concepts: [
    {
      id: "m2-u8-review-numbers",
      title: "Numbers review",
      skill: "Combine all number skills: place value, addition, subtraction.",
      lesson: {
        sections: [
          {
            heading: "All number skills",
            body: "We **count** to 1000, **decompose** numbers, **compare** them, and **add/subtract** with **regrouping**.",
            figure: {
              kind: "labeled",
              view: { width: 340, height: 200 },
              shapes: [
                {
                  t: "rect",
                  x: 30,
                  y: 30,
                  w: 80,
                  h: 80,
                  fill: "url(#g-blue)",
                  stroke: "#1e3a8a",
                },
                {
                  t: "rect",
                  x: 140,
                  y: 70,
                  w: 90,
                  h: 20,
                  fill: "url(#g-amber)",
                  stroke: "#92400e",
                },
                {
                  t: "rect",
                  x: 250,
                  y: 70,
                  w: 16,
                  h: 16,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
                {
                  t: "rect",
                  x: 270,
                  y: 70,
                  w: 16,
                  h: 16,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
                {
                  t: "rect",
                  x: 290,
                  y: 70,
                  w: 16,
                  h: 16,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
                {
                  t: "rect",
                  x: 250,
                  y: 90,
                  w: 16,
                  h: 16,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
                {
                  t: "rect",
                  x: 270,
                  y: 90,
                  w: 16,
                  h: 16,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
                {
                  t: "rect",
                  x: 290,
                  y: 90,
                  w: 16,
                  h: 16,
                  fill: "url(#g-green)",
                  stroke: "#14532d",
                },
              ],
              labels: [
                { text: "4 hundreds = 400", at: [70, 145], anchor: "middle" },
                { text: "5 tens = 50", at: [185, 145], anchor: "middle" },
                { text: "6 ones = 6", at: [278, 145], anchor: "middle" },
              ],
              caption: "456 = 400 + 50 + 6: decompose by place value.",
            },
          },
          {
            heading: "Put it together",
            body: "Use all number skills.",
          },
        ],
        keyFormulas: [
          {
            name: "Numbers",
            statement: "Place value + add + subtract = number mastery.",
          },
        ],
        workedExample: {
          problem:
            "Decompose 456, compare to 465, add 456+234, subtract 456-234.",
          solution: "456=400+50+6; 456<465; 456+234=690; 456-234=222.",
          figure: {
            kind: "labeled",
            view: { width: 340, height: 200 },
            shapes: [
              {
                t: "rect",
                x: 30,
                y: 30,
                w: 80,
                h: 80,
                fill: "url(#g-blue)",
                stroke: "#1e3a8a",
              },
              {
                t: "rect",
                x: 140,
                y: 70,
                w: 90,
                h: 20,
                fill: "url(#g-amber)",
                stroke: "#92400e",
              },
              {
                t: "rect",
                x: 250,
                y: 70,
                w: 16,
                h: 16,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
              {
                t: "rect",
                x: 270,
                y: 70,
                w: 16,
                h: 16,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
              {
                t: "rect",
                x: 290,
                y: 70,
                w: 16,
                h: 16,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
              {
                t: "rect",
                x: 250,
                y: 90,
                w: 16,
                h: 16,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
              {
                t: "rect",
                x: 270,
                y: 90,
                w: 16,
                h: 16,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
              {
                t: "rect",
                x: 290,
                y: 90,
                w: 16,
                h: 16,
                fill: "url(#g-green)",
                stroke: "#14532d",
              },
            ],
            labels: [
              { text: "456 = 400 + 50 + 6", at: [170, 150], anchor: "middle" },
              { text: "456 < 465", at: [300, 30], anchor: "middle" },
            ],
            caption: "Decompose, compare, add, subtract.",
          },
        },
      },
      questions: [
        {
          id: "m2-u8-review-numbers-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Number skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only counting",
              },
              {
                id: "b",
                text: "place value, compare, add, subtract",
              },
              {
                id: "c",
                text: "only adding",
              },
              {
                id: "d",
                text: "only comparing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All number skills.",
              },
            ],
            steps: [
              {
                reasoning: "All number skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "All number skills.",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m2-u8-review-numbers-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Decompose 567, compare to 576, add 567+234, subtract 567-234.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["numbers", "All skills", "Decompose + compare + add + sub."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["numbers", "All skills", "Decompose + compare + add + sub."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "567 = 500+60+7.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "567 < 576.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "567 + 234 = 801.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "567 - 234 = 333.",
                marks: 1,
                markCode: "A",
              },
            ],
            commonErrors: ["567=500+60+7; 567<576; 567+234=801; 567-234=333"],
          },
        },
        {
          id: "m2-u8-review-numbers-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The sum of 456 + 345 is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "791",
              },
              {
                id: "b",
                text: "801",
              },
              {
                id: "c",
                text: "711",
              },
              {
                id: "d",
                text: "891",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "456 + 345 = 801.",
              },
            ],
            steps: [
              {
                reasoning: "456 + 345 = 801.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "801",
            commonErrors: ["Wrong sum."],
          },
        },
        {
          id: "m2-u8-review-numbers-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Count" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What digit is worth.",
              },
              {
                id: "b",
                text: "Say numbers in order.",
              },
              {
                id: "c",
                text: "See which is more.",
              },
              {
                id: "d",
                text: "Combine amounts.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Count" means Say numbers in order.',
              },
            ],
            steps: [
              {
                reasoning: '"Count" means Say numbers in order.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Count** = Say numbers in order.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-numbers-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Place value" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "See which is more.",
              },
              {
                id: "b",
                text: "Combine amounts.",
              },
              {
                id: "c",
                text: "Take away.",
              },
              {
                id: "d",
                text: "What digit is worth.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Place value" means What digit is worth.',
              },
            ],
            steps: [
              {
                reasoning: '"Place value" means What digit is worth.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Place value** = What digit is worth.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-numbers-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Compare" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Combine amounts.",
              },
              {
                id: "b",
                text: "See which is more.",
              },
              {
                id: "c",
                text: "Take away.",
              },
              {
                id: "d",
                text: "Carry or borrow.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Compare" means See which is more.',
              },
            ],
            steps: [
              {
                reasoning: '"Compare" means See which is more.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Compare** = See which is more.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-numbers-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Add" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Take away.",
              },
              {
                id: "b",
                text: "Carry or borrow.",
              },
              {
                id: "c",
                text: "Groups of hundred.",
              },
              {
                id: "d",
                text: "Combine amounts.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Add" means Combine amounts.',
              },
            ],
            steps: [
              {
                reasoning: '"Add" means Combine amounts.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Add** = Combine amounts.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-numbers-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Subtract" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Carry or borrow.",
              },
              {
                id: "b",
                text: "Take away.",
              },
              {
                id: "c",
                text: "Groups of hundred.",
              },
              {
                id: "d",
                text: "Groups of ten.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Subtract" means Take away.',
              },
            ],
            steps: [
              {
                reasoning: '"Subtract" means Take away.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Subtract** = Take away.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u8-review-numbers-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line shows two numbers. Which number is greater?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 11], y: [-1.8, 3.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [10, 0] },
              {
                t: "ticks",
                on: [
                  [0, 0],
                  [2, 0],
                ],
                count: 1,
              },
              {
                t: "ticks",
                on: [
                  [2, 0],
                  [4, 0],
                ],
                count: 1,
              },
              {
                t: "ticks",
                on: [
                  [4, 0],
                  [6, 0],
                ],
                count: 1,
              },
              {
                t: "ticks",
                on: [
                  [6, 0],
                  [8, 0],
                ],
                count: 1,
              },
              {
                t: "ticks",
                on: [
                  [8, 0],
                  [10, 0],
                ],
                count: 1,
              },
              { t: "point", at: [3, 0] },
              { t: "point", at: [7.5, 0] },
              { t: "label", at: [0, -1], text: "450", anchor: "middle" },
              { t: "label", at: [5, -1], text: "460", anchor: "middle" },
              { t: "label", at: [10, -1], text: "470", anchor: "middle" },
              { t: "label", at: [3, 1], text: "456", anchor: "middle" },
              { t: "label", at: [7.5, 1], text: "465", anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "456" },
              { id: "b", text: "465" },
              { id: "c", text: "They are equal" },
              { id: "d", text: "4650" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Compare",
                statement:
                  "The number farther right on the number line is greater.",
              },
            ],
            steps: [
              {
                reasoning:
                  "465 is to the right of 456 on the number line, so $465>456$.",
                working: "465 > 456",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 465",
            commonErrors: [
              "Comparing only the first digit and ignoring place value.",
            ],
          },
        },
      ],
    },
  ],
};
