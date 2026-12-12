import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson42: Lesson = {
  id: "s0-u4-lesson-4-2",
  code: "4-2",
  title: "Material Properties",
  goal: "I CAN describe how materials feel, bend, stretch and break.",
  standards: ["K-PS1-1", "K-PS1-2"],
  vocabulary: [
    {
      term: "Property",
      definition: "Something we can observe about a material.",
    },
    { term: "Hard", definition: "Does not bend easily." },
    { term: "Soft", definition: "Easy to squeeze or bend." },
    { term: "Bendy", definition: "Can bend without breaking." },
    { term: "Stiff", definition: "Does not bend." },
    { term: "Rough", definition: "Not smooth." },
    { term: "Smooth", definition: "Not rough." },
    { term: "Break", definition: "Come apart." },
  ],
  concepts: [
    {
      id: "s0-u4-material-properties",
      title: "Material properties",
      skill:
        "Describe observable properties: hard, soft, bendy, stiff, rough, smooth.",
      lesson: {
        sections: [
          {
            heading: "Properties we can feel",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Properties we can feel"}),
            body: "Materials have **properties** we can observe: **hard** vs **soft**, **bendy** vs **stiff**, **rough** vs **smooth**. These tell us what a material can do.",
          },
          {
            heading: "Test materials",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Test materials"}),
            body: "To find properties, **test** the material — try to bend it, squeeze it, rub it. Does it bend? Is it smooth? Does it break?",
          },
        ],
        keyFormulas: [
          {
            name: "Properties",
            statement:
              "Hard/soft, bendy/stiff, rough/smooth, break — test to find.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Worked example — Material Properties"}),
          problem:
            "Test a rubber band and a ruler. Which is bendy? Which is stiff?",
          solution:
            "**Rubber band is bendy** (stretches/bends). **Ruler is stiff** (does not bend easily).",
        },
      },
      questions: [
        {
          id: "s0-u4-material-properties-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'property' of a material is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "its name",
              },
              {
                id: "b",
                text: "something we can observe about it",
              },
              {
                id: "c",
                text: "its color only",
              },
              {
                id: "d",
                text: "its price",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Property = observable quality.",
              },
            ],
            steps: [
              {
                reasoning: "Property = observable quality.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**observable quality**",
            commonErrors: ["Confuses with name."],
          },
        },
        {
          id: "s0-u4-material-properties-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'bendy' material...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "breaks easily",
              },
              {
                id: "b",
                text: "can bend without breaking",
              },
              {
                id: "c",
                text: "is hard",
              },
              {
                id: "d",
                text: "is rough",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Bendy = bends without breaking.",
              },
            ],
            steps: [
              {
                reasoning: "Bendy = bends without breaking.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**bends without breaking**",
            commonErrors: ["Confuses with break."],
          },
        },
        {
          id: "s0-u4-material-properties-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose two materials. Describe a property of each (hard/soft, bendy/stiff, rough/smooth).",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Properties",
                statement: "2 materials + properties.",
              },
            ],
            steps: [
              {
                reasoning: "Describes properties of 2 materials.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**e.g., 'Cloth is soft; ruler is stiff.'**",
            commonErrors: ["Cannot describe.", "Same property."],
          },
        },
        {
          id: "s0-u4-material-properties-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Stiff' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "bendy",
              },
              {
                id: "b",
                text: "does not bend easily",
              },
              {
                id: "c",
                text: "soft",
              },
              {
                id: "d",
                text: "rough",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Stiff = does not bend.",
              },
            ],
            steps: [
              {
                reasoning: "Stiff = does not bend.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**does not bend**",
            commonErrors: ["Confuses with bendy."],
          },
        },
        {
          id: "s0-u4-material-properties-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Test two materials (bend, squeeze, rub). Describe one property of each and how you tested it.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Properties",
                statement: "Test + describe property.",
              },
            ],
            steps: [
              {
                reasoning: "Tests materials.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Describes property + method.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**e.g., 'Bend ruler -> stiff; rub cloth -> soft.'**",
            commonErrors: ["No test.", "No property."],
          },
        },
        {
          id: "s0-u4-material-properties-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Property" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Does not bend easily.",
              },
              {
                id: "b",
                text: "Something we can observe about a material.",
              },
              {
                id: "c",
                text: "Easy to squeeze or bend.",
              },
              {
                id: "d",
                text: "Can bend without breaking.",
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
                  '"Property" means Something we can observe about a material.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Property" means Something we can observe about a material.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Property** = Something we can observe about a material.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-material-properties-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hard" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Easy to squeeze or bend.",
              },
              {
                id: "b",
                text: "Can bend without breaking.",
              },
              {
                id: "c",
                text: "Does not bend.",
              },
              {
                id: "d",
                text: "Does not bend easily.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hard" means Does not bend easily.',
              },
            ],
            steps: [
              {
                reasoning: '"Hard" means Does not bend easily.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hard** = Does not bend easily.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-material-properties-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Soft" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Can bend without breaking.",
              },
              {
                id: "b",
                text: "Easy to squeeze or bend.",
              },
              {
                id: "c",
                text: "Does not bend.",
              },
              {
                id: "d",
                text: "Not smooth.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Soft" means Easy to squeeze or bend.',
              },
            ],
            steps: [
              {
                reasoning: '"Soft" means Easy to squeeze or bend.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Soft** = Easy to squeeze or bend.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-material-properties-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Material Properties\". Using the meanings given in the table, (i) state the meaning of \"Property\"; and (ii) explain how \"Hard\" is relevant to Material properties.",
          figure: acctTable(["Term","Definition"],[["\"Property\"","\"Something we can observe about a material.\""],["\"Hard\"","\"Does not bend easily.\""],["\"Soft\"","\"Easy to squeeze or bend.\""],["\"Bendy\"","\"Can bend without breaking.\""],["\"Stiff\"","\"Does not bend.\""],["\"Rough\"","\"Not smooth.\""]],{title:"Material Properties",caption:"Key vocabulary for Material Properties"}),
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
                reasoning: "Recall the definition of \"Property\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Property\" to explain its role in Material properties.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Hard\" from the table to explain its relevance to Material properties.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Property\" and \"Hard\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
