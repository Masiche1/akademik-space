import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson63: Lesson = {
  id: "sci2-u6-lesson-6-3",
  code: "6-3",
  title: "Weather Patterns",
  goal: "I CAN describe patterns in weather over time.",
  standards: ["NGSS 2-ESS1-1"],
  vocabulary: [
    { term: "Pattern", definition: "Repeats over time." },
    { term: "Forecast", definition: "Weather prediction." },
    { term: "Cloud", definition: "Made of water drops." },
    { term: "Precipitation", definition: "Rain, snow, hail." },
    { term: "Evaporate", definition: "Water to gas." },
    { term: "Condense", definition: "Gas to liquid." },
    { term: "Cycle", definition: "Repeats." },
    { term: "Observe", definition: "Watch carefully." },
    { term: "Record", definition: "Write down data." },
    { term: "Predict", definition: "Guess what comes next." },
  ],
  concepts: [
    {
      id: "sci2-u6-weather-patterns",
      title: "Weather patterns",
      skill: "Describe patterns in weather and how to predict them.",
      lesson: {
        sections: [
          {
            heading: "Weather patterns",
            figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Weather patterns"}),
            body: "Weather follows **patterns** — it **changes** but in predictable ways. **Clouds** form when water **evaporates** and **condenses**. **Precipitation** (rain, snow) falls when clouds get heavy.",
          },
          {
            heading: "Predicting weather",
            figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Predicting weather"}),
            body: "We can **predict** weather by **observing** patterns: dark clouds often mean rain; wind shifts can signal storms. A **forecast** uses these observations.",
          },
        ],
        keyFormulas: [
          {
            name: "Weather patterns",
            statement:
              "Evaporate -> condense -> clouds -> precipitation = water cycle.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Worked example — Weather Patterns"}),
          problem: "Why does rain fall from clouds?",
          solution:
            "Water **evaporates**, **condenses** into clouds, and falls as **precipitation** when heavy.",
        },
      },
      questions: [
        {
          id: "sci2-u6-weather-patterns-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Precipitation' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "evaporation",
              },
              {
                id: "b",
                text: "rain, snow, or hail",
              },
              {
                id: "c",
                text: "clouds",
              },
              {
                id: "d",
                text: "wind",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Precipitation = rain/snow/hail.",
              },
            ],
            steps: [
              {
                reasoning: "Precipitation = rain/snow/hail.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**rain/snow/hail**",
            commonErrors: ["Confuses with evaporation."],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Dark clouds often mean...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sunny",
              },
              {
                id: "b",
                text: "rain is coming",
              },
              {
                id: "c",
                text: "snow",
              },
              {
                id: "d",
                text: "wind",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Dark clouds = rain likely.",
              },
            ],
            steps: [
              {
                reasoning: "Dark clouds = rain likely.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**rain**",
            commonErrors: ["Picks wrong prediction."],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe the water cycle: evaporation, condensation, precipitation.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Weather patterns",
                statement: "Evaporate -> condense -> precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Describes cycle correctly.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Water evaporates, condenses into clouds, falls as rain.'**",
            commonErrors: ["Wrong order.", "Missing steps."],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Condensation' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "liquid to gas",
              },
              {
                id: "b",
                text: "gas to liquid",
              },
              {
                id: "c",
                text: "solid to liquid",
              },
              {
                id: "d",
                text: "liquid to solid",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Condensation = gas to liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Condensation = gas to liquid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**gas to liquid**",
            commonErrors: ["Confuses with evaporation."],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Observe the sky today. Describe clouds, predict what weather might come.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Weather patterns",
                statement: "Observe + predict.",
              },
            ],
            steps: [
              {
                reasoning: "Describes clouds.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Makes prediction.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**e.g., 'Dark clouds -> might rain.'**",
            commonErrors: ["Cannot observe.", "No prediction."],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Pattern" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Weather prediction.",
              },
              {
                id: "b",
                text: "Repeats over time.",
              },
              {
                id: "c",
                text: "Made of water drops.",
              },
              {
                id: "d",
                text: "Rain, snow, hail.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Pattern" means Repeats over time.',
              },
            ],
            steps: [
              {
                reasoning: '"Pattern" means Repeats over time.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Pattern** = Repeats over time.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Forecast" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Made of water drops.",
              },
              {
                id: "b",
                text: "Rain, snow, hail.",
              },
              {
                id: "c",
                text: "Water to gas.",
              },
              {
                id: "d",
                text: "Weather prediction.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Forecast" means Weather prediction.',
              },
            ],
            steps: [
              {
                reasoning: '"Forecast" means Weather prediction.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Forecast** = Weather prediction.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Cloud" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Rain, snow, hail.",
              },
              {
                id: "b",
                text: "Made of water drops.",
              },
              {
                id: "c",
                text: "Water to gas.",
              },
              {
                id: "d",
                text: "Gas to liquid.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Cloud" means Made of water drops.',
              },
            ],
            steps: [
              {
                reasoning: '"Cloud" means Made of water drops.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cloud** = Made of water drops.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u6-weather-patterns-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Weather Patterns\". Using the meanings given in the table, (i) state the meaning of \"Pattern\"; and (ii) explain how \"Forecast\" is relevant to Weather patterns.",
          figure: acctTable(["Term","Definition"],[["\"Pattern\"","\"Repeats over time.\""],["\"Forecast\"","\"Weather prediction.\""],["\"Cloud\"","\"Made of water drops.\""],["\"Precipitation\"","\"Rain, snow, hail.\""],["\"Evaporate\"","\"Water to gas.\""],["\"Condense\"","\"Gas to liquid.\""]],{title:"Weather Patterns",caption:"Key vocabulary for Weather Patterns"}),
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
                reasoning: "Recall the definition of \"Pattern\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Pattern\" to explain its role in Weather patterns.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Forecast\" from the table to explain its relevance to Weather patterns.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Pattern\" and \"Forecast\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
