import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "m0-u2-lesson-2-3",
  code: "2-3",
  title: "More or Less?",
  goal: "I CAN look at two groups and quickly say which has more or fewer.",
  standards: ["K.CC.C.7"],
  vocabulary: [
    {
      term: "Estimate",
      definition: "Guess how many without counting exactly.",
    },
    { term: "Quick look", definition: "See at a glance which is more." },
    { term: "Spread out", definition: "Objects spread apart look like more." },
    { term: "Cluster", definition: "Objects close together look like fewer." },
    {
      term: "Count to be sure",
      definition: "Verify with counting when unsure.",
    },
  ],
  concepts: [
    {
      id: "m0-u2-more-or-less",
      title: "More or less at a glance",
      skill: "Use visual estimation and counting to compare groups.",
      lesson: {
        sections: [
          {
            heading: "Quick comparisons",
            body: "Sometimes you can tell which group has **more** just by looking — a big pile vs a small pile. But looks can trick you: spread-out objects look like more.",
          },
          {
            heading: "Always verify",
            body: "When unsure, **count** both groups to be sure. Estimation is a guess; counting gives the true answer.",
          },
        ],
        keyFormulas: [
          {
            name: "Estimate vs count",
            statement: "Quick look for estimate; count for exact answer.",
          },
        ],
        workedExample: {
          problem:
            "Two groups look similar size. How do you know which has more?",
          solution:
            "**Count** both groups — the one with the larger last number has more.",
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
                cx: 86,
                cy: 94,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 122,
                cy: 94,
                r: 14,
                fill: "#e05252",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 158,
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
              {
                t: "circle",
                cx: 358,
                cy: 94,
                r: 14,
                fill: "#3e7cb1",
                stroke: "none",
                strokeWidth: 1,
              },
            ],
            labels: [],
            caption: "Two groups that look close in size",
          },
        },
      },
      questions: [
        {
          id: "m0-u2-more-or-less-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 7 dots. Group B has 3 dots. Which group has more?",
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
                statement: "Count each group: 7 > 3, so Group A has more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 7 > 3, so Group A has more.",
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
          id: "m0-u2-more-or-less-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 7 dots. Group B has 3 dots. How many more does the larger group have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "More",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7 - 3 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "7 - 3 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Adds the two groups instead of subtracting."],
          },
        },
        {
          id: "m0-u2-more-or-less-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 3 dots. Group B has 7 dots. Which group has more?",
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
                statement: "Count each group: 7 > 3, so Group B has more.",
              },
            ],
            steps: [
              {
                reasoning: "Count each group: 7 > 3, so Group B has more.",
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
          id: "m0-u2-more-or-less-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Group A has 3 dots. Group B has 7 dots. How many more does the larger group have?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "More",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7 - 3 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "7 - 3 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Adds the two groups instead of subtracting."],
          },
        },
        {
          id: "m0-u2-more-or-less-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "A group of objects spread far apart may LOOK like more because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "they are actually more",
              },
              {
                id: "b",
                text: "spread objects take up more space",
              },
              {
                id: "c",
                text: "they are bigger",
              },
              {
                id: "d",
                text: "they are closer",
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
                  "Spread objects take more space and can look like more.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Spread objects take more space and can look like more.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**take up more space**",
            commonErrors: ["Thinks spread = more objects."],
          },
        },
        {
          id: "m0-u2-more-or-less-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at two groups of objects. Which has more? Estimate first, then count to check.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["skill", "Estimate + count", "Guess then verify."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["skill", "Estimate + count", "Guess then verify."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Estimates and verifies by counting.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            commonErrors: ["**e.g., 'Looks like more; counted: 6 vs 4.'**"],
          },
        },
        {
          id: "m0-u2-more-or-less-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The most reliable way to know which group has more is to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "guess",
              },
              {
                id: "b",
                text: "count both groups",
              },
              {
                id: "c",
                text: "look at size",
              },
              {
                id: "d",
                text: "spread them out",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Counting gives the exact answer.",
              },
            ],
            steps: [
              {
                reasoning: "Counting gives the exact answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**count**",
            commonErrors: ["Thinks guessing is reliable."],
          },
        },
        {
          id: "m0-u2-more-or-less-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Estimate" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "See at a glance which is more.",
              },
              {
                id: "b",
                text: "Guess how many without counting exactly.",
              },
              {
                id: "c",
                text: "Objects spread apart look like more.",
              },
              {
                id: "d",
                text: "Objects close together look like fewer.",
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
                  '"Estimate" means Guess how many without counting exactly.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Estimate" means Guess how many without counting exactly.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Estimate** = Guess how many without counting exactly.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u2-more-or-less-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Quick look" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Objects spread apart look like more.",
              },
              {
                id: "b",
                text: "Objects close together look like fewer.",
              },
              {
                id: "c",
                text: "Verify with counting when unsure.",
              },
              {
                id: "d",
                text: "See at a glance which is more.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Quick look" means See at a glance which is more.',
              },
            ],
            steps: [
              {
                reasoning: '"Quick look" means See at a glance which is more.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Quick look** = See at a glance which is more.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u2-more-or-less-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Spread out" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Objects close together look like fewer.",
              },
              {
                id: "b",
                text: "Objects spread apart look like more.",
              },
              {
                id: "c",
                text: "Verify with counting when unsure.",
              },
              {
                id: "d",
                text: "Guess how many without counting exactly.",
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
                  '"Spread out" means Objects spread apart look like more.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Spread out" means Objects spread apart look like more.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Spread out** = Objects spread apart look like more.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m0-u2-more-or-less-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The two groups look almost the same size. How many more counters are in the larger group?",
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
                cx: 68,
                cy: 94,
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
                cx: 176,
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
              {
                t: "circle",
                cx: 340,
                cy: 94,
                r: 14,
                fill: "#3e7cb1",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 376,
                cy: 94,
                r: 14,
                fill: "#3e7cb1",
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
                statement:
                  "Count both groups carefully: 9 and 7. The larger group has 9 - 7 = 2 more.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count the first group: 9. Count the second group: 7. 9 - 7 = 2 more counters.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
          },
        },
        {
          id: "m0-u2-more-or-less-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows three groups labeled A, B and C. Which group has the fewest counters?",
          figure: {
            kind: "labeled",
            view: {
              width: 706,
              height: 158,
            },
            shapes: [
              {
                t: "circle",
                cx: 68,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 104,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 140,
                cy: 48,
                r: 14,
                fill: "#4c9a5f",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 176,
                cy: 48,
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
              {
                t: "circle",
                cx: 522,
                cy: 48,
                r: 14,
                fill: "#8a5fb0",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 558,
                cy: 48,
                r: 14,
                fill: "#8a5fb0",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 594,
                cy: 48,
                r: 14,
                fill: "#8a5fb0",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 630,
                cy: 48,
                r: 14,
                fill: "#8a5fb0",
                stroke: "none",
                strokeWidth: 1,
              },
              {
                t: "circle",
                cx: 666,
                cy: 48,
                r: 14,
                fill: "#8a5fb0",
                stroke: "none",
                strokeWidth: 1,
              },
            ],
            labels: [
              {
                text: "A",
                at: [122, 96],
                anchor: "middle",
              },
              {
                text: "B",
                at: [358, 142],
                anchor: "middle",
              },
              {
                text: "C",
                at: [594, 96],
                anchor: "middle",
              },
            ],
          },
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
                text: "Group C",
              },
              {
                id: "d",
                text: "They are all the same",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "Group A has 4, B has 6 and C has 5 — the smallest is 4, so Group A has the fewest.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count each group: A = 4, B = 6, C = 5. The fewest is 4, which is Group A.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Group A",
          },
        },
      ],
    },
  ],
};
