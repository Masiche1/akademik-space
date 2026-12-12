import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson63: Lesson = {
  id: "s0-u6-lesson-6-3",
  code: "6-3",
  title: "How Animals Move",
  goal: "I CAN describe how different animals move.",
  standards: ["K-PS2-1", "K-LS1-1"],
  vocabulary: [
    { term: "Move", definition: "Change position." },
    { term: "Walk", definition: "Move on legs." },
    { term: "Run", definition: "Move fast on legs." },
    { term: "Fly", definition: "Move through air with wings." },
    { term: "Swim", definition: "Move through water." },
    { term: "Crawl", definition: "Move on belly/close to ground." },
    { term: "Hop", definition: "Jump on two legs." },
    { term: "Slither", definition: "Move like a snake." },
  ],
  concepts: [
    {
      id: "s0-u6-animal-movement",
      title: "How animals move",
      skill:
        "Describe how different animals move: walk, run, fly, swim, crawl, hop, slither.",
      lesson: {
        sections: [
          {
            heading: "Many ways to move",
            figure: labeledFigure({width:320,height:200,shapes:[{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"},{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:255,y1:60,x2:295,y2:60,stroke:"#2563eb",strokeWidth:3},{t:"path",d:"M295 60 L285 55 M295 60 L285 65",fill:"none",stroke:"#2563eb",strokeWidth:3}],labels:[{text:"head",at:[255,60],target:[224,78]},{text:"body",at:[40,60],target:[120,100]},{text:"legs",at:[40,185],target:[140,170]},{text:"moves!",at:[300,40],target:[285,58]}],caption:"Many ways to move"}),
            body: "Animals move in different ways: **walk** and **run** on legs, **fly** with wings, **swim** in water, **crawl** on the ground, **hop** (like rabbits), **slither** (like snakes).",
          },
          {
            heading: "Movement fits the animal",
            figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Movement fits the animal"}),
            body: "Each animal's movement fits its body and home — birds **fly**, fish **swim**, snakes **slither**, rabbits **hop**.",
          },
        ],
        keyFormulas: [
          {
            name: "Movement",
            statement:
              "Walk, run, fly, swim, crawl, hop, slither — fits body + home.",
          },
        ],
        workedExample: {
          figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Worked example — How Animals Move"}),
          problem: "How does a fish move? How does a rabbit move?",
          solution:
            "Fish **swims** (fins in water). Rabbit **hops** (long hind legs).",
        },
      },
      questions: [
        {
          id: "s0-u6-animal-movement-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fish moves by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "flying",
              },
              {
                id: "b",
                text: "swimming",
              },
              {
                id: "c",
                text: "hopping",
              },
              {
                id: "d",
                text: "slithering",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fish swims.",
              },
            ],
            steps: [
              {
                reasoning: "Fish swims.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**swims**",
            commonErrors: ["Picks wrong movement."],
          },
        },
        {
          id: "s0-u6-animal-movement-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A snake moves by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "walking",
              },
              {
                id: "b",
                text: "slithering",
              },
              {
                id: "c",
                text: "flying",
              },
              {
                id: "d",
                text: "hopping",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Snake slithers.",
              },
            ],
            steps: [
              {
                reasoning: "Snake slithers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**slithers**",
            commonErrors: ["Picks wrong movement."],
          },
        },
        {
          id: "s0-u6-animal-movement-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Choose three animals. Describe how each moves and which body part helps.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Movement",
                statement: "3 animals + movement + body part.",
              },
            ],
            steps: [
              {
                reasoning: "Describes 3 movements.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Links to body parts.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Bird flies (wings); fish swims (fins); rabbit hops (legs).'**",
            commonErrors: ["Fewer than 3.", "No body parts."],
          },
        },
        {
          id: "s0-u6-animal-movement-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Crawl' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "fly",
              },
              {
                id: "b",
                text: "move on belly/close to ground",
              },
              {
                id: "c",
                text: "swim",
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
                statement: "Crawl = on ground/belly.",
              },
            ],
            steps: [
              {
                reasoning: "Crawl = on ground/belly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**on ground**",
            commonErrors: ["Confuses with fly."],
          },
        },
        {
          id: "s0-u6-animal-movement-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare how two animals move. How are they different? Why do you think they move that way?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Movement",
                statement: "Two animals + difference + reason.",
              },
            ],
            steps: [
              {
                reasoning: "Compares movements.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gives reason (body/home).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Bird flies (wings); snake slithers (no legs) — body differences.'**",
            commonErrors: ["Cannot compare.", "No reason."],
          },
        },
        {
          id: "s0-u6-animal-movement-q6",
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
                text: "Move through air with wings.",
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
          id: "s0-u6-animal-movement-q7",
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
                text: "Move through air with wings.",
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
          id: "s0-u6-animal-movement-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Run" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move through air with wings.",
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
                text: "Move on belly/close to ground.",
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
          id: "s0-u6-animal-movement-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"How Animals Move\". Using the meanings given in the table, (i) state the meaning of \"Move\"; and (ii) explain how \"Walk\" is relevant to How animals move.",
          figure: acctTable(["Term","Definition"],[["\"Move\"","\"Change position.\""],["\"Walk\"","\"Move on legs.\""],["\"Run\"","\"Move fast on legs.\""],["\"Fly\"","\"Move through air with wings.\""],["\"Swim\"","\"Move through water.\""],["\"Crawl\"","\"Move on belly/close to ground.\""]],{title:"How Animals Move",caption:"Key vocabulary for How Animals Move"}),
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
