import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson44: Lesson = {
  id: "s1-u4-lesson-4-4",
  code: "4-4",
  title: "Materials and Their Uses",
  goal: "I CAN describe how material properties determine uses.",
  standards: ["1-PS1-1"],
  vocabulary: [
    { term: "Material", definition: "What something is made of." },
    { term: "Property", definition: "Quality of material." },
    { term: "Use", definition: "What it's for." },
    { term: "Waterproof", definition: "Keeps water out." },
    { term: "Transparent", definition: "Light passes through." },
    { term: "Flexible", definition: "Bends easily." },
    { term: "Rigid", definition: "Doesn't bend." },
    { term: "Match", definition: "Fit together well." },
  ],
  concepts: [
    {
      id: "s1-u4-material-uses",
      title: "Materials and uses",
      skill:
        "Objects are made of materials chosen for their properties to fit their use.",
      lesson: {
        sections: [
          {
            heading: "Right material for the job",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Right material for the job"}),
            body: "Objects are made of **materials** chosen for their **properties**. A raincoat is **waterproof**; a window is **transparent**; a rubber band is **flexible**.",
          },
          {
            heading: "Properties determine use",
            figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Properties determine use"}),
            body: "A material's **properties** determine what it's good for — **rigid** materials for support, **flexible** for bending, **waterproof** for rain.",
          },
        ],
        keyFormulas: [
          {
            name: "Materials",
            statement:
              "Property determines use: waterproof=rain, transparent=window, flexible=bend.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Worked example — Materials and Their Uses"}),
          problem: "Why is a raincoat made of waterproof material?",
          solution:
            "Because raincoats need to keep water out — **waterproof** material does that.",
        },
      },
      questions: [
        {
          id: "s1-u4-material-uses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'material' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a color",
              },
              {
                id: "b",
                text: "what something is made of",
              },
              {
                id: "c",
                text: "a shape",
              },
              {
                id: "d",
                text: "a use",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Material = what it's made of.",
              },
            ],
            steps: [
              {
                reasoning: "Material = what it's made of.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**what it's made of**",
            commonErrors: ["Confuses with property/use."],
          },
        },
        {
          id: "s1-u4-material-uses-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is a window made of glass?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "it's cheap",
              },
              {
                id: "b",
                text: "glass is transparent so light passes through",
              },
              {
                id: "c",
                text: "it's flexible",
              },
              {
                id: "d",
                text: "it's heavy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Glass is transparent = lets light through.",
              },
            ],
            steps: [
              {
                reasoning: "Glass is transparent = lets light through.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**transparent**",
            commonErrors: ["Picks wrong property."],
          },
        },
        {
          id: "s1-u4-material-uses-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose an object. What material is it made of? What property makes it good for its use?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Materials",
                statement: "Material + property + use.",
              },
            ],
            steps: [
              {
                reasoning: "Names material + property + use.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**e.g., 'Umbrella: waterproof fabric keeps rain out.'**",
            commonErrors: [
              "Cannot identify material.",
              "No property-use link.",
            ],
          },
        },
        {
          id: "s1-u4-material-uses-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Waterproof' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "transparent",
              },
              {
                id: "b",
                text: "keeps water out",
              },
              {
                id: "c",
                text: "flexible",
              },
              {
                id: "d",
                text: "heavy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Waterproof = keeps water out.",
              },
            ],
            steps: [
              {
                reasoning: "Waterproof = keeps water out.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**keeps water out**",
            commonErrors: ["Confuses with transparent."],
          },
        },
        {
          id: "s1-u4-material-uses-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Choose two objects made of different materials. Explain how each material's properties fit its use.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Materials",
                statement: "2 objects + property-use.",
              },
            ],
            steps: [
              {
                reasoning: "Describes 2 objects + materials.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Links properties to uses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**e.g., 'Shirt: cotton (soft, breathable). Boot: rubber (waterproof).'**",
            commonErrors: ["Fewer than 2 objects.", "No property-use link."],
          },
        },
        {
          id: "s1-u4-material-uses-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Material" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Quality of material.",
              },
              {
                id: "b",
                text: "What something is made of.",
              },
              {
                id: "c",
                text: "What it's for.",
              },
              {
                id: "d",
                text: "Keeps water out.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Material" means What something is made of.',
              },
            ],
            steps: [
              {
                reasoning: '"Material" means What something is made of.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Material** = What something is made of.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-material-uses-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Property" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What it's for.",
              },
              {
                id: "b",
                text: "Keeps water out.",
              },
              {
                id: "c",
                text: "Light passes through.",
              },
              {
                id: "d",
                text: "Quality of material.",
              },
            ],
            correctChoiceId: "d",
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
          id: "s1-u4-material-uses-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Use" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Keeps water out.",
              },
              {
                id: "b",
                text: "What it's for.",
              },
              {
                id: "c",
                text: "Light passes through.",
              },
              {
                id: "d",
                text: "Bends easily.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Use" means What it\'s for.',
              },
            ],
            steps: [
              {
                reasoning: '"Use" means What it\'s for.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Use** = What it's for.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-material-uses-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Materials and Their Uses\". Using the meanings given in the table, (i) state the meaning of \"Material\"; and (ii) explain how \"Property\" is relevant to Materials and uses.",
          figure: acctTable(["Term","Definition"],[["\"Material\"","\"What something is made of.\""],["\"Property\"","\"Quality of material.\""],["\"Use\"","\"What it's for.\""],["\"Waterproof\"","\"Keeps water out.\""],["\"Transparent\"","\"Light passes through.\""],["\"Flexible\"","\"Bends easily.\""]],{title:"Materials and Their Uses",caption:"Key vocabulary for Materials and Their Uses"}),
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
                reasoning: "Recall the definition of \"Material\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Material\" to explain its role in Materials and uses.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Property\" from the table to explain its relevance to Materials and uses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Material\" and \"Property\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
