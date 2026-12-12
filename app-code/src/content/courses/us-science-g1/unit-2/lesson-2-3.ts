import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "s1-u2-lesson-2-3",
  code: "2-3",
  title: "How Animals Move",
  goal: "I CAN describe how different animals move.",
  standards: ["1-LS1-2"],
  vocabulary: [
    { term: "Move", definition: "Change position." },
    { term: "Walk", definition: "Move on legs." },
    { term: "Run", definition: "Move fast on legs." },
    { term: "Fly", definition: "Move through air." },
    { term: "Swim", definition: "Move through water." },
    { term: "Crawl", definition: "Move on belly." },
    { term: "Hop", definition: "Jump with back legs." },
    { term: "Slither", definition: "Move without legs." },
  ],
  concepts: [
    {
      id: "s1-u2-animal-movement",
      title: "How animals move",
      skill:
        "Animals move in different ways: walk, run, fly, swim, crawl, hop, slither.",
      lesson: {
        sections: [
          {
            heading: "Many ways to move",
            figure: labeledFigure({width:320,height:200,shapes:[{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"},{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:255,y1:60,x2:295,y2:60,stroke:"#2563eb",strokeWidth:3},{t:"path",d:"M295 60 L285 55 M295 60 L285 65",fill:"none",stroke:"#2563eb",strokeWidth:3}],labels:[{text:"head",at:[255,60],target:[224,78]},{text:"body",at:[40,60],target:[120,100]},{text:"legs",at:[40,185],target:[140,170]},{text:"moves!",at:[300,40],target:[285,58]}],caption:"Many ways to move"}),
            body: "Animals **move** in different ways. Some **walk** or **run** on legs; some **fly** with wings; some **swim** with fins; some **crawl**, **hop** or **slither**.",
          },
          {
            heading: "Movement fits environment",
            figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Movement fits environment"}),
            body: "How an animal moves fits where it lives — fish **swim** because they live in water; birds **fly** because they live in the air/trees.",
          },
        ],
        keyFormulas: [
          {
            name: "Movement",
            statement:
              "Walk/run/fly/swim/crawl/hop/slither = ways animals move.",
          },
        ],
        workedExample: {
          figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Worked example — How Animals Move"}),
          problem: "How does a snake move? A bird? A fish?",
          solution: "Snake **slithers**, bird **flies**, fish **swims**.",
        },
      },
      questions: [
        {
          id: "s1-u2-animal-movement-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How does a fish move?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "fly",
              },
              {
                id: "b",
                text: "swim",
              },
              {
                id: "c",
                text: "hop",
              },
              {
                id: "d",
                text: "slither",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fish swim.",
              },
            ],
            steps: [
              {
                reasoning: "Fish swim.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**swim**",
            commonErrors: ["Picks fly/hop."],
          },
        },
        {
          id: "s1-u2-animal-movement-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "How does a snake move?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "walk",
              },
              {
                id: "b",
                text: "slither",
              },
              {
                id: "c",
                text: "fly",
              },
              {
                id: "d",
                text: "hop",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Snakes slither.",
              },
            ],
            steps: [
              {
                reasoning: "Snakes slither.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**slither**",
            commonErrors: ["Picks walk/fly."],
          },
        },
        {
          id: "s1-u2-animal-movement-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose three animals. Describe how each one moves.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Movement",
                statement: "3 animals + movement.",
              },
            ],
            steps: [
              {
                reasoning: "Describes 3 movements correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**e.g., 'Bird flies, fish swims, dog walks.'**",
            commonErrors: ["Fewer than 3.", "Wrong movements."],
          },
        },
        {
          id: "s1-u2-animal-movement-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How does a frog move?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "fly",
              },
              {
                id: "b",
                text: "hop",
              },
              {
                id: "c",
                text: "swim only",
              },
              {
                id: "d",
                text: "slither",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Frogs hop.",
              },
            ],
            steps: [
              {
                reasoning: "Frogs hop.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**hop**",
            commonErrors: ["Picks fly/slither."],
          },
        },
        {
          id: "s1-u2-animal-movement-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare how a land animal moves vs a water animal. How does movement fit their environment?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Movement",
                statement: "Compare land/water movement.",
              },
            ],
            steps: [
              {
                reasoning: "Describes land animal movement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Describes water animal movement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**e.g., 'Dog walks on land; fish swims in water — movement fits home.'**",
            commonErrors: ["Same answer for both.", "No environment link."],
          },
        },
        {
          id: "s1-u2-animal-movement-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Move" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move on legs.",
              },
              {
                id: "b",
                text: "Change position.",
              },
              {
                id: "c",
                text: "Move fast on legs.",
              },
              {
                id: "d",
                text: "Move through air.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Move" means Change position.',
              },
            ],
            steps: [
              {
                reasoning: '"Move" means Change position.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Move** = Change position.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u2-animal-movement-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Walk" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move fast on legs.",
              },
              {
                id: "b",
                text: "Move through air.",
              },
              {
                id: "c",
                text: "Move through water.",
              },
              {
                id: "d",
                text: "Move on legs.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Walk" means Move on legs.',
              },
            ],
            steps: [
              {
                reasoning: '"Walk" means Move on legs.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Walk** = Move on legs.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u2-animal-movement-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Run" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move through air.",
              },
              {
                id: "b",
                text: "Move fast on legs.",
              },
              {
                id: "c",
                text: "Move through water.",
              },
              {
                id: "d",
                text: "Move on belly.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Run" means Move fast on legs.',
              },
            ],
            steps: [
              {
                reasoning: '"Run" means Move fast on legs.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Run** = Move fast on legs.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u2-animal-movement-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"How Animals Move\". Using the meanings given in the table, (i) state the meaning of \"Move\"; and (ii) explain how \"Walk\" is relevant to How animals move.",
          figure: acctTable(["Term","Definition"],[["\"Move\"","\"Change position.\""],["\"Walk\"","\"Move on legs.\""],["\"Run\"","\"Move fast on legs.\""],["\"Fly\"","\"Move through air.\""],["\"Swim\"","\"Move through water.\""],["\"Crawl\"","\"Move on belly.\""]],{title:"How Animals Move",caption:"Key vocabulary for How Animals Move"}),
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
                reasoning: "Recall the definition of \"Move\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Move\" to explain its role in How animals move.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Walk\" from the table to explain its relevance to How animals move.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Move\" and \"Walk\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
