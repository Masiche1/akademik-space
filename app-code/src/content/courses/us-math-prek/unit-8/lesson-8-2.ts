import type { Lesson } from "../../../types.ts";

export const lesson82: Lesson = {
  id: "mpk-u8-lesson-8-2",
  code: "8-2",
  title: "Review: Adding and Subtracting",
  goal: "I CAN add and subtract within 10 fluently.",
  standards: ["ELOF-PK.MATH.REVIEW.2"],
  vocabulary: [
    { term: "Fluent", definition: "Know answers quickly." },
    { term: "Within 10", definition: "Numbers up to 10." },
    { term: "Fact family", definition: "Related add/subtract facts." },
    { term: "Strategy", definition: "A smart way to solve." },
    { term: "Check", definition: "Verify your answer." },
  ],
  concepts: [
    {
      id: "mpk-u8-review-add-sub",
      title: "Add/subtract review",
      skill: "Solve addition and subtraction within 10.",
      lesson: {
        sections: [
          {
            heading: "Facts within 10",
            body: "Know your add/sub facts: 3 + 2 = 5, 5 - 2 = 3. The **fact family** 2, 3, 5 gives all related facts.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                {
                  t: "circle",
                  cx: 80,
                  cy: 110,
                  r: 24,
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "circle",
                  cx: 215,
                  cy: 110,
                  r: 24,
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "circle",
                  cx: 147,
                  cy: 40,
                  r: 24,
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 80,
                  y1: 110,
                  x2: 147,
                  y2: 40,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 215,
                  y1: 110,
                  x2: 147,
                  y2: 40,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
                {
                  t: "line",
                  x1: 80,
                  y1: 110,
                  x2: 215,
                  y2: 110,
                  stroke: "#64748b",
                  strokeWidth: 3,
                },
              ],
              labels: [
                { text: "2", at: [80, 115], anchor: "middle" },
                { text: "3", at: [215, 115], anchor: "middle" },
                { text: "5", at: [147, 45], anchor: "middle" },
                { text: "2 + 3 = 5", at: [147, 135], anchor: "middle" },
                { text: "5 - 2 = 3", at: [40, 60], anchor: "middle" },
                { text: "5 - 3 = 2", at: [300, 60], anchor: "middle" },
              ],
              caption: "The fact family 2, 3, 5 gives four related facts.",
            },
          },
          {
            heading: "Strategies",
            body: "Use **count on** for adding (start at bigger number). Use **count back** for subtracting. Check by acting it out with objects.",
            figure: {
              kind: "labeled",
              view: { width: 430, height: 150 },
              shapes: [
                { t: "circle", cx: 55, cy: 50, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 90, cy: 50, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 125, cy: 50, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 160, cy: 50, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 195, cy: 50, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 230, cy: 50, r: 11, fill: "url(#g-rose)" },
                { t: "circle", cx: 265, cy: 50, r: 11, fill: "url(#g-rose)" },
                { t: "circle", cx: 300, cy: 50, r: 11, fill: "url(#g-rose)" },
                { t: "circle", cx: 55, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 90, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 125, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 160, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 195, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 230, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 265, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 300, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 335, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 370, cy: 110, r: 11, fill: "url(#g-cyan)" },
                { t: "circle", cx: 405, cy: 110, r: 11, fill: "url(#g-cyan)" },
              ],
              labels: [
                { text: "5 + 3 = 8", at: [180, 28], anchor: "middle" },
                { text: "9 - 2 = 7", at: [255, 138], anchor: "middle" },
              ],
              caption: "Count on for adding; count back for subtracting.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Fact family",
            statement: "If 2 + 3 = 5, then 3 + 2 = 5, 5 - 2 = 3, 5 - 3 = 2.",
          },
        ],
        workedExample: {
          problem: "Solve: 7 - 4 = ? and 4 + 3 = ?",
          solution: "7 - 4 = **3**; 4 + 3 = **7**. (Different fact families.)",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 55, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 100, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 145, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 190, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 235, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 280, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 325, cy: 55, r: 13, fill: "url(#g-cyan)" },
              {
                t: "circle",
                cx: 55,
                cy: 55,
                r: 16,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              {
                t: "circle",
                cx: 100,
                cy: 55,
                r: 16,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              {
                t: "circle",
                cx: 145,
                cy: 55,
                r: 16,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              {
                t: "circle",
                cx: 190,
                cy: 55,
                r: 16,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              { t: "circle", cx: 200, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 245, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 290, cy: 105, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 335, cy: 105, r: 13, fill: "url(#g-rose)" },
            ],
            labels: [
              { text: "7 - 4 = 3", at: [190, 25], anchor: "middle" },
              { text: "4 + 3 = 7", at: [268, 138], anchor: "middle" },
            ],
            caption: "Take away 4 of 7 leaves 3; 4 and 3 make 7.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u8-review-add-sub-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 4 + 5?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 9,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count on from 4: 5, ..., 9. 4 + 5 = 9.",
              },
            ],
            steps: [
              {
                reasoning: "Count on from 4: 5, ..., 9. 4 + 5 = 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: ["Counts both numbers again instead of counting on."],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 4 + 5?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "9",
              },
              {
                id: "b",
                text: "10",
              },
              {
                id: "c",
                text: "7",
              },
              {
                id: "d",
                text: "12",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Make a ten or count on: 4 + 5 = 9.",
              },
            ],
            steps: [
              {
                reasoning: "Make a ten or count on: 4 + 5 = 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**9**",
            commonErrors: ["Adds the digits instead of the quantities."],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 9 - 4?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Difference",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count back from 9: 8, ..., 5. 9 - 4 = 5.",
              },
            ],
            steps: [
              {
                reasoning: "Count back from 9: 8, ..., 5. 9 - 4 = 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Adds instead of subtracting."],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is in the same fact family as 3 + 4 = 7?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7 - 3 = 4",
              },
              {
                id: "b",
                text: "7 + 3 = 10",
              },
              {
                id: "c",
                text: "4 - 3 = 1",
              },
              {
                id: "d",
                text: "3 + 3 = 6",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fact family: 3, 4, 7 -> 7 - 3 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "Fact family: 3, 4, 7 -> 7 - 3 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**7 - 3 = 4**",
            commonErrors: ["Picks unrelated facts."],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "8 - 5 = ?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Difference",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count back from 8: 7, 6, 5 — wait, 8 - 5 = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Count back from 8: 7, 6, 5 — wait, 8 - 5 = 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Counts back only 4 steps."],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Solve 6 + 4 and 10 - 4. Explain how they are related.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Fact family",
                statement: "6 + 4 = 10 and 10 - 4 = 6 are related.",
              },
            ],
            steps: [
              {
                reasoning: [
                  {
                    reasoning: "6 + 4 = 10.",
                    marks: 1,
                    markCode: "M",
                  },
                  {
                    reasoning: "10 - 4 = 6 — same fact family.",
                    marks: 1,
                    markCode: "A",
                  },
                ],
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "**6 + 4 = 10; 10 - 4 = 6**",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: [
              "Gets one answer wrong.",
              "Cannot explain the relation.",
            ],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fluent" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Numbers up to 10.",
              },
              {
                id: "b",
                text: "Know answers quickly.",
              },
              {
                id: "c",
                text: "Related add/subtract facts.",
              },
              {
                id: "d",
                text: "A smart way to solve.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fluent" means Know answers quickly.',
              },
            ],
            steps: [
              {
                reasoning: '"Fluent" means Know answers quickly.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fluent** = Know answers quickly.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Within 10" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Related add/subtract facts.",
              },
              {
                id: "b",
                text: "A smart way to solve.",
              },
              {
                id: "c",
                text: "Verify your answer.",
              },
              {
                id: "d",
                text: "Numbers up to 10.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Within 10" means Numbers up to 10.',
              },
            ],
            steps: [
              {
                reasoning: '"Within 10" means Numbers up to 10.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Within 10** = Numbers up to 10.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Count the dots in the picture. What is 5 + 4?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 55, cy: 55, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 100, cy: 55, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 145, cy: 55, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 190, cy: 55, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 235, cy: 55, r: 13, fill: "url(#g-rose)" },
              { t: "circle", cx: 280, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 325, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 370, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 415, cy: 55, r: 13, fill: "url(#g-cyan)" },
            ],
            labels: [
              { text: "5", at: [145, 25], anchor: "middle" },
              { text: "+4", at: [322, 25], anchor: "middle" },
              {
                text: "count on: 6, 7, 8, 9",
                at: [235, 100],
                anchor: "middle",
              },
            ],
            caption: "Five dots plus four more dots makes nine.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Sum", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count on",
                statement:
                  "Start at the bigger number and count up by the smaller.",
              },
            ],
            steps: [
              {
                reasoning: "Count on from 5 by 4: 6, 7, 8, 9. 5 + 4 = 9.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**9**",
            commonErrors: [
              "Counting all the dots from 1 instead of counting on.",
            ],
          },
        },
        {
          id: "mpk-u8-review-add-sub-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows 8 dots with 3 of them circled to take away. What is 8 - 3?",
          figure: {
            kind: "labeled",
            view: { width: 430, height: 150 },
            shapes: [
              { t: "circle", cx: 55, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 100, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 145, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 190, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 235, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 280, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 325, cy: 55, r: 13, fill: "url(#g-cyan)" },
              { t: "circle", cx: 370, cy: 55, r: 13, fill: "url(#g-cyan)" },
              {
                t: "circle",
                cx: 55,
                cy: 55,
                r: 16,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              {
                t: "circle",
                cx: 100,
                cy: 55,
                r: 16,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              {
                t: "circle",
                cx: 145,
                cy: 55,
                r: 16,
                fill: "none",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
            ],
            labels: [
              { text: "8 - 3 = ?", at: [212, 25], anchor: "middle" },
              {
                text: "count back 3: 7, 6, 5",
                at: [300, 100],
                anchor: "middle",
              },
            ],
            caption: "Take away 3 of the 8 dots.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Difference", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count back",
                statement:
                  "Start at the bigger number and count down by the smaller.",
              },
            ],
            steps: [
              {
                reasoning: "Count back from 8 by 3: 7, 6, 5. 8 - 3 = 5.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**5**",
            commonErrors: ["Counting forward instead of backward."],
          },
        },
      ],
    },
  ],
};
