import type { Lesson } from "../../../types.ts";
import { labeledFigure } from "../figures.ts";

export const lesson16: Lesson = {
  id: "spk-u1-lesson-1-6",
  code: "1-6",
  title: "Tools for Observing",
  goal: "I CAN use simple tools like magnifiers and balance scales.",
  standards: ["ELOF-PK.SCI.TOOLS.1"],
  vocabulary: [
    { term: "Tool", definition: "Something that helps you do a job." },
    { term: "Magnifier", definition: "A lens that makes things look bigger." },
    { term: "Balance scale", definition: "A tool that compares weight." },
    { term: "Observe", definition: "Notice closely." },
    { term: "Measure", definition: "Find out how much or how big." },
  ],
  concepts: [
    {
      id: "spk-u1-science-tools",
      title: "Tools for observing",
      skill: "Use magnifiers and balance scales to observe and compare.",
      lesson: {
        sections: [
          {
            heading: "Tools help us see more",
            body: "A **magnifier** (or magnifying glass) makes small things look **bigger** so you can see details. A **balance scale** lets you compare which object is **heavier**.",
            figure: labeledFigure({
              width: 320,
              height: 200,
              shapes: [
                {
                  t: "circle",
                  cx: 130,
                  cy: 90,
                  r: 55,
                  fill: "url(#g-cyan)",
                  opacity: 0.4,
                  stroke: "#0891b2",
                  strokeWidth: 4,
                },
                {
                  t: "rect",
                  x: 170,
                  y: 130,
                  w: 20,
                  h: 70,
                  rx: 8,
                  fill: "#92400e",
                  rotate: 35,
                },
                { t: "circle", cx: 105, cy: 70, r: 8, fill: "#fbbf24" },
              ],
              labels: [
                { text: "lens — makes things bigger", at: [30, 30], target: [110, 60] },
                { text: "handle", at: [290, 150], target: [195, 165] },
              ],
              caption: "A magnifier makes small things look bigger.",
            }),
          },
          {
            heading: "Measure and compare",
            body: "Put objects on a balance scale to see which is heavier or lighter. Use a magnifier to see tiny details on leaves, bugs or fabric.",
            figure: labeledFigure({
              width: 340,
              height: 210,
              shapes: [
                { t: "line", x1: 60, y1: 90, x2: 280, y2: 90, stroke: "#475569", strokeWidth: 4 },
                { t: "line", x1: 170, y1: 90, x2: 170, y2: 180, stroke: "#475569", strokeWidth: 4 },
                { t: "line", x1: 140, y1: 185, x2: 200, y2: 185, stroke: "#475569", strokeWidth: 5 },
                { t: "path", d: "M70 90 L55 130 Q70 140 85 130 Z", fill: "url(#g-slate)", opacity: 0.6, stroke: "#475569", strokeWidth: 2 },
                { t: "path", d: "M255 90 L270 130 Q285 140 270 150 Q255 140 255 130 Z", fill: "url(#g-slate)", opacity: 0.6, stroke: "#475569", strokeWidth: 2 },
                { t: "circle", cx: 72, cy: 105, r: 12, fill: "#64748b" },
                { t: "rect", x: 258, y: 100, w: 22, h: 22, fill: "#94a3b8" },
              ],
              labels: [
                { text: "light side goes up", at: [20, 40], target: [75, 95] },
                { text: "heavy side goes down", at: [290, 40], target: [272, 100] },
                { text: "balance beam", at: [170, 25], target: [170, 80] },
              ],
              caption: "The heavier side of a balance scale goes down.",
            }),
          },
        ],
        keyFormulas: [
          { name: "Magnifier", statement: "Makes small things look bigger." },
          {
            name: "Balance scale",
            statement: "Compares weight: heavier side goes down.",
          },
        ],
        workedExample: {
          problem:
            "You want to see the veins on a leaf clearly. What tool helps?",
          solution:
            "Use a **magnifier** — it makes the leaf look bigger so you can see veins.",
          figure: labeledFigure({
            width: 300,
            height: 180,
            shapes: [
              {
                t: "circle",
                cx: 110,
                cy: 90,
                r: 50,
                fill: "url(#g-cyan)",
                opacity: 0.4,
                stroke: "#0891b2",
                strokeWidth: 4,
              },
              { t: "rect", x: 145, y: 125, w: 16, h: 50, rx: 7, fill: "#92400e", rotate: 35 },
              {
                t: "path",
                d: "M110 140 Q75 118 80 82 Q110 62 140 82 Q145 118 110 140 Z",
                fill: "url(#g-green)",
                opacity: 0.7,
                stroke: "#16a34a",
                strokeWidth: 1.5,
              },
            ],
            labels: [
              { text: "magnifier", at: [230, 40], target: [140, 60] },
              { text: "leaf looks bigger", at: [40, 170], target: [100, 110] },
            ],
            caption: "Magnifier over a leaf shows its veins.",
          }),
        },
      },
      questions: [
        {
          id: "spk-u1-science-tools-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A magnifier helps you...",
          figure: labeledFigure({
            width: 240,
            height: 170,
            shapes: [
              { t: "circle", cx: 95, cy: 85, r: 48, fill: "url(#g-cyan)", opacity: 0.4, stroke: "#0891b2", strokeWidth: 4 },
              { t: "rect", x: 128, y: 118, w: 15, h: 45, rx: 7, fill: "#92400e", rotate: 35 },
              { t: "circle", cx: 95, cy: 85, r: 30, fill: "none", stroke: "#0891b2", strokeWidth: 1.5, dashed: true },
            ],
            labels: [
              { text: "small bug", at: [30, 30], target: [85, 75] },
              { text: "looks bigger through lens", at: [160, 160], target: [130, 120] },
            ],
            caption: "A magnifier over a tiny bug.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "hear better",
              },
              {
                id: "b",
                text: "see small things bigger",
              },
              {
                id: "c",
                text: "smell things",
              },
              {
                id: "d",
                text: "run faster",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "A magnifier makes small things look bigger.",
              },
            ],
            steps: [
              {
                reasoning: "A magnifier makes small things look bigger.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**See small things bigger**",
            commonErrors: ["Thinks magnifier is for hearing."],
          },
        },
        {
          id: "spk-u1-science-tools-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A balance scale is used to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "measure length",
              },
              {
                id: "b",
                text: "compare weight",
              },
              {
                id: "c",
                text: "see colors",
              },
              {
                id: "d",
                text: "tell time",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "A balance scale compares which object is heavier.",
              },
            ],
            steps: [
              {
                reasoning: "A balance scale compares which object is heavier.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Compare weight**",
            commonErrors: ["Thinks scale measures length."],
          },
        },
        {
          id: "spk-u1-science-tools-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Use a magnifier to look at a small object. What new details can you see?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Magnifier",
                statement: "See details bigger.",
              },
            ],
            steps: [
              {
                reasoning: "Uses magnifier and names new details.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**e.g., 'I can see tiny hairs on the leaf.'**",
            commonErrors: ["Cannot use magnifier.", "No new details."],
          },
        },
        {
          id: "spk-u1-science-tools-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "On a balance scale, the **heavier** object makes its side...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "go up",
              },
              {
                id: "b",
                text: "go down",
              },
              {
                id: "c",
                text: "stay level",
              },
              {
                id: "d",
                text: "disappear",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Heavier side goes down on a balance scale.",
              },
            ],
            steps: [
              {
                reasoning: "Heavier side goes down on a balance scale.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Go down**",
            commonErrors: ["Reverses the rule."],
          },
        },
        {
          id: "spk-u1-science-tools-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Use a balance scale to compare two objects. Which is heavier? How do you know?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Balance scale",
                statement: "Heavier side goes down.",
              },
            ],
            steps: [
              {
                reasoning: "Uses scale to compare.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Says which is heavier and why.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'The rock is heavier because its side went down.'**",
            commonErrors: ["Cannot use scale.", "Wrong conclusion."],
          },
        },
        {
          id: "spk-u1-science-tools-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Tool" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A lens that makes things look bigger.",
              },
              {
                id: "b",
                text: "Something that helps you do a job.",
              },
              {
                id: "c",
                text: "A tool that compares weight.",
              },
              {
                id: "d",
                text: "Notice closely.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Tool" means Something that helps you do a job.',
              },
            ],
            steps: [
              {
                reasoning: '"Tool" means Something that helps you do a job.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tool** = Something that helps you do a job.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-science-tools-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Magnifier" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A tool that compares weight.",
              },
              {
                id: "b",
                text: "Notice closely.",
              },
              {
                id: "c",
                text: "Find out how much or how big.",
              },
              {
                id: "d",
                text: "A lens that makes things look bigger.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  '"Magnifier" means A lens that makes things look bigger.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Magnifier" means A lens that makes things look bigger.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Magnifier** = A lens that makes things look bigger.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-science-tools-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Balance scale" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Notice closely.",
              },
              {
                id: "b",
                text: "A tool that compares weight.",
              },
              {
                id: "c",
                text: "Find out how much or how big.",
              },
              {
                id: "d",
                text: "Something that helps you do a job.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Balance scale" means A tool that compares weight.',
              },
            ],
            steps: [
              {
                reasoning: '"Balance scale" means A tool that compares weight.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Balance scale** = A tool that compares weight.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-science-tools-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture of the balance scale. Which object is heavier?",
          figure: labeledFigure({
            width: 340,
            height: 200,
            shapes: [
              { t: "line", x1: 50, y1: 80, x2: 290, y2: 80, stroke: "#475569", strokeWidth: 4 },
              { t: "line", x1: 170, y1: 80, x2: 170, y2: 175, stroke: "#475569", strokeWidth: 4 },
              { t: "line", x1: 135, y1: 180, x2: 205, y2: 180, stroke: "#475569", strokeWidth: 5 },
              { t: "path", d: "M60 80 L40 125 Q60 138 80 125 Z", fill: "url(#g-slate)", opacity: 0.6, stroke: "#475569", strokeWidth: 2 },
              { t: "path", d: "M280 80 L295 130 Q315 142 295 155 Q275 142 280 130 Z", fill: "url(#g-slate)", opacity: 0.6, stroke: "#475569", strokeWidth: 2 },
              { t: "circle", cx: 62, cy: 100, r: 15, fill: "#64748b" },
              { t: "rect", x: 268, y: 90, w: 35, h: 35, fill: "#334155" },
            ],
            labels: [
              { text: "rock (light side up)", at: [15, 30], target: [60, 88] },
              { text: "anvil (heavy side down)", at: [290, 30], target: [295, 105] },
            ],
            caption: "The heavy side of the scale goes down.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the rock",
              },
              {
                id: "b",
                text: "the anvil",
              },
              {
                id: "c",
                text: "they weigh the same",
              },
              {
                id: "d",
                text: "you cannot tell",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "The anvil's side went down, so it is heavier.",
              },
            ],
            steps: [
              {
                reasoning: "The anvil's side went down, so it is heavier.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**The anvil**",
            commonErrors: ["Picks the side that went up."],
          },
        },
      ],
    },
  ],
};
