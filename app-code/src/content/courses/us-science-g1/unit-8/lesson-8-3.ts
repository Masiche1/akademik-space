import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  seasonsFigure,
} from "../figures.ts";

export const lesson83: Lesson = {
  id: "s1-u8-lesson-8-3",
  code: "8-3",
  title: "Earth Science Review",
  goal: "I CAN review weather, seasons, sun/moon/stars and patterns.",
  standards: ["1-ESS1-1", "1-ESS1-2"],
  vocabulary: [
    { term: "Weather", definition: "Sky/air conditions." },
    { term: "Season", definition: "Time of year." },
    { term: "Sun", definition: "Daily light/heat." },
    { term: "Moon", definition: "Monthly phases." },
    { term: "Star", definition: "Night light." },
    { term: "Pattern", definition: "Regular change." },
    { term: "Day", definition: "Sun up." },
    { term: "Night", definition: "Sun down." },
  ],
  concepts: [
    {
      id: "s1-u8-review-earth",
      title: "Earth science review",
      skill: "Combine weather, seasons, day/night and sun/moon/stars patterns.",
      lesson: {
        sections: [
          {
            heading: "All earth science",
            figure: seasonsFigure({caption:"All earth science"}),
            body: "**Weather** has types and tools. **Seasons** cycle. **Day/night** alternates daily. **Sun/moon/stars** follow patterns.",
          },
          {
            heading: "Put it together",
            figure: labeledFigure({width:340,height:220,shapes:[{t:"path",d:"M40 150 Q170 60 300 150",fill:"none",stroke:"#94a3b8",strokeWidth:2,dashed:true},{t:"circle",cx:300,cy:150,r:14,fill:"#e11d48",stroke:"#9f1239",strokeWidth:2},{t:"line",x1:40,y1:190,x2:310,y2:190,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:120,y1:60,x2:120,y2:80,stroke:"#2563eb",strokeWidth:3},{t:"path",d:"M120 80 L115 70 M120 80 L125 70",fill:"none",stroke:"#2563eb",strokeWidth:3}],labels:[{text:"path the ball takes",at:[160,45],target:[170,78]},{text:"ball",at:[315,135],target:[302,140]},{text:"push makes it move",at:[80,55],target:[118,72]}],caption:"Put it together"}),
            body: "Observe and describe all earth science patterns.",
          },
        ],
        keyFormulas: [
          {
            name: "Earth science",
            statement:
              "Weather + seasons + day/night + sun/moon/stars = earth science.",
          },
        ],
        workedExample: {
          figure: seasonsFigure({caption:"Worked example — Earth Science Review"}),
          problem:
            "Describe earth science: weather, seasons, day/night, sky patterns.",
          solution:
            "Weather types + tools; 4 seasons; day/night; sun daily/moon monthly/stars nightly.",
        },
      },
      questions: [
        {
          id: "s1-u8-review-earth-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Earth science includes...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only weather",
              },
              {
                id: "b",
                text: "weather, seasons, day/night, sun/moon/stars",
              },
              {
                id: "c",
                text: "only seasons",
              },
              {
                id: "d",
                text: "only sun",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All earth science topics.",
              },
            ],
            steps: [
              {
                reasoning: "All earth science topics.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all topics**",
            commonErrors: ["Lists one topic."],
          },
        },
        {
          id: "s1-u8-review-earth-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe all earth science patterns: weather types, seasons, day/night, and sun/moon/stars.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "Earth science", "All patterns."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "Earth science", "All patterns."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Covers all patterns.",
                marks: 1,
                markCode: "A",
              },
            ],
            commonErrors: [
              "**e.g., 'Sunny/rainy; spring/summer/fall/winter; day/night; sun daily/moon monthly/stars nightly.'**",
            ],
          },
        },
        {
          id: "s1-u8-review-earth-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The moon's phases repeat about...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "daily",
              },
              {
                id: "b",
                text: "monthly",
              },
              {
                id: "c",
                text: "yearly",
              },
              {
                id: "d",
                text: "never",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Monthly.",
              },
            ],
            steps: [
              {
                reasoning: "Monthly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**monthly**",
            commonErrors: ["Picks wrong frequency."],
          },
        },
        {
          id: "s1-u8-review-earth-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Weather" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Time of year.",
              },
              {
                id: "b",
                text: "Sky/air conditions.",
              },
              {
                id: "c",
                text: "Daily light/heat.",
              },
              {
                id: "d",
                text: "Monthly phases.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Weather" means Sky/air conditions.',
              },
            ],
            steps: [
              {
                reasoning: '"Weather" means Sky/air conditions.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Weather** = Sky/air conditions.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-earth-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Season" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Daily light/heat.",
              },
              {
                id: "b",
                text: "Monthly phases.",
              },
              {
                id: "c",
                text: "Night light.",
              },
              {
                id: "d",
                text: "Time of year.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Season" means Time of year.',
              },
            ],
            steps: [
              {
                reasoning: '"Season" means Time of year.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Season** = Time of year.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-earth-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sun" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Monthly phases.",
              },
              {
                id: "b",
                text: "Daily light/heat.",
              },
              {
                id: "c",
                text: "Night light.",
              },
              {
                id: "d",
                text: "Regular change.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sun" means Daily light/heat.',
              },
            ],
            steps: [
              {
                reasoning: '"Sun" means Daily light/heat.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sun** = Daily light/heat.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-earth-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Moon" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Night light.",
              },
              {
                id: "b",
                text: "Regular change.",
              },
              {
                id: "c",
                text: "Sun up.",
              },
              {
                id: "d",
                text: "Monthly phases.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Moon" means Monthly phases.',
              },
            ],
            steps: [
              {
                reasoning: '"Moon" means Monthly phases.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Moon** = Monthly phases.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-earth-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Star" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Regular change.",
              },
              {
                id: "b",
                text: "Night light.",
              },
              {
                id: "c",
                text: "Sun up.",
              },
              {
                id: "d",
                text: "Sun down.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Star" means Night light.',
              },
            ],
            steps: [
              {
                reasoning: '"Star" means Night light.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Star** = Night light.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s1-u8-review-earth-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Earth Science Review\". Using the meanings given in the table, (i) state the meaning of \"Weather\"; and (ii) explain how \"Season\" is relevant to Earth science review.",
          figure: acctTable(["Term","Definition"],[["\"Weather\"","\"Sky/air conditions.\""],["\"Season\"","\"Time of year.\""],["\"Sun\"","\"Daily light/heat.\""],["\"Moon\"","\"Monthly phases.\""],["\"Star\"","\"Night light.\""],["\"Pattern\"","\"Regular change.\""]],{title:"Earth Science Review",caption:"Key vocabulary for Earth Science Review"}),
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
                reasoning: "Apply the meaning of \"Weather\" to explain its role in Earth science review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Season\" from the table to explain its relevance to Earth science review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Weather\" and \"Season\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
