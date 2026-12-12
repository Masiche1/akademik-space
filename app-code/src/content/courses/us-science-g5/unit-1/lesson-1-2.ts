import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure } from "../figures.ts";

export const lesson12: Lesson = {
  id: "sci5-u1-lesson-1-2",
  code: "1-2",
  title: "States of Matter",
  goal: "I CAN identify and explain the three states of matter.",
  standards: ["PS1.A"],
  vocabulary: [
    { term: "Solid", definition: "Fixed shape and volume." },
    { term: "Liquid", definition: "Fixed volume, takes container shape." },
    { term: "Gas", definition: "No fixed shape or volume." },
    { term: "Particle", definition: "Tiny piece of matter." },
    { term: "Vibrate", definition: "Move in place." },
    { term: "Flow", definition: "Move freely." },
    { term: "Spread", definition: "Fill container." },
    { term: "State", definition: "Form of matter." },
  ],
  concepts: [
    {
      id: "sci5-u1-states-of-matter",
      title: "States of matter",
      skill: "Describe the three states of matter and how particles behave.",
      lesson: {
        sections: [
          {
            heading: "Three states",
            body: "**Solid**: fixed shape/volume, particles vibrate in place. **Liquid**: fixed volume, takes container shape, particles flow. **Gas**: no fixed shape/volume, particles spread out.",
            figure: acctTable(
              ["State", "Shape", "Volume", "Particle movement"],
              [
                ["Solid", "Fixed", "Fixed", "Vibrate in place"],
                ["Liquid", "Takes container shape", "Fixed", "Flow past each other"],
                ["Gas", "Fills container", "Not fixed", "Move freely, spread out"],
              ],
              {
                caption:
                  "The three states of matter differ in shape, volume and particle behaviour.",
              },
            ),
          },
          {
            heading: "Particle behavior",
            body: "Particles in solids are **packed tightly** and **vibrate**; in liquids they **flow**; in gases they **move freely** and **spread**.",
            figure: labeledFigure({
              width: 340,
              height: 210,
              shapes: [
                {
                  t: "rect",
                  x: 20,
                  y: 30,
                  w: 90,
                  h: 70,
                  rx: 6,
                  fill: "url(#g-slate)",
                  opacity: 0.4,
                  stroke: "#475569",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 125,
                  y: 30,
                  w: 90,
                  h: 70,
                  rx: 6,
                  fill: "url(#g-cyan)",
                  opacity: 0.4,
                  stroke: "#0e7490",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 230,
                  y: 30,
                  w: 90,
                  h: 70,
                  rx: 6,
                  fill: "url(#g-amber)",
                  opacity: 0.4,
                  stroke: "#b45309",
                  strokeWidth: 2,
                },
                { t: "circle", cx: 40, cy: 50, r: 6, fill: "#334155" },
                { t: "circle", cx: 60, cy: 50, r: 6, fill: "#334155" },
                { t: "circle", cx: 80, cy: 50, r: 6, fill: "#334155" },
                { t: "circle", cx: 50, cy: 70, r: 6, fill: "#334155" },
                { t: "circle", cx: 70, cy: 70, r: 6, fill: "#334155" },
                { t: "circle", cx: 40, cy: 85, r: 6, fill: "#334155" },
                { t: "circle", cx: 60, cy: 85, r: 6, fill: "#334155" },
                { t: "circle", cx: 80, cy: 85, r: 6, fill: "#334155" },
                { t: "circle", cx: 145, cy: 55, r: 6, fill: "#0e7490" },
                { t: "circle", cx: 185, cy: 55, r: 6, fill: "#0e7490" },
                { t: "circle", cx: 165, cy: 75, r: 6, fill: "#0e7490" },
                { t: "circle", cx: 150, cy: 90, r: 6, fill: "#0e7490" },
                { t: "circle", cx: 180, cy: 90, r: 6, fill: "#0e7490" },
                { t: "circle", cx: 255, cy: 45, r: 5, fill: "#b45309" },
                { t: "circle", cx: 290, cy: 60, r: 5, fill: "#b45309" },
                { t: "circle", cx: 265, cy: 80, r: 5, fill: "#b45309" },
                { t: "circle", cx: 305, cy: 90, r: 5, fill: "#b45309" },
              ],
              labels: [
                { text: "Solid: packed, vibrate", at: [65, 15] },
                { text: "Liquid: flow", at: [170, 15] },
                { text: "Gas: spread out", at: [275, 15] },
              ],
              caption:
                "Particle arrangement and movement differ in each state.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "States",
            statement: "Solid = packed/vibrate; Liquid = flow; Gas = spread.",
          },
        ],
        workedExample: {
          problem: "Describe the state of steam.",
          solution:
            "**Gas** — no fixed shape/volume, particles spread to fill container.",
          figure: labeledFigure({
            width: 300,
            height: 170,
            shapes: [
              {
                t: "rect",
                x: 60,
                y: 20,
                w: 180,
                h: 110,
                rx: 8,
                fill: "url(#g-amber)",
                opacity: 0.3,
                stroke: "#b45309",
                strokeWidth: 2,
              },
              { t: "circle", cx: 100, cy: 60, r: 5, fill: "#b45309" },
              { t: "circle", cx: 160, cy: 50, r: 5, fill: "#b45309" },
              { t: "circle", cx: 200, cy: 75, r: 5, fill: "#b45309" },
              { t: "circle", cx: 130, cy: 95, r: 5, fill: "#b45309" },
              { t: "circle", cx: 215, cy: 105, r: 5, fill: "#b45309" },
              { t: "circle", cx: 90, cy: 110, r: 5, fill: "#b45309" },
            ],
            labels: [
              { text: "Steam fills the container", at: [150, 8] },
              { text: "Particles spread far apart", at: [270, 60], target: [205, 75] },
            ],
            caption: "Steam is water in the gas state.",
          }),
        },
      },
      questions: [
        {
          id: "sci5-u1-states-of-matter-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'solid' has...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "no fixed shape",
              },
              {
                id: "b",
                text: "fixed shape and volume",
              },
              {
                id: "c",
                text: "takes container shape",
              },
              {
                id: "d",
                text: "spreads out",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fixed shape and volume.",
              },
            ],
            steps: [
              {
                reasoning: "Fixed shape and volume.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "fixed shape and volume",
            commonErrors: ["Confuses with liquid."],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a gas, particles...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "vibrate in place",
              },
              {
                id: "b",
                text: "move freely and spread out",
              },
              {
                id: "c",
                text: "are packed tightly",
              },
              {
                id: "d",
                text: "cannot move",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Move freely and spread.",
              },
            ],
            steps: [
              {
                reasoning: "Move freely and spread.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "move freely and spread out",
            commonErrors: ["Confuses with solid."],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe the particle behavior in each state: solid, liquid, gas.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "States",
                statement: "All three described.",
              },
            ],
            steps: [
              {
                reasoning: "Describes all three.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**Solid: packed/vibrate; Liquid: flow/slide; Gas: spread/move freely.**",
            commonErrors: ["Missing states.", "Wrong behavior."],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'liquid' takes the shape of...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "itself",
              },
              {
                id: "b",
                text: "its container",
              },
              {
                id: "c",
                text: "the air",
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
                statement: "Container.",
              },
            ],
            steps: [
              {
                reasoning: "Container.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "its container",
            commonErrors: ["Wrong shape."],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why a gas fills its entire container but a solid doesn't.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "States",
                statement: "Particle explanation.",
              },
            ],
            steps: [
              {
                reasoning: "Explains gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains solid.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**Gas particles move freely and spread; solid particles are packed and vibrate in place.**",
            commonErrors: ["Cannot explain.", "Missing explanation."],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Solid" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Fixed volume, takes container shape.",
              },
              {
                id: "b",
                text: "Fixed shape and volume.",
              },
              {
                id: "c",
                text: "No fixed shape or volume.",
              },
              {
                id: "d",
                text: "Tiny piece of matter.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Solid" means Fixed shape and volume.',
              },
            ],
            steps: [
              {
                reasoning: '"Solid" means Fixed shape and volume.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Solid** = Fixed shape and volume.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Liquid" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "No fixed shape or volume.",
              },
              {
                id: "b",
                text: "Tiny piece of matter.",
              },
              {
                id: "c",
                text: "Move in place.",
              },
              {
                id: "d",
                text: "Fixed volume, takes container shape.",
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
                  '"Liquid" means Fixed volume, takes container shape.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Liquid" means Fixed volume, takes container shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Liquid** = Fixed volume, takes container shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Gas" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Tiny piece of matter.",
              },
              {
                id: "b",
                text: "No fixed shape or volume.",
              },
              {
                id: "c",
                text: "Move in place.",
              },
              {
                id: "d",
                text: "Move freely.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Gas" means No fixed shape or volume.',
              },
            ],
            steps: [
              {
                reasoning: '"Gas" means No fixed shape or volume.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Gas** = No fixed shape or volume.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-states-of-matter-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "The figure shows the particles of one substance inside a sealed container. Identify the state of matter and explain your answer using the particle arrangement and movement shown.",
          figure: labeledFigure({
            width: 300,
            height: 170,
            shapes: [
              {
                t: "rect",
                x: 50,
                y: 20,
                w: 200,
                h: 110,
                rx: 8,
                fill: "url(#g-cyan)",
                opacity: 0.35,
                stroke: "#0e7490",
                strokeWidth: 2,
              },
              { t: "circle", cx: 90, cy: 60, r: 7, fill: "#0e7490" },
              { t: "circle", cx: 140, cy: 50, r: 7, fill: "#0e7490" },
              { t: "circle", cx: 190, cy: 70, r: 7, fill: "#0e7490" },
              { t: "circle", cx: 120, cy: 100, r: 7, fill: "#0e7490" },
              { t: "circle", cx: 210, cy: 105, r: 7, fill: "#0e7490" },
              { t: "line", x1: 90, y1: 45, x2: 80, y2: 35, stroke: "#0e7490", strokeWidth: 2 },
              { t: "line", x1: 200, y1: 55, x2: 212, y2: 46, stroke: "#0e7490", strokeWidth: 2 },
            ],
            labels: [
              { text: "Particles are close but not fixed", at: [75, 130] },
              { text: "They can move past each other", at: [230, 40], target: [195, 65] },
            ],
            caption: "Particles of an unknown substance in a container.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "States of matter",
                statement: "Identify the state from particle behaviour.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identifies the state as liquid — particles are close together but able to move/flow past each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Explains using the figure: particles are not in fixed positions (not solid) and are much closer than gas particles (not gas).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**Liquid** — the particles are close together but free to move past one another, matching liquid particle behaviour.",
            commonErrors: [
              "Says solid because particles touch.",
              "Says gas because particles move.",
            ],
          },
        },
      ],
    },
  ],
};
