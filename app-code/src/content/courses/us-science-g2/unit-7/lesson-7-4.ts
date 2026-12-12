import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  statesFigure,
} from "../figures.ts";

export const lesson74: Lesson = {
  id: "sci2-u7-lesson-7-4",
  code: "7-4",
  title: "Rocks and Minerals",
  goal: "I CAN describe rocks and minerals and how they are used.",
  standards: ["NGSS 2-ESS1-1"],
  vocabulary: [
    { term: "Rock", definition: "Solid earth material." },
    { term: "Mineral", definition: "Natural substance in rocks." },
    { term: "Soil", definition: "Broken rock + organic matter." },
    { term: "Erode", definition: "Break down over time." },
    { term: "Sediment", definition: "Small rock pieces." },
    { term: "Hard", definition: "Cannot be scratched." },
    { term: "Soft", definition: "Easily scratched." },
    { term: "Use", definition: "What we use it for." },
    { term: "Build", definition: "Make structures." },
    { term: "Fossil", definition: "Remains of ancient life." },
  ],
  concepts: [
    {
      id: "sci2-u7-rocks-minerals",
      title: "Rocks and minerals",
      skill: "Describe rocks, minerals, soil formation and their uses.",
      lesson: {
        sections: [
          {
            heading: "Rocks and minerals",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Rocks and minerals"}),
            body: "**Rocks** are solid earth materials made of **minerals**. Over time, rocks **erode** into smaller pieces called **sediment**, which becomes **soil**.",
          },
          {
            heading: "Uses",
            figure: labeledFigure({width:360,height:200,shapes:[{t:"ellipse",cx:70,cy:120,rx:45,ry:35,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"ellipse",cx:200,cy:110,rx:50,ry:40,fill:"#cbd5e1",stroke:"#475569",strokeWidth:2},{t:"path",d:"M280 150 L310 80 L340 150 Z",fill:"#fcd34d",opacity:0.8,stroke:"#b45309",strokeWidth:2},{t:"line",x1:20,y1:160,x2:340,y2:160,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:40,y1:160,x2:40,y2:150,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:150,y1:160,x2:150,y2:150,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:260,y1:160,x2:260,y2:150,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"rock",at:[70,80],target:[70,88]},{text:"mineral — shiny crystal",at:[330,60],target:[310,85]},{text:"ground",at:[180,185],target:[180,170]}],caption:"Uses"}),
            body: "We use rocks and minerals for **building** (stones, metals), **jewelry** (gems), and **soil** for growing food.",
          },
        ],
        keyFormulas: [
          {
            name: "Rocks",
            statement: "Minerals -> rocks -> erode -> sediment -> soil.",
          },
        ],
        workedExample: {
          figure: statesFigure({caption:"Worked example — Rocks and Minerals"}),
          problem: "How does soil form?",
          solution:
            "Rocks **erode** into **sediment**, which mixes with organic matter to become **soil**.",
        },
      },
      questions: [
        {
          id: "sci2-u7-rocks-minerals-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'rock' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a mineral",
              },
              {
                id: "b",
                text: "solid earth material made of minerals",
              },
              {
                id: "c",
                text: "soil",
              },
              {
                id: "d",
                text: "a fossil",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Rock = solid earth material.",
              },
            ],
            steps: [
              {
                reasoning: "Rock = solid earth material.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**solid earth material**",
            commonErrors: ["Confuses with mineral."],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Soil forms when...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "rocks grow",
              },
              {
                id: "b",
                text: "rocks erode into sediment",
              },
              {
                id: "c",
                text: "plants die",
              },
              {
                id: "d",
                text: "water freezes",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Rocks erode -> sediment -> soil.",
              },
            ],
            steps: [
              {
                reasoning: "Rocks erode -> sediment -> soil.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**erode**",
            commonErrors: ["Picks wrong process."],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe how rocks become soil and name two uses of rocks/minerals.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Rocks",
                statement: "Erode -> sediment -> soil + uses.",
              },
            ],
            steps: [
              {
                reasoning: "Describes soil formation.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Names 2 uses.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Rocks erode to sediment to soil. Uses: building, gems.'**",
            commonErrors: ["Cannot describe.", "No uses."],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'fossil' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a rock",
              },
              {
                id: "b",
                text: "remains of ancient life",
              },
              {
                id: "c",
                text: "a mineral",
              },
              {
                id: "d",
                text: "soil",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fossil = ancient life remains.",
              },
            ],
            steps: [
              {
                reasoning: "Fossil = ancient life remains.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**ancient life**",
            commonErrors: ["Confuses with rock."],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find a rock and describe its properties and one use.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Rocks",
                statement: "Find rock + properties + use.",
              },
            ],
            steps: [
              {
                reasoning: "Describes rock properties.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Names a use.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**e.g., 'Granite: hard, gray; used for buildings.'**",
            commonErrors: ["Cannot find.", "No use."],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Rock" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Natural substance in rocks.",
              },
              {
                id: "b",
                text: "Solid earth material.",
              },
              {
                id: "c",
                text: "Broken rock + organic matter.",
              },
              {
                id: "d",
                text: "Break down over time.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Rock" means Solid earth material.',
              },
            ],
            steps: [
              {
                reasoning: '"Rock" means Solid earth material.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Rock** = Solid earth material.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mineral" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Broken rock + organic matter.",
              },
              {
                id: "b",
                text: "Break down over time.",
              },
              {
                id: "c",
                text: "Small rock pieces.",
              },
              {
                id: "d",
                text: "Natural substance in rocks.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mineral" means Natural substance in rocks.',
              },
            ],
            steps: [
              {
                reasoning: '"Mineral" means Natural substance in rocks.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mineral** = Natural substance in rocks.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Soil" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Break down over time.",
              },
              {
                id: "b",
                text: "Broken rock + organic matter.",
              },
              {
                id: "c",
                text: "Small rock pieces.",
              },
              {
                id: "d",
                text: "Cannot be scratched.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Soil" means Broken rock + organic matter.',
              },
            ],
            steps: [
              {
                reasoning: '"Soil" means Broken rock + organic matter.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Soil** = Broken rock + organic matter.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u7-rocks-minerals-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Rocks and Minerals\". Using the meanings given in the table, (i) state the meaning of \"Rock\"; and (ii) explain how \"Mineral\" is relevant to Rocks and minerals.",
          figure: acctTable(["Term","Definition"],[["\"Rock\"","\"Solid earth material.\""],["\"Mineral\"","\"Natural substance in rocks.\""],["\"Soil\"","\"Broken rock + organic matter.\""],["\"Erode\"","\"Break down over time.\""],["\"Sediment\"","\"Small rock pieces.\""],["\"Hard\"","\"Cannot be scratched.\""]],{title:"Rocks and Minerals",caption:"Key vocabulary for Rocks and Minerals"}),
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
                reasoning: "Recall the definition of \"Rock\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Rock\" to explain its role in Rocks and minerals.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Mineral\" from the table to explain its relevance to Rocks and minerals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Rock\" and \"Mineral\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
