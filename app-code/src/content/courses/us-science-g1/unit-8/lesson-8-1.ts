import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  cycleFigure,
  labeledFigure,
  solarSystemFigure,
} from "../figures.ts";

export const lesson81: Lesson = {
  id: "s1-u8-lesson-8-1",
  code: "8-1",
  title: "Plants and Animals Review",
  goal: "I CAN review plant and animal needs, parts, growth and habitats.",
  standards: ["1-LS1-1", "1-LS1-2"],
  vocabulary: [
    { term: "Plant", definition: "Makes food from sun." },
    { term: "Animal", definition: "Moves and eats." },
    { term: "Need", definition: "Required for life." },
    { term: "Sunlight", definition: "Plant food." },
    { term: "Water", definition: "Needed by all." },
    { term: "Root", definition: "Takes water." },
    { term: "Habitat", definition: "Where lives." },
    { term: "Life cycle", definition: "Seed->plant->flower->seed." },
  ],
  concepts: [
    {
      id: "s1-u8-review-plants-animals",
      title: "Plants and animals review",
      skill: "Combine plant and animal needs, parts, growth and habitats.",
      lesson: {
        sections: [
          {
            heading: "All life science",
            figure: cycleFigure([{title:"seed",detail:"rests in the soil"},{title:"sprout",detail:"root and shoot appear"},{title:"seedling",detail:"grows leaves"},{title:"adult plant",detail:"makes seeds"}],{caption:"All life science"}),
            body: "**Plants** need sunlight/water/air/soil and grow through life cycles. **Animals** need food/water/air/shelter and live in habitats.",
          },
          {
            heading: "Put it together",
            figure: labeledFigure({width:320,height:215,shapes:[{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8},{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2},{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"tree — food & shelter",at:[160,45],target:[105,70]},{text:"pond — water",at:[310,150],target:[275,158]},{text:"habitat",at:[160,200],target:[150,185]}],caption:"Put it together"}),
            body: "Describe plants and animals fully: needs, parts, growth, habitats.",
          },
        ],
        keyFormulas: [
          {
            name: "Life science",
            statement:
              "Plant needs+parts+cycle + animal needs+parts+habitat = life science.",
          },
        ],
        workedExample: {
          figure: solarSystemFigure({caption:"Worked example — Plants and Animals Review"}),
          problem: "Compare plants and animals: needs, parts, growth.",
          solution:
            "Plants: sun/water/air/soil, roots/leaves, seed->plant->flower. Animals: food/water/air/shelter, body parts, live in habitats.",
        },
      },
      questions: [
        {
          id: "s1-u8-review-plants-animals-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Life science includes...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only plants",
              },
              {
                id: "b",
                text: "plant needs/parts/cycle + animal needs/parts/habitat",
              },
              {
                id: "c",
                text: "only animals",
              },
              {
                id: "d",
                text: "only habitats",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All life science topics.",
              },
            ],
            steps: [
              {
                reasoning: "All life science topics.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all topics**",
            commonErrors: ["Lists one topic."],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Compare a plant and an animal: what each needs, their parts, and how they grow/live.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["skill", "Life science", "Plant vs animal comparison."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["skill", "Life science", "Plant vs animal comparison."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Compares all aspects.",
                marks: 1,
                markCode: "A",
              },
            ],
            commonErrors: [
              "**e.g., 'Plant needs sun, has roots; animal needs food, has legs; both grow.'**",
            ],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Plants and animals both need...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only food",
              },
              {
                id: "b",
                text: "water and air",
              },
              {
                id: "c",
                text: "only sunlight",
              },
              {
                id: "d",
                text: "only soil",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Both need water + air.",
              },
            ],
            steps: [
              {
                reasoning: "Both need water + air.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**water + air**",
            commonErrors: ["Picks one need."],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Plant" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Moves and eats.",
              },
              {
                id: "b",
                text: "Makes food from sun.",
              },
              {
                id: "c",
                text: "Required for life.",
              },
              {
                id: "d",
                text: "Plant food.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Plant" means Makes food from sun.',
              },
            ],
            steps: [
              {
                reasoning: '"Plant" means Makes food from sun.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Plant** = Makes food from sun.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Animal" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Required for life.",
              },
              {
                id: "b",
                text: "Plant food.",
              },
              {
                id: "c",
                text: "Needed by all.",
              },
              {
                id: "d",
                text: "Moves and eats.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Animal" means Moves and eats.',
              },
            ],
            steps: [
              {
                reasoning: '"Animal" means Moves and eats.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Animal** = Moves and eats.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Need" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Plant food.",
              },
              {
                id: "b",
                text: "Required for life.",
              },
              {
                id: "c",
                text: "Needed by all.",
              },
              {
                id: "d",
                text: "Takes water.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Need" means Required for life.',
              },
            ],
            steps: [
              {
                reasoning: '"Need" means Required for life.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Need** = Required for life.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sunlight" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Needed by all.",
              },
              {
                id: "b",
                text: "Takes water.",
              },
              {
                id: "c",
                text: "Where lives.",
              },
              {
                id: "d",
                text: "Plant food.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sunlight" means Plant food.',
              },
            ],
            steps: [
              {
                reasoning: '"Sunlight" means Plant food.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sunlight** = Plant food.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Water" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Takes water.",
              },
              {
                id: "b",
                text: "Needed by all.",
              },
              {
                id: "c",
                text: "Where lives.",
              },
              {
                id: "d",
                text: "Seed->plant->flower->seed.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Water" means Needed by all.',
              },
            ],
            steps: [
              {
                reasoning: '"Water" means Needed by all.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Water** = Needed by all.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-plants-animals-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Plants and Animals Review\". Using the meanings given in the table, (i) state the meaning of \"Plant\"; and (ii) explain how \"Animal\" is relevant to Plants and animals review.",
          figure: acctTable(["Term","Definition"],[["\"Plant\"","\"Makes food from sun.\""],["\"Animal\"","\"Moves and eats.\""],["\"Need\"","\"Required for life.\""],["\"Sunlight\"","\"Plant food.\""],["\"Water\"","\"Needed by all.\""],["\"Root\"","\"Takes water.\""]],{title:"Plants and Animals Review",caption:"Key vocabulary for Plants and Animals Review"}),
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
                reasoning: "Recall the definition of \"Plant\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Plant\" to explain its role in Plants and animals review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Animal\" from the table to explain its relevance to Plants and animals review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Plant\" and \"Animal\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
