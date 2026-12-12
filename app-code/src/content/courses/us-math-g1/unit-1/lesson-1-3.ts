import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "m1-u1-lesson-1-3",
  code: "1-3",
  title: "Tens and Ones",
  goal: "I CAN break numbers into tens and ones.",
  standards: ["1.NBT.A.1", "1.NBT.B.2"],
  vocabulary: [
    { term: "Ten", definition: "A group of 10." },
    { term: "One", definition: "A single unit." },
    { term: "Tens place", definition: "Shows how many tens." },
    { term: "Ones place", definition: "Shows how many ones." },
    { term: "Decompose", definition: "Break into parts." },
    { term: "Compose", definition: "Put parts together." },
    { term: "Bundle", definition: "Group into tens." },
    { term: "Value", definition: "What a digit is worth." },
  ],
  concepts: [
    {
      id: "m1-u1-tens-and-ones",
      title: "Tens and ones",
      skill: "Break numbers into tens and ones and rebuild them.",
      lesson: {
        sections: [
          {
            heading: "Tens and ones",
            body: "Numbers like **34** have **3 tens** and **4 ones**. We can **decompose** (break apart) numbers into tens and ones, or **compose** (put together) them.",
          },
          {
            heading: "Bundles of ten",
            body: "When we have **10 ones**, we can **bundle** them into **1 ten**. This makes counting and adding easier.",
          },
        ],
        keyFormulas: [
          { name: "Decompose", statement: "34 = 3 tens + 4 ones" },
          { name: "Compose", statement: "3 tens + 4 ones = 34" },
        ],
        workedExample: {
          problem: "Break 57 into tens and ones.",
          solution: "**57 = 5 tens + 7 ones** (50 + 7).",
          figure: {
            kind: "labeled",
            view: { width: 481, height: 168 },
            shapes: [
              {
                t: "rect",
                x: 30,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 109,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 188,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 267,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 346,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "circle",
                cx: 43,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 73,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 103,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 133,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 163,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 193,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 223,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
            ],
            labels: [
              { text: "Tens", at: [221, 34], anchor: "middle" },
              { text: "Ones", at: [135, 92], anchor: "middle" },
            ],
            caption: "57 = 5 tens + 7 ones",
          },
        },
      },
      questions: [
        {
          id: "m1-u1-tens-and-ones-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many tens are in 42?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Tens",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "42 has 4 tens.",
              },
            ],
            steps: [
              {
                reasoning: "42 has 4 tens.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(4)**",
            commonErrors: ["Counts ones instead."],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many ones are in 42?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Ones",
                answer: 2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "42 has 2 ones.",
              },
            ],
            steps: [
              {
                reasoning: "42 has 2 ones.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(2)**",
            commonErrors: ["Counts tens instead."],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "What number is 3 tens and 5 ones?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Number",
                answer: 35,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "3 tens = 30, +5 ones = 35.",
              },
            ],
            steps: [
              {
                reasoning: "3 tens = 30, +5 ones = 35.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(35)**",
            commonErrors: ["Adds wrong places."],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "10 ones can be bundled into...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "10 tens",
              },
              {
                id: "b",
                text: "1 ten",
              },
              {
                id: "c",
                text: "100 ones",
              },
              {
                id: "d",
                text: "nothing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "10 ones = 1 ten.",
              },
            ],
            steps: [
              {
                reasoning: "10 ones = 1 ten.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**1 ten**",
            commonErrors: ["Thinks 10 ones = 10 tens."],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Break 68 into tens and ones. Then write it as a sum.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Decompose",
                statement: "6 tens + 8 ones.",
              },
            ],
            steps: [
              {
                reasoning: "Decomposes correctly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Writes 60 + 8 = 68.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**68 = 60 + 8**",
            commonErrors: ["Wrong decomposition.", "Cannot write sum."],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Ten" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A single unit.",
              },
              {
                id: "b",
                text: "A group of 10.",
              },
              {
                id: "c",
                text: "Shows how many tens.",
              },
              {
                id: "d",
                text: "Shows how many ones.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Ten" means A group of 10.',
              },
            ],
            steps: [
              {
                reasoning: '"Ten" means A group of 10.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Ten** = A group of 10.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "One" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Shows how many tens.",
              },
              {
                id: "b",
                text: "Shows how many ones.",
              },
              {
                id: "c",
                text: "Break into parts.",
              },
              {
                id: "d",
                text: "A single unit.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"One" means A single unit.',
              },
            ],
            steps: [
              {
                reasoning: '"One" means A single unit.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**One** = A single unit.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Tens place" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Shows how many ones.",
              },
              {
                id: "b",
                text: "Shows how many tens.",
              },
              {
                id: "c",
                text: "Break into parts.",
              },
              {
                id: "d",
                text: "Put parts together.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Tens place" means Shows how many tens.',
              },
            ],
            steps: [
              {
                reasoning: '"Tens place" means Shows how many tens.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tens place** = Shows how many tens.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Ones place" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Break into parts.",
              },
              {
                id: "b",
                text: "Put parts together.",
              },
              {
                id: "c",
                text: "Group into tens.",
              },
              {
                id: "d",
                text: "Shows how many ones.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Ones place" means Shows how many ones.',
              },
            ],
            steps: [
              {
                reasoning: '"Ones place" means Shows how many ones.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Ones place** = Shows how many ones.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u1-tens-and-ones-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows tens and ones. What number is shown?",
          figure: {
            kind: "labeled",
            view: {
              width: 560,
              height: 168,
            },
            shapes: [
              {
                t: "rect",
                x: 30,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 109,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 188,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 267,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 346,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 425,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "circle",
                cx: 43,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 73,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "Tens",
                at: [260.5, 34],
                anchor: "middle",
              },
              {
                text: "Ones",
                at: [60, 92],
                anchor: "middle",
              },
            ],
            caption: "tens and ones",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Number",
                answer: 62,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "6 tens and 2 ones make 62.",
              },
            ],
            steps: [
              {
                reasoning: "6 tens = 60. 60 + 2 = 62.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$62$",
          },
        },
        {
          id: "m1-u1-tens-and-ones-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "The picture shows tens and ones. How many tens and how many ones are there?",
          figure: {
            kind: "labeled",
            view: {
              width: 356,
              height: 168,
            },
            shapes: [
              {
                t: "rect",
                x: 30,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 109,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 188,
                y: 48,
                w: 66,
                h: 18,
                rx: 4,
                fill: "#e8b04b",
                stroke: "#a06a1f",
                strokeWidth: 1.5,
              },
              {
                t: "circle",
                cx: 43,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 73,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 103,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 133,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 163,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 193,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 223,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 253,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 283,
                cy: 121,
                r: 13,
                fill: "#4c9a5f",
                stroke: "rgba(0,0,0,0.15)",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "Tens",
                at: [142, 34],
                anchor: "middle",
              },
              {
                text: "Ones",
                at: [165, 92],
                anchor: "middle",
              },
            ],
            caption: "tens and ones",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Tens",
                answer: 3,
              },
              {
                label: "Ones",
                answer: 9,
              },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "3 tens and 9 ones make 39.",
              },
            ],
            steps: [
              {
                reasoning: "Count the tens bundles: 3.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Count the ones: 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$, $9$",
          },
        },
      ],
    },
  ],
};
