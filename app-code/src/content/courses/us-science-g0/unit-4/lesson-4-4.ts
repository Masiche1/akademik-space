import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson44: Lesson = {
  id: "s0-u4-lesson-4-4",
  code: "4-4",
  title: "Choosing Materials",
  goal: "I CAN choose the right material for a purpose.",
  standards: ["K-PS1-1", "K-PS1-2"],
  vocabulary: [
    { term: "Purpose", definition: "What something is for." },
    { term: "Choose", definition: "Pick the best one." },
    { term: "Property", definition: "Quality of material." },
    { term: "Need", definition: "What we require." },
    { term: "Match", definition: "Fit together well." },
    { term: "Best", definition: "Most suitable." },
    { term: "Work", definition: "Do its job." },
    { term: "Fail", definition: "Not work." },
  ],
  concepts: [
    {
      id: "s0-u4-material-use",
      title: "Choosing materials",
      skill: "Choose materials based on their properties to fit a purpose.",
      lesson: {
        sections: [
          {
            heading: "Match material to purpose",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Match material to purpose"}),
            body: "To **choose** a material, think about its **properties** and the **purpose**. A raincoat needs to be **waterproof**; a window needs to be **see-through**; a hammer needs to be **hard**.",
          },
          {
            heading: "Best choice",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Best choice"}),
            body: "The **best** material has the right **properties** for the job. If a material does not **work** for the purpose, it **fails** — choose a different one.",
          },
        ],
        keyFormulas: [
          {
            name: "Choose material",
            statement: "Purpose + needed properties -> best material.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Worked example — Choosing Materials"}),
          problem:
            "You need a material for a raincoat. Should it be see-through glass or waterproof fabric?",
          solution:
            "**Waterproof fabric** — it keeps rain out; glass would let water in.",
        },
      },
      questions: [
        {
          id: "s0-u4-material-use-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To choose a material, you should think about...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "its color",
              },
              {
                id: "b",
                text: "its properties and the purpose",
              },
              {
                id: "c",
                text: "its price only",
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
                statement: "Properties + purpose = right choice.",
              },
            ],
            steps: [
              {
                reasoning: "Properties + purpose = right choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**properties + purpose**",
            commonErrors: ["Thinks color matters."],
          },
        },
        {
          id: "s0-u4-material-use-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A raincoat should be made of...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "glass",
              },
              {
                id: "b",
                text: "waterproof fabric",
              },
              {
                id: "c",
                text: "paper",
              },
              {
                id: "d",
                text: "wood",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Raincoat needs waterproof material.",
              },
            ],
            steps: [
              {
                reasoning: "Raincoat needs waterproof material.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**waterproof fabric**",
            commonErrors: ["Picks see-through or weak material."],
          },
        },
        {
          id: "s0-u4-material-use-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose a material for a purpose (umbrella, window, spoon). Explain why it is the best choice.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Choose material",
                statement: "Material + purpose + properties.",
              },
            ],
            steps: [
              {
                reasoning: "Chooses material + explains.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**e.g., 'Umbrella=waterproof fabric; keeps rain off.'**",
            commonErrors: ["Wrong material.", "No reason."],
          },
        },
        {
          id: "s0-u4-material-use-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 'best' material is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the prettiest",
              },
              {
                id: "b",
                text: "the one with the right properties for the job",
              },
              {
                id: "c",
                text: "the cheapest",
              },
              {
                id: "d",
                text: "the biggest",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Best = right properties for purpose.",
              },
            ],
            steps: [
              {
                reasoning: "Best = right properties for purpose.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**right properties**",
            commonErrors: ["Thinks prettiest is best."],
          },
        },
        {
          id: "s0-u4-material-use-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "You need to make a boat that floats. Choose two possible materials and explain which is better and why.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Choose material",
                statement: "2 materials + best choice + reason.",
              },
            ],
            steps: [
              {
                reasoning: "Chooses 2 materials.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Picks best + explains.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Wood or plastic; plastic is lighter and waterproof, so better.'**",
            commonErrors: ["Cannot choose.", "No reason."],
          },
        },
        {
          id: "s0-u4-material-use-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Purpose" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Pick the best one.",
              },
              {
                id: "b",
                text: "What something is for.",
              },
              {
                id: "c",
                text: "Quality of material.",
              },
              {
                id: "d",
                text: "What we require.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Purpose" means What something is for.',
              },
            ],
            steps: [
              {
                reasoning: '"Purpose" means What something is for.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Purpose** = What something is for.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-material-use-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Choose" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Quality of material.",
              },
              {
                id: "b",
                text: "What we require.",
              },
              {
                id: "c",
                text: "Fit together well.",
              },
              {
                id: "d",
                text: "Pick the best one.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Choose" means Pick the best one.',
              },
            ],
            steps: [
              {
                reasoning: '"Choose" means Pick the best one.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Choose** = Pick the best one.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-material-use-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Property" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What we require.",
              },
              {
                id: "b",
                text: "Quality of material.",
              },
              {
                id: "c",
                text: "Fit together well.",
              },
              {
                id: "d",
                text: "Most suitable.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Property" means Quality of material.',
              },
            ],
            steps: [
              {
                reasoning: '"Property" means Quality of material.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Property** = Quality of material.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-material-use-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Choosing Materials\". Using the meanings given in the table, (i) state the meaning of \"Purpose\"; and (ii) explain how \"Choose\" is relevant to Choosing materials.",
          figure: acctTable(["Term","Definition"],[["\"Purpose\"","\"What something is for.\""],["\"Choose\"","\"Pick the best one.\""],["\"Property\"","\"Quality of material.\""],["\"Need\"","\"What we require.\""],["\"Match\"","\"Fit together well.\""],["\"Best\"","\"Most suitable.\""]],{title:"Choosing Materials",caption:"Key vocabulary for Choosing Materials"}),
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
                reasoning: "Recall the definition of \"Purpose\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Purpose\" to explain its role in Choosing materials.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Choose\" from the table to explain its relevance to Choosing materials.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Purpose\" and \"Choose\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
