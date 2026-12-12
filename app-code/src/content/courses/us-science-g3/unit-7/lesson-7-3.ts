import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, labeledFigure } from "../figures.ts";

export const lesson73: Lesson = {
  id: "sci3-u7-lesson-7-3",
  code: "7-3",
  title: "Minerals",
  goal: "I CAN describe minerals and how they differ from rocks.",
  standards: ["ESS2.A", "ESS2.B"],
  vocabulary: [
    { term: "Mineral", definition: "Natural solid substance." },
    { term: "Crystal", definition: "Regular shape." },
    { term: "Hardness", definition: "How hard it is." },
    { term: "Color", definition: "What it looks like." },
    { term: "Luster", definition: "How it shines." },
    { term: "Rock", definition: "Made of minerals." },
    { term: "Identify", definition: "Tell which mineral." },
    { term: "Property", definition: "Quality to test." },
  ],
  concepts: [
    {
      id: "sci3-u7-minerals",
      title: "Minerals",
      skill: "Describe minerals and how to identify them by properties.",
      lesson: {
        sections: [
          {
            heading: "Minerals vs rocks",
            body: "A **mineral** is a natural solid with specific properties. A **rock** is made of one or more minerals. Minerals have **color**, **hardness**, **luster** (shine), and **crystal** shape.",
            figure: compareTables(
              {
                title: "Mineral",
                columns: ["Feature", "Detail"],
                rows: [
                  ["What it is", "one natural solid substance"],
                  ["Examples", "quartz, diamond, mica, halite"],
                  ["Properties", "color, hardness, luster, crystal shape"],
                ],
              },
              {
                title: "Rock",
                columns: ["Feature", "Detail"],
                rows: [
                  ["What it is", "made of one or more minerals"],
                  ["Examples", "granite (quartz+feldspar+mica), sandstone"],
                  ["Properties", "depends on its minerals"],
                ],
              },
              {
                caption:
                  "A mineral is a single natural solid; a rock is a mixture of minerals.",
              },
            ),
          },
          {
            heading: "Identifying minerals",
            body: "We identify minerals by testing **properties**: scratch test (hardness), color, shine, shape. Different minerals have different properties.",
            figure: acctTable(
              ["Test", "What it tells you", "Example result"],
              [
                ["Scratch test", "hardness — can it scratch glass?", "talc = soft, diamond = hardest"],
                ["Color", "what color it is", "malachite = green"],
                ["Luster", "how it shines", "metallic vs dull"],
                ["Crystal shape", "regular geometric form", "quartz = six-sided"],
              ],
              {
                caption:
                  "No single test identifies a mineral — use several properties together.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Mineral",
            statement:
              "Natural solid + properties (color, hardness, luster) = mineral.",
          },
          { name: "Rock", statement: "Made of minerals." },
        ],
        workedExample: {
          problem: "Is a diamond a mineral or a rock?",
          solution:
            "Diamond is a **mineral** — it's a pure natural solid with specific properties.",
          figure: labeledFigure({
            width: 300,
            height: 200,
            shapes: [
              // Gem shape (octagon-ish via two rects rotated).
              {
                t: "path",
                d: "M 150 40 L 200 80 L 200 140 L 150 180 L 100 140 L 100 80 Z",
                fill: "url(#g-cyan)",
                opacity: 0.85,
                stroke: "#0e7490",
                strokeWidth: 2,
              },
              // Sparkle lines.
              { t: "line", x1: 150, y1: 20, x2: 150, y2: 34, stroke: "#fbbf24", strokeWidth: 3 },
              { t: "line", x1: 130, y1: 28, x2: 139, y2: 37, stroke: "#fbbf24", strokeWidth: 3 },
              { t: "line", x1: 170, y1: 28, x2: 161, y2: 37, stroke: "#fbbf24", strokeWidth: 3 },
            ],
            labels: [
              { text: "diamond — a mineral", at: [150, 195], anchor: "middle" },
              { text: "hardest known mineral", at: [60, 60], target: [115, 90], anchor: "end" },
            ],
            caption:
              "A diamond is a single mineral — pure carbon in a crystal form.",
          }),
        },
      },
      questions: [
        {
          id: "sci3-u7-minerals-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'mineral' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a rock",
              },
              {
                id: "b",
                text: "a natural solid with specific properties",
              },
              {
                id: "c",
                text: "a plant",
              },
              {
                id: "d",
                text: "a liquid",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Mineral = natural solid with properties.",
              },
            ],
            steps: [
              {
                reasoning: "Mineral = natural solid with properties.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a natural solid with specific properties",
            commonErrors: ["Thinks mineral is a rock."],
          },
        },
        {
          id: "sci3-u7-minerals-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Rocks are made of...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only one mineral",
              },
              {
                id: "b",
                text: "one or more minerals",
              },
              {
                id: "c",
                text: "plants",
              },
              {
                id: "d",
                text: "water",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Rocks made of minerals.",
              },
            ],
            steps: [
              {
                reasoning: "Rocks made of minerals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "one or more minerals",
            commonErrors: ["Thinks rocks aren't minerals."],
          },
        },
        {
          id: "sci3-u7-minerals-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two properties used to identify minerals and explain how.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Minerals",
                statement: "2 properties + identification.",
              },
            ],
            steps: [
              {
                reasoning: "Names 2 properties.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains identification.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Hardness: scratch test. Color: visual check.'**",
            commonErrors: ["Cannot name properties.", "No identification."],
          },
        },
        {
          id: "sci3-u7-minerals-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Luster' refers to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "color",
              },
              {
                id: "b",
                text: "how a mineral shines",
              },
              {
                id: "c",
                text: "hardness",
              },
              {
                id: "d",
                text: "size",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Luster = shine.",
              },
            ],
            steps: [
              {
                reasoning: "Luster = shine.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "how a mineral shines",
            commonErrors: ["Thinks luster is color."],
          },
        },
        {
          id: "sci3-u7-minerals-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare a mineral and a rock. How are they different? Give an example of each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Minerals",
                statement: "Mineral vs rock + examples.",
              },
            ],
            steps: [
              {
                reasoning: "Compares mineral vs rock.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gives examples.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Mineral: quartz (pure). Rock: granite (made of minerals).'**",
            commonErrors: ["Cannot compare.", "No examples."],
          },
        },
        {
          id: "sci3-u7-minerals-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mineral" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Regular shape.",
              },
              {
                id: "b",
                text: "Natural solid substance.",
              },
              {
                id: "c",
                text: "How hard it is.",
              },
              {
                id: "d",
                text: "What it looks like.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mineral" means Natural solid substance.',
              },
            ],
            steps: [
              {
                reasoning: '"Mineral" means Natural solid substance.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mineral** = Natural solid substance.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u7-minerals-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Crystal" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How hard it is.",
              },
              {
                id: "b",
                text: "What it looks like.",
              },
              {
                id: "c",
                text: "How it shines.",
              },
              {
                id: "d",
                text: "Regular shape.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Crystal" means Regular shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Crystal" means Regular shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Crystal** = Regular shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u7-minerals-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hardness" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What it looks like.",
              },
              {
                id: "b",
                text: "How hard it is.",
              },
              {
                id: "c",
                text: "How it shines.",
              },
              {
                id: "d",
                text: "Made of minerals.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hardness" means How hard it is.',
              },
            ],
            steps: [
              {
                reasoning: '"Hardness" means How hard it is.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hardness** = How hard it is.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u7-minerals-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure lists test results for two mystery samples. Decide which sample is a single mineral and which is a rock, and explain your reasoning.",
          figure: acctTable(
            ["Test", "Sample A", "Sample B"],
            [
              ["Color", "always the same deep red", "mix of white, black and pink grains"],
              ["Hardness", "scratches glass — very hard", "varies — some grains soft, some hard"],
              ["Structure", "one continuous crystal", "visible separate grains"],
            ],
            {
              caption:
                "Two samples tested — one behaves like a single mineral, the other like a rock.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Minerals",
                statement: "Distinguish mineral from rock by properties.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sample A is a mineral — consistent color, hardness and one crystal; Sample B is a rock — mixed grains of different minerals.",
                marks: 3,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**A is a mineral (uniform properties, single crystal); B is a rock (a mixture of different mineral grains).**",
            commonErrors: [
              "Calls both minerals.",
              "Cannot use consistency of properties as evidence.",
            ],
          },
        },
      ],
    },
  ],
};
