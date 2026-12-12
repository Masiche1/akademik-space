import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "s1-u2-lesson-2-2",
  code: "2-2",
  title: "Animal Bodies",
  goal: "I CAN describe animal body parts and what they do.",
  standards: ["1-LS1-2"],
  vocabulary: [
    { term: "Body part", definition: "Piece of animal body." },
    { term: "Leg", definition: "Used for walking/running." },
    { term: "Wing", definition: "Used for flying." },
    { term: "Fin", definition: "Used for swimming." },
    { term: "Eye", definition: "Used for seeing." },
    { term: "Ear", definition: "Used for hearing." },
    { term: "Nose", definition: "Used for smelling." },
    { term: "Mouth", definition: "Used for eating." },
  ],
  concepts: [
    {
      id: "s1-u2-animal-bodies",
      title: "Animal body parts",
      skill: "Animals have body parts for moving, sensing and eating.",
      lesson: {
        sections: [
          {
            heading: "Body parts have jobs",
            figure: labeledFigure({width:320,height:200,shapes:[{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"},{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:255,y1:60,x2:295,y2:60,stroke:"#2563eb",strokeWidth:3},{t:"path",d:"M295 60 L285 55 M295 60 L285 65",fill:"none",stroke:"#2563eb",strokeWidth:3}],labels:[{text:"head",at:[255,60],target:[224,78]},{text:"body",at:[40,60],target:[120,100]},{text:"legs",at:[40,185],target:[140,170]},{text:"moves!",at:[300,40],target:[285,58]}],caption:"Body parts have jobs"}),
            body: "Animals have body parts with specific jobs: **legs** walk, **wings** fly, **fins** swim, **eyes** see, **ears** hear, **noses** smell, **mouths** eat.",
          },
          {
            heading: "Adapted for life",
            figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Adapted for life"}),
            body: "Body parts help animals survive in their environment — birds have wings to fly, fish have fins to swim.",
          },
        ],
        keyFormulas: [
          {
            name: "Body parts",
            statement:
              "Legs=walk, wings=fly, fins=swim, eyes=see, ears=hear, nose=smell, mouth=eat.",
          },
        ],
        workedExample: {
          figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Worked example — Animal Bodies"}),
          problem: "What body part does a fish use to move?",
          solution: "A fish uses **fins** to swim.",
        },
      },
      questions: [
        {
          id: "s1-u2-animal-bodies-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What do birds use to fly?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "fins",
              },
              {
                id: "b",
                text: "wings",
              },
              {
                id: "c",
                text: "legs",
              },
              {
                id: "d",
                text: "tails",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Birds use wings to fly.",
              },
            ],
            steps: [
              {
                reasoning: "Birds use wings to fly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**wings**",
            commonErrors: ["Picks fins/legs."],
          },
        },
        {
          id: "s1-u2-animal-bodies-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What do fish use to swim?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "wings",
              },
              {
                id: "b",
                text: "fins",
              },
              {
                id: "c",
                text: "legs",
              },
              {
                id: "d",
                text: "arms",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fish use fins to swim.",
              },
            ],
            steps: [
              {
                reasoning: "Fish use fins to swim.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**fins**",
            commonErrors: ["Picks wings."],
          },
        },
        {
          id: "s1-u2-animal-bodies-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose an animal. Name three body parts and what each does.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Body parts",
                statement: "3 parts + jobs.",
              },
            ],
            steps: [
              {
                reasoning: "Names 3 parts + jobs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**e.g., 'Dog: legs run, nose smells, mouth eats.'**",
            commonErrors: ["Fewer than 3 parts.", "No jobs."],
          },
        },
        {
          id: "s1-u2-animal-bodies-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does an eye do?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "hear",
              },
              {
                id: "b",
                text: "see",
              },
              {
                id: "c",
                text: "smell",
              },
              {
                id: "d",
                text: "eat",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Eyes see.",
              },
            ],
            steps: [
              {
                reasoning: "Eyes see.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**see**",
            commonErrors: ["Picks sense organ wrong."],
          },
        },
        {
          id: "s1-u2-animal-bodies-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare how a bird moves vs how a fish moves. What body parts are different and why?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Body parts",
                statement: "Compare bird/fish movement.",
              },
            ],
            steps: [
              {
                reasoning: "Names bird uses wings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Names fish uses fins.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**e.g., 'Bird flies with wings; fish swims with fins — different environments.'**",
            commonErrors: ["Same answer for both.", "No body parts."],
          },
        },
        {
          id: "s1-u2-animal-bodies-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Body part" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Used for walking/running.",
              },
              {
                id: "b",
                text: "Piece of animal body.",
              },
              {
                id: "c",
                text: "Used for flying.",
              },
              {
                id: "d",
                text: "Used for swimming.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Body part" means Piece of animal body.',
              },
            ],
            steps: [
              {
                reasoning: '"Body part" means Piece of animal body.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Body part** = Piece of animal body.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u2-animal-bodies-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Leg" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Used for flying.",
              },
              {
                id: "b",
                text: "Used for swimming.",
              },
              {
                id: "c",
                text: "Used for seeing.",
              },
              {
                id: "d",
                text: "Used for walking/running.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Leg" means Used for walking/running.',
              },
            ],
            steps: [
              {
                reasoning: '"Leg" means Used for walking/running.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Leg** = Used for walking/running.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u2-animal-bodies-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Wing" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Used for swimming.",
              },
              {
                id: "b",
                text: "Used for flying.",
              },
              {
                id: "c",
                text: "Used for seeing.",
              },
              {
                id: "d",
                text: "Used for hearing.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Wing" means Used for flying.',
              },
            ],
            steps: [
              {
                reasoning: '"Wing" means Used for flying.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Wing** = Used for flying.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u2-animal-bodies-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Animal Bodies\". Using the meanings given in the table, (i) state the meaning of \"Body part\"; and (ii) explain how \"Leg\" is relevant to Animal body parts.",
          figure: acctTable(["Term","Definition"],[["\"Body part\"","\"Piece of animal body.\""],["\"Leg\"","\"Used for walking/running.\""],["\"Wing\"","\"Used for flying.\""],["\"Fin\"","\"Used for swimming.\""],["\"Eye\"","\"Used for seeing.\""],["\"Ear\"","\"Used for hearing.\""]],{title:"Animal Bodies",caption:"Key vocabulary for Animal Bodies"}),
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
                reasoning: "Recall the definition of \"Body part\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Body part\" to explain its role in Animal body parts.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Leg\" from the table to explain its relevance to Animal body parts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Body part\" and \"Leg\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
