import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "m5-u4-lesson-4-1",
  code: "4-1",
  title: "Decimal Place Value",
  goal: "I CAN read, write and compare decimals to thousandths.",
  standards: ["5.NBT.A.3"],
  vocabulary: [
    { term: "Decimal", definition: "Base-ten fraction." },
    { term: "Tenths", definition: "First decimal." },
    { term: "Hundredths", definition: "Second decimal." },
    { term: "Thousandths", definition: "Third decimal." },
    { term: "Point", definition: "Decimal point." },
    { term: "Place value", definition: "Position." },
    { term: "Compare", definition: "More or less." },
    { term: "Order", definition: "Sort." },
  ],
  concepts: [
    {
      id: "m5-u4-decimal-place-value",
      title: "Decimal place value",
      skill: "Read, write and compare decimals to thousandths.",
      lesson: {
        sections: [
          {
            heading: "Decimal places",
            body: "After the point: **tenths** (0.1), **hundredths** (0.01), **thousandths** (0.001). 0.345 = 3 tenths + 4 hundredths + 5 thousandths.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Decimal places",
                  columns: ["Digit", "Place", "Value"],
                  rows: [
                    ["6", "tenths", "0.6"],
                    ["2", "hundredths", "0.02"],
                    ["5", "thousandths", "0.005"],
                  ],
                },
              ],
              caption: "0.625 = 6 tenths + 2 hundredths + 5 thousandths.",
            },
          },
          {
            heading: "Compare",
            body: "Compare digit by digit: 0.456 > 0.445 because 5 > 4 in hundredths.",
          },
        ],
        keyFormulas: [
          {
            name: "Decimal",
            statement:
              "0.345 = 345/1000 = 3 tenths + 4 hundredths + 5 thousandths.",
          },
        ],
        workedExample: {
          problem: "Write 0.625 in words.",
          solution: "Six hundred twenty-five thousandths.",
          figure: {
            kind: "geometry",
            view: { x: [-0.25, 1.5], y: [-2, 3] },
            elements: [
              {
                t: "line",
                through: [
                  [0.55, 0],
                  [0.7, 0],
                ],
              },
              { t: "segment", from: [0.55, -0.18], to: [0.55, 0.18] },
              {
                t: "segment",
                from: [0.6000000000000001, -0.18],
                to: [0.6000000000000001, 0.18],
              },
              {
                t: "segment",
                from: [0.6500000000000001, -0.18],
                to: [0.6500000000000001, 0.18],
              },
              {
                t: "segment",
                from: [0.7000000000000002, -0.18],
                to: [0.7000000000000002, 0.18],
              },
              { t: "label", at: [0.6, -0.65], text: "0.6", anchor: "middle" },
              { t: "label", at: [0.7, -0.65], text: "0.7", anchor: "middle" },
              {
                t: "point",
                at: [0.625, 0],
                label: "0.625",
                labelOffset: [0, -1.1],
              },
            ],
            caption: "0.625 is 625 thousandths — past 0.6, before 0.7.",
          },
        },
      },
      questions: [
        {
          id: "m5-u4-decimal-place-value-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In 0.345, the 4 is in the...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "tenths",
              },
              {
                id: "b",
                text: "hundredths",
              },
              {
                id: "c",
                text: "thousandths",
              },
              {
                id: "d",
                text: "ones",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "4 is in hundredths place.",
              },
            ],
            steps: [
              {
                reasoning: "4 is in hundredths place.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "hundredths",
            commonErrors: ["Wrong place."],
          },
        },
        {
          id: "m5-u4-decimal-place-value-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is greater: 0.456 or 0.445?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "0.445",
              },
              {
                id: "b",
                text: "0.456",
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
                statement: "5 > 4 in hundredths.",
              },
            ],
            steps: [
              {
                reasoning: "5 > 4 in hundredths.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.456",
            commonErrors: ["Wrong comparison."],
          },
        },
        {
          id: "m5-u4-decimal-place-value-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Order these decimals: 0.5, 0.45, 0.05, 0.55, 0.005 from least to greatest.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Decimals",
                statement: "0.005 < 0.05 < 0.45 < 0.5 < 0.55.",
              },
            ],
            steps: [
              {
                reasoning: "Orders correctly.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**0.005 < 0.05 < 0.45 < 0.5 < 0.55**",
            commonErrors: ["Wrong order.", "Missing decimals."],
          },
        },
        {
          id: "m5-u4-decimal-place-value-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "0.7 is equivalent to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7/10",
              },
              {
                id: "b",
                text: "7/100",
              },
              {
                id: "c",
                text: "70/100",
              },
              {
                id: "d",
                text: "0.07",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "0.7 = 7/10.",
              },
            ],
            steps: [
              {
                reasoning: "0.7 = 7/10.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "7/10",
            commonErrors: ["Wrong fraction."],
          },
        },
        {
          id: "m5-u4-decimal-place-value-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare 0.345 and 0.35. Which is greater? Explain using place value.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Decimals",
                statement: "0.35 > 0.345.",
              },
            ],
            steps: [
              {
                reasoning: "Names greater.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains place value.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**0.35 > 0.345; 35 hundredths > 34.5 hundredths**",
            commonErrors: ["Wrong comparison.", "No explanation."],
          },
        },
        {
          id: "m5-u4-decimal-place-value-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Decimal" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "First decimal.",
              },
              {
                id: "b",
                text: "Base-ten fraction.",
              },
              {
                id: "c",
                text: "Second decimal.",
              },
              {
                id: "d",
                text: "Third decimal.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Decimal" means Base-ten fraction.',
              },
            ],
            steps: [
              {
                reasoning: '"Decimal" means Base-ten fraction.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Decimal** = Base-ten fraction.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u4-decimal-place-value-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Tenths" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Second decimal.",
              },
              {
                id: "b",
                text: "Third decimal.",
              },
              {
                id: "c",
                text: "Decimal point.",
              },
              {
                id: "d",
                text: "First decimal.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Tenths" means First decimal.',
              },
            ],
            steps: [
              {
                reasoning: '"Tenths" means First decimal.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tenths** = First decimal.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u4-decimal-place-value-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hundredths" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Third decimal.",
              },
              {
                id: "b",
                text: "Second decimal.",
              },
              {
                id: "c",
                text: "Decimal point.",
              },
              {
                id: "d",
                text: "Position.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hundredths" means Second decimal.',
              },
            ],
            steps: [
              {
                reasoning: '"Hundredths" means Second decimal.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hundredths** = Second decimal.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u4-decimal-place-value-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The chart shows the decimal 0.348. What is the value of the digit 4?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Place value of 0.348",
                columns: ["Digit", "Place", "Value"],
                rows: [
                  ["3", "tenths", "0.3"],
                  ["4", "hundredths", "?"],
                  ["8", "thousandths", "0.008"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.4$" },
              { id: "b", text: "$0.04$" },
              { id: "c", text: "$0.004$" },
              { id: "d", text: "$40$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Decimal place value",
                statement:
                  "The 4 is in the hundredths place: $4\\times0.01=0.04$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hundredths means $\\frac{1}{100}$, so the digit 4 is worth $0.04$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $0.04$",
            commonErrors: [
              "Reading the digit as tenths (0.4) because it is the second digit.",
            ],
          },
        },
        {
          id: "m5-u4-decimal-place-value-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line shows 0.45 and 0.5. Which decimal is greater?",
          figure: {
            kind: "geometry",
            view: { x: [-0.4, 1.35], y: [-2, 3] },
            elements: [
              {
                t: "line",
                through: [
                  [0.4, 0],
                  [0.55, 0],
                ],
              },
              { t: "segment", from: [0.4, -0.18], to: [0.4, 0.18] },
              { t: "segment", from: [0.45, -0.18], to: [0.45, 0.18] },
              { t: "segment", from: [0.5, -0.18], to: [0.5, 0.18] },
              { t: "segment", from: [0.55, -0.18], to: [0.55, 0.18] },
              { t: "label", at: [0.45, -0.65], text: "0.45", anchor: "middle" },
              { t: "label", at: [0.5, -0.65], text: "0.5", anchor: "middle" },
              {
                t: "point",
                at: [0.45, 0],
                label: "0.45",
                labelOffset: [0, -1.1],
              },
              {
                t: "point",
                at: [0.5, 0],
                label: "0.5",
                labelOffset: [0, -1.1],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0.5" },
              { id: "b", text: "0.45" },
              { id: "c", text: "0.405" },
              { id: "d", text: "they are equal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Compare decimals",
                statement:
                  "Compare digit by digit: 0.5 = 0.50 > 0.45 because 5 > 4 in tenths.",
              },
            ],
            steps: [
              {
                reasoning:
                  "0.5 sits to the right of 0.45 on the number line, so 0.5 is greater.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 0.5",
            commonErrors: [
              "Comparing 45 and 50 as whole numbers without aligning decimal places.",
            ],
          },
        },
      ],
    },
  ],
};
