import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure, processFigure } from "../figures.ts";

export const lesson14: Lesson = {
  id: "sci5-u1-lesson-1-4",
  code: "1-4",
  title: "Chemical Changes",
  goal: "I CAN identify and describe chemical changes in matter.",
  standards: ["PS1.B"],
  vocabulary: [
    { term: "Chemical change", definition: "New substance formed." },
    { term: "Reaction", definition: "Process of change." },
    { term: "Product", definition: "New substance." },
    { term: "Reactant", definition: "Starting substance." },
    { term: "Evidence", definition: "Signs of change." },
    { term: "Bubble", definition: "Gas released." },
    { term: "Color change", definition: "New color." },
    { term: "Permanent", definition: "Cannot undo." },
  ],
  concepts: [
    {
      id: "sci5-u1-chemical-changes",
      title: "Chemical changes",
      skill: "Identify chemical changes where new substances form.",
      lesson: {
        sections: [
          {
            heading: "New substance",
            body: "In a **chemical change**, a **new substance** forms. It's usually **permanent** and shows **evidence**: bubbles, color change, temperature change, odor.",
            figure: acctTable(
              ["Observation", "Chemical change?", "Why"],
              [
                ["Bubbles form", "Yes", "Gas is a new substance"],
                ["Color changes", "Often", "New substance formed"],
                ["Temperature changes", "Often", "Energy released/absorbed"],
                ["Odor appears", "Often", "New substance smells"],
              ],
              {
                caption:
                  "Evidence of a chemical change signals that new substances have formed.",
              },
            ),
          },
          {
            heading: "Examples",
            body: "Burning wood (ash forms), rusting iron (iron oxide), cooking eggs (protein changes), mixing vinegar and baking soda (CO₂ gas).",
            figure: processFigure(
              [
                { title: "Reactants", subtitle: "starting substances", icon: "flask" },
                { title: "Reaction", subtitle: "new substances form", icon: "zap" },
                { title: "Products", subtitle: "e.g. ash, rust, CO₂", icon: "check-circle" },
              ],
              {
                layout: "row",
                caption:
                  "A chemical change turns reactants into products — it cannot simply be undone.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Chemical change",
            statement: "New substance formed = chemical.",
          },
        ],
        workedExample: {
          problem: "Is burning a chemical change? Why?",
          solution:
            "**Yes** — wood becomes ash (new substance), can't be undone.",
          figure: labeledFigure({
            width: 320,
            height: 170,
            shapes: [
              {
                t: "rect",
                x: 20,
                y: 50,
                w: 110,
                h: 80,
                rx: 8,
                fill: "url(#g-amber)",
                opacity: 0.5,
                stroke: "#b45309",
                strokeWidth: 2,
              },
              {
                t: "circle",
                cx: 210,
                cy: 75,
                r: 45,
                fill: "url(#g-slate)",
                opacity: 0.6,
                stroke: "#475569",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 185 110 L 200 90 L 215 105 L 230 85 L 245 100",
                fill: "none",
                stroke: "#b45309",
                strokeWidth: 3,
              },
            ],
            labels: [
              { text: "Wood (reactant)", at: [75, 30] },
              { text: "Ash + smoke (products)", at: [265, 130] },
            ],
            caption:
              "Burning wood produces ash — a new substance, so it is chemical.",
          }),
        },
      },
      questions: [
        {
          id: "sci5-u1-chemical-changes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'chemical change' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "same substance",
              },
              {
                id: "b",
                text: "new substance formed",
              },
              {
                id: "c",
                text: "only color",
              },
              {
                id: "d",
                text: "only shape",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "New substance formed.",
              },
            ],
            steps: [
              {
                reasoning: "New substance formed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "new substance formed",
            commonErrors: ["Confuses with physical."],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is evidence of a chemical change?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "melting",
              },
              {
                id: "b",
                text: "bubbles forming",
              },
              {
                id: "c",
                text: "freezing",
              },
              {
                id: "d",
                text: "dissolving",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Bubbles = gas released.",
              },
            ],
            steps: [
              {
                reasoning: "Bubbles = gas released.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "bubbles forming",
            commonErrors: ["Confuses with physical."],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Identify chemical changes and their evidence: burning paper, mixing vinegar+baking soda, melting butter, rusting nail.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Chemical",
                statement: "All four identified.",
              },
            ],
            steps: [
              {
                reasoning: "Identifies all four.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**Chemical: burning paper (ash), vinegar+baking soda (bubbles), rusting nail (color change). Physical: melting butter.**",
            commonErrors: ["Wrong classifications.", "Missing items."],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Chemical changes are usually...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "reversible",
              },
              {
                id: "b",
                text: "permanent",
              },
              {
                id: "c",
                text: "invisible",
              },
              {
                id: "d",
                text: "slow",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Permanent.",
              },
            ],
            steps: [
              {
                reasoning: "Permanent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "permanent",
            commonErrors: ["Confuses with physical."],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why mixing vinegar and baking soda is a chemical change. What evidence do you see?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Chemical",
                statement: "New substance + evidence.",
              },
            ],
            steps: [
              {
                reasoning: "Explains new substance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identifies evidence.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**New substance (CO₂ gas) forms; evidence: bubbles/fizzing.**",
            commonErrors: ["Cannot explain.", "No evidence."],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Chemical change" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Process of change.",
              },
              {
                id: "b",
                text: "New substance formed.",
              },
              {
                id: "c",
                text: "New substance.",
              },
              {
                id: "d",
                text: "Starting substance.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Chemical change" means New substance formed.',
              },
            ],
            steps: [
              {
                reasoning: '"Chemical change" means New substance formed.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Chemical change** = New substance formed.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Reaction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "New substance.",
              },
              {
                id: "b",
                text: "Starting substance.",
              },
              {
                id: "c",
                text: "Signs of change.",
              },
              {
                id: "d",
                text: "Process of change.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Reaction" means Process of change.',
              },
            ],
            steps: [
              {
                reasoning: '"Reaction" means Process of change.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Reaction** = Process of change.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Product" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Starting substance.",
              },
              {
                id: "b",
                text: "New substance.",
              },
              {
                id: "c",
                text: "Signs of change.",
              },
              {
                id: "d",
                text: "Gas released.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Product" means New substance.',
              },
            ],
            steps: [
              {
                reasoning: '"Product" means New substance.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Product** = New substance.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-chemical-changes-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "The figure shows two beakers after a reaction. Beaker A had clear liquid; Beaker B now bubbles and has changed color. Decide whether a chemical change occurred. Use the figure and the definition of a chemical change to justify your answer.",
          figure: acctTable(
            ["Beaker", "Before", "After", "Evidence in figure"],
            [
              ["A", "Clear liquid", "Clear liquid, no bubbles", "Nothing changed"],
              ["B", "Clear liquid", "Bubbles + green color", "Gas forming; color change"],
            ],
            {
              title: "Reaction results",
              caption: "Compare the two beakers after mixing.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Chemical changes",
                statement: "Identify chemical change from evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Decides Beaker B shows a chemical change — bubbles (gas) and a color change are evidence new substances formed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Explains Beaker A shows no chemical change because nothing observable changed and no new substance is indicated.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**Beaker B — bubbles and a color change show new substances formed (chemical change). Beaker A shows no chemical change.**",
            commonErrors: [
              "Says both changed because both were mixed.",
              "Ignores the evidence shown in the figure.",
            ],
          },
        },
      ],
    },
  ],
};
