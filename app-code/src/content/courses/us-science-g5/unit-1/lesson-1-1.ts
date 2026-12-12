import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure } from "../figures.ts";

export const lesson11: Lesson = {
  id: "sci5-u1-lesson-1-1",
  code: "1-1",
  title: "Physical Properties",
  goal: "I CAN describe physical properties of matter.",
  standards: ["PS1.A"],
  vocabulary: [
    {
      term: "Matter",
      definition: "Anything that has mass and takes up space.",
    },
    {
      term: "Physical property",
      definition: "Observable without changing substance.",
    },
    { term: "Mass", definition: "Amount of matter." },
    { term: "Volume", definition: "Amount of space." },
    { term: "Density", definition: "Mass per volume." },
    { term: "Color", definition: "Visual property." },
    { term: "Texture", definition: "How it feels." },
    { term: "Solubility", definition: "Dissolves in liquid." },
  ],
  concepts: [
    {
      id: "sci5-u1-physical-properties",
      title: "Physical properties",
      skill: "Identify and describe physical properties of matter.",
      lesson: {
        sections: [
          {
            heading: "Observable",
            body: "**Physical properties** can be observed **without changing** the substance: color, texture, mass, volume, density, solubility.",
            figure: acctTable(
              ["Property", "Example", "Changes the substance?"],
              [
                ["Color", "Gray rock", "No — physical"],
                ["Texture", "Rough surface", "No — physical"],
                ["Solubility", "Sugar dissolves in water", "No — physical"],
                ["Flammability", "Paper burns in air", "Yes — chemical"],
                ["Reactivity", "Iron rusts", "Yes — chemical"],
              ],
              {
                caption:
                  "Physical properties are observed without changing what the substance is.",
              },
            ),
          },
          {
            heading: "Examples",
            body: "Ice is **colorless**, **hard**, **less dense** than water. Sugar is **sweet**, **soluble** in water.",
            figure: labeledFigure({
              width: 340,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 30,
                  y: 60,
                  w: 120,
                  h: 90,
                  rx: 10,
                  fill: "url(#g-cyan)",
                  opacity: 0.5,
                  stroke: "#0e7490",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 245,
                  cy: 105,
                  r: 55,
                  fill: "url(#g-amber)",
                  opacity: 0.5,
                  stroke: "#b45309",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "Ice: hard, colorless", at: [90, 40] },
                { text: "Less dense than water", at: [200, 30], target: [140, 70] },
                { text: "Sugar: sweet, soluble", at: [300, 175] },
              ],
              caption:
                "Everyday substances have many observable physical properties.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Physical properties",
            statement: "Observable without changing substance.",
          },
        ],
        workedExample: {
          problem: "List 3 physical properties of a rock.",
          solution: "Hard, gray, heavy (high density), rough texture.",
          figure: acctTable(
            ["Property", "Observation", "Why it is physical"],
            [
              ["Hardness", "Cannot scratch with a fingernail", "Observed without changing it"],
              ["Color", "Looks gray", "Seen directly"],
              ["Texture", "Feels rough", "Felt directly"],
            ],
            {
              title: "Rock properties",
              caption: "Each property is observable without changing the rock.",
            },
          ),
        },
      },
      questions: [
        {
          id: "sci5-u1-physical-properties-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'physical property' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "how it reacts",
              },
              {
                id: "b",
                text: "observable without changing the substance",
              },
              {
                id: "c",
                text: "only color",
              },
              {
                id: "d",
                text: "only size",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Observable without changing.",
              },
            ],
            steps: [
              {
                reasoning: "Observable without changing.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "observable without changing the substance",
            commonErrors: ["Confuses with chemical."],
          },
        },
        {
          id: "sci5-u1-physical-properties-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a physical property?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "flammability",
              },
              {
                id: "b",
                text: "color",
              },
              {
                id: "c",
                text: "reactivity",
              },
              {
                id: "d",
                text: "acidity",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Color is physical.",
              },
            ],
            steps: [
              {
                reasoning: "Color is physical.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "color",
            commonErrors: ["Confuses with chemical."],
          },
        },
        {
          id: "sci5-u1-physical-properties-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe 3 physical properties of an object (e.g., a pencil, rock, or water).",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Physical",
                statement: "3 properties.",
              },
            ],
            steps: [
              {
                reasoning: "Lists 3 properties.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**e.g., Rock: hard, gray, heavy, rough.**",
            commonErrors: ["Fewer than 3.", "Wrong properties."],
          },
        },
        {
          id: "sci5-u1-physical-properties-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Solubility' refers to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "how hard it is",
              },
              {
                id: "b",
                text: "whether it dissolves in liquid",
              },
              {
                id: "c",
                text: "its color",
              },
              {
                id: "d",
                text: "its weight",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Dissolves in liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Dissolves in liquid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "whether it dissolves in liquid",
            commonErrors: ["Wrong meaning."],
          },
        },
        {
          id: "sci5-u1-physical-properties-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare the physical properties of two different materials. How are they similar/different?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Physical",
                statement: "Comparison.",
              },
            ],
            steps: [
              {
                reasoning: "Describes both.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compares.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Ice: hard, cold, less dense; Water: liquid, flows, denser. Both same substance, different state.'**",
            commonErrors: ["Cannot compare.", "Missing properties."],
          },
        },
        {
          id: "sci5-u1-physical-properties-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Matter" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Observable without changing.",
              },
              {
                id: "b",
                text: "Has mass and takes up space.",
              },
              {
                id: "c",
                text: "Amount of matter.",
              },
              {
                id: "d",
                text: "Amount of space.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Matter" means Has mass and takes up space.',
              },
            ],
            steps: [
              {
                reasoning: '"Matter" means Has mass and takes up space.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Matter** = Has mass and takes up space.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-physical-properties-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Physical property" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Amount of matter.",
              },
              {
                id: "b",
                text: "Amount of space.",
              },
              {
                id: "c",
                text: "Mass per volume.",
              },
              {
                id: "d",
                text: "Observable without changing.",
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
                  '"Physical property" means Observable without changing.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Physical property" means Observable without changing.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Physical property** = Observable without changing.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-physical-properties-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mass" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Amount of space.",
              },
              {
                id: "b",
                text: "Amount of matter.",
              },
              {
                id: "c",
                text: "Mass per volume.",
              },
              {
                id: "d",
                text: "Visual property.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mass" means Amount of matter.',
              },
            ],
            steps: [
              {
                reasoning: '"Mass" means Amount of matter.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mass** = Amount of matter.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci5-u1-physical-properties-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The table shows observations of three substances. For EACH substance, name one physical property shown and explain how you know it is physical rather than chemical.",
          figure: acctTable(
            ["Substance", "Observation", "Test used"],
            [
              ["Salt", "Tastes salty; dissolves in water", "Tasting; stirring in water"],
              ["Iron nail", "Looks gray; feels hard", "Looking; touching"],
              ["Vinegar", "Smells sour; is a liquid", "Smelling; observing state"],
            ],
            {
              title: "Observations of three substances",
              caption:
                "Use the table to identify physical properties of each substance.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Physical properties",
                statement:
                  "Name a physical property per substance and justify it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identifies at least one correct physical property for each of the three substances (e.g. salt soluble/taste, iron color/hardness, vinegar liquid state/smell).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Explains that the substance is unchanged by the observation — no new substance forms — so the property is physical.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Salt: soluble — it dissolves but is still salt; Iron: gray color — seen without changing it; Vinegar: liquid — state observed directly.' All are physical because nothing new is formed.**",
            commonErrors: [
              "Lists a chemical property such as flammability.",
              "Does not link the property to 'no change in substance'.",
            ],
          },
        },
      ],
    },
  ],
};
