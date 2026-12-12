import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  statesFigure,
} from "../figures.ts";

export const lesson42: Lesson = {
  id: "s1-u4-lesson-4-2",
  code: "4-2",
  title: "Solids, Liquids and Gases",
  goal: "I CAN identify solids, liquids and gases.",
  standards: ["1-PS1-1"],
  vocabulary: [
    { term: "Solid", definition: "Keeps its shape." },
    { term: "Liquid", definition: "Takes shape of container." },
    { term: "Gas", definition: "Fills space, can't see." },
    { term: "Shape", definition: "What it looks like." },
    { term: "Container", definition: "What holds it." },
    { term: "Flow", definition: "Move like liquid." },
    { term: "Pour", definition: "Let liquid flow." },
    { term: "State", definition: "Solid, liquid or gas." },
  ],
  concepts: [
    {
      id: "s1-u4-solid-liquid-gas",
      title: "Solids, liquids and gases",
      skill:
        "Solids keep shape, liquids take container shape, gases fill space.",
      lesson: {
        sections: [
          {
            heading: "Three states",
            figure: statesFigure({caption:"Three states"}),
            body: "A **solid** keeps its own **shape** (a rock). A **liquid** takes the **shape of its container** (water in a cup). A **gas** spreads out to **fill space** (air).",
          },
          {
            heading: "How to tell",
            figure: statesFigure({caption:"How to tell"}),
            body: "Solids don't **pour**; liquids **flow** and take container shape; gases are invisible and spread out.",
          },
        ],
        keyFormulas: [
          {
            name: "States",
            statement:
              "Solid=own shape, Liquid=container shape, Gas=fills space.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Worked example — Solids, Liquids and Gases"}),
          problem: "Is water in a glass a solid, liquid or gas?",
          solution: "It's a **liquid** — it takes the shape of the glass.",
        },
      },
      questions: [
        {
          id: "s1-u4-solid-liquid-gas-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a solid?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "water",
              },
              {
                id: "b",
                text: "a rock",
              },
              {
                id: "c",
                text: "air",
              },
              {
                id: "d",
                text: "juice",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Rock keeps its shape = solid.",
              },
            ],
            steps: [
              {
                reasoning: "Rock keeps its shape = solid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**rock**",
            commonErrors: ["Picks liquid/gas."],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A liquid...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "keeps its own shape",
              },
              {
                id: "b",
                text: "takes the shape of its container",
              },
              {
                id: "c",
                text: "is invisible",
              },
              {
                id: "d",
                text: "cannot be poured",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Liquid = container shape.",
              },
            ],
            steps: [
              {
                reasoning: "Liquid = container shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**container shape**",
            commonErrors: ["Confuses with solid."],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Give one example each of a solid, liquid and gas. Describe each one's state.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "States",
                statement: "Solid+liquid+gas examples.",
              },
            ],
            steps: [
              {
                reasoning: "Gives 3 examples + states.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**e.g., 'Solid: pencil (own shape). Liquid: milk (container shape). Gas: air (fills space).'**",
            commonErrors: ["Fewer than 3 examples.", "Wrong states."],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A gas...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "keeps shape",
              },
              {
                id: "b",
                text: "takes container shape",
              },
              {
                id: "c",
                text: "fills all available space",
              },
              {
                id: "d",
                text: "can be held",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Gas fills space.",
              },
            ],
            steps: [
              {
                reasoning: "Gas fills space.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**fills space**",
            commonErrors: ["Picks solid/liquid."],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Pour water from one cup to another. Describe what happens to its shape and why.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Liquid",
                statement: "Takes container shape.",
              },
            ],
            steps: [
              {
                reasoning: "Describes shape change.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains liquid property.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**e.g., 'Water takes the shape of each cup because it's a liquid.'**",
            commonErrors: ["No change described.", "No explanation."],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Solid" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Takes shape of container.",
              },
              {
                id: "b",
                text: "Keeps its shape.",
              },
              {
                id: "c",
                text: "Fills space, can't see.",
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
                statement: '"Solid" means Keeps its shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Solid" means Keeps its shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Solid** = Keeps its shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Liquid" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Fills space, can't see.",
              },
              {
                id: "b",
                text: "What it looks like.",
              },
              {
                id: "c",
                text: "What holds it.",
              },
              {
                id: "d",
                text: "Takes shape of container.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Liquid" means Takes shape of container.',
              },
            ],
            steps: [
              {
                reasoning: '"Liquid" means Takes shape of container.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Liquid** = Takes shape of container.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Gas" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What it looks like.",
              },
              {
                id: "b",
                text: "Fills space, can't see.",
              },
              {
                id: "c",
                text: "What holds it.",
              },
              {
                id: "d",
                text: "Move like liquid.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Gas" means Fills space, can\'t see.',
              },
            ],
            steps: [
              {
                reasoning: '"Gas" means Fills space, can\'t see.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Gas** = Fills space, can't see.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-solid-liquid-gas-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Solids, Liquids and Gases\". Using the meanings given in the table, (i) state the meaning of \"Solid\"; and (ii) explain how \"Liquid\" is relevant to Solids, liquids and gases.",
          figure: acctTable(["Term","Definition"],[["\"Solid\"","\"Keeps its shape.\""],["\"Liquid\"","\"Takes shape of container.\""],["\"Gas\"","\"Fills space, can't see.\""],["\"Shape\"","\"What it looks like.\""],["\"Container\"","\"What holds it.\""],["\"Flow\"","\"Move like liquid.\""]],{title:"Solids, Liquids and Gases",caption:"Key vocabulary for Solids, Liquids and Gases"}),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Table terms",
                statement: "Each term's meaning is given in the figure table.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the definition of \"Solid\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Solid\" to explain its role in Solids, liquids and gases.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Liquid\" from the table to explain its relevance to Solids, liquids and gases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Solid\" and \"Liquid\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
