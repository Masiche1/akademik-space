import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson62: Lesson = {
  id: "s0-u6-lesson-6-2",
  code: "6-2",
  title: "Animal Body Parts",
  goal: "I CAN identify body parts and what they do.",
  standards: ["K-LS1-1"],
  vocabulary: [
    { term: "Body part", definition: "A part of an animal's body." },
    { term: "Leg", definition: "Used for walking/moving." },
    { term: "Wing", definition: "Used for flying." },
    { term: "Eye", definition: "Used for seeing." },
    { term: "Ear", definition: "Used for hearing." },
    { term: "Nose", definition: "Used for smelling/breathing." },
    { term: "Mouth", definition: "Used for eating." },
    { term: "Tail", definition: "Used for balance/movement." },
  ],
  concepts: [
    {
      id: "s0-u6-animal-body",
      title: "Animal body parts",
      skill: "Identify animal body parts and their functions.",
      lesson: {
        sections: [
          {
            heading: "Body parts have jobs",
            figure: labeledFigure({width:320,height:200,shapes:[{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"},{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:255,y1:60,x2:295,y2:60,stroke:"#2563eb",strokeWidth:3},{t:"path",d:"M295 60 L285 55 M295 60 L285 65",fill:"none",stroke:"#2563eb",strokeWidth:3}],labels:[{text:"head",at:[255,60],target:[224,78]},{text:"body",at:[40,60],target:[120,100]},{text:"legs",at:[40,185],target:[140,170]},{text:"moves!",at:[300,40],target:[285,58]}],caption:"Body parts have jobs"}),
            body: "Animals have **body parts** that do different **jobs**: **legs** for walking, **wings** for flying, **eyes** for seeing, **ears** for hearing, **nose** for smelling, **mouth** for eating.",
          },
          {
            heading: "Parts fit the animal",
            figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Parts fit the animal"}),
            body: "Each animal's parts fit its life — birds have **wings** to fly, fish have **fins** to swim, snakes have no legs.",
          },
        ],
        keyFormulas: [
          {
            name: "Body parts",
            statement:
              "Legs (walk), Wings (fly), Eyes (see), Ears (hear), Nose (smell), Mouth (eat).",
          },
        ],
        workedExample: {
          figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Worked example — Animal Body Parts"}),
          problem:
            "What body part does a bird use to fly? What does a fish use to swim?",
          solution: "Bird uses **wings** to fly. Fish uses **fins** to swim.",
        },
      },
      questions: [
        {
          id: "s0-u6-animal-body-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A bird uses its... to fly.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "legs",
              },
              {
                id: "b",
                text: "wings",
              },
              {
                id: "c",
                text: "tail only",
              },
              {
                id: "d",
                text: "ears",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Wings = fly.",
              },
            ],
            steps: [
              {
                reasoning: "Wings = fly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**wings**",
            commonErrors: ["Picks wrong part."],
          },
        },
        {
          id: "s0-u6-animal-body-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "An animal's 'eyes' are used for...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "hearing",
              },
              {
                id: "b",
                text: "seeing",
              },
              {
                id: "c",
                text: "smelling",
              },
              {
                id: "d",
                text: "eating",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Eyes = seeing.",
              },
            ],
            steps: [
              {
                reasoning: "Eyes = seeing.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**seeing**",
            commonErrors: ["Confuses with ears."],
          },
        },
        {
          id: "s0-u6-animal-body-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose an animal. Name two body parts and describe what each does.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Body parts",
                statement: "2 parts + functions.",
              },
            ],
            steps: [
              {
                reasoning: "Names 2 parts + functions.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**e.g., 'Dog: legs walk, tail wags.'**",
            commonErrors: ["Cannot identify.", "No functions."],
          },
        },
        {
          id: "s0-u6-animal-body-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'wing' is used for...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "walking",
              },
              {
                id: "b",
                text: "flying",
              },
              {
                id: "c",
                text: "smelling",
              },
              {
                id: "d",
                text: "hearing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Wings = fly.",
              },
            ],
            steps: [
              {
                reasoning: "Wings = fly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**flying**",
            commonErrors: ["Confuses with leg."],
          },
        },
        {
          id: "s0-u6-animal-body-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare two animals (like a bird and a fish). How are their body parts different? Why?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Body parts",
                statement: "Two animals + part differences + why.",
              },
            ],
            steps: [
              {
                reasoning: "Names part differences.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains why (environment).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Bird has wings to fly; fish has fins to swim — different environments.'**",
            commonErrors: ["Cannot compare.", "No reason."],
          },
        },
        {
          id: "s0-u6-animal-body-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Body part" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Used for walking/moving.",
              },
              {
                id: "b",
                text: "A part of an animal's body.",
              },
              {
                id: "c",
                text: "Used for flying.",
              },
              {
                id: "d",
                text: "Used for seeing.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Body part" means A part of an animal\'s body.',
              },
            ],
            steps: [
              {
                reasoning: '"Body part" means A part of an animal\'s body.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Body part** = A part of an animal's body.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u6-animal-body-q7",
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
                text: "Used for seeing.",
              },
              {
                id: "c",
                text: "Used for hearing.",
              },
              {
                id: "d",
                text: "Used for walking/moving.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Leg" means Used for walking/moving.',
              },
            ],
            steps: [
              {
                reasoning: '"Leg" means Used for walking/moving.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Leg** = Used for walking/moving.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u6-animal-body-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Wing" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Used for seeing.",
              },
              {
                id: "b",
                text: "Used for flying.",
              },
              {
                id: "c",
                text: "Used for hearing.",
              },
              {
                id: "d",
                text: "Used for smelling/breathing.",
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
          id: "s0-u6-animal-body-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Animal Body Parts\". Using the meanings given in the table, (i) state the meaning of \"Body part\"; and (ii) explain how \"Leg\" is relevant to Animal body parts.",
          figure: acctTable(["Term","Definition"],[["\"Body part\"","\"A part of an animal's body.\""],["\"Leg\"","\"Used for walking/moving.\""],["\"Wing\"","\"Used for flying.\""],["\"Eye\"","\"Used for seeing.\""],["\"Ear\"","\"Used for hearing.\""],["\"Nose\"","\"Used for smelling/breathing.\""]],{title:"Animal Body Parts",caption:"Key vocabulary for Animal Body Parts"}),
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
