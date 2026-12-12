import type { Lesson } from "../../../types.ts";
import { labeledFigure, acctTable, compareTables } from "../figures.ts";

export const lesson14: Lesson = {
  id: "spk-u1-lesson-1-4",
  code: "1-4",
  title: "Compare Objects",
  goal: "I CAN say how two objects are the same and different.",
  standards: ["ELOF-PK.SCI.COMPARE.1"],
  vocabulary: [
    {
      term: "Compare",
      definition: "Look at how two things are alike and different.",
    },
    { term: "Same", definition: "Alike in some way." },
    { term: "Different", definition: "Not alike." },
    { term: "Bigger", definition: "Larger in size." },
    { term: "Smaller", definition: "Tinier in size." },
    { term: "Heavier", definition: "Weighs more." },
    { term: "Lighter", definition: "Weighs less." },
  ],
  concepts: [
    {
      id: "spk-u1-compare-objects",
      title: "Comparing objects",
      skill: "Compare two objects by size, weight, color and other properties.",
      lesson: {
        sections: [
          {
            heading: "Same and different",
            body: "When you **compare**, you look at how two things are **the same** and **different**. Two cups might both be cups (same) but one is bigger (different).",
            figure: labeledFigure({
              width: 340,
              height: 190,
              shapes: [
                {
                  t: "path",
                  d: "M70 60 L130 60 L120 160 Q100 168 80 160 Z",
                  fill: "url(#g-blue)",
                  opacity: 0.5,
                  stroke: "#2563eb",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M200 90 L250 90 L243 160 Q225 166 207 160 Z",
                  fill: "url(#g-blue)",
                  opacity: 0.5,
                  stroke: "#2563eb",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M130 75 Q160 60 200 100",
                  fill: "none",
                  stroke: "#2563eb",
                  strokeWidth: 6,
                },
              ],
              labels: [
                { text: "big cup", at: [30, 40], target: [95, 70] },
                { text: "small cup", at: [280, 70], target: [225, 100] },
              ],
              caption: "Both are cups — one is bigger.",
            }),
          },
          {
            heading: "Compare words",
            body: "Use words like **bigger, smaller, heavier, lighter, longer, shorter, same, different** to describe how objects compare.",
            figure: compareTables(
              {
                title: "Size words",
                columns: ["Word", "Meaning"],
                rows: [
                  ["bigger", "larger in size"],
                  ["smaller", "tinier in size"],
                  ["longer", "more length"],
                  ["shorter", "less length"],
                ],
              },
              {
                title: "Weight words",
                columns: ["Word", "Meaning"],
                rows: [
                  ["heavier", "weighs more"],
                  ["lighter", "weighs less"],
                  ["same", "alike in some way"],
                  ["different", "not alike"],
                ],
              },
              { caption: "Comparing words describe how objects differ." },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Compare",
            statement:
              "Find same and different: bigger/smaller, heavier/lighter, same/different.",
          },
        ],
        workedExample: {
          problem: "Compare a big ball and a small ball.",
          solution:
            "They are **the same** (both balls) but the big ball is **bigger** and the small ball is **smaller**.",
          figure: labeledFigure({
            width: 320,
            height: 170,
            shapes: [
              { t: "circle", cx: 100, cy: 100, r: 55, fill: "url(#g-rose)", opacity: 0.6, stroke: "#e11d48", strokeWidth: 2 },
              { t: "circle", cx: 240, cy: 125, r: 28, fill: "url(#g-rose)", opacity: 0.6, stroke: "#e11d48", strokeWidth: 2 },
            ],
            labels: [
              { text: "big ball — bigger", at: [40, 30], target: [75, 55] },
              { text: "small ball — smaller", at: [280, 60], target: [255, 100] },
            ],
            caption: "Same kind of object, different sizes.",
          }),
        },
      },
      questions: [
        {
          id: "spk-u1-compare-objects-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When you 'compare' two objects, you look for...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only differences",
              },
              {
                id: "b",
                text: "how they are the same and different",
              },
              {
                id: "c",
                text: "only similarities",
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
                statement: "Compare = find same AND different.",
              },
            ],
            steps: [
              {
                reasoning: "Compare = find same AND different.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Same and different**",
            commonErrors: ["Thinks compare means only differences."],
          },
        },
        {
          id: "spk-u1-compare-objects-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A big rock and a small rock are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "exactly the same",
              },
              {
                id: "b",
                text: "the same kind but different sizes",
              },
              {
                id: "c",
                text: "completely different",
              },
              {
                id: "d",
                text: "not comparable",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Both rocks (same kind) but different sizes.",
              },
            ],
            steps: [
              {
                reasoning: "Both rocks (same kind) but different sizes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Same kind, different size**",
            commonErrors: ["Says they're completely different."],
          },
        },
        {
          id: "spk-u1-compare-objects-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Compare two objects you can hold (two cups, two blocks). How are they the same? How are they different?",
          figure: labeledFigure({
            width: 300,
            height: 170,
            shapes: [
              { t: "rect", x: 60, y: 45, w: 70, h: 90, rx: 6, fill: "url(#g-blue)", opacity: 0.5, stroke: "#2563eb", strokeWidth: 2 },
              { t: "rect", x: 190, y: 70, w: 55, h: 65, rx: 6, fill: "url(#g-rose)", opacity: 0.5, stroke: "#e11d48", strokeWidth: 2 },
            ],
            labels: [
              { text: "big blue cup", at: [30, 25], target: [85, 50] },
              { text: "small red cup", at: [250, 45], target: [215, 75] },
            ],
            caption: "Two cups to compare.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Compare",
                statement: "Find same and different.",
              },
            ],
            steps: [
              {
                reasoning: "Names same and different.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Both cups; one is bigger and blue, one is smaller and red.'**",
            commonErrors: ["Only says same.", "Only says different."],
          },
        },
        {
          id: "spk-u1-compare-objects-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which word means 'weighs more'?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "lighter",
              },
              {
                id: "b",
                text: "heavier",
              },
              {
                id: "c",
                text: "smaller",
              },
              {
                id: "d",
                text: "shorter",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "'Heavier' = weighs more.",
              },
            ],
            steps: [
              {
                reasoning: "'Heavier' = weighs more.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Heavier**",
            commonErrors: ["Confuses with 'lighter'."],
          },
        },
        {
          id: "spk-u1-compare-objects-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare two objects of different sizes. Use at least three comparing words (bigger, smaller, heavier, etc.) to describe them.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Compare",
                statement: "Use comparing words.",
              },
            ],
            steps: [
              {
                reasoning: "Compares two objects.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Uses 3+ comparing words.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'The big rock is heavier and bigger; the small one is lighter and smaller.'**",
            commonErrors: ["Fewer than 3 words.", "Cannot compare."],
          },
        },
        {
          id: "spk-u1-compare-objects-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Compare" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Alike in some way.",
              },
              {
                id: "b",
                text: "Look at how two things are alike and different.",
              },
              {
                id: "c",
                text: "Not alike.",
              },
              {
                id: "d",
                text: "Larger in size.",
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
                  '"Compare" means Look at how two things are alike and different.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Compare" means Look at how two things are alike and different.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Compare** = Look at how two things are alike and different.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-compare-objects-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Same" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Not alike.",
              },
              {
                id: "b",
                text: "Larger in size.",
              },
              {
                id: "c",
                text: "Tinier in size.",
              },
              {
                id: "d",
                text: "Alike in some way.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Same" means Alike in some way.',
              },
            ],
            steps: [
              {
                reasoning: '"Same" means Alike in some way.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Same** = Alike in some way.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-compare-objects-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Different" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Larger in size.",
              },
              {
                id: "b",
                text: "Not alike.",
              },
              {
                id: "c",
                text: "Tinier in size.",
              },
              {
                id: "d",
                text: "Weighs more.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Different" means Not alike.',
              },
            ],
            steps: [
              {
                reasoning: '"Different" means Not alike.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Different** = Not alike.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-compare-objects-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture of the two pencils. Which word best describes Pencil B compared to Pencil A?",
          figure: labeledFigure({
            width: 340,
            height: 140,
            shapes: [
              { t: "rect", x: 40, y: 55, w: 180, h: 14, rx: 3, fill: "#f59e0b", stroke: "#b45309", strokeWidth: 1 },
              { t: "path", d: "M220 55 L245 62 L220 69 Z", fill: "#fcd34d", stroke: "#b45309", strokeWidth: 1 },
              { t: "rect", x: 90, y: 95, w: 110, h: 12, rx: 3, fill: "#f59e0b", stroke: "#b45309", strokeWidth: 1 },
              { t: "path", d: "M200 95 L220 101 L200 107 Z", fill: "#fcd34d", stroke: "#b45309", strokeWidth: 1 },
            ],
            labels: [
              { text: "Pencil A", at: [20, 40], target: [60, 55] },
              { text: "Pencil B", at: [20, 125], target: [100, 100] },
            ],
            caption: "Two pencils of different lengths.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "longer",
              },
              {
                id: "b",
                text: "shorter",
              },
              {
                id: "c",
                text: "heavier",
              },
              {
                id: "d",
                text: "same length",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Pencil B is shorter than Pencil A.",
              },
            ],
            steps: [
              {
                reasoning: "Pencil B is shorter than Pencil A.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Shorter**",
            commonErrors: ["Compares the wrong way around."],
          },
        },
      ],
    },
  ],
};
