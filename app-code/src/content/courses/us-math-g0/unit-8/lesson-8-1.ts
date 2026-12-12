import type { Lesson } from "../../../types.ts";

export const lesson81: Lesson = {
  id: "m0-u8-lesson-8-1",
  code: "8-1",
  title: "Review: Counting and Comparing",
  goal: "I CAN count, compare groups and numbers confidently.",
  standards: ["K.CC.A.1", "K.CC.C.6", "K.CC.C.7"],
  vocabulary: [
    { term: "Count", definition: "Say numbers in order." },
    { term: "Compare", definition: "Decide more/fewer/same." },
    { term: "More", definition: "Greater number." },
    { term: "Fewer", definition: "Smaller number." },
    { term: "Same", definition: "Equal number." },
    { term: "Symbol", definition: ">, <, =." },
  ],
  concepts: [
    {
      id: "m0-u8-review-count-compare",
      title: "Counting and comparing review",
      skill: "Combine counting, comparing groups and numbers.",
      lesson: {
        sections: [
          {
            heading: "Count + compare",
            body: "Counting tells you how many; comparing tells you which group has **more**, **fewer** or the **same**. Use matching or symbols (> < =) to show comparisons.",
          },
          {
            heading: "Put it together",
            body: "Count two groups, compare the totals, and write the comparison.",
          },
        ],
        keyFormulas: [
          {
            name: "Review",
            statement: "Count + compare + symbols = number sense.",
          },
        ],
        workedExample: {
          problem: "Count 7 vs 5 objects. Which has more? Write it.",
          solution: "7 > 5 — the first group has **more**.",
          figure: {
            kind: "labeled",
            view: { width: 470, height: 158 },
            shapes: [
              {
                t: "circle",
                cx: 50,
                cy: 48,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 86,
                cy: 48,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 122,
                cy: 48,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 158,
                cy: 48,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 194,
                cy: 48,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 104,
                cy: 94,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 140,
                cy: 94,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 286,
                cy: 48,
                r: 14,
                fill: "#3e7cb1",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 322,
                cy: 48,
                r: 14,
                fill: "#3e7cb1",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 358,
                cy: 48,
                r: 14,
                fill: "#3e7cb1",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 394,
                cy: 48,
                r: 14,
                fill: "#3e7cb1",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 430,
                cy: 48,
                r: 14,
                fill: "#3e7cb1",
                stroke: "none",
                strokeWidth: 1,
              },
            ],
            labels: [
              { text: "A", at: [122, 142], anchor: "middle" },
              { text: "B", at: [358, 96], anchor: "middle" },
            ],
            caption: "7 and 5",
          },
        },
      },
      questions: [
        {
          id: "m0-u8-review-count-compare-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 7 dots. Group B has 5 dots. Which group has more?",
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
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count each group: 7 > 5, so Group A has more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 7 > 5, so Group A has more.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group A**",
            commonErrors: [
              "Picks the group that looks bigger without counting.",
            ],
          },
        },
        {
          id: "m0-u8-review-count-compare-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 7 dots. Group B has 5 dots. How many more does the larger group have?",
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
                statement: "7 - 5 = 2.",
              },
            ],
            steps: [
              {
                reasoning: "7 - 5 = 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Adds the two groups instead of subtracting."],
          },
        },
        {
          id: "m0-u8-review-count-compare-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 4 dots. Group B has 9 dots. Which group has more?",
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
                statement: "Count each group: 9 > 4, so Group B has more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 9 > 4, so Group B has more.",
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
          id: "m0-u8-review-count-compare-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 4 dots. Group B has 9 dots. How many more does the larger group have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "More",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "9 - 4 = 5.",
              },
            ],
            steps: [
              {
                reasoning: "9 - 4 = 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Adds the two groups instead of subtracting."],
          },
        },
        {
          id: "m0-u8-review-count-compare-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is greater: 12 or 9?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "9",
              },
              {
                id: "b",
                text: "12",
              },
              {
                id: "c",
                text: "equal",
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
                statement: "12 > 9.",
              },
            ],
            steps: [
              {
                reasoning: "12 > 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**12**",
            commonErrors: ["Picks smaller."],
          },
        },
        {
          id: "m0-u8-review-count-compare-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Count two groups and compare them using a symbol.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "Count + compare", "Use >, <, =."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "Count + compare", "Use >, <, =."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Counts and compares correctly.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            commonErrors: ["**e.g., '6 > 4'**"],
          },
        },
        {
          id: "m0-u8-review-count-compare-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Count" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Decide more/fewer/same.",
              },
              {
                id: "b",
                text: "Say numbers in order.",
              },
              {
                id: "c",
                text: "Greater number.",
              },
              {
                id: "d",
                text: "Smaller number.",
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
          id: "m0-u8-review-count-compare-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Compare" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Greater number.",
              },
              {
                id: "b",
                text: "Smaller number.",
              },
              {
                id: "c",
                text: "Equal number.",
              },
              {
                id: "d",
                text: "Decide more/fewer/same.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Compare" means Decide more/fewer/same.',
              },
            ],
            steps: [
              {
                reasoning: '"Compare" means Decide more/fewer/same.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Compare** = Decide more/fewer/same.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-count-compare-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "More" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Smaller number.",
              },
              {
                id: "b",
                text: "Greater number.",
              },
              {
                id: "c",
                text: "Equal number.",
              },
              {
                id: "d",
                text: ">, <, =.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"More" means Greater number.',
              },
            ],
            steps: [
              {
                reasoning: '"More" means Greater number.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**More** = Greater number.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-count-compare-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fewer" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Equal number.",
              },
              {
                id: "b",
                text: ">, <, =.",
              },
              {
                id: "c",
                text: "Say numbers in order.",
              },
              {
                id: "d",
                text: "Smaller number.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fewer" means Smaller number.',
              },
            ],
            steps: [
              {
                reasoning: '"Fewer" means Smaller number.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fewer** = Smaller number.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u8-review-count-compare-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows two groups of counters. Which group has more, and by how many?",
          figure: {
            kind: "labeled",
            view: {
              width: 470,
              height: 158,
            },
            shapes: [
              {
                t: "circle",
                cx: 50,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 86,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 122,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 158,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 194,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 86,
                cy: 94,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 122,
                cy: 94,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 158,
                cy: 94,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 286,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 322,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 358,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 394,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 430,
                cy: 48,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 358,
                cy: 94,
                r: 14,
                fill: "#e8b64c",
                stroke: "none",
                strokeWidth: 1,
              },
            ],
            labels: [],
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "More by",
                answer: 2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "8 - 6 = 2, so the first group has 2 more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 8 and 6. 8 - 6 = 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
          },
        },
        {
          id: "m0-u8-review-count-compare-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line skips a number. What number is missing?",
          figure: {
            kind: "geometry",
            view: {
              x: [18.5, 31.5],
              y: [-1.8, 1.8],
            },
            elements: [
              {
                t: "line",
                through: [
                  [19.2, 0],
                  [30.8, 0],
                ],
              },
              {
                t: "label",
                at: [20, 0],
                text: "20",
                offset: [0, -0.55],
                anchor: "middle",
              },
              {
                t: "label",
                at: [22, 0],
                text: "22",
                offset: [0, -0.55],
                anchor: "middle",
              },
              {
                t: "label",
                at: [24, 0],
                text: "24",
                offset: [0, -0.55],
                anchor: "middle",
              },
              {
                t: "label",
                at: [28, 0],
                text: "28",
                offset: [0, -0.55],
                anchor: "middle",
              },
              {
                t: "label",
                at: [30, 0],
                text: "30",
                offset: [0, -0.55],
                anchor: "middle",
              },
              {
                t: "point",
                at: [26, 0],
                label: "?",
                labelOffset: [0, 0.85],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Missing number",
                answer: 26,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "Count by twos: 20, 22, 24, ?, 28, 30 — the missing number is 26.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the line: 20, 22, 24, ?, 28, 30. Two more than 24 is 26.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$26$",
          },
        },
      ],
    },
  ],
};
