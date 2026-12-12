import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  solarSystemFigure,
} from "../figures.ts";

export const lesson24: Lesson = {
  id: "s0-u2-lesson-2-4",
  code: "2-4",
  title: "Weather and the Sky",
  goal: "I CAN connect weather with what we see in the sky.",
  standards: ["K-ESS2-1", "K-ESS1-1"],
  vocabulary: [
    { term: "Weather", definition: "Sky and air conditions." },
    { term: "Cloud", definition: "White or gray mass in sky." },
    { term: "Sun", definition: "Gives light and warmth." },
    { term: "Rain", definition: "Water falling from clouds." },
    { term: "Wind", definition: "Moving air." },
    { term: "Snow", definition: "Frozen rain." },
    { term: "Sky", definition: "Space above us." },
    { term: "Observe", definition: "Watch carefully." },
  ],
  concepts: [
    {
      id: "s0-u2-weather-sky",
      title: "Weather and the sky",
      skill: "Connect weather conditions with what we see in the sky.",
      lesson: {
        sections: [
          {
            heading: "Sky tells weather",
            figure: solarSystemFigure({caption:"Sky tells weather"}),
            body: "What we see in the **sky** tells us about **weather**: **clouds** mean rain might come, the **sun** means sunny, **wind** means moving air, **snow** means cold.",
          },
          {
            heading: "Observe and connect",
            figure: solarSystemFigure({caption:"Observe and connect"}),
            body: "**Observe** the sky and connect what you see to the weather: dark clouds -> rain coming; bright sun -> sunny day; white sky -> possibly snow.",
          },
        ],
        keyFormulas: [
          {
            name: "Sky/weather",
            statement:
              "Clouds->rain, Sun->sunny, Wind->moving air, Snow->cold.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Worked example — Weather and the Sky"}),
          problem:
            "You see dark gray clouds gathering. What weather might be coming?",
          solution: "**Rain** — dark clouds often mean rain is coming.",
        },
      },
      questions: [
        {
          id: "s0-u2-weather-sky-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Dark clouds in the sky often mean...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sunny day",
              },
              {
                id: "b",
                text: "rain might come",
              },
              {
                id: "c",
                text: "snow always",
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
                statement: "Dark clouds often mean rain.",
              },
            ],
            steps: [
              {
                reasoning: "Dark clouds often mean rain.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**rain might come**",
            commonErrors: ["Thinks clouds mean sun."],
          },
        },
        {
          id: "s0-u2-weather-sky-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Bright sun in a clear sky means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "rain",
              },
              {
                id: "b",
                text: "sunny weather",
              },
              {
                id: "c",
                text: "snow",
              },
              {
                id: "d",
                text: "storm",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Bright sun + clear sky = sunny.",
              },
            ],
            steps: [
              {
                reasoning: "Bright sun + clear sky = sunny.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**sunny**",
            commonErrors: ["Picks wrong weather."],
          },
        },
        {
          id: "s0-u2-weather-sky-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at today's sky. What weather does it suggest? Explain how the sky tells you.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sky/weather",
                statement: "Sky observation -> weather prediction.",
              },
            ],
            steps: [
              {
                reasoning: "Observes sky + connects to weather.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**e.g., 'I see clouds, so it might rain.'**",
            commonErrors: ["Cannot connect.", "No observation."],
          },
        },
        {
          id: "s0-u2-weather-sky-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Wind' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "water falling",
              },
              {
                id: "b",
                text: "moving air",
              },
              {
                id: "c",
                text: "a cloud",
              },
              {
                id: "d",
                text: "the sun",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Wind = moving air.",
              },
            ],
            steps: [
              {
                reasoning: "Wind = moving air.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**moving air**",
            commonErrors: ["Confuses with rain."],
          },
        },
        {
          id: "s0-u2-weather-sky-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Describe today's sky and predict the weather. How does the sky help you know?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sky/weather",
                statement: "Describe sky + predict weather.",
              },
            ],
            steps: [
              {
                reasoning: "Describes sky.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Predicts weather + explains.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**e.g., 'Gray clouds -> rain likely.'**",
            commonErrors: ["Cannot predict.", "No explanation."],
          },
        },
        {
          id: "s0-u2-weather-sky-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Weather" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "White or gray mass in sky.",
              },
              {
                id: "b",
                text: "Sky and air conditions.",
              },
              {
                id: "c",
                text: "Gives light and warmth.",
              },
              {
                id: "d",
                text: "Water falling from clouds.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Weather" means Sky and air conditions.',
              },
            ],
            steps: [
              {
                reasoning: '"Weather" means Sky and air conditions.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Weather** = Sky and air conditions.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u2-weather-sky-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Cloud" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Gives light and warmth.",
              },
              {
                id: "b",
                text: "Water falling from clouds.",
              },
              {
                id: "c",
                text: "Moving air.",
              },
              {
                id: "d",
                text: "White or gray mass in sky.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Cloud" means White or gray mass in sky.',
              },
            ],
            steps: [
              {
                reasoning: '"Cloud" means White or gray mass in sky.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cloud** = White or gray mass in sky.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u2-weather-sky-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sun" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Water falling from clouds.",
              },
              {
                id: "b",
                text: "Gives light and warmth.",
              },
              {
                id: "c",
                text: "Moving air.",
              },
              {
                id: "d",
                text: "Frozen rain.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sun" means Gives light and warmth.',
              },
            ],
            steps: [
              {
                reasoning: '"Sun" means Gives light and warmth.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sun** = Gives light and warmth.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u2-weather-sky-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Weather and the Sky\". Using the meanings given in the table, (i) state the meaning of \"Weather\"; and (ii) explain how \"Cloud\" is relevant to Weather and the sky.",
          figure: acctTable(["Term","Definition"],[["\"Weather\"","\"Sky and air conditions.\""],["\"Cloud\"","\"White or gray mass in sky.\""],["\"Sun\"","\"Gives light and warmth.\""],["\"Rain\"","\"Water falling from clouds.\""],["\"Wind\"","\"Moving air.\""],["\"Snow\"","\"Frozen rain.\""]],{title:"Weather and the Sky",caption:"Key vocabulary for Weather and the Sky"}),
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
                reasoning: "Recall the definition of \"Weather\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Weather\" to explain its role in Weather and the sky.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Cloud\" from the table to explain its relevance to Weather and the sky.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Weather\" and \"Cloud\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
