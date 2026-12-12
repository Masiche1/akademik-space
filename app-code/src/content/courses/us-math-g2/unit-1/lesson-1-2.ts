import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "m2-u1-lesson-1-2",
  code: "1-2",
  title: "Tens and Ones",
  goal: "I CAN identify tens and ones in numbers to 100.",
  standards: ["2.NBT.A.1"],
  vocabulary: [
    { term: "Tens", definition: "Groups of ten." },
    { term: "Ones", definition: "Single digits." },
    { term: "Digit", definition: "A number symbol." },
    { term: "Place value", definition: "What a digit is worth." },
    { term: "Decompose", definition: "Break into parts." },
    { term: "Compose", definition: "Put parts together." },
    { term: "Bundle", definition: "Group ten ones." },
    { term: "Unbundle", definition: "Break a ten." },
  ],
  concepts: [
    {
      id: "m2-u1-tens-ones",
      title: "Tens and ones",
      skill: "Numbers have tens and ones; decompose and compose them.",
      lesson: {
        sections: [
          {
            heading: "Two-digit numbers",
            body: "A two-digit number has a **tens** digit and an **ones** digit. 47 = 4 tens + 7 ones = 40 + 7.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Tens and ones",
                  columns: ["Tens", "Ones", "Number"],
                  rows: [
                    ["4", "7", "47"],
                    ["6", "3", "63"],
                    ["2", "9", "29"],
                  ],
                },
              ],
              caption:
                "The tens digit tells how many tens; the ones digit tells how many ones.",
            },
          },
          {
            heading: "Decompose and compose",
            body: "**Decompose** means break apart (47 = 40 + 7). **Compose** means put together (40 + 7 = 47).",
          },
        ],
        keyFormulas: [
          {
            name: "Tens and ones",
            statement: "47 = 4 tens + 7 ones = 40 + 7.",
          },
          { name: "Compose", statement: "40 + 7 = 47" },
        ],
        workedExample: {
          problem: "Decompose 63 into tens and ones.",
          solution: "63 = 6 tens + 3 ones = 60 + 3.",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 8.6], y: [-0.5, 3.8] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 2],
                  [1.1, 2],
                  [1.1, 2.6],
                  [0, 2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [1.3, 2],
                  [2.4, 2],
                  [2.4, 2.6],
                  [1.3, 2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [2.6, 2],
                  [3.7, 2],
                  [3.7, 2.6],
                  [2.6, 2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [3.9, 2],
                  [5, 2],
                  [5, 2.6],
                  [3.9, 2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [5.2, 2],
                  [6.3, 2],
                  [6.3, 2.6],
                  [5.2, 2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [6.5, 2],
                  [7.6, 2],
                  [7.6, 2.6],
                  [6.5, 2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 0.8],
                  [0.55, 0.8],
                  [0.55, 1.35],
                  [0, 1.35],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "polygon",
                points: [
                  [0.65, 0.8],
                  [1.2, 0.8],
                  [1.2, 1.35],
                  [0.65, 1.35],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "polygon",
                points: [
                  [1.3, 0.8],
                  [1.85, 0.8],
                  [1.85, 1.35],
                  [1.3, 1.35],
                ],
                fill: "url(#g-green)",
              },
              { t: "label", at: [3.8, 3.2], text: "6 tens", anchor: "middle" },
              { t: "label", at: [0.95, 2], text: "tens", anchor: "middle" },
              { t: "label", at: [0.95, 0.4], text: "ones", anchor: "middle" },
            ],
            caption: "63 = 6 tens + 3 ones = 60 + 3.",
          },
        },
      },
      questions: [
        {
          id: "m2-u1-tens-ones-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In 58, what is the tens digit?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "8",
              },
              {
                id: "b",
                text: "5",
              },
              {
                id: "c",
                text: "3",
              },
              {
                id: "d",
                text: "0",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "5 is in the tens place.",
              },
            ],
            steps: [
              {
                reasoning: "5 is in the tens place.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5",
            commonErrors: ["Picks ones digit."],
          },
        },
        {
          id: "m2-u1-tens-ones-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Decompose 72.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7 + 2",
              },
              {
                id: "b",
                text: "70 + 2",
              },
              {
                id: "c",
                text: "60 + 12",
              },
              {
                id: "d",
                text: "7 + 20",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "72 = 70 + 2.",
              },
            ],
            steps: [
              {
                reasoning: "72 = 70 + 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "70 + 2",
            commonErrors: ["Doesn't use place value."],
          },
        },
        {
          id: "m2-u1-tens-ones-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Decompose 85 into tens and ones. Then compose 60 + 4.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "place",
                name: "Tens/ones",
                statement: "Decompose + compose.",
              },
            ],
            steps: [
              {
                reasoning: "85 = 80 + 5.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "60 + 4 = 64.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "85 = 80 + 5; 60 + 4 = 64",
            commonErrors: "Wrong decomposition.",
          },
        },
        {
          id: "m2-u1-tens-ones-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many tens are in 90?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 9,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "90 = 9 tens.",
              },
            ],
            steps: [
              {
                reasoning: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9",
            commonErrors: ["Counts ones."],
          },
        },
        {
          id: "m2-u1-tens-ones-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Decompose 46 and compose 30 + 8. Explain what each digit means.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "place",
                name: "Tens/ones",
                statement: "Decompose + compose + meaning.",
              },
            ],
            steps: [
              {
                reasoning: "46 = 40 + 6.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "30 + 8 = 38.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "46 = 40 + 6; 30 + 8 = 38",
            commonErrors: "Wrong values.",
          },
        },
        {
          id: "m2-u1-tens-ones-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Tens" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Single digits.",
              },
              {
                id: "b",
                text: "Groups of ten.",
              },
              {
                id: "c",
                text: "A number symbol.",
              },
              {
                id: "d",
                text: "What a digit is worth.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Tens" means Groups of ten.',
              },
            ],
            steps: [
              {
                reasoning: '"Tens" means Groups of ten.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tens** = Groups of ten.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u1-tens-ones-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Ones" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A number symbol.",
              },
              {
                id: "b",
                text: "What a digit is worth.",
              },
              {
                id: "c",
                text: "Break into parts.",
              },
              {
                id: "d",
                text: "Single digits.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Ones" means Single digits.',
              },
            ],
            steps: [
              {
                reasoning: '"Ones" means Single digits.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Ones** = Single digits.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u1-tens-ones-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Digit" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What a digit is worth.",
              },
              {
                id: "b",
                text: "A number symbol.",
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
                statement: '"Digit" means A number symbol.',
              },
            ],
            steps: [
              {
                reasoning: '"Digit" means A number symbol.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Digit** = A number symbol.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m2-u1-tens-ones-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table shows base-ten blocks for a mystery number. What number is shown?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Base-ten blocks",
                columns: ["Tens rods", "Ones squares", "Number"],
                rows: [["4", "7", "?"]],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "47" },
              { id: "b", text: "74" },
              { id: "c", text: "11" },
              { id: "d", text: "407" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tens and ones",
                statement:
                  "Each tens rod is worth 10; each ones square is worth 1.",
              },
            ],
            steps: [
              {
                reasoning:
                  "4 tens rods make 40 and 7 ones squares make 7, so the number is $40+7=47$.",
                working: "40 + 7 = 47",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 47",
            commonErrors: [
              "Writing 74 — the tens and ones digits are swapped.",
            ],
          },
        },
      ],
    },
  ],
};
