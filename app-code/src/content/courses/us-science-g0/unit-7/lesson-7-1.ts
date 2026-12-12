import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson71: Lesson = {
  id: "s0-u7-lesson-7-1",
  code: "7-1",
  title: "What Is a Habitat?",
  goal: "I CAN describe what a habitat is and what it provides.",
  standards: ["K-ESS2-2", "K-LS1-1"],
  vocabulary: [
    {
      term: "Habitat",
      definition: "The place where an animal or plant lives.",
    },
    { term: "Home", definition: "Where a living thing lives." },
    { term: "Provide", definition: "Give what is needed." },
    { term: "Food", definition: "What animals eat there." },
    { term: "Water", definition: "Water in the habitat." },
    { term: "Shelter", definition: "Safe place in habitat." },
    { term: "Space", definition: "Room to live/move." },
    { term: "Environment", definition: "Surroundings of a habitat." },
  ],
  concepts: [
    {
      id: "s0-u7-habitat-intro",
      title: "What is a habitat?",
      skill:
        "Define habitat as the place where a living thing lives and what it provides.",
      lesson: {
        sections: [
          {
            heading: "Habitat = home",
            figure: labeledFigure({width:320,height:215,shapes:[{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8},{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2},{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"tree — food & shelter",at:[160,45],target:[105,70]},{text:"pond — water",at:[310,150],target:[275,158]},{text:"habitat",at:[160,200],target:[150,185]}],caption:"Habitat = home"}),
            body: "A **habitat** is the **place** where an animal or plant **lives** — its home. It **provides** what the living thing **needs**: food, water, shelter and space.",
          },
          {
            heading: "Different habitats",
            figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Different habitats"}),
            body: "Different living things have different **habitats** — fish live in water, birds in trees/nests, animals in forests, deserts, etc.",
          },
        ],
        keyFormulas: [
          {
            name: "Habitat",
            statement:
              "Place where living thing lives; provides food, water, shelter, space.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:215,shapes:[{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8},{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2},{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"tree — food & shelter",at:[160,45],target:[105,70]},{text:"pond — water",at:[310,150],target:[275,158]},{text:"habitat",at:[160,200],target:[150,185]}],caption:"Worked example — What Is a Habitat?"}),
          problem: "What does a forest habitat provide for a squirrel?",
          solution:
            "**Food** (nuts), **water**, **shelter** (trees), and **space** to live.",
        },
      },
      questions: [
        {
          id: "s0-u7-habitat-intro-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'habitat' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a pet",
              },
              {
                id: "b",
                text: "the place where a living thing lives",
              },
              {
                id: "c",
                text: "a food",
              },
              {
                id: "d",
                text: "a toy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Habitat = living place.",
              },
            ],
            steps: [
              {
                reasoning: "Habitat = living place.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**living place**",
            commonErrors: ["Confuses with pet."],
          },
        },
        {
          id: "s0-u7-habitat-intro-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A habitat provides...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only toys",
              },
              {
                id: "b",
                text: "food, water, shelter, space",
              },
              {
                id: "c",
                text: "only water",
              },
              {
                id: "d",
                text: "nothing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Provides needs.",
              },
            ],
            steps: [
              {
                reasoning: "Provides needs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**food, water, shelter, space**",
            commonErrors: ["Picks wrong provision."],
          },
        },
        {
          id: "s0-u7-habitat-intro-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose an animal. Describe its habitat and what the habitat provides.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Habitat",
                statement: "Habitat + provisions.",
              },
            ],
            steps: [
              {
                reasoning: "Describes habitat + provides.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**e.g., 'Pond habitat: water, food (plants/insects), shelter (plants).'**",
            commonErrors: ["Cannot describe.", "No provisions."],
          },
        },
        {
          id: "s0-u7-habitat-intro-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fish's habitat is usually...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a forest",
              },
              {
                id: "b",
                text: "water",
              },
              {
                id: "c",
                text: "a desert",
              },
              {
                id: "d",
                text: "a tree",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fish live in water.",
              },
            ],
            steps: [
              {
                reasoning: "Fish live in water.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**water**",
            commonErrors: ["Picks wrong habitat."],
          },
        },
        {
          id: "s0-u7-habitat-intro-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare two habitats (like forest and desert). How are they different? What different animals live there?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Habitats",
                statement: "Two habitats + differences + animals.",
              },
            ],
            steps: [
              {
                reasoning: "Describes two habitats.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Names differences + animals.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Forest: trees, rain; Desert: sand, dry; different animals.'**",
            commonErrors: ["Cannot compare.", "No animals."],
          },
        },
        {
          id: "s0-u7-habitat-intro-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Habitat" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Where a living thing lives.",
              },
              {
                id: "b",
                text: "The place where an animal or plant lives.",
              },
              {
                id: "c",
                text: "Give what is needed.",
              },
              {
                id: "d",
                text: "What animals eat there.",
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
                  '"Habitat" means The place where an animal or plant lives.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Habitat" means The place where an animal or plant lives.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Habitat** = The place where an animal or plant lives.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitat-intro-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Home" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Give what is needed.",
              },
              {
                id: "b",
                text: "What animals eat there.",
              },
              {
                id: "c",
                text: "Water in the habitat.",
              },
              {
                id: "d",
                text: "Where a living thing lives.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Home" means Where a living thing lives.',
              },
            ],
            steps: [
              {
                reasoning: '"Home" means Where a living thing lives.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Home** = Where a living thing lives.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitat-intro-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Provide" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What animals eat there.",
              },
              {
                id: "b",
                text: "Give what is needed.",
              },
              {
                id: "c",
                text: "Water in the habitat.",
              },
              {
                id: "d",
                text: "Safe place in habitat.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Provide" means Give what is needed.',
              },
            ],
            steps: [
              {
                reasoning: '"Provide" means Give what is needed.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Provide** = Give what is needed.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitat-intro-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"What Is a Habitat?\". Using the meanings given in the table, (i) state the meaning of \"Habitat\"; and (ii) explain how \"Home\" is relevant to What is a habitat?.",
          figure: acctTable(["Term","Definition"],[["\"Habitat\"","\"The place where an animal or plant lives.\""],["\"Home\"","\"Where a living thing lives.\""],["\"Provide\"","\"Give what is needed.\""],["\"Food\"","\"What animals eat there.\""],["\"Water\"","\"Water in the habitat.\""],["\"Shelter\"","\"Safe place in habitat.\""]],{title:"What Is a Habitat?",caption:"Key vocabulary for What Is a Habitat?"}),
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
                reasoning: "Recall the definition of \"Habitat\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Habitat\" to explain its role in What is a habitat?.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Home\" from the table to explain its relevance to What is a habitat?.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Habitat\" and \"Home\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
