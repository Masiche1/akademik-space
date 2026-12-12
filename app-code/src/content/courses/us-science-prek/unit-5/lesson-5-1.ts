import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson51: Lesson = {
  id: "spk-u5-lesson-5-1",
  code: "5-1",
  title: "Material Properties",
  goal: "I CAN describe how materials feel and look.",
  standards: ["ELOF-PK.SCI.MATERIAL.1"],
  vocabulary: [
    { term: "Material", definition: "What something is made of." },
    { term: "Hard", definition: "Does not bend or scratch easily." },
    { term: "Soft", definition: "Easy to squeeze or bend." },
    { term: "Rough", definition: "Bumpy or not smooth." },
    { term: "Smooth", definition: "Even and not bumpy." },
    { term: "Property", definition: "A quality or feature of something." },
    { term: "Texture", definition: "How something feels to touch." },
  ],
  concepts: [
    {
      id: "spk-u5-material-properties",
      title: "Material properties",
      skill: "Describe materials by their properties.",
      lesson: {
        sections: [
          {
            heading: "What are materials?",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"What are materials?"}),
            body: "A **material** is what something is made of — wood, plastic, metal, cloth, paper. Each material has **properties**: how it feels, looks and behaves.",
          },
          {
            heading: "Describing materials",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Describing materials"}),
            body: "Use words like **hard, soft, rough, smooth, heavy, light** to describe materials. A rock is **hard and rough**; a pillow is **soft and smooth**.",
          },
        ],
        keyFormulas: [
          {
            name: "Material properties",
            statement:
              "Hard/soft, rough/smooth, heavy/light, rough/smooth — describe what something is made of.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Worked example — Material Properties"}),
          problem: "Describe the material of a wooden spoon.",
          solution:
            "A wooden spoon is **hard**, **rough**, and **heavy** compared to plastic.",
        },
      },
      questions: [
        {
          id: "spk-u5-material-properties-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Hard' material means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "easy to bend",
              },
              {
                id: "b",
                text: "does not bend or scratch easily",
              },
              {
                id: "c",
                text: "very light",
              },
              {
                id: "d",
                text: "very soft",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Hard = does not bend or scratch easily.",
              },
            ],
            steps: [
              {
                reasoning: "Hard = does not bend or scratch easily.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Does not bend**",
            commonErrors: ["Confuses hard with soft."],
          },
        },
        {
          id: "spk-u5-material-properties-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A pillow is usually...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "hard and rough",
              },
              {
                id: "b",
                text: "soft and smooth",
              },
              {
                id: "c",
                text: "heavy and rough",
              },
              {
                id: "d",
                text: "light and hard",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Pillow = soft and smooth.",
              },
            ],
            steps: [
              {
                reasoning: "Pillow = soft and smooth.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**soft + smooth**",
            commonErrors: ["Picks wrong properties."],
          },
        },
        {
          id: "spk-u5-material-properties-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe the material of an object you can touch (wood, plastic, cloth). Use two property words.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Material properties",
                statement: "Use property words.",
              },
            ],
            steps: [
              {
                reasoning: "Describes material with 2 properties.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'The block is hard and smooth (wood/plastic).'**",
            commonErrors: ["Cannot describe.", "Wrong properties."],
          },
        },
        {
          id: "spk-u5-material-properties-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Texture' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the color",
              },
              {
                id: "b",
                text: "how something feels to touch",
              },
              {
                id: "c",
                text: "the weight",
              },
              {
                id: "d",
                text: "the shape",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Texture = how something feels to touch.",
              },
            ],
            steps: [
              {
                reasoning: "Texture = how something feels to touch.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**How it feels**",
            commonErrors: ["Confuses with color."],
          },
        },
        {
          id: "spk-u5-material-properties-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Sort objects by material (wood, plastic, metal, cloth). For each, name two properties. Which material is best for a raincoat? Why?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Materials",
                statement: "Sort by material + properties.",
              },
            ],
            steps: [
              {
                reasoning: "Sorts by material.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Names properties + best for raincoat.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Plastic is waterproof — best for raincoat.'**",
            commonErrors: ["Cannot sort.", "No reasoning."],
          },
        },
        {
          id: "spk-u5-material-properties-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Material" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Does not bend or scratch easily.",
              },
              {
                id: "b",
                text: "What something is made of.",
              },
              {
                id: "c",
                text: "Easy to squeeze or bend.",
              },
              {
                id: "d",
                text: "Bumpy or not smooth.",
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
          id: "spk-u5-material-properties-q7",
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
                text: "Bumpy or not smooth.",
              },
              {
                id: "c",
                text: "Even and not bumpy.",
              },
              {
                id: "d",
                text: "Does not bend or scratch easily.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hard" means Does not bend or scratch easily.',
              },
            ],
            steps: [
              {
                reasoning: '"Hard" means Does not bend or scratch easily.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hard** = Does not bend or scratch easily.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u5-material-properties-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Soft" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Bumpy or not smooth.",
              },
              {
                id: "b",
                text: "Easy to squeeze or bend.",
              },
              {
                id: "c",
                text: "Even and not bumpy.",
              },
              {
                id: "d",
                text: "A quality or feature of something.",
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
          id: "spk-u5-material-properties-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Material Properties\". Using the meanings given in the table, (i) state the meaning of \"Material\"; and (ii) explain how \"Hard\" is relevant to Material properties.",
          figure: acctTable(["Term","Definition"],[["\"Material\"","\"What something is made of.\""],["\"Hard\"","\"Does not bend or scratch easily.\""],["\"Soft\"","\"Easy to squeeze or bend.\""],["\"Rough\"","\"Bumpy or not smooth.\""],["\"Smooth\"","\"Even and not bumpy.\""],["\"Property\"","\"A quality or feature of something.\""]],{title:"Material Properties",caption:"Key vocabulary for Material Properties"}),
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
                reasoning: "Apply the meaning of \"Material\" to explain its role in Material properties.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Hard\" from the table to explain its relevance to Material properties.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Material\" and \"Hard\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
