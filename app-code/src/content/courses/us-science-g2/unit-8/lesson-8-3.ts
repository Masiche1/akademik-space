import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  cycleFigure,
  labeledFigure,
} from "../figures.ts";

export const lesson83: Lesson = {
  id: "sci2-u8-lesson-8-3",
  code: "8-3",
  title: "Testing and Improving",
  goal: "I CAN test a design and improve it based on results.",
  standards: ["NGSS K-2-ETS1-2"],
  vocabulary: [
    { term: "Test", definition: "Try it out." },
    { term: "Result", definition: "What happened." },
    { term: "Works", definition: "Does what it should." },
    { term: "Fail", definition: "Doesn't work." },
    { term: "Improve", definition: "Make better." },
    { term: "Fix", definition: "Repair problems." },
    { term: "Compare", definition: "Look at differences." },
    { term: "Strength", definition: "What works well." },
    { term: "Weakness", definition: "What needs fixing." },
    { term: "Success", definition: "Meets criteria." },
  ],
  concepts: [
    {
      id: "sci2-u8-design-test",
      title: "Testing and improving",
      skill:
        "Test a design, evaluate results, and improve based on what you learn.",
      lesson: {
        sections: [
          {
            heading: "Test your design",
            figure: cycleFigure([{title:"ask",detail:"what is the problem?"},{title:"plan",detail:"how will we solve it?"},{title:"build",detail:"make a model"},{title:"test & improve",detail:"try it and fix it"}],{caption:"Test your design"}),
            body: "After you **create** a prototype, **test** it. Does it **work**? Does it meet the **criteria**? Note what happens — the **result**.",
          },
          {
            heading: "Improve based on results",
            figure: cycleFigure([{title:"ask",detail:"what is the problem?"},{title:"plan",detail:"how will we solve it?"},{title:"build",detail:"make a model"},{title:"test & improve",detail:"try it and fix it"}],{caption:"Improve based on results"}),
            body: "If it doesn't work well, **improve** it. Find **strengths** (what works) and **weaknesses** (what needs fixing). Make changes and test again.",
          },
        ],
        keyFormulas: [
          {
            name: "Test/improve",
            statement:
              "Test -> result -> identify strength/weakness -> improve -> retest.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"Worked example — Testing and Improving"}),
          problem:
            "Your paper bridge collapses when you put a toy on it. What do you do?",
          solution:
            "Test showed it fails. Identify weakness (not strong enough). Improve: add more supports or fold paper. Retest.",
        },
      },
      questions: [
        {
          id: "sci2-u8-design-test-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "After building a prototype, you should...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "stop",
              },
              {
                id: "b",
                text: "test it",
              },
              {
                id: "c",
                text: "throw it away",
              },
              {
                id: "d",
                text: "ignore it",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Test the prototype.",
              },
            ],
            steps: [
              {
                reasoning: "Test the prototype.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**test it**",
            commonErrors: ["Picks wrong action."],
          },
        },
        {
          id: "sci2-u8-design-test-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "If a design 'fails' a test, you should...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "give up",
              },
              {
                id: "b",
                text: "improve it and test again",
              },
              {
                id: "c",
                text: "blame the test",
              },
              {
                id: "d",
                text: "stop engineering",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Improve and retest.",
              },
            ],
            steps: [
              {
                reasoning: "Improve and retest.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**improve + retest**",
            commonErrors: ["Picks wrong response."],
          },
        },
        {
          id: "sci2-u8-design-test-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe a design you tested. What worked? What didn't? How did you improve it?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Test/improve",
                statement: "Test -> result -> improve.",
              },
            ],
            steps: [
              {
                reasoning: "Describes test + improvement.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Built tower; fell over. Added wider base; now stands.'**",
            commonErrors: ["Cannot describe.", "No improvement."],
          },
        },
        {
          id: "sci2-u8-design-test-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'weakness' in a design is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "what works",
              },
              {
                id: "b",
                text: "what needs fixing",
              },
              {
                id: "c",
                text: "a strength",
              },
              {
                id: "d",
                text: "a criterion",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Weakness = needs fixing.",
              },
            ],
            steps: [
              {
                reasoning: "Weakness = needs fixing.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**needs fixing**",
            commonErrors: ["Confuses with strength."],
          },
        },
        {
          id: "sci2-u8-design-test-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Design something, test it, describe results, and explain one improvement you made.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Test/improve",
                statement: "Design + test + improve.",
              },
            ],
            steps: [
              {
                reasoning: "Designs + tests.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Describes improvement.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Paper airplane; flew poorly. Added wing folds; flew farther.'**",
            commonErrors: ["Cannot design.", "No improvement."],
          },
        },
        {
          id: "sci2-u8-design-test-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Test" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What happened.",
              },
              {
                id: "b",
                text: "Try it out.",
              },
              {
                id: "c",
                text: "Does what it should.",
              },
              {
                id: "d",
                text: "Doesn't work.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Test" means Try it out.',
              },
            ],
            steps: [
              {
                reasoning: '"Test" means Try it out.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Test** = Try it out.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-design-test-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Result" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Does what it should.",
              },
              {
                id: "b",
                text: "Doesn't work.",
              },
              {
                id: "c",
                text: "Make better.",
              },
              {
                id: "d",
                text: "What happened.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Result" means What happened.',
              },
            ],
            steps: [
              {
                reasoning: '"Result" means What happened.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Result** = What happened.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-design-test-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Works" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Doesn't work.",
              },
              {
                id: "b",
                text: "Does what it should.",
              },
              {
                id: "c",
                text: "Make better.",
              },
              {
                id: "d",
                text: "Repair problems.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Works" means Does what it should.',
              },
            ],
            steps: [
              {
                reasoning: '"Works" means Does what it should.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Works** = Does what it should.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-design-test-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Testing and Improving\". Using the meanings given in the table, (i) state the meaning of \"Test\"; and (ii) explain how \"Result\" is relevant to Testing and improving.",
          figure: acctTable(["Term","Definition"],[["\"Test\"","\"Try it out.\""],["\"Result\"","\"What happened.\""],["\"Works\"","\"Does what it should.\""],["\"Fail\"","\"Doesn't work.\""],["\"Improve\"","\"Make better.\""],["\"Fix\"","\"Repair problems.\""]],{title:"Testing and Improving",caption:"Key vocabulary for Testing and Improving"}),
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
                reasoning: "Recall the definition of \"Test\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Test\" to explain its role in Testing and improving.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Result\" from the table to explain its relevance to Testing and improving.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Test\" and \"Result\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
