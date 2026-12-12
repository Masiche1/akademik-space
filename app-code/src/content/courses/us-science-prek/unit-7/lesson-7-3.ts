import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson73: Lesson = {
  id: "spk-u7-lesson-7-3",
  code: "7-3",
  title: "Keeping Our Bodies Healthy",
  goal: "I CAN describe ways to keep my body healthy.",
  standards: ["ELOF-PK.SCI.BODY.3"],
  vocabulary: [
    { term: "Healthy", definition: "Feeling good and strong." },
    { term: "Exercise", definition: "Move your body to stay strong." },
    { term: "Sleep", definition: "Rest your body at night." },
    { term: "Eat well", definition: "Choose healthy foods." },
    { term: "Clean", definition: "Wash to stay germ-free." },
    { term: "Rest", definition: "Take time to relax." },
    { term: "Grow", definition: "Get bigger and stronger over time." },
  ],
  concepts: [
    {
      id: "spk-u7-healthy-body",
      title: "Keeping our bodies healthy",
      skill: "Describe ways to keep the body healthy.",
      lesson: {
        sections: [
          {
            heading: "Healthy habits",
            figure: labeledFigure({width:230,height:225,shapes:[{t:"circle",cx:120,cy:52,r:28,fill:"url(#g-amber)",opacity:0.5,stroke:"#d97706",strokeWidth:2},{t:"circle",cx:111,cy:48,r:3,fill:"#1f2937"},{t:"circle",cx:129,cy:48,r:3,fill:"#1f2937"},{t:"path",d:"M112 62 Q120 68 128 62",fill:"none",stroke:"#b45309",strokeWidth:2},{t:"rect",x:98,y:84,w:44,h:62,rx:14,fill:"#93c5fd",stroke:"#2563eb",strokeWidth:2},{t:"line",x1:100,y1:96,x2:70,y2:120,stroke:"#93c5fd",strokeWidth:10},{t:"line",x1:140,y1:96,x2:170,y2:120,stroke:"#93c5fd",strokeWidth:10},{t:"line",x1:110,y1:146,x2:104,y2:196,stroke:"#1e3a8a",strokeWidth:9},{t:"line",x1:130,y1:146,x2:136,y2:196,stroke:"#1e3a8a",strokeWidth:9},{t:"line",x1:20,y1:205,x2:220,y2:205,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"head",at:[175,30],target:[135,45]},{text:"body",at:[190,105],target:[142,110]},{text:"arms",at:[30,95],target:[78,108]},{text:"legs",at:[30,170],target:[92,172]}],caption:"Healthy habits"}),
            body: "To stay **healthy**, you need to **exercise** (move your body), get enough **sleep**, **eat well** (healthy foods), stay **clean** (wash hands), and take time to **rest**.",
          },
          {
            heading: "Why it matters",
            figure: acctTable(["Term","Definition"],[["Sleep","Rest your body at night."],["Eat well","Choose healthy foods."],["Clean","Wash to stay germ-free."],["Rest","Take time to relax."]],{title:"Why it matters",caption:"Key terms for Keeping Our Bodies Healthy"}),
            body: "Your body is still **growing**. Healthy habits help you grow strong, fight germs, and have energy to learn and play.",
          },
        ],
        keyFormulas: [
          {
            name: "Healthy body",
            statement:
              "Exercise + sleep + good food + clean + rest = healthy body.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:230,height:225,shapes:[{t:"circle",cx:120,cy:52,r:28,fill:"url(#g-amber)",opacity:0.5,stroke:"#d97706",strokeWidth:2},{t:"circle",cx:111,cy:48,r:3,fill:"#1f2937"},{t:"circle",cx:129,cy:48,r:3,fill:"#1f2937"},{t:"path",d:"M112 62 Q120 68 128 62",fill:"none",stroke:"#b45309",strokeWidth:2},{t:"rect",x:98,y:84,w:44,h:62,rx:14,fill:"#93c5fd",stroke:"#2563eb",strokeWidth:2},{t:"line",x1:100,y1:96,x2:70,y2:120,stroke:"#93c5fd",strokeWidth:10},{t:"line",x1:140,y1:96,x2:170,y2:120,stroke:"#93c5fd",strokeWidth:10},{t:"line",x1:110,y1:146,x2:104,y2:196,stroke:"#1e3a8a",strokeWidth:9},{t:"line",x1:130,y1:146,x2:136,y2:196,stroke:"#1e3a8a",strokeWidth:9},{t:"line",x1:20,y1:205,x2:220,y2:205,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"head",at:[175,30],target:[135,45]},{text:"body",at:[190,105],target:[142,110]},{text:"arms",at:[30,95],target:[78,108]},{text:"legs",at:[30,170],target:[92,172]}],caption:"Worked example — Keeping Our Bodies Healthy"}),
          problem: "Name two ways to keep your body healthy.",
          solution:
            "**Exercise** and **eat healthy food** (or get enough sleep, wash hands).",
        },
      },
      questions: [
        {
          id: "spk-u7-healthy-body-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which helps keep your body healthy?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "staying up late",
              },
              {
                id: "b",
                text: "getting enough sleep",
              },
              {
                id: "c",
                text: "eating only candy",
              },
              {
                id: "d",
                text: "never washing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Sleep helps the body rest and grow.",
              },
            ],
            steps: [
              {
                reasoning: "Sleep helps the body rest and grow.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Enough sleep**",
            commonErrors: ["Picks unhealthy habit."],
          },
        },
        {
          id: "spk-u7-healthy-body-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Exercise' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sitting still",
              },
              {
                id: "b",
                text: "moving your body to stay strong",
              },
              {
                id: "c",
                text: "eating snacks",
              },
              {
                id: "d",
                text: "sleeping all day",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Exercise = moving body to stay strong.",
              },
            ],
            steps: [
              {
                reasoning: "Exercise = moving body to stay strong.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Move body**",
            commonErrors: ["Confuses with rest."],
          },
        },
        {
          id: "spk-u7-healthy-body-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Name three healthy habits. Why does each one help your body?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Healthy habits",
                statement: "Exercise, sleep, food, clean, rest.",
              },
            ],
            steps: [
              {
                reasoning: "Names 3 habits + reasons.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Exercise strengthens muscles, sleep lets body rest, washing hands prevents germs.'**",
            commonErrors: ["Cannot name habits.", "No reasons."],
          },
        },
        {
          id: "spk-u7-healthy-body-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Washing your hands helps because it...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "makes them smell bad",
              },
              {
                id: "b",
                text: "removes germs that can make you sick",
              },
              {
                id: "c",
                text: "is boring",
              },
              {
                id: "d",
                text: "wastes water",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Washing removes germs.",
              },
            ],
            steps: [
              {
                reasoning: "Washing removes germs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Removes germs**",
            commonErrors: ["Thinks washing is pointless."],
          },
        },
        {
          id: "spk-u7-healthy-body-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Make a 'healthy body' plan for one day: what will you eat, when will you exercise, when will you sleep? Explain why each choice is healthy.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Healthy body",
                statement: "Plan day with healthy choices.",
              },
            ],
            steps: [
              {
                reasoning: "Makes a plan.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explains health benefits.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Eat fruit+veg for vitamins, play outside for exercise, sleep 10 hours for growth.'**",
            commonErrors: ["No plan.", "No health reasoning."],
          },
        },
        {
          id: "spk-u7-healthy-body-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Healthy" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move your body to stay strong.",
              },
              {
                id: "b",
                text: "Feeling good and strong.",
              },
              {
                id: "c",
                text: "Rest your body at night.",
              },
              {
                id: "d",
                text: "Choose healthy foods.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Healthy" means Feeling good and strong.',
              },
            ],
            steps: [
              {
                reasoning: '"Healthy" means Feeling good and strong.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Healthy** = Feeling good and strong.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u7-healthy-body-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Exercise" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Rest your body at night.",
              },
              {
                id: "b",
                text: "Choose healthy foods.",
              },
              {
                id: "c",
                text: "Wash to stay germ-free.",
              },
              {
                id: "d",
                text: "Move your body to stay strong.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Exercise" means Move your body to stay strong.',
              },
            ],
            steps: [
              {
                reasoning: '"Exercise" means Move your body to stay strong.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Exercise** = Move your body to stay strong.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u7-healthy-body-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sleep" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Choose healthy foods.",
              },
              {
                id: "b",
                text: "Rest your body at night.",
              },
              {
                id: "c",
                text: "Wash to stay germ-free.",
              },
              {
                id: "d",
                text: "Take time to relax.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sleep" means Rest your body at night.',
              },
            ],
            steps: [
              {
                reasoning: '"Sleep" means Rest your body at night.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sleep** = Rest your body at night.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u7-healthy-body-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Keeping Our Bodies Healthy\". Using the meanings given in the table, (i) state the meaning of \"Healthy\"; and (ii) explain how \"Exercise\" is relevant to Keeping our bodies healthy.",
          figure: acctTable(["Term","Definition"],[["\"Healthy\"","\"Feeling good and strong.\""],["\"Exercise\"","\"Move your body to stay strong.\""],["\"Sleep\"","\"Rest your body at night.\""],["\"Eat well\"","\"Choose healthy foods.\""],["\"Clean\"","\"Wash to stay germ-free.\""],["\"Rest\"","\"Take time to relax.\""]],{title:"Keeping Our Bodies Healthy",caption:"Key vocabulary for Keeping Our Bodies Healthy"}),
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
                reasoning: "Recall the definition of \"Healthy\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Healthy\" to explain its role in Keeping our bodies healthy.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Exercise\" from the table to explain its relevance to Keeping our bodies healthy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Healthy\" and \"Exercise\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
