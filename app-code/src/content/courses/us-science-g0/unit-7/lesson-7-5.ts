import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  seasonsFigure,
} from "../figures.ts";

export const lesson75: Lesson = {
  id: "s0-u7-lesson-7-5",
  code: "7-5",
  title: "Habitats Review",
  goal: "I CAN describe habitats, match animals and care for them.",
  standards: ["K-ESS2-2", "K-LS1-1"],
  vocabulary: [
    { term: "Habitat", definition: "Living place." },
    { term: "Provide", definition: "Give needs." },
    { term: "Match", definition: "Fit together." },
    { term: "Need", definition: "What animal requires." },
    { term: "Adapt", definition: "Fit conditions." },
    { term: "Change", definition: "Different happens." },
    { term: "Care", definition: "Protect habitat." },
    { term: "Survive", definition: "Stay alive." },
  ],
  concepts: [
    {
      id: "s0-u7-habitats-review",
      title: "Habitats review",
      skill: "Combine habitat definition, matching, changes and care.",
      lesson: {
        sections: [
          {
            heading: "All about habitats",
            figure: labeledFigure({width:320,height:215,shapes:[{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8},{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2},{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"tree — food & shelter",at:[160,45],target:[105,70]},{text:"pond — water",at:[310,150],target:[275,158]},{text:"habitat",at:[160,200],target:[150,185]}],caption:"All about habitats"}),
            body: "A **habitat** is where a living thing lives and gets its **needs**. Animals **match** habitats to their needs, habitats **change**, and we can **care** for habitats to help living things **survive**.",
          },
          {
            heading: "Put it together",
            figure: labeledFigure({width:320,height:215,shapes:[{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8},{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2},{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2},{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2},{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}],labels:[{text:"tree — food & shelter",at:[160,45],target:[105,70]},{text:"pond — water",at:[310,150],target:[275,158]},{text:"habitat",at:[160,200],target:[150,185]}],caption:"Put it together"}),
            body: "Describe habitats, match animals, describe changes, and explain how to care for habitats.",
          },
        ],
        keyFormulas: [
          {
            name: "Habitats",
            statement:
              "Define + match + changes + care = understanding habitats.",
          },
        ],
        workedExample: {
          figure: seasonsFigure({caption:"Worked example — Habitats Review"}),
          problem:
            "Describe a habitat fully: what it is, what it provides, how animals fit, how it can change, and how to care for it.",
          solution:
            "Habitat=place; provides needs; animals adapted; changes with seasons; care=keep clean/protect.",
        },
      },
      questions: [
        {
          id: "s0-u7-habitats-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Habitat skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only naming",
              },
              {
                id: "b",
                text: "define, match, changes, care",
              },
              {
                id: "c",
                text: "only animals",
              },
              {
                id: "d",
                text: "only plants",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All habitat skills.",
              },
            ],
            steps: [
              {
                reasoning: "All habitat skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all habitat skills**",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "s0-u7-habitats-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Choose a habitat. Describe: what it provides, one animal that lives there, how that habitat can change, and one way to care for it.",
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
                    "All habitats",
                    "Provides + animal + change + care.",
                  ],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  [
                    "skill",
                    "All habitats",
                    "Provides + animal + change + care.",
                  ],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Describes all aspects.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., 'Forest: trees/food; squirrel; fires change it; protect from litter.'**",
            ],
          },
        },
        {
          id: "s0-u7-habitats-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A habitat is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a food",
              },
              {
                id: "b",
                text: "the place where a living thing lives",
              },
              {
                id: "c",
                text: "a toy",
              },
              {
                id: "d",
                text: "a pet only",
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
            commonErrors: ["Confuses with food."],
          },
        },
        {
          id: "s0-u7-habitats-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Habitat" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Give needs.",
              },
              {
                id: "b",
                text: "Living place.",
              },
              {
                id: "c",
                text: "Fit together.",
              },
              {
                id: "d",
                text: "What animal requires.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Habitat" means Living place.',
              },
            ],
            steps: [
              {
                reasoning: '"Habitat" means Living place.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Habitat** = Living place.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitats-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Provide" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Fit together.",
              },
              {
                id: "b",
                text: "What animal requires.",
              },
              {
                id: "c",
                text: "Fit conditions.",
              },
              {
                id: "d",
                text: "Give needs.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Provide" means Give needs.',
              },
            ],
            steps: [
              {
                reasoning: '"Provide" means Give needs.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Provide** = Give needs.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitats-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Match" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What animal requires.",
              },
              {
                id: "b",
                text: "Fit together.",
              },
              {
                id: "c",
                text: "Fit conditions.",
              },
              {
                id: "d",
                text: "Different happens.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Match" means Fit together.',
              },
            ],
            steps: [
              {
                reasoning: '"Match" means Fit together.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Match** = Fit together.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitats-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Need" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Fit conditions.",
              },
              {
                id: "b",
                text: "Different happens.",
              },
              {
                id: "c",
                text: "Protect habitat.",
              },
              {
                id: "d",
                text: "What animal requires.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Need" means What animal requires.',
              },
            ],
            steps: [
              {
                reasoning: '"Need" means What animal requires.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Need** = What animal requires.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitats-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Adapt" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Different happens.",
              },
              {
                id: "b",
                text: "Fit conditions.",
              },
              {
                id: "c",
                text: "Protect habitat.",
              },
              {
                id: "d",
                text: "Stay alive.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Adapt" means Fit conditions.',
              },
            ],
            steps: [
              {
                reasoning: '"Adapt" means Fit conditions.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Adapt** = Fit conditions.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u7-habitats-review-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Habitats Review\". Using the meanings given in the table, (i) state the meaning of \"Habitat\"; and (ii) explain how \"Provide\" is relevant to Habitats review.",
          figure: acctTable(["Term","Definition"],[["\"Habitat\"","\"Living place.\""],["\"Provide\"","\"Give needs.\""],["\"Match\"","\"Fit together.\""],["\"Need\"","\"What animal requires.\""],["\"Adapt\"","\"Fit conditions.\""],["\"Change\"","\"Different happens.\""]],{title:"Habitats Review",caption:"Key vocabulary for Habitats Review"}),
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
                reasoning: "Apply the meaning of \"Habitat\" to explain its role in Habitats review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Provide\" from the table to explain its relevance to Habitats review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Habitat\" and \"Provide\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
