import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  seasonsFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "spk-u2-lesson-2-3",
  code: "2-3",
  title: "Weather and Animals",
  goal: "I CAN describe how weather affects animals.",
  standards: ["ELOF-PK.SCI.WEATHER.2"],
  vocabulary: [
    { term: "Affect", definition: "To influence or change something." },
    { term: "Adapt", definition: "Change to fit a situation." },
    {
      term: "Migrate",
      definition: "Move to a different place for the season.",
    },
    { term: "Hibernate", definition: "Sleep through winter." },
    { term: "Shelter", definition: "A safe place to stay." },
    { term: "Season", definition: "Part of the year." },
  ],
  concepts: [
    {
      id: "spk-u2-weather-animals",
      title: "Weather and animals",
      skill: "Describe how weather and seasons affect animals.",
      lesson: {
        sections: [
          {
            heading: "Animals and weather",
            figure: seasonsFigure({caption:"Animals and weather"}),
            body: "Weather **affects** animals: birds **migrate** south for winter, bears **hibernate** (sleep), some animals grow thick fur for cold, others shed it for summer.",
          },
          {
            heading: "Adaptations",
            figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Adaptations"}),
            body: "Animals **adapt** — they change to fit their environment. A polar bear's white fur helps it blend into snow. A camel stores water for deserts.",
          },
        ],
        keyFormulas: [
          {
            name: "Adapt",
            statement:
              "Animals change to fit weather: migrate, hibernate, grow fur, shed fur.",
          },
        ],
        workedExample: {
          figure: seasonsFigure({caption:"Worked example — Weather and Animals"}),
          problem: "Why do some birds fly south in fall?",
          solution:
            "They **migrate** south to find food and warmer weather for **winter**.",
        },
      },
      questions: [
        {
          id: "spk-u2-weather-animals-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Migrate' means animals...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sleep all winter",
              },
              {
                id: "b",
                text: "move to a different place for the season",
              },
              {
                id: "c",
                text: "grow bigger",
              },
              {
                id: "d",
                text: "change color",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Migrate = move to a different place seasonally.",
              },
            ],
            steps: [
              {
                reasoning: "Migrate = move to a different place seasonally.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Move seasonally**",
            commonErrors: ["Confuses migrate with hibernate."],
          },
        },
        {
          id: "spk-u2-weather-animals-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Bears that sleep through winter are said to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "migrate",
              },
              {
                id: "b",
                text: "hibernate",
              },
              {
                id: "c",
                text: "adapt",
              },
              {
                id: "d",
                text: "shed",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Hibernate = sleep through winter.",
              },
            ],
            steps: [
              {
                reasoning: "Hibernate = sleep through winter.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hibernate**",
            commonErrors: ["Confuses with migrate."],
          },
        },
        {
          id: "spk-u2-weather-animals-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Name an animal and describe how it adapts to cold or hot weather.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Adapt",
                statement: "How animal fits weather.",
              },
            ],
            steps: [
              {
                reasoning: "Names animal + adaptation.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Polar bear has thick white fur for cold snow.'**",
            commonErrors: [
              "Cannot name adaptation.",
              "Wrong animal-weather match.",
            ],
          },
        },
        {
          id: "spk-u2-weather-animals-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Adapt' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "stay exactly the same",
              },
              {
                id: "b",
                text: "change to fit a situation",
              },
              {
                id: "c",
                text: "disappear",
              },
              {
                id: "d",
                text: "become a plant",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Adapt = change to fit environment.",
              },
            ],
            steps: [
              {
                reasoning: "Adapt = change to fit environment.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Change to fit**",
            commonErrors: ["Thinks adapt means stay same."],
          },
        },
        {
          id: "spk-u2-weather-animals-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Pick two animals. How does each adapt to its weather — fur, migration, hibernation, or other? Explain.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Adaptations",
                statement: "Name adaptation + explain.",
              },
            ],
            steps: [
              {
                reasoning: "Names 2 animals with adaptations.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explains how each fits weather.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Penguin has feathers+fat for cold; camel stores water for desert heat.'**",
            commonErrors: ["Cannot name adaptations.", "No explanation."],
          },
        },
        {
          id: "spk-u2-weather-animals-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Affect" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Change to fit a situation.",
              },
              {
                id: "b",
                text: "To influence or change something.",
              },
              {
                id: "c",
                text: "Move to a different place for the season.",
              },
              {
                id: "d",
                text: "Sleep through winter.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Affect" means To influence or change something.',
              },
            ],
            steps: [
              {
                reasoning: '"Affect" means To influence or change something.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Affect** = To influence or change something.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u2-weather-animals-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Adapt" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move to a different place for the season.",
              },
              {
                id: "b",
                text: "Sleep through winter.",
              },
              {
                id: "c",
                text: "A safe place to stay.",
              },
              {
                id: "d",
                text: "Change to fit a situation.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Adapt" means Change to fit a situation.',
              },
            ],
            steps: [
              {
                reasoning: '"Adapt" means Change to fit a situation.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Adapt** = Change to fit a situation.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u2-weather-animals-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Migrate" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Sleep through winter.",
              },
              {
                id: "b",
                text: "Move to a different place for the season.",
              },
              {
                id: "c",
                text: "A safe place to stay.",
              },
              {
                id: "d",
                text: "Part of the year.",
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
                  '"Migrate" means Move to a different place for the season.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Migrate" means Move to a different place for the season.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Migrate** = Move to a different place for the season.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u2-weather-animals-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Weather and Animals\". Using the meanings given in the table, (i) state the meaning of \"Affect\"; and (ii) explain how \"Adapt\" is relevant to Weather and animals.",
          figure: acctTable(["Term","Definition"],[["\"Affect\"","\"To influence or change something.\""],["\"Adapt\"","\"Change to fit a situation.\""],["\"Migrate\"","\"Move to a different place for the season.\""],["\"Hibernate\"","\"Sleep through winter.\""],["\"Shelter\"","\"A safe place to stay.\""],["\"Season\"","\"Part of the year.\""]],{title:"Weather and Animals",caption:"Key vocabulary for Weather and Animals"}),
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
                reasoning: "Recall the definition of \"Affect\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Affect\" to explain its role in Weather and animals.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Adapt\" from the table to explain its relevance to Weather and animals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Affect\" and \"Adapt\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
