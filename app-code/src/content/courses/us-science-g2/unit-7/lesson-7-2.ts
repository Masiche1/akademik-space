import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson72: Lesson = {
  id: "sci2-u7-lesson-7-2",
  code: "7-2",
  title: "Conservation",
  goal: "I CAN describe ways to conserve Earth's resources.",
  standards: ["NGSS 2-ESS2-1"],
  vocabulary: [
    { term: "Conserve", definition: "Save or protect." },
    { term: "Reduce", definition: "Use less." },
    { term: "Reuse", definition: "Use again." },
    { term: "Recycle", definition: "Turn into new things." },
    { term: "Waste", definition: "Throw away." },
    { term: "Pollution", definition: "Harmful substances." },
    { term: "Protect", definition: "Keep safe." },
    { term: "Care", definition: "Look after." },
    { term: "Environment", definition: "The world around us." },
    { term: "Sustainable", definition: "Can continue forever." },
  ],
  concepts: [
    {
      id: "sci2-u7-conservation",
      title: "Conservation",
      skill:
        "Describe ways to conserve Earth's resources: reduce, reuse, recycle, protect.",
      lesson: {
        sections: [
          {
            heading: "Why conserve?",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Why conserve?"}),
            body: "We must **conserve** resources so they last. **Reduce** waste, **reuse** items, **recycle** materials, and **protect** the environment from **pollution**.",
          },
          {
            heading: "Three R's",
            figure: acctTable(["Resource","We use it for"],[["sunlight","grows plants, warms us"],["water","drinking, growing food"],["soil","growing plants"],["rocks and minerals","building, making things"],["air","breathing, wind power"]],{title:"Earth's resources",caption:"Three R's"}),
            body: "**Reduce** (use less), **Reuse** (use again), **Recycle** (turn into new things). These help conserve resources and reduce waste.",
          },
        ],
        keyFormulas: [
          {
            name: "Conservation",
            statement:
              "Reduce + reuse + recycle + protect = conserve resources.",
          },
        ],
        workedExample: {
          figure: acctTable(["Resource","We use it for"],[["sunlight","grows plants, warms us"],["water","drinking, growing food"],["soil","growing plants"],["rocks and minerals","building, making things"],["air","breathing, wind power"]],{title:"Earth's resources",caption:"Worked example — Conservation"}),
          problem: "How can you conserve water at home?",
          solution:
            "Turn off tap while brushing teeth, fix leaks, take shorter showers.",
        },
      },
      questions: [
        {
          id: "sci2-u7-conservation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 'three R's' of conservation are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "read, write, run",
              },
              {
                id: "b",
                text: "reduce, reuse, recycle",
              },
              {
                id: "c",
                text: "red, yellow, green",
              },
              {
                id: "d",
                text: "rain, snow, wind",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Reduce, reuse, recycle.",
              },
            ],
            steps: [
              {
                reasoning: "Reduce, reuse, recycle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**3 R's**",
            commonErrors: ["Picks wrong words."],
          },
        },
        {
          id: "sci2-u7-conservation-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Recycle' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "throw away",
              },
              {
                id: "b",
                text: "turn used materials into new things",
              },
              {
                id: "c",
                text: "use less",
              },
              {
                id: "d",
                text: "reuse once",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Recycle = make new from old.",
              },
            ],
            steps: [
              {
                reasoning: "Recycle = make new from old.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**make new**",
            commonErrors: ["Confuses with reduce."],
          },
        },
        {
          id: "sci2-u7-conservation-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe three ways to conserve Earth's resources.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Conservation",
                statement: "Reduce, reuse, recycle.",
              },
            ],
            steps: [
              {
                reasoning: "Describes 3 ways.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Reduce plastic use, reuse bags, recycle paper.'**",
            commonErrors: ["Cannot describe.", "Fewer than 3."],
          },
        },
        {
          id: "sci2-u7-conservation-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Pollution' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "clean air",
              },
              {
                id: "b",
                text: "harmful substances in the environment",
              },
              {
                id: "c",
                text: "recycling",
              },
              {
                id: "d",
                text: "conservation",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Pollution = harmful substances.",
              },
            ],
            steps: [
              {
                reasoning: "Pollution = harmful substances.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**harmful substances**",
            commonErrors: ["Confuses with conservation."],
          },
        },
        {
          id: "sci2-u7-conservation-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Design a conservation plan for your classroom or home. Include reduce, reuse, recycle.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Conservation",
                statement: "Plan with 3 R's.",
              },
            ],
            steps: [
              {
                reasoning: "Includes reduce.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Includes reuse + recycle.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Reduce paper, reuse containers, recycle bottles.'**",
            commonErrors: ["Missing R's.", "Cannot plan."],
          },
        },
        {
          id: "sci2-u7-conservation-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Conserve" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use less.",
              },
              {
                id: "b",
                text: "Save or protect.",
              },
              {
                id: "c",
                text: "Use again.",
              },
              {
                id: "d",
                text: "Turn into new things.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Conserve" means Save or protect.',
              },
            ],
            steps: [
              {
                reasoning: '"Conserve" means Save or protect.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Conserve** = Save or protect.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u7-conservation-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Reduce" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use again.",
              },
              {
                id: "b",
                text: "Turn into new things.",
              },
              {
                id: "c",
                text: "Throw away.",
              },
              {
                id: "d",
                text: "Use less.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Reduce" means Use less.',
              },
            ],
            steps: [
              {
                reasoning: '"Reduce" means Use less.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Reduce** = Use less.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u7-conservation-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Reuse" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Turn into new things.",
              },
              {
                id: "b",
                text: "Use again.",
              },
              {
                id: "c",
                text: "Throw away.",
              },
              {
                id: "d",
                text: "Harmful substances.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Reuse" means Use again.',
              },
            ],
            steps: [
              {
                reasoning: '"Reuse" means Use again.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Reuse** = Use again.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u7-conservation-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Conservation\". Using the meanings given in the table, (i) state the meaning of \"Conserve\"; and (ii) explain how \"Reduce\" is relevant to Conservation.",
          figure: acctTable(["Term","Definition"],[["\"Conserve\"","\"Save or protect.\""],["\"Reduce\"","\"Use less.\""],["\"Reuse\"","\"Use again.\""],["\"Recycle\"","\"Turn into new things.\""],["\"Waste\"","\"Throw away.\""],["\"Pollution\"","\"Harmful substances.\""]],{title:"Conservation",caption:"Key vocabulary for Conservation"}),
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
                reasoning: "Recall the definition of \"Conserve\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Conserve\" to explain its role in Conservation.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Reduce\" from the table to explain its relevance to Conservation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Conserve\" and \"Reduce\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
