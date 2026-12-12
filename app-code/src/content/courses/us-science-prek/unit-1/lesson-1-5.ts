import type { Lesson } from "../../../types.ts";
import { labeledFigure, acctTable } from "../figures.ts";

export const lesson15: Lesson = {
  id: "spk-u1-lesson-1-5",
  code: "1-5",
  title: "Observing Review",
  goal: "I CAN use my senses, notice details, sort and compare objects.",
  standards: ["ELOF-PK.SCI.OBSERVE.2"],
  vocabulary: [
    { term: "Review", definition: "Practice all observing skills." },
    { term: "Sense", definition: "A way we notice." },
    { term: "Detail", definition: "A small thing noticed." },
    { term: "Sort", definition: "Group alike things." },
    { term: "Compare", definition: "Find same and different." },
    { term: "Describe", definition: "Say what something is like." },
  ],
  concepts: [
    {
      id: "spk-u1-observe-review",
      title: "Observing review",
      skill: "Combine senses, observation, sorting and comparing.",
      lesson: {
        sections: [
          {
            heading: "All the observing skills",
            body: "Observing includes: **using senses**, **noticing details**, **sorting** objects, **comparing** them, and **describing** what you find. These are the foundations of science.",
            figure: acctTable(
              ["Skill", "What you do"],
              [
                ["Use senses", "See, hear, touch, smell, taste"],
                ["Notice details", "Look closely at small things"],
                ["Sort", "Group alike objects"],
                ["Compare", "Find same and different"],
                ["Describe", "Say what things are like"],
              ],
              {
                title: "Observing skills",
                caption: "Scientists use all of these skills.",
              },
            ),
          },
          {
            heading: "Put it together",
            body: "Pick an object. Observe it with your senses, notice its details, sort it with similar objects, and compare it to a different one. Describe everything you find.",
            figure: labeledFigure({
              width: 320,
              height: 180,
              shapes: [
                {
                  t: "path",
                  d: "M160 160 Q100 130 108 75 Q160 42 212 75 Q220 130 160 160 Z",
                  fill: "url(#g-green)",
                  opacity: 0.6,
                  stroke: "#16a34a",
                  strokeWidth: 2,
                },
                {
                  t: "line",
                  x1: 160,
                  y1: 160,
                  x2: 160,
                  y2: 178,
                  stroke: "#92400e",
                  strokeWidth: 4,
                },
                {
                  t: "line",
                  x1: 160,
                  y1: 105,
                  x2: 112,
                  y2: 78,
                  stroke: "#15803d",
                  strokeWidth: 1.5,
                  dashed: true,
                },
                {
                  t: "line",
                  x1: 160,
                  y1: 105,
                  x2: 208,
                  y2: 78,
                  stroke: "#15803d",
                  strokeWidth: 1.5,
                  dashed: true,
                },
              ],
              labels: [
                { text: "observe closely", at: [30, 30], target: [120, 68] },
                { text: "details: veins, stem", at: [290, 120], target: [190, 100] },
              ],
              caption: "One leaf — many details to observe.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Observing",
            statement:
              "Senses + details + sorting + comparing + describing = scientific observation.",
          },
        ],
        workedExample: {
          problem:
            "Observe two leaves: one big, one small. What do you notice?",
          solution:
            "Both leaves (same), but one is **bigger** with **more veins**; the other is **smaller** and **smoother**.",
          figure: labeledFigure({
            width: 340,
            height: 170,
            shapes: [
              {
                t: "path",
                d: "M85 145 Q45 120 50 80 Q85 58 120 80 Q125 120 85 145 Z",
                fill: "url(#g-green)",
                opacity: 0.6,
                stroke: "#16a34a",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M255 140 Q225 118 228 88 Q255 70 282 88 Q285 118 255 140 Z",
                fill: "url(#g-green)",
                opacity: 0.6,
                stroke: "#16a34a",
                strokeWidth: 2,
              },
              { t: "line", x1: 85, y1: 145, x2: 85, y2: 160, stroke: "#92400e", strokeWidth: 3 },
              { t: "line", x1: 255, y1: 140, x2: 255, y2: 155, stroke: "#92400e", strokeWidth: 3 },
            ],
            labels: [
              { text: "big leaf — more veins", at: [20, 30], target: [80, 65] },
              { text: "small leaf — smoother", at: [300, 30], target: [262, 85] },
            ],
            caption: "Same kind of leaf, different sizes.",
          }),
        },
      },
      questions: [
        {
          id: "spk-u1-observe-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Scientific observation includes which skills?",
          figure: acctTable(
            ["Step", "Skill"],
            [
              ["1", "Use your senses"],
              ["2", "Notice details"],
              ["3", "Sort objects"],
              ["4", "Compare objects"],
              ["5", "Describe what you find"],
            ],
            {
              title: "Observing checklist",
              caption: "All five skills together make an observation.",
            },
          ),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Only guessing",
              },
              {
                id: "b",
                text: "Senses + details + sorting + comparing + describing",
              },
              {
                id: "c",
                text: "Only counting",
              },
              {
                id: "d",
                text: "Only drawing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All observing skills together.",
              },
            ],
            steps: [
              {
                reasoning: "All observing skills together.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**All observing skills**",
            commonErrors: ["Lists only one skill."],
          },
        },
        {
          id: "spk-u1-observe-review-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is NOT a sense?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sight",
              },
              {
                id: "b",
                text: "hearing",
              },
              {
                id: "c",
                text: "telepathy",
              },
              {
                id: "d",
                text: "touch",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "Telepathy is not a real sense; sight, hearing, touch are.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Telepathy is not a real sense; sight, hearing, touch are.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**telepathy**",
            commonErrors: ["Picks a real sense."],
          },
        },
        {
          id: "spk-u1-observe-review-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Observe an object. Describe it using two senses, name one detail, and compare it to a similar object.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Observing",
                statement: "Senses + detail + compare.",
              },
            ],
            steps: [
              {
                reasoning: "Uses 2 senses.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Names detail and compares.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'I see it's red, feel it's rough; it's bigger than the other one.'**",
            commonErrors: ["Only 1 sense.", "Cannot compare."],
          },
        },
        {
          id: "spk-u1-observe-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sorting objects helps scientists...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "make them disappear",
              },
              {
                id: "b",
                text: "see patterns and groups",
              },
              {
                id: "c",
                text: "count to infinity",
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
                statement: "Sorting reveals patterns and groups.",
              },
            ],
            steps: [
              {
                reasoning: "Sorting reveals patterns and groups.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**See patterns/groups**",
            commonErrors: ["Thinks sorting is pointless."],
          },
        },
        {
          id: "spk-u1-observe-review-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find two objects that are alike and two that are different. Sort them into groups and explain your rule.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sort + compare",
                statement: "Group alike, separate different.",
              },
            ],
            steps: [
              {
                reasoning: "Sorts into groups correctly.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explains the sorting rule.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Group 1: round things; Group 2: pointy things — rule is shape.'**",
            commonErrors: ["No clear groups.", "Cannot explain rule."],
          },
        },
        {
          id: "spk-u1-observe-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Review" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A way we notice.",
              },
              {
                id: "b",
                text: "Practice all observing skills.",
              },
              {
                id: "c",
                text: "A small thing noticed.",
              },
              {
                id: "d",
                text: "Group alike things.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Review" means Practice all observing skills.',
              },
            ],
            steps: [
              {
                reasoning: '"Review" means Practice all observing skills.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Review** = Practice all observing skills.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-observe-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sense" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A small thing noticed.",
              },
              {
                id: "b",
                text: "Group alike things.",
              },
              {
                id: "c",
                text: "Find same and different.",
              },
              {
                id: "d",
                text: "A way we notice.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sense" means A way we notice.',
              },
            ],
            steps: [
              {
                reasoning: '"Sense" means A way we notice.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sense** = A way we notice.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-observe-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Detail" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Group alike things.",
              },
              {
                id: "b",
                text: "A small thing noticed.",
              },
              {
                id: "c",
                text: "Find same and different.",
              },
              {
                id: "d",
                text: "Say what something is like.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Detail" means A small thing noticed.',
              },
            ],
            steps: [
              {
                reasoning: '"Detail" means A small thing noticed.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Detail** = A small thing noticed.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-observe-review-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture. Mia sorted the toys by color. Which group does the blue car belong in?",
          figure: labeledFigure({
            width: 340,
            height: 170,
            shapes: [
              { t: "rect", x: 15, y: 25, w: 140, h: 120, rx: 8, fill: "url(#g-rose)", opacity: 0.25, stroke: "#e11d48", strokeWidth: 2 },
              { t: "rect", x: 175, y: 25, w: 140, h: 120, rx: 8, fill: "url(#g-blue)", opacity: 0.25, stroke: "#2563eb", strokeWidth: 2 },
              { t: "rect", x: 60, y: 60, w: 45, h: 25, rx: 5, fill: "#dc2626" },
              { t: "circle", cx: 105, cy: 115, r: 18, fill: "#dc2626" },
              { t: "rect", x: 235, y: 55, w: 40, h: 30, rx: 4, fill: "#2563eb" },
              { t: "circle", cx: 270, cy: 105, r: 15, fill: "#2563eb" },
            ],
            labels: [
              { text: "red toys", at: [60, 10], target: [85, 40] },
              { text: "blue toys", at: [245, 10], target: [245, 40] },
              { text: "the blue car", at: [320, 90], target: [255, 70] },
            ],
            caption: "Toys sorted by color — where does the car go?",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the red toys group",
              },
              {
                id: "b",
                text: "the blue toys group",
              },
              {
                id: "c",
                text: "neither group",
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
                statement: "The rule is color — the car is blue, so it joins the blue group.",
              },
            ],
            steps: [
              {
                reasoning: "The rule is color — the car is blue, so it joins the blue group.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Blue toys group**",
            commonErrors: ["Sorts by type (toy) instead of color."],
          },
        },
      ],
    },
  ],
};
