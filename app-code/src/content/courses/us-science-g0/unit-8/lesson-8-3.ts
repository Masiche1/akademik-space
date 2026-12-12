import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  cycleFigure,
  labeledFigure,
} from "../figures.ts";

export const lesson83: Lesson = {
  id: "s0-u8-lesson-8-3",
  code: "8-3",
  title: "Build and Test",
  goal: "I CAN build a design and test whether it works.",
  standards: ["K-2-ETS1-2", "K-2-ETS1-3"],
  vocabulary: [
    { term: "Build", definition: "Make the design." },
    { term: "Test", definition: "Try it." },
    { term: "Works", definition: "Does its job." },
    { term: "Fail", definition: "Does not work." },
    { term: "Materials", definition: "What you build with." },
    { term: "Strong", definition: "Does not break easily." },
    { term: "Stable", definition: "Does not tip over." },
    { term: "Improve", definition: "Make better." },
  ],
  concepts: [
    {
      id: "s0-u8-build-test",
      title: "Build and test",
      skill: "Build a design using materials and test whether it works.",
      lesson: {
        sections: [
          {
            heading: "Build with materials",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Build with materials"}),
            body: "To **build** a design, choose **materials** — blocks, paper, sticks, string. Think about which are **strong** and **stable** for your purpose.",
          },
          {
            heading: "Test it",
            figure: cycleFigure([{title:"ask",detail:"what is the problem?"},{title:"plan",detail:"how will we solve it?"},{title:"build",detail:"make a model"},{title:"test & improve",detail:"try it and fix it"}],{caption:"Test it"}),
            body: "After building, **test** it — does it **work**? Does it **fail**? If it fails, figure out why and **improve** it.",
          },
        ],
        keyFormulas: [
          {
            name: "Build/test",
            statement: "Choose materials -> build -> test -> works or improve.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Worked example — Build and Test"}),
          problem:
            "Build a tower that stands tall. What materials would you choose? How would you test it?",
          solution:
            "Choose **blocks** (strong, stable). Build tower. Test: does it stand? Add more blocks carefully.",
        },
      },
      questions: [
        {
          id: "s0-u8-build-test-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When building a design, you should choose materials that are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "weak",
              },
              {
                id: "b",
                text: "strong and suitable for the purpose",
              },
              {
                id: "c",
                text: "any random thing",
              },
              {
                id: "d",
                text: "only soft",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Strong + suitable.",
              },
            ],
            steps: [
              {
                reasoning: "Strong + suitable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**strong + suitable**",
            commonErrors: ["Picks weak materials."],
          },
        },
        {
          id: "s0-u8-build-test-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "After building, the next step is to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "throw it away",
              },
              {
                id: "b",
                text: "test it",
              },
              {
                id: "c",
                text: "ignore it",
              },
              {
                id: "d",
                text: "hide it",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Test after building.",
              },
            ],
            steps: [
              {
                reasoning: "Test after building.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**test it**",
            commonErrors: ["Skips testing."],
          },
        },
        {
          id: "s0-u8-build-test-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Build something simple (a tower, a bridge, a container). Describe what materials you used and how you tested it.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Build/test",
                statement: "Materials + build + test.",
              },
            ],
            steps: [
              {
                reasoning: "Describes build + test.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**e.g., 'Built tower with blocks; tested by adding weight; it stood.'**",
            commonErrors: ["No build.", "No test."],
          },
        },
        {
          id: "s0-u8-build-test-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A design 'works' when...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "it breaks",
              },
              {
                id: "b",
                text: "it does its job correctly",
              },
              {
                id: "c",
                text: "it falls over",
              },
              {
                id: "d",
                text: "it is pretty only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Works = does its job.",
              },
            ],
            steps: [
              {
                reasoning: "Works = does its job.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**does its job**",
            commonErrors: ["Thinks breaking is working."],
          },
        },
        {
          id: "s0-u8-build-test-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Build a simple design. Test it. If it fails, describe how you would improve it.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Build/test",
                statement: "Build + test + improve.",
              },
            ],
            steps: [
              {
                reasoning: "Builds + tests.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Describes improvement if needed.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Built bridge; it sagged; improve by adding support.'**",
            commonErrors: ["No test.", "No improvement."],
          },
        },
        {
          id: "s0-u8-build-test-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Build" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Try it.",
              },
              {
                id: "b",
                text: "Make the design.",
              },
              {
                id: "c",
                text: "Does its job.",
              },
              {
                id: "d",
                text: "Does not work.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Build" means Make the design.',
              },
            ],
            steps: [
              {
                reasoning: '"Build" means Make the design.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Build** = Make the design.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u8-build-test-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Test" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Does its job.",
              },
              {
                id: "b",
                text: "Does not work.",
              },
              {
                id: "c",
                text: "What you build with.",
              },
              {
                id: "d",
                text: "Try it.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Test" means Try it.',
              },
            ],
            steps: [
              {
                reasoning: '"Test" means Try it.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Test** = Try it.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u8-build-test-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Works" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Does not work.",
              },
              {
                id: "b",
                text: "Does its job.",
              },
              {
                id: "c",
                text: "What you build with.",
              },
              {
                id: "d",
                text: "Does not break easily.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Works" means Does its job.',
              },
            ],
            steps: [
              {
                reasoning: '"Works" means Does its job.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Works** = Does its job.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u8-build-test-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Build and Test\". Using the meanings given in the table, (i) state the meaning of \"Build\"; and (ii) explain how \"Test\" is relevant to Build and test.",
          figure: acctTable(["Term","Definition"],[["\"Build\"","\"Make the design.\""],["\"Test\"","\"Try it.\""],["\"Works\"","\"Does its job.\""],["\"Fail\"","\"Does not work.\""],["\"Materials\"","\"What you build with.\""],["\"Strong\"","\"Does not break easily.\""]],{title:"Build and Test",caption:"Key vocabulary for Build and Test"}),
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
                reasoning: "Recall the definition of \"Build\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Build\" to explain its role in Build and test.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Test\" from the table to explain its relevance to Build and test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Build\" and \"Test\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
