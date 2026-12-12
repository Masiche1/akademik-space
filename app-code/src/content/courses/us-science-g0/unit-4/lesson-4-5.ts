import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson45: Lesson = {
  id: "s0-u4-lesson-4-5",
  code: "4-5",
  title: "Materials Review",
  goal: "I CAN identify materials, describe properties and choose for a purpose.",
  standards: ["K-PS1-1", "K-PS1-2", "K-PS2-1"],
  vocabulary: [
    { term: "Material", definition: "What it's made of." },
    { term: "Property", definition: "Observable quality." },
    { term: "Hard", definition: "Doesn't bend." },
    { term: "Soft", definition: "Easy to bend." },
    { term: "Bendy", definition: "Bends without breaking." },
    { term: "Float", definition: "Stays on water." },
    { term: "Sink", definition: "Goes down." },
    { term: "Purpose", definition: "What it's for." },
  ],
  concepts: [
    {
      id: "s0-u4-materials-review",
      title: "Materials review",
      skill:
        "Combine identifying materials, properties, float/sink and choosing for purpose.",
      lesson: {
        sections: [
          {
            heading: "All about materials",
            figure: labeledFigure({width:330,height:205,shapes:[{t:"rect",x:30,y:120,w:270,h:70,rx:6,fill:"#bae6fd",opacity:0.6,stroke:"#0284c7",strokeWidth:2},{t:"rect",x:135,y:150,w:60,h:40,rx:6,fill:"#f97316",stroke:"#c2410c",strokeWidth:2},{t:"line",x1:30,y1:120,x2:300,y2:120,stroke:"#0284c7",strokeWidth:2}],labels:[{text:"water",at:[40,105],target:[60,118]},{text:"object",at:[230,80],target:[165,155]},{text:"sinks",at:[270,175],target:[220,168]}],caption:"All about materials"}),
            body: "Materials have **properties** (hard, soft, bendy, smooth), some **float** and some **sink**, and we **choose** materials based on their properties for a **purpose**.",
          },
          {
            heading: "Put it together",
            figure: labeledFigure({width:330,height:205,shapes:[{t:"rect",x:30,y:120,w:270,h:70,rx:6,fill:"#bae6fd",opacity:0.6,stroke:"#0284c7",strokeWidth:2},{t:"rect",x:135,y:150,w:60,h:40,rx:6,fill:"#f97316",stroke:"#c2410c",strokeWidth:2},{t:"line",x1:30,y1:120,x2:300,y2:120,stroke:"#0284c7",strokeWidth:2}],labels:[{text:"water",at:[40,105],target:[60,118]},{text:"object",at:[230,80],target:[165,155]},{text:"sinks",at:[270,175],target:[220,168]}],caption:"Put it together"}),
            body: "Identify a material, describe its properties, predict float/sink, and choose materials for purposes.",
          },
        ],
        keyFormulas: [
          {
            name: "Materials",
            statement:
              "Identify + properties + float/sink + choose = understanding materials.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:330,height:205,shapes:[{t:"rect",x:30,y:120,w:270,h:70,rx:6,fill:"#bae6fd",opacity:0.6,stroke:"#0284c7",strokeWidth:2},{t:"rect",x:135,y:95,w:60,h:55,rx:6,fill:"#f97316",stroke:"#c2410c",strokeWidth:2},{t:"line",x1:30,y1:120,x2:300,y2:120,stroke:"#0284c7",strokeWidth:2}],labels:[{text:"water",at:[40,105],target:[60,118]},{text:"object",at:[230,80],target:[165,100]},{text:"floats!",at:[270,175],target:[220,168]}],caption:"Worked example — Materials Review"}),
          problem:
            "Choose a material for a boat. What properties does it need?",
          solution:
            "Needs to **float** and be **waterproof** — plastic or wood work.",
        },
      },
      questions: [
        {
          id: "s0-u4-materials-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Material skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only naming",
              },
              {
                id: "b",
                text: "identify, properties, float/sink, choose",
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
                statement: "All material skills.",
              },
            ],
            steps: [
              {
                reasoning: "All material skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all material skills**",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "s0-u4-materials-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose a material for a purpose. Identify it, describe two properties, and predict if it floats or sinks.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  [
                    "skill",
                    "All materials",
                    "Material + properties + float/sink.",
                  ],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  [
                    "skill",
                    "All materials",
                    "Material + properties + float/sink.",
                  ],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all parts.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., 'Plastic cup: light, waterproof; floats.'**",
            ],
          },
        },
        {
          id: "s0-u4-materials-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To choose the right material, match...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "color to color",
              },
              {
                id: "b",
                text: "properties to purpose",
              },
              {
                id: "c",
                text: "size to size",
              },
              {
                id: "d",
                text: "price to price",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Match properties to purpose.",
              },
            ],
            steps: [
              {
                reasoning: "Match properties to purpose.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**properties to purpose**",
            commonErrors: ["Thinks color matters."],
          },
        },
        {
          id: "s0-u4-materials-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Material" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Observable quality.",
              },
              {
                id: "b",
                text: "What it's made of.",
              },
              {
                id: "c",
                text: "Doesn't bend.",
              },
              {
                id: "d",
                text: "Easy to bend.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Material" means What it\'s made of.',
              },
            ],
            steps: [
              {
                reasoning: '"Material" means What it\'s made of.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Material** = What it's made of.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-materials-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Property" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Doesn't bend.",
              },
              {
                id: "b",
                text: "Easy to bend.",
              },
              {
                id: "c",
                text: "Bends without breaking.",
              },
              {
                id: "d",
                text: "Observable quality.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Property" means Observable quality.',
              },
            ],
            steps: [
              {
                reasoning: '"Property" means Observable quality.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Property** = Observable quality.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-materials-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hard" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Easy to bend.",
              },
              {
                id: "b",
                text: "Doesn't bend.",
              },
              {
                id: "c",
                text: "Bends without breaking.",
              },
              {
                id: "d",
                text: "Stays on water.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hard" means Doesn\'t bend.',
              },
            ],
            steps: [
              {
                reasoning: '"Hard" means Doesn\'t bend.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hard** = Doesn't bend.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-materials-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Soft" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Bends without breaking.",
              },
              {
                id: "b",
                text: "Stays on water.",
              },
              {
                id: "c",
                text: "Goes down.",
              },
              {
                id: "d",
                text: "Easy to bend.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Soft" means Easy to bend.',
              },
            ],
            steps: [
              {
                reasoning: '"Soft" means Easy to bend.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Soft** = Easy to bend.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-materials-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Bendy" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Stays on water.",
              },
              {
                id: "b",
                text: "Bends without breaking.",
              },
              {
                id: "c",
                text: "Goes down.",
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
                statement: '"Bendy" means Bends without breaking.',
              },
            ],
            steps: [
              {
                reasoning: '"Bendy" means Bends without breaking.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Bendy** = Bends without breaking.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u4-materials-review-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Materials Review\". Using the meanings given in the table, (i) state the meaning of \"Material\"; and (ii) explain how \"Property\" is relevant to Materials review.",
          figure: acctTable(["Term","Definition"],[["\"Material\"","\"What it's made of.\""],["\"Property\"","\"Observable quality.\""],["\"Hard\"","\"Doesn't bend.\""],["\"Soft\"","\"Easy to bend.\""],["\"Bendy\"","\"Bends without breaking.\""],["\"Float\"","\"Stays on water.\""]],{title:"Materials Review",caption:"Key vocabulary for Materials Review"}),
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
                reasoning: "Apply the meaning of \"Material\" to explain its role in Materials review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Property\" from the table to explain its relevance to Materials review.",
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
