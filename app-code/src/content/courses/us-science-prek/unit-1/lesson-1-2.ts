import type { Lesson } from "../../../types.ts";
import { labeledFigure, acctTable } from "../figures.ts";

export const lesson12: Lesson = {
  id: "spk-u1-lesson-1-2",
  code: "1-2",
  title: "Notice Details",
  goal: "I CAN look closely and describe what I notice.",
  standards: ["ELOF-PK.SCI.OBSERVE.1"],
  vocabulary: [
    { term: "Observe", definition: "Notice and look closely." },
    { term: "Detail", definition: "A small thing you notice." },
    { term: "Describe", definition: "Say what something is like." },
    { term: "Look closely", definition: "Watch carefully for details." },
    { term: "Notice", definition: "See or pay attention to." },
  ],
  concepts: [
    {
      id: "spk-u1-notice-details",
      title: "Noticing details",
      skill: "Observe carefully and describe details.",
      lesson: {
        sections: [
          {
            heading: "Look closely",
            body: "**Observing** means looking closely and noticing details. A leaf is not just green — it has veins, edges and a stem.",
            figure: labeledFigure({
              width: 320,
              height: 220,
              shapes: [
                {
                  t: "path",
                  d: "M160 190 Q90 150 100 80 Q160 40 220 80 Q230 150 160 190 Z",
                  fill: "url(#g-green)",
                  opacity: 0.6,
                  stroke: "#16a34a",
                  strokeWidth: 2,
                },
                {
                  t: "line",
                  x1: 160,
                  y1: 190,
                  x2: 160,
                  y2: 215,
                  stroke: "#92400e",
                  strokeWidth: 4,
                },
                {
                  t: "line",
                  x1: 160,
                  y1: 120,
                  x2: 110,
                  y2: 90,
                  stroke: "#15803d",
                  strokeWidth: 1.5,
                  dashed: true,
                },
                {
                  t: "line",
                  x1: 160,
                  y1: 120,
                  x2: 210,
                  y2: 90,
                  stroke: "#15803d",
                  strokeWidth: 1.5,
                  dashed: true,
                },
              ],
              labels: [
                { text: "leaf — green", at: [40, 30], target: [120, 70] },
                { text: "pointy edge", at: [300, 60], target: [215, 85] },
                { text: "veins", at: [280, 130], target: [185, 115] },
                { text: "stem", at: [200, 225], target: [162, 210] },
              ],
              caption: "A leaf has many details to notice.",
            }),
          },
          {
            heading: "Describe what you see",
            body: "Use describing words: 'The rock is **smooth** and **gray**. The leaf is **pointy** and **green**.' Details help scientists describe the world.",
            figure: acctTable(
              ["Object", "Detail 1", "Detail 2"],
              [
                ["Leaf", "pointy edges", "green with veins"],
                ["Rock", "smooth", "gray"],
                ["Flower", "petals", "bright color"],
              ],
              {
                title: "Describing details",
                caption: "Adjectives tell us what things are like.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Observe",
            statement:
              "Look closely, notice details, describe with adjectives.",
          },
        ],
        workedExample: {
          problem: "Look at a leaf. Describe two details you notice.",
          solution:
            "The leaf is **green** and has **pointy edges** / **veins**.",
          figure: labeledFigure({
            width: 300,
            height: 210,
            shapes: [
              {
                t: "path",
                d: "M150 175 Q85 140 95 75 Q150 40 205 75 Q215 140 150 175 Z",
                fill: "url(#g-green)",
                opacity: 0.6,
                stroke: "#16a34a",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 150,
                y1: 175,
                x2: 150,
                y2: 200,
                stroke: "#92400e",
                strokeWidth: 4,
              },
              {
                t: "line",
                x1: 150,
                y1: 110,
                x2: 105,
                y2: 82,
                stroke: "#15803d",
                strokeWidth: 1.5,
                dashed: true,
              },
              {
                t: "line",
                x1: 150,
                y1: 110,
                x2: 195,
                y2: 82,
                stroke: "#15803d",
                strokeWidth: 1.5,
                dashed: true,
              },
            ],
            labels: [
              { text: "green color", at: [30, 30], target: [115, 65] },
              { text: "pointy edge", at: [290, 55], target: [200, 80] },
              { text: "vein", at: [270, 120], target: [175, 105] },
            ],
            caption: "Two details: color and shape.",
          }),
        },
      },
      questions: [
        {
          id: "spk-u1-notice-details-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Observe' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "look quickly",
              },
              {
                id: "b",
                text: "look closely and notice details",
              },
              {
                id: "c",
                text: "close your eyes",
              },
              {
                id: "d",
                text: "ignore things",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Observe = look closely and notice details.",
              },
            ],
            steps: [
              {
                reasoning: "Observe = look closely and notice details.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Look closely**",
            commonErrors: ["Thinks observe means glance."],
          },
        },
        {
          id: "spk-u1-notice-details-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a 'detail' you might notice on a leaf?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It is a plant",
              },
              {
                id: "b",
                text: "It has veins and pointed edges",
              },
              {
                id: "c",
                text: "It grows",
              },
              {
                id: "d",
                text: "It is green only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Veins and pointed edges are details you observe.",
              },
            ],
            steps: [
              {
                reasoning: "Veins and pointed edges are details you observe.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Veins, pointed edges**",
            commonErrors: ["Picks a general fact not detail."],
          },
        },
        {
          id: "spk-u1-notice-details-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look closely at an object near you. Describe two details you notice.",
          figure: labeledFigure({
            width: 280,
            height: 190,
            shapes: [
              {
                t: "rect",
                x: 90,
                y: 55,
                w: 100,
                h: 85,
                rx: 8,
                fill: "url(#g-blue)",
                opacity: 0.5,
                stroke: "#2563eb",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M190 95 Q225 95 225 120 Q225 145 190 145",
                fill: "none",
                stroke: "#2563eb",
                strokeWidth: 10,
              },
            ],
            labels: [
              { text: "blue cup", at: [30, 35], target: [110, 60] },
              { text: "handle", at: [250, 60], target: [222, 115] },
            ],
            caption: "Example object to observe.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Observe",
                statement: "Notice and describe details.",
              },
            ],
            steps: [
              {
                reasoning: "Describes 2 real details.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**e.g., 'The cup is blue and has a handle.'**",
            commonErrors: ["Vague description.", "Cannot observe."],
          },
        },
        {
          id: "spk-u1-notice-details-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describing words like 'smooth', 'rough', 'pointy' are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "numbers",
              },
              {
                id: "b",
                text: "adjectives that describe details",
              },
              {
                id: "c",
                text: "names",
              },
              {
                id: "d",
                text: "actions",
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
                  "Adjectives describe details — smooth, rough, pointy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Adjectives describe details — smooth, rough, pointy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Adjectives**",
            commonErrors: ["Confuses with nouns."],
          },
        },
        {
          id: "spk-u1-notice-details-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Observe a natural object (leaf, rock, flower) for one minute. List three details, then sort them by sense (sight/touch/etc.).",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Observe",
                statement: "List details, sort by sense.",
              },
            ],
            steps: [
              {
                reasoning: "Lists 3 details.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Sorts by sense correctly.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'green (sight), rough (touch), smells earthy (smell)'**",
            commonErrors: ["Fewer than 3 details.", "Cannot sort."],
          },
        },
        {
          id: "spk-u1-notice-details-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Observe" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A small thing you notice.",
              },
              {
                id: "b",
                text: "Notice and look closely.",
              },
              {
                id: "c",
                text: "Say what something is like.",
              },
              {
                id: "d",
                text: "Watch carefully for details.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Observe" means Notice and look closely.',
              },
            ],
            steps: [
              {
                reasoning: '"Observe" means Notice and look closely.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Observe** = Notice and look closely.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-notice-details-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Detail" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Say what something is like.",
              },
              {
                id: "b",
                text: "Watch carefully for details.",
              },
              {
                id: "c",
                text: "See or pay attention to.",
              },
              {
                id: "d",
                text: "A small thing you notice.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Detail" means A small thing you notice.',
              },
            ],
            steps: [
              {
                reasoning: '"Detail" means A small thing you notice.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Detail** = A small thing you notice.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-notice-details-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Describe" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Watch carefully for details.",
              },
              {
                id: "b",
                text: "Say what something is like.",
              },
              {
                id: "c",
                text: "See or pay attention to.",
              },
              {
                id: "d",
                text: "Notice and look closely.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Describe" means Say what something is like.',
              },
            ],
            steps: [
              {
                reasoning: '"Describe" means Say what something is like.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Describe** = Say what something is like.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-notice-details-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture of the two rocks. Which describing word fits Rock B best?",
          figure: labeledFigure({
            width: 320,
            height: 170,
            shapes: [
              {
                t: "ellipse",
                cx: 80,
                cy: 100,
                rx: 45,
                ry: 38,
                fill: "url(#g-slate)",
                opacity: 0.6,
                stroke: "#475569",
                strokeWidth: 2,
              },
              {
                t: "ellipse",
                cx: 240,
                cy: 100,
                rx: 45,
                ry: 38,
                fill: "url(#g-slate)",
                opacity: 0.6,
                stroke: "#475569",
                strokeWidth: 2,
              },
              { t: "line", x1: 55, y1: 92, x2: 75, y2: 88, stroke: "#334155", strokeWidth: 1.5, dashed: true },
              { t: "line", x1: 215, y1: 92, x2: 235, y2: 88, stroke: "#334155", strokeWidth: 1.5, dashed: true },
            ],
            labels: [
              { text: "Rock A — bumpy", at: [20, 40], target: [60, 65] },
              { text: "Rock B — smooth", at: [250, 40], target: [255, 70] },
            ],
            caption: "Two rocks with different surfaces.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "bumpy",
              },
              {
                id: "b",
                text: "smooth",
              },
              {
                id: "c",
                text: "hot",
              },
              {
                id: "d",
                text: "loud",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Rock B has a smooth, flat-looking surface.",
              },
            ],
            steps: [
              {
                reasoning: "Rock B has a smooth, flat-looking surface.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Smooth**",
            commonErrors: ["Picks a word that fits Rock A instead."],
          },
        },
      ],
    },
  ],
};
