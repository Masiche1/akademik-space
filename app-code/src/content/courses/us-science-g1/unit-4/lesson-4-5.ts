import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson45: Lesson = {
  id: "s1-u4-lesson-4-5",
  code: "4-5",
  title: "Matter Review",
  goal: "I CAN describe states of matter, sort by properties and link materials to uses.",
  standards: ["1-PS1-1", "1-PS1-2"],
  vocabulary: [
    { term: "Matter", definition: "Takes up space." },
    { term: "Solid", definition: "Keeps shape." },
    { term: "Liquid", definition: "Container shape." },
    { term: "Gas", definition: "Fills space." },
    { term: "Property", definition: "Quality of matter." },
    { term: "Sort", definition: "Group by property." },
    { term: "Material", definition: "What it's made of." },
    { term: "Use", definition: "What it's for." },
  ],
  concepts: [
    {
      id: "s1-u4-matter-review",
      title: "Matter review",
      skill: "Combine states of matter, properties, sorting and material uses.",
      lesson: {
        sections: [
          {
            heading: "All matter knowledge",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"All matter knowledge"}),
            body: "**Matter** exists as **solids** (own shape), **liquids** (container shape), **gases** (fill space). We **sort** by **properties** and choose **materials** for their **uses**.",
          },
          {
            heading: "Put it together",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Put it together"}),
            body: "Identify states, sort objects, link materials to uses.",
          },
        ],
        keyFormulas: [
          {
            name: "Matter",
            statement:
              "States + properties + sorting + materials/uses = matter knowledge.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Worked example — Matter Review"}),
          problem:
            "Describe matter completely: states, properties, sorting, material uses.",
          solution:
            "Solid/liquid/gas; sort by color/size; materials chosen for uses.",
        },
      },
      questions: [
        {
          id: "s1-u4-matter-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Matter knowledge includes...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only names",
              },
              {
                id: "b",
                text: "states, properties, sorting, material uses",
              },
              {
                id: "c",
                text: "only colors",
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
                statement: "All matter topics.",
              },
            ],
            steps: [
              {
                reasoning: "All matter topics.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all topics**",
            commonErrors: ["Lists one topic."],
          },
        },
        {
          id: "s1-u4-matter-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sort objects by a property, identify each object's state of matter, and explain why a material is used for a purpose.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["skill", "Matter", "Sort + states + material-use."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["skill", "Matter", "Sort + states + material-use."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Sorts + identifies states + links material.",
                marks: 1,
                markCode: "A",
              },
            ],
            commonErrors: [
              "**e.g., 'Sorted by color; water is liquid; umbrella waterproof for rain.'**",
            ],
          },
        },
        {
          id: "s1-u4-matter-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Solids, liquids and gases differ by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "color",
              },
              {
                id: "b",
                text: "how they take up space and shape",
              },
              {
                id: "c",
                text: "price",
              },
              {
                id: "d",
                text: "name",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "States differ by shape/space behavior.",
              },
            ],
            steps: [
              {
                reasoning: "States differ by shape/space behavior.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**shape/space**",
            commonErrors: ["Confuses with color."],
          },
        },
        {
          id: "s1-u4-matter-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Matter" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Keeps shape.",
              },
              {
                id: "b",
                text: "Takes up space.",
              },
              {
                id: "c",
                text: "Container shape.",
              },
              {
                id: "d",
                text: "Fills space.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Matter" means Takes up space.',
              },
            ],
            steps: [
              {
                reasoning: '"Matter" means Takes up space.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Matter** = Takes up space.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-matter-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Solid" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Container shape.",
              },
              {
                id: "b",
                text: "Fills space.",
              },
              {
                id: "c",
                text: "Quality of matter.",
              },
              {
                id: "d",
                text: "Keeps shape.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Solid" means Keeps shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Solid" means Keeps shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Solid** = Keeps shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-matter-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Liquid" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Fills space.",
              },
              {
                id: "b",
                text: "Container shape.",
              },
              {
                id: "c",
                text: "Quality of matter.",
              },
              {
                id: "d",
                text: "Group by property.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Liquid" means Container shape.',
              },
            ],
            steps: [
              {
                reasoning: '"Liquid" means Container shape.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Liquid** = Container shape.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-matter-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Gas" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Quality of matter.",
              },
              {
                id: "b",
                text: "Group by property.",
              },
              {
                id: "c",
                text: "What it's made of.",
              },
              {
                id: "d",
                text: "Fills space.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Gas" means Fills space.',
              },
            ],
            steps: [
              {
                reasoning: '"Gas" means Fills space.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Gas** = Fills space.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-matter-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Property" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Group by property.",
              },
              {
                id: "b",
                text: "Quality of matter.",
              },
              {
                id: "c",
                text: "What it's made of.",
              },
              {
                id: "d",
                text: "What it's for.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Property" means Quality of matter.',
              },
            ],
            steps: [
              {
                reasoning: '"Property" means Quality of matter.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Property** = Quality of matter.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u4-matter-review-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Matter Review\". Using the meanings given in the table, (i) state the meaning of \"Matter\"; and (ii) explain how \"Solid\" is relevant to Matter review.",
          figure: acctTable(["Term","Definition"],[["\"Matter\"","\"Takes up space.\""],["\"Solid\"","\"Keeps shape.\""],["\"Liquid\"","\"Container shape.\""],["\"Gas\"","\"Fills space.\""],["\"Property\"","\"Quality of matter.\""],["\"Sort\"","\"Group by property.\""]],{title:"Matter Review",caption:"Key vocabulary for Matter Review"}),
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
                reasoning: "Recall the definition of \"Matter\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Matter\" to explain its role in Matter review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Solid\" from the table to explain its relevance to Matter review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Matter\" and \"Solid\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
