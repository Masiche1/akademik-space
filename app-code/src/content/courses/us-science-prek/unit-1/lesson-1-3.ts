import type { Lesson } from "../../../types.ts";
import { labeledFigure, acctTable } from "../figures.ts";

export const lesson13: Lesson = {
  id: "spk-u1-lesson-1-3",
  code: "1-3",
  title: "Sort Objects",
  goal: "I CAN sort objects by how they look, feel or what they are.",
  standards: ["ELOF-PK.SCI.SORT.1"],
  vocabulary: [
    { term: "Sort", definition: "Group things that are alike." },
    { term: "Alike", definition: "Similar or the same." },
    { term: "Different", definition: "Not the same." },
    { term: "Group", definition: "Put together things that match." },
    { term: "Classify", definition: "Sort into groups by a rule." },
  ],
  concepts: [
    {
      id: "spk-u1-sort-objects",
      title: "Sorting objects",
      skill: "Sort objects into groups by observable properties.",
      lesson: {
        sections: [
          {
            heading: "Group by alike",
            body: "**Sorting** means grouping things that are **alike**. Sort buttons by color, blocks by shape, leaves by size — anything you can observe.",
            figure: labeledFigure({
              width: 340,
              height: 190,
              shapes: [
                { t: "rect", x: 15, y: 30, w: 95, h: 130, rx: 8, fill: "url(#g-blue)", opacity: 0.25, stroke: "#2563eb", strokeWidth: 1.5 },
                { t: "rect", x: 122, y: 30, w: 95, h: 130, rx: 8, fill: "url(#g-green)", opacity: 0.25, stroke: "#16a34a", strokeWidth: 1.5 },
                { t: "rect", x: 229, y: 30, w: 95, h: 130, rx: 8, fill: "url(#g-amber)", opacity: 0.25, stroke: "#d97706", strokeWidth: 1.5 },
                { t: "circle", cx: 45, cy: 75, r: 18, fill: "#dc2626" },
                { t: "circle", cx: 80, cy: 120, r: 18, fill: "#dc2626" },
                { t: "rect", x: 55, y: 50, w: 30, h: 30, fill: "#2563eb" },
                { t: "rect", x: 145, y: 85, w: 45, h: 30, fill: "#16a34a" },
                { t: "circle", cx: 255, cy: 70, r: 20, fill: "#d97706" },
                { t: "circle", cx: 295, cy: 115, r: 20, fill: "#d97706" },
              ],
              labels: [
                { text: "red group", at: [40, 18], target: [62, 55] },
                { text: "blue group", at: [170, 18], target: [165, 60] },
                { text: "yellow group", at: [285, 18], target: [275, 55] },
              ],
              caption: "Objects sorted into groups by color.",
            }),
          },
          {
            heading: "Choose a rule",
            body: "A **rule** tells you how to sort: 'by color' or 'by size' or 'by shape'. Pick one rule and put each object in the right group.",
            figure: acctTable(
              ["Sorting rule", "Example"],
              [
                ["By color", "red buttons together"],
                ["By shape", "all circles together"],
                ["By size", "big blocks together"],
                ["By texture", "soft things together"],
              ],
              {
                title: "Sorting rules",
                caption: "Pick ONE rule and sort by it.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Sort",
            statement:
              "Group objects by a rule: color, shape, size, texture, etc.",
          },
        ],
        workedExample: {
          problem:
            "Sort these shapes: circle, square, circle, triangle. Rule: shape.",
          solution:
            "Circles: 2. Squares: 1. Triangles: 1 — **sorted by shape**.",
          figure: labeledFigure({
            width: 340,
            height: 150,
            shapes: [
              { t: "rect", x: 15, y: 20, w: 95, h: 110, rx: 8, fill: "none", stroke: "#2563eb", strokeWidth: 2 },
              { t: "rect", x: 122, y: 20, w: 95, h: 110, rx: 8, fill: "none", stroke: "#16a34a", strokeWidth: 2 },
              { t: "rect", x: 229, y: 20, w: 95, h: 110, rx: 8, fill: "none", stroke: "#d97706", strokeWidth: 2 },
              { t: "circle", cx: 45, cy: 60, r: 20, fill: "#2563eb" },
              { t: "circle", cx: 80, cy: 95, r: 20, fill: "#2563eb" },
              { t: "rect", x: 55, y: 45, w: 32, h: 32, fill: "#16a34a" },
              {
                t: "path",
                d: "M255 40 L275 75 L235 75 Z",
                fill: "#d97706",
              },
            ],
            labels: [
              { text: "circles: 2", at: [40, 8], target: [62, 30] },
              { text: "squares: 1", at: [170, 8], target: [170, 30] },
              { text: "triangles: 1", at: [280, 8], target: [255, 30] },
            ],
            caption: "Sorted by shape.",
          }),
        },
      },
      questions: [
        {
          id: "spk-u1-sort-objects-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Sort' objects means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "throw them away",
              },
              {
                id: "b",
                text: "group things that are alike",
              },
              {
                id: "c",
                text: "count them",
              },
              {
                id: "d",
                text: "break them",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Sort = group things that are alike.",
              },
            ],
            steps: [
              {
                reasoning: "Sort = group things that are alike.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Group alike things**",
            commonErrors: ["Thinks sort means count."],
          },
        },
        {
          id: "spk-u1-sort-objects-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "If you sort buttons 'by color', red buttons go...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "with blue",
              },
              {
                id: "b",
                text: "together in the red group",
              },
              {
                id: "c",
                text: "everywhere",
              },
              {
                id: "d",
                text: "in the trash",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Sorting by color groups all red together.",
              },
            ],
            steps: [
              {
                reasoning: "Sorting by color groups all red together.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Red group together**",
            commonErrors: ["Doesn't group by rule."],
          },
        },
        {
          id: "spk-u1-sort-objects-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sort a handful of objects (buttons, blocks, toys) into two groups. What rule did you use?",
          figure: labeledFigure({
            width: 300,
            height: 170,
            shapes: [
              { t: "rect", x: 20, y: 25, w: 120, h: 125, rx: 8, fill: "url(#g-rose)", opacity: 0.25, stroke: "#e11d48", strokeWidth: 2 },
              { t: "rect", x: 160, y: 25, w: 120, h: 125, rx: 8, fill: "url(#g-slate)", opacity: 0.25, stroke: "#475569", strokeWidth: 2 },
              { t: "circle", cx: 55, cy: 70, r: 20, fill: "#dc2626" },
              { t: "circle", cx: 100, cy: 115, r: 20, fill: "#dc2626" },
              { t: "rect", x: 190, y: 55, w: 40, h: 40, fill: "#475569" },
              { t: "rect", x: 240, y: 100, w: 30, h: 30, fill: "#64748b" },
            ],
            labels: [
              { text: "red things", at: [50, 12], target: [75, 40] },
              { text: "gray things", at: [210, 12], target: [210, 40] },
            ],
            caption: "Example: sorted by color.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sort",
                statement: "Group by a rule.",
              },
            ],
            steps: [
              {
                reasoning: "Sorts into 2 groups by a rule.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**e.g., 'By color: red vs blue'**",
            commonErrors: ["No clear rule.", "Groups randomly."],
          },
        },
        {
          id: "spk-u1-sort-objects-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Alike' objects are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "all different",
              },
              {
                id: "b",
                text: "similar or the same",
              },
              {
                id: "c",
                text: "broken",
              },
              {
                id: "d",
                text: "new",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Alike = similar or the same.",
              },
            ],
            steps: [
              {
                reasoning: "Alike = similar or the same.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Similar or same**",
            commonErrors: ["Thinks alike means different."],
          },
        },
        {
          id: "spk-u1-sort-objects-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Sort leaves, buttons or blocks into groups. Name your rule, count each group, and explain why your rule works.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sort",
                statement: "Name rule, count groups, explain.",
              },
            ],
            steps: [
              {
                reasoning: "Sorts into groups by a rule.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Counts groups and explains rule.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'By size: big=3, small=5 — size is easy to see.'**",
            commonErrors: ["No rule.", "Cannot explain."],
          },
        },
        {
          id: "spk-u1-sort-objects-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sort" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Similar or the same.",
              },
              {
                id: "b",
                text: "Group things that are alike.",
              },
              {
                id: "c",
                text: "Not the same.",
              },
              {
                id: "d",
                text: "Put together things that match.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sort" means Group things that are alike.',
              },
            ],
            steps: [
              {
                reasoning: '"Sort" means Group things that are alike.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sort** = Group things that are alike.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-sort-objects-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Alike" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Not the same.",
              },
              {
                id: "b",
                text: "Put together things that match.",
              },
              {
                id: "c",
                text: "Sort into groups by a rule.",
              },
              {
                id: "d",
                text: "Similar or the same.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Alike" means Similar or the same.',
              },
            ],
            steps: [
              {
                reasoning: '"Alike" means Similar or the same.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Alike** = Similar or the same.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-sort-objects-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Different" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Put together things that match.",
              },
              {
                id: "b",
                text: "Not the same.",
              },
              {
                id: "c",
                text: "Sort into groups by a rule.",
              },
              {
                id: "d",
                text: "Group things that are alike.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Different" means Not the same.',
              },
            ],
            steps: [
              {
                reasoning: '"Different" means Not the same.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Different** = Not the same.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-sort-objects-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture. The rule is 'sort by shape'. Which group does the star belong in?",
          figure: labeledFigure({
            width: 340,
            height: 170,
            shapes: [
              { t: "rect", x: 15, y: 25, w: 140, h: 120, rx: 8, fill: "url(#g-blue)", opacity: 0.25, stroke: "#2563eb", strokeWidth: 2 },
              { t: "rect", x: 175, y: 25, w: 140, h: 120, rx: 8, fill: "url(#g-green)", opacity: 0.25, stroke: "#16a34a", strokeWidth: 2 },
              { t: "circle", cx: 55, cy: 70, r: 22, fill: "#2563eb" },
              { t: "circle", cx: 115, cy: 110, r: 22, fill: "#2563eb" },
              {
                t: "path",
                d: "M245 45 L255 70 L280 72 L260 90 L266 115 L245 102 L224 115 L230 90 L210 72 L235 70 Z",
                fill: "#f59e0b",
                stroke: "#b45309",
                strokeWidth: 1.5,
              },
            ],
            labels: [
              { text: "round shapes", at: [55, 10], target: [85, 40] },
              { text: "pointy shapes", at: [245, 10], target: [245, 40] },
              { text: "the star", at: [320, 90], target: [262, 82] },
            ],
            caption: "Sort the star by shape.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the round shapes group",
              },
              {
                id: "b",
                text: "the pointy shapes group",
              },
              {
                id: "c",
                text: "neither — stars cannot be sorted",
              },
              {
                id: "d",
                text: "both groups",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "A star has pointy parts, so it goes with pointy shapes.",
              },
            ],
            steps: [
              {
                reasoning: "A star has pointy parts, so it goes with pointy shapes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Pointy shapes group**",
            commonErrors: ["Sorts by color instead of shape."],
          },
        },
      ],
    },
  ],
};
