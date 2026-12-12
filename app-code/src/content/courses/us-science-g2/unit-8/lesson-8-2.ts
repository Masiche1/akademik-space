import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  chainFigure,
  cycleFigure,
  labeledFigure,
} from "../figures.ts";

export const lesson82: Lesson = {
  id: "sci2-u8-lesson-8-2",
  code: "8-2",
  title: "Engineering Design Process",
  goal: "I CAN follow the steps of the engineering design process.",
  standards: ["NGSS K-2-ETS1-1", "NGSS K-2-ETS1-2"],
  vocabulary: [
    { term: "Process", definition: "Steps to follow." },
    { term: "Ask", definition: "Define the problem." },
    { term: "Imagine", definition: "Brainstorm solutions." },
    { term: "Plan", definition: "Choose a solution." },
    { term: "Create", definition: "Build prototype." },
    { term: "Improve", definition: "Test and fix." },
    { term: "Test", definition: "Try it out." },
    { term: "Evaluate", definition: "Check if it works." },
    { term: "Iterate", definition: "Repeat to improve." },
    { term: "Solution", definition: "Final answer." },
  ],
  concepts: [
    {
      id: "sci2-u8-design-process",
      title: "Engineering design process",
      skill: "Follow the steps: ask, imagine, plan, create, improve.",
      lesson: {
        sections: [
          {
            heading: "Design process steps",
            figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Design process steps"}),
            body: "The **engineering design process** has steps: **Ask** (define problem), **Imagine** (brainstorm), **Plan** (choose solution), **Create** (build prototype), **Improve** (test and fix).",
          },
          {
            heading: "Iterate",
            figure: cycleFigure([{title:"ask",detail:"what is the problem?"},{title:"plan",detail:"how will we solve it?"},{title:"build",detail:"make a model"},{title:"test & improve",detail:"try it and fix it"}],{caption:"Iterate"}),
            body: "You may need to **iterate** — repeat the process to make your solution better based on testing.",
          },
        ],
        keyFormulas: [
          {
            name: "Design process",
            statement: "Ask -> imagine -> plan -> create -> improve (iterate).",
          },
        ],
        workedExample: {
          figure: chainFigure(["plant","small animal","big animal"],{caption:"Worked example — Engineering Design Process"}),
          problem:
            "You want to build a bridge from blocks that holds a toy car. What are the steps?",
          solution:
            "Ask: how to hold car. Imagine: arch, flat, tower. Plan: choose design. Create: build. Improve: test and fix.",
        },
      },
      questions: [
        {
          id: "sci2-u8-design-process-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The first step in engineering design is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "build",
              },
              {
                id: "b",
                text: "ask/define the problem",
              },
              {
                id: "c",
                text: "test",
              },
              {
                id: "d",
                text: "improve",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Ask = define problem.",
              },
            ],
            steps: [
              {
                reasoning: "Ask = define problem.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**ask**",
            commonErrors: ["Picks later step."],
          },
        },
        {
          id: "sci2-u8-design-process-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Iterate' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "stop",
              },
              {
                id: "b",
                text: "repeat the process to improve",
              },
              {
                id: "c",
                text: "give up",
              },
              {
                id: "d",
                text: "build once",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Iterate = repeat to improve.",
              },
            ],
            steps: [
              {
                reasoning: "Iterate = repeat to improve.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**repeat to improve**",
            commonErrors: ["Confuses with stopping."],
          },
        },
        {
          id: "sci2-u8-design-process-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "List the steps of the engineering design process in order.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Design process",
                statement: "Ask -> imagine -> plan -> create -> improve.",
              },
            ],
            steps: [
              {
                reasoning: "Lists steps in order.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**Ask -> imagine -> plan -> create -> improve.**",
            commonErrors: ["Wrong order.", "Missing steps."],
          },
        },
        {
          id: "sci2-u8-design-process-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'prototype' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the final product",
              },
              {
                id: "b",
                text: "a first version to test",
              },
              {
                id: "c",
                text: "a problem",
              },
              {
                id: "d",
                text: "a constraint",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Prototype = first version.",
              },
            ],
            steps: [
              {
                reasoning: "Prototype = first version.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**first version**",
            commonErrors: ["Confuses with final."],
          },
        },
        {
          id: "sci2-u8-design-process-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Follow the design process for a simple problem. Describe each step.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Design process",
                statement: "All steps.",
              },
            ],
            steps: [
              {
                reasoning: "Follows ask-imagine.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Follows plan-create-improve.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Ask: hold books. Imagine: box. Plan: build. Create: make box. Improve: test.'**",
            commonErrors: ["Cannot follow.", "Missing steps."],
          },
        },
        {
          id: "sci2-u8-design-process-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Process" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Define the problem.",
              },
              {
                id: "b",
                text: "Steps to follow.",
              },
              {
                id: "c",
                text: "Brainstorm solutions.",
              },
              {
                id: "d",
                text: "Choose a solution.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Process" means Steps to follow.',
              },
            ],
            steps: [
              {
                reasoning: '"Process" means Steps to follow.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Process** = Steps to follow.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-design-process-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Ask" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Brainstorm solutions.",
              },
              {
                id: "b",
                text: "Choose a solution.",
              },
              {
                id: "c",
                text: "Build prototype.",
              },
              {
                id: "d",
                text: "Define the problem.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Ask" means Define the problem.',
              },
            ],
            steps: [
              {
                reasoning: '"Ask" means Define the problem.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Ask** = Define the problem.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-design-process-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Imagine" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Choose a solution.",
              },
              {
                id: "b",
                text: "Brainstorm solutions.",
              },
              {
                id: "c",
                text: "Build prototype.",
              },
              {
                id: "d",
                text: "Test and fix.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Imagine" means Brainstorm solutions.',
              },
            ],
            steps: [
              {
                reasoning: '"Imagine" means Brainstorm solutions.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Imagine** = Brainstorm solutions.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-design-process-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Engineering Design Process\". Using the meanings given in the table, (i) state the meaning of \"Process\"; and (ii) explain how \"Ask\" is relevant to Engineering design process.",
          figure: acctTable(["Term","Definition"],[["\"Process\"","\"Steps to follow.\""],["\"Ask\"","\"Define the problem.\""],["\"Imagine\"","\"Brainstorm solutions.\""],["\"Plan\"","\"Choose a solution.\""],["\"Create\"","\"Build prototype.\""],["\"Improve\"","\"Test and fix.\""]],{title:"Engineering Design Process",caption:"Key vocabulary for Engineering Design Process"}),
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
                reasoning: "Recall the definition of \"Process\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Process\" to explain its role in Engineering design process.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Ask\" from the table to explain its relevance to Engineering design process.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Process\" and \"Ask\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
