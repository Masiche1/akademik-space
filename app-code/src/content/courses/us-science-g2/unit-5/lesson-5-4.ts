import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson54: Lesson = {
  id: "sci2-u5-lesson-5-4",
  code: "5-4",
  title: "Animal Habitats",
  goal: "I CAN describe different habitats and how animals adapt.",
  standards: ["NGSS 2-LS4-1"],
  vocabulary: [
    { term: "Habitat", definition: "Where animal lives." },
    { term: "Forest", definition: "Trees and plants." },
    { term: "Ocean", definition: "Water habitat." },
    { term: "Desert", definition: "Dry, hot habitat." },
    { term: "Arctic", definition: "Cold habitat." },
    { term: "Adapt", definition: "Change to survive." },
    { term: "Camouflage", definition: "Blend in." },
    { term: "Fur", definition: "Keeps warm." },
    { term: "Blubber", definition: "Fat for warmth." },
    { term: "Migration", definition: "Move to better habitat." },
  ],
  concepts: [
    {
      id: "sci2-u5-animal-habitats",
      title: "Animal habitats",
      skill: "Describe different habitats and how animals adapt to survive.",
      lesson: {
        sections: [
          {
            heading: "Different habitats",
            figure: labeledFigure({width:320,height:215,shapes:[{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8},{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2},{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"tree — food & shelter",at:[160,45],target:[105,70]},{text:"pond — water",at:[310,150],target:[275,158]},{text:"habitat",at:[160,200],target:[150,185]}],caption:"Different habitats"}),
            body: "Animals live in different **habitats**: **forests**, **oceans**, **deserts**, **arctic** regions. Each habitat has different conditions.",
          },
          {
            heading: "Adaptations",
            figure: acctTable(["Group","Body covering","Examples"],[["Mammals","hair or fur","dog, cat, whale"],["Birds","feathers and beaks","robin, duck, owl"],["Fish","scales and fins","goldfish, shark"],["Reptiles","scaly skin","snake, turtle, lizard"],["Insects","six legs","ant, butterfly, bee"]],{title:"Animal groups",caption:"Adaptations"}),
            body: "Animals **adapt** to their habitat: polar bears have **fur** and **blubber** for cold; camels store water for deserts; fish have **gills** for water.",
          },
        ],
        keyFormulas: [
          {
            name: "Habitat",
            statement: "Conditions -> adaptations = survival.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:215,shapes:[{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8},{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2},{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"tree — food & shelter",at:[160,45],target:[105,70]},{text:"pond — water",at:[310,150],target:[275,158]},{text:"habitat",at:[160,200],target:[150,185]}],caption:"Worked example — Animal Habitats"}),
          problem: "How does a polar bear survive in cold habitats?",
          solution: "It has thick **fur** and **blubber** (fat) to stay warm.",
        },
      },
      questions: [
        {
          id: "sci2-u5-animal-habitats-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'habitat' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a cage",
              },
              {
                id: "b",
                text: "where an animal lives",
              },
              {
                id: "c",
                text: "food",
              },
              {
                id: "d",
                text: "water",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Habitat = where animal lives.",
              },
            ],
            steps: [
              {
                reasoning: "Habitat = where animal lives.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**where it lives**",
            commonErrors: ["Confuses with needs."],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Polar bears survive in cold places because they have...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "feathers",
              },
              {
                id: "b",
                text: "fur and blubber",
              },
              {
                id: "c",
                text: "scales",
              },
              {
                id: "d",
                text: "gills",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fur + blubber = warmth.",
              },
            ],
            steps: [
              {
                reasoning: "Fur + blubber = warmth.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**fur + blubber**",
            commonErrors: ["Picks wrong adaptation."],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe one animal's habitat and one adaptation that helps it survive.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Habitat",
                statement: "Habitat + adaptation.",
              },
            ],
            steps: [
              {
                reasoning: "Describes habitat + adaptation.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Fish: ocean; gills for breathing underwater.'**",
            commonErrors: ["Cannot describe.", "No adaptation."],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Camouflage' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a color",
              },
              {
                id: "b",
                text: "blending in with surroundings",
              },
              {
                id: "c",
                text: "a sound",
              },
              {
                id: "d",
                text: "a size",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Camouflage = blend in.",
              },
            ],
            steps: [
              {
                reasoning: "Camouflage = blend in.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**blend in**",
            commonErrors: ["Confuses with color."],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare two animals in different habitats. How do their adaptations differ?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Habitat",
                statement: "Two habitats + adaptations.",
              },
            ],
            steps: [
              {
                reasoning: "Describes first animal.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Describes second animal.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Fish: fins for swimming. Camel: humps for water storage.'**",
            commonErrors: ["Cannot compare.", "Same habitat."],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Habitat" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Trees and plants.",
              },
              {
                id: "b",
                text: "Where animal lives.",
              },
              {
                id: "c",
                text: "Water habitat.",
              },
              {
                id: "d",
                text: "Dry, hot habitat.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Habitat" means Where animal lives.',
              },
            ],
            steps: [
              {
                reasoning: '"Habitat" means Where animal lives.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Habitat** = Where animal lives.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Forest" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Water habitat.",
              },
              {
                id: "b",
                text: "Dry, hot habitat.",
              },
              {
                id: "c",
                text: "Cold habitat.",
              },
              {
                id: "d",
                text: "Trees and plants.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Forest" means Trees and plants.',
              },
            ],
            steps: [
              {
                reasoning: '"Forest" means Trees and plants.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Forest** = Trees and plants.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Ocean" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Dry, hot habitat.",
              },
              {
                id: "b",
                text: "Water habitat.",
              },
              {
                id: "c",
                text: "Cold habitat.",
              },
              {
                id: "d",
                text: "Change to survive.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Ocean" means Water habitat.',
              },
            ],
            steps: [
              {
                reasoning: '"Ocean" means Water habitat.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Ocean** = Water habitat.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u5-animal-habitats-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Animal Habitats\". Using the meanings given in the table, (i) state the meaning of \"Habitat\"; and (ii) explain how \"Forest\" is relevant to Animal habitats.",
          figure: acctTable(["Term","Definition"],[["\"Habitat\"","\"Where animal lives.\""],["\"Forest\"","\"Trees and plants.\""],["\"Ocean\"","\"Water habitat.\""],["\"Desert\"","\"Dry, hot habitat.\""],["\"Arctic\"","\"Cold habitat.\""],["\"Adapt\"","\"Change to survive.\""]],{title:"Animal Habitats",caption:"Key vocabulary for Animal Habitats"}),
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
                reasoning: "Apply the meaning of \"Habitat\" to explain its role in Animal habitats.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Forest\" from the table to explain its relevance to Animal habitats.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Habitat\" and \"Forest\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
