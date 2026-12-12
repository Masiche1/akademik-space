import type { Lesson } from "../../../types.ts";

export const lesson51: Lesson = {
  id: "m2-u5-lesson-5-1",
  code: "5-1",
  title: "Measuring Length",
  goal: "I CAN measure length using non-standard and standard units.",
  standards: ["2.MD.A.1", "2.MD.A.2", "2.MD.A.3"],
  vocabulary: [
    { term: "Length", definition: "How long something is." },
    { term: "Measure", definition: "Find size." },
    { term: "Unit", definition: "Standard for measuring." },
    { term: "Inch", definition: "Small unit of length." },
    { term: "Foot", definition: "Larger unit of length." },
    { term: "Ruler", definition: "Tool for measuring." },
    { term: "Estimate", definition: "Make a good guess." },
    { term: "Centimeter", definition: "Metric unit." },
  ],
  concepts: [
    {
      id: "m2-u5-measure-length",
      title: "Measuring length",
      skill:
        "Measure length using standard units (inches, feet, centimeters) and estimate.",
      lesson: {
        sections: [
          {
            heading: "Measure length",
            body: "**Length** is how long something is. We **measure** it using **units** — inches, feet, or centimeters. Use a **ruler** to measure accurately.",
            figure: {
              kind: "geometry",
              view: { x: [-0.8, 7.8], y: [-1.6, 3.2] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [0, 0], to: [7, 0] },
                { t: "segment", from: [0, -0.2], to: [0, 0.2] },
                { t: "segment", from: [1, -0.2], to: [1, 0.2] },
                { t: "segment", from: [2, -0.2], to: [2, 0.2] },
                { t: "segment", from: [3, -0.2], to: [3, 0.2] },
                { t: "segment", from: [4, -0.2], to: [4, 0.2] },
                { t: "segment", from: [5, -0.2], to: [5, 0.2] },
                { t: "segment", from: [6, -0.2], to: [6, 0.2] },
                { t: "segment", from: [7, -0.2], to: [7, 0.2] },
                { t: "label", at: [0, 0], text: "0", offset: [0, -0.7] },
                { t: "label", at: [1, 0], text: "1", offset: [0, -0.7] },
                { t: "label", at: [2, 0], text: "2", offset: [0, -0.7] },
                { t: "label", at: [3, 0], text: "3", offset: [0, -0.7] },
                { t: "label", at: [4, 0], text: "4", offset: [0, -0.7] },
                { t: "label", at: [5, 0], text: "5", offset: [0, -0.7] },
                { t: "label", at: [6, 0], text: "6", offset: [0, -0.7] },
                { t: "label", at: [7, 0], text: "7", offset: [-0.3, -0.7] },
                { t: "segment", from: [0, 1.6], to: [7, 1.6] },
                { t: "segment", from: [0, 1.3], to: [0, 1.9] },
                { t: "segment", from: [7, 1.3], to: [7, 1.9] },
                {
                  t: "label",
                  at: [3.5, 2.4],
                  text: "pencil ≈ 7 in",
                  anchor: "middle",
                },
              ],
              caption:
                "Line the object up with 0 on the ruler and read the end.",
            },
          },
          {
            heading: "Estimate",
            body: "**Estimate** means make a good guess before measuring. 'This looks about 6 inches long.'",
          },
        ],
        keyFormulas: [
          {
            name: "Measure",
            statement: "Length = how long; use units like inches, feet, cm.",
          },
          { name: "Estimate", statement: "Good guess before measuring." },
        ],
        workedExample: {
          problem: "Measure a pencil with a ruler. What unit do you use?",
          solution:
            "Use **inches** or **centimeters** — pencil is about 7 inches long.",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 7.8], y: [-1.6, 3.2] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [8, 0] },
              { t: "segment", from: [0, -0.2], to: [0, 0.2] },
              { t: "segment", from: [1, -0.2], to: [1, 0.2] },
              { t: "segment", from: [2, -0.2], to: [2, 0.2] },
              { t: "segment", from: [3, -0.2], to: [3, 0.2] },
              { t: "segment", from: [4, -0.2], to: [4, 0.2] },
              { t: "segment", from: [5, -0.2], to: [5, 0.2] },
              { t: "segment", from: [6, -0.2], to: [6, 0.2] },
              { t: "segment", from: [7, -0.2], to: [7, 0.2] },
              { t: "segment", from: [8, -0.2], to: [8, 0.2] },
              { t: "label", at: [0, 0], text: "0", offset: [0, -0.7] },
              { t: "label", at: [2, 0], text: "2", offset: [0, -0.7] },
              { t: "label", at: [4, 0], text: "4", offset: [0, -0.7] },
              { t: "label", at: [6, 0], text: "6", offset: [0, -0.7] },
              { t: "label", at: [8, 0], text: "8", offset: [0.2, -0.7] },
              { t: "segment", from: [0.5, 1.6], to: [7.5, 1.6] },
              { t: "segment", from: [0.5, 1.3], to: [0.5, 1.9] },
              { t: "segment", from: [7.5, 1.3], to: [7.5, 1.9] },
              {
                t: "label",
                at: [4, 2.4],
                text: "pencil: 0 to 7",
                anchor: "middle",
              },
            ],
            caption: "The pencil reaches the 7-inch mark.",
          },
        },
      },
      questions: [
        {
          id: "m2-u5-measure-length-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Length' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "how wide",
              },
              {
                id: "b",
                text: "how long something is",
              },
              {
                id: "c",
                text: "how heavy",
              },
              {
                id: "d",
                text: "how tall only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Length = how long.",
              },
            ],
            steps: [
              {
                reasoning: "Length = how long.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "how long",
            commonErrors: ["Picks wrong dimension."],
          },
        },
        {
          id: "m2-u5-measure-length-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'ruler' is used to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "weigh things",
              },
              {
                id: "b",
                text: "measure length",
              },
              {
                id: "c",
                text: "tell time",
              },
              {
                id: "d",
                text: "count money",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Ruler measures length.",
              },
            ],
            steps: [
              {
                reasoning: "Ruler measures length.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "measure length",
            commonErrors: ["Picks wrong tool."],
          },
        },
        {
          id: "m2-u5-measure-length-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Measure three objects with a ruler. Record each length in inches or centimeters.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "measure",
                name: "Length",
                statement: "Measure + record.",
              },
            ],
            steps: [
              {
                reasoning: "Measures 3 objects.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Records lengths with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "e.g., Pencil: 7 in; Book: 10 in; Eraser: 1 in",
            commonErrors: "Missing measurements.",
          },
        },
        {
          id: "m2-u5-measure-length-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many inches are in 1 foot?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 12,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "1 foot = 12 inches.",
              },
            ],
            steps: [
              {
                reasoning: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
            commonErrors: ["Wrong conversion."],
          },
        },
        {
          id: "m2-u5-measure-length-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Estimate then measure the length of your desk. How close was your estimate?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "measure",
                name: "Estimate + measure",
                statement: "Estimate first, then measure.",
              },
            ],
            steps: [
              {
                reasoning: "Estimates length.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Measures and compares.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "e.g., Estimated 24 in, actual 26 in — close!",
            commonErrors: "No estimate.",
          },
        },
        {
          id: "m2-u5-measure-length-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Length" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Find size.",
              },
              {
                id: "b",
                text: "How long something is.",
              },
              {
                id: "c",
                text: "Standard for measuring.",
              },
              {
                id: "d",
                text: "Small unit of length.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Length" means How long something is.',
              },
            ],
            steps: [
              {
                reasoning: '"Length" means How long something is.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Length** = How long something is.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u5-measure-length-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Measure" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Standard for measuring.",
              },
              {
                id: "b",
                text: "Small unit of length.",
              },
              {
                id: "c",
                text: "Larger unit of length.",
              },
              {
                id: "d",
                text: "Find size.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Measure" means Find size.',
              },
            ],
            steps: [
              {
                reasoning: '"Measure" means Find size.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Measure** = Find size.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u5-measure-length-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Unit" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Small unit of length.",
              },
              {
                id: "b",
                text: "Standard for measuring.",
              },
              {
                id: "c",
                text: "Larger unit of length.",
              },
              {
                id: "d",
                text: "Tool for measuring.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Unit" means Standard for measuring.',
              },
            ],
            steps: [
              {
                reasoning: '"Unit" means Standard for measuring.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Unit** = Standard for measuring.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u5-measure-length-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The ruler shows a crayon. How long is the crayon?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 7.8], y: [-1.6, 3.2] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [7, 0] },
              { t: "segment", from: [0, -0.2], to: [0, 0.2] },
              { t: "segment", from: [1, -0.2], to: [1, 0.2] },
              { t: "segment", from: [2, -0.2], to: [2, 0.2] },
              { t: "segment", from: [3, -0.2], to: [3, 0.2] },
              { t: "segment", from: [4, -0.2], to: [4, 0.2] },
              { t: "segment", from: [5, -0.2], to: [5, 0.2] },
              { t: "segment", from: [6, -0.2], to: [6, 0.2] },
              { t: "segment", from: [7, -0.2], to: [7, 0.2] },
              { t: "label", at: [0, 0], text: "0", offset: [0, -0.7] },
              { t: "label", at: [2, 0], text: "2", offset: [0, -0.7] },
              { t: "label", at: [4, 0], text: "4", offset: [0, -0.7] },
              { t: "label", at: [6, 0], text: "6", offset: [0, -0.7] },
              { t: "label", at: [7, 0], text: "7", offset: [-0.3, -0.7] },
              { t: "segment", from: [1, 1.6], to: [6, 1.6] },
              { t: "segment", from: [1, 1.3], to: [1, 1.9] },
              { t: "segment", from: [6, 1.3], to: [6, 1.9] },
              { t: "label", at: [3.5, 2.4], text: "crayon", anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5 inches" },
              { id: "b", text: "6 inches" },
              { id: "c", text: "7 inches" },
              { id: "d", text: "4 inches" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Measure",
                statement:
                  "Read where the object ends on the ruler: 6 − 1 = 5 inches.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The crayon starts at the 1-inch mark and ends at the 6-inch mark, so it is 5 inches long.",
                working: "6 - 1 = 5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 5 inches",
            commonErrors: [
              "Reading the end mark 6 without subtracting the start mark 1.",
            ],
          },
        },
      ],
    },
  ],
};
