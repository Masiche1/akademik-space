import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  seasonsFigure,
} from "../figures.ts";

export const lesson85: Lesson = {
  id: "spk-u8-lesson-8-5",
  code: "8-5",
  title: "Review: Everything",
  goal: "I CAN use all Pre-K science skills together.",
  standards: ["ELOF-PK.SCI.REVIEW.5"],
  vocabulary: [
    { term: "Science", definition: "Studying the natural world." },
    { term: "Observe", definition: "Use senses to notice." },
    { term: "Living", definition: "Grows, reproduces, needs." },
    { term: "Weather", definition: "Current conditions." },
    { term: "Material", definition: "What something is made of." },
    { term: "Force", definition: "Push or pull." },
    { term: "Body", definition: "Our physical self." },
    { term: "Earth", definition: "Our planet and sky." },
  ],
  concepts: [
    {
      id: "spk-u8-review-everything",
      title: "Everything review",
      skill:
        "Combine all Pre-K science: observing, weather, life, earth, materials, forces, body.",
      lesson: {
        sections: [
          {
            heading: "All the science",
            figure: seasonsFigure({caption:"All the science"}),
            body: "Pre-K science covers: **observing** (senses, details, sorting, comparing), **weather/seasons**, **living things** (plants, animals, habitats), **earth/sky** (sun, moon, stars, day/night), **materials** (properties, jobs, tests), **forces/machines** (push, pull, gravity, simple machines), and **our bodies** (parts, senses, health).",
          },
          {
            heading: "You are a scientist!",
            figure: labeledFigure({width:330,height:160,shapes:[{t:"circle",cx:85,cy:70,r:30,fill:"none",stroke:"#2563eb",strokeWidth:5},{t:"line",x1:108,y1:93,x2:140,y2:125,stroke:"#2563eb",strokeWidth:6},{t:"rect",x:200,y:50,w:18,h:80,rx:8,fill:"#fef3c7",stroke:"#b45309",strokeWidth:2},{t:"circle",cx:209,cy:95,r:10,fill:"#ef4444",stroke:"#b91c1c",strokeWidth:2},{t:"rect",x:250,y:60,w:60,h:80,rx:6,fill:"#fde68a",stroke:"#b45309",strokeWidth:2},{t:"line",x1:262,y1:80,x2:298,y2:80,stroke:"#b45309",strokeWidth:2},{t:"line",x1:262,y1:100,x2:298,y2:100,stroke:"#b45309",strokeWidth:2},{t:"line",x1:262,y1:120,x2:288,y2:120,stroke:"#b45309",strokeWidth:2}],labels:[{text:"magnifier — see small things",at:[60,25],target:[70,42]},{text:"thermometer — measure temperature",at:[330,70],target:[225,60]},{text:"notebook — record what you see",at:[320,125],target:[280,118]}],caption:"You are a scientist!"}),
            body: "You already observe, ask questions, sort, compare, describe, and explore the natural world. These are the foundations of scientific thinking!",
          },
        ],
        keyFormulas: [
          {
            name: "Pre-K science",
            statement:
              "Observing + weather + life + earth + materials + forces + body = scientific foundation.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Worked example — Review: Everything"}),
          problem:
            "Show science: observe an object, describe weather, name a living thing, identify a material, and name a force.",
          solution:
            "Observe leaf (smooth, green), weather (sunny), living thing (plant), material (wood), force (gravity pulls down).",
        },
      },
      questions: [
        {
          id: "spk-u8-review-everything-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Pre-K science includes which topics?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Only plants",
              },
              {
                id: "b",
                text: "Observing, weather, life, earth, materials, forces, body",
              },
              {
                id: "c",
                text: "Only weather",
              },
              {
                id: "d",
                text: "Only animals",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All science topics together.",
              },
            ],
            steps: [
              {
                reasoning: "All science topics together.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**All science topics**",
            commonErrors: ["Lists one topic."],
          },
        },
        {
          id: "spk-u8-review-everything-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which shows 'observing'?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "guessing",
              },
              {
                id: "b",
                text: "using senses to notice details",
              },
              {
                id: "c",
                text: "ignoring",
              },
              {
                id: "d",
                text: "sleeping",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Observing = senses + details.",
              },
            ],
            steps: [
              {
                reasoning: "Observing = senses + details.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**senses + details**",
            commonErrors: ["Thinks observing is guessing."],
          },
        },
        {
          id: "spk-u8-review-everything-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Show science: observe an object, describe the weather, name a living thing, identify a material, and name a force.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "All science",
                statement: "Observe + weather + life + material + force.",
              },
            ],
            steps: [
              {
                reasoning: "Demonstrates all 5 skills.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "**e.g., 'Leaf smooth+green, sunny, plant, wood, gravity.'**",
            commonErrors: ["Only does one.", "Cannot demonstrate."],
          },
        },
        {
          id: "spk-u8-review-everything-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "You are ready for Kindergarten science because you can...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "do calculus",
              },
              {
                id: "b",
                text: "observe, ask questions, sort, compare, describe, explore",
              },
              {
                id: "c",
                text: "read textbooks",
              },
              {
                id: "d",
                text: "write essays",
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
                  "Pre-K science skills prepare you: observe, ask, sort, compare, describe.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pre-K science skills prepare you: observe, ask, sort, compare, describe.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Pre-K science skills**",
            commonErrors: ["Thinks you need advanced skills."],
          },
        },
        {
          id: "spk-u8-review-everything-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Create a 'science portfolio': draw or describe one thing you observed, the weather, a living thing, a material, and a force. Label everything.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "All science",
                statement: "Portfolio with all topics.",
              },
            ],
            steps: [
              {
                reasoning: "Includes all 5 elements.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Labels correctly.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Observed leaf, sunny weather, dog (living), plastic (material), push (force).'**",
            commonErrors: ["Missing elements.", "Cannot label."],
          },
        },
        {
          id: "spk-u8-review-everything-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Science" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use senses to notice.",
              },
              {
                id: "b",
                text: "Studying the natural world.",
              },
              {
                id: "c",
                text: "Grows, reproduces, needs.",
              },
              {
                id: "d",
                text: "Current conditions.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Science" means Studying the natural world.',
              },
            ],
            steps: [
              {
                reasoning: '"Science" means Studying the natural world.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Science** = Studying the natural world.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u8-review-everything-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Observe" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Grows, reproduces, needs.",
              },
              {
                id: "b",
                text: "Current conditions.",
              },
              {
                id: "c",
                text: "What something is made of.",
              },
              {
                id: "d",
                text: "Use senses to notice.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Observe" means Use senses to notice.',
              },
            ],
            steps: [
              {
                reasoning: '"Observe" means Use senses to notice.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Observe** = Use senses to notice.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u8-review-everything-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Living" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Current conditions.",
              },
              {
                id: "b",
                text: "Grows, reproduces, needs.",
              },
              {
                id: "c",
                text: "What something is made of.",
              },
              {
                id: "d",
                text: "Push or pull.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Living" means Grows, reproduces, needs.',
              },
            ],
            steps: [
              {
                reasoning: '"Living" means Grows, reproduces, needs.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Living** = Grows, reproduces, needs.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u8-review-everything-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Review: Everything\". Using the meanings given in the table, (i) state the meaning of \"Science\"; and (ii) explain how \"Observe\" is relevant to Everything review.",
          figure: acctTable(["Term","Definition"],[["\"Science\"","\"Studying the natural world.\""],["\"Observe\"","\"Use senses to notice.\""],["\"Living\"","\"Grows, reproduces, needs.\""],["\"Weather\"","\"Current conditions.\""],["\"Material\"","\"What something is made of.\""],["\"Force\"","\"Push or pull.\""]],{title:"Review: Everything",caption:"Key vocabulary for Review: Everything"}),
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
                reasoning: "Recall the definition of \"Science\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Science\" to explain its role in Everything review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Observe\" from the table to explain its relevance to Everything review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Science\" and \"Observe\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
