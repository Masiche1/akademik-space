import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  cycleFigure,
  labeledFigure,
} from "../figures.ts";

export const lesson85: Lesson = {
  id: "sci2-u8-lesson-8-5",
  code: "8-5",
  title: "Engineering Review",
  goal: "I CAN design, test and improve solutions to problems.",
  standards: ["NGSS K-2-ETS1-1", "NGSS K-2-ETS1-2", "NGSS K-2-ETS1-3"],
  vocabulary: [
    { term: "Engineer", definition: "Designs solutions." },
    { term: "Problem", definition: "Something to solve." },
    { term: "Solution", definition: "How to fix it." },
    { term: "Process", definition: "Steps to follow." },
    { term: "Test", definition: "Try it out." },
    { term: "Improve", definition: "Make better." },
    { term: "Material", definition: "What made of." },
    { term: "Criteria", definition: "What it must do." },
  ],
  concepts: [
    {
      id: "sci2-u8-engineering-review",
      title: "Engineering review",
      skill: "Combine design, process, testing and material selection.",
      lesson: {
        sections: [
          {
            heading: "All engineering skills",
            figure: labeledFigure({width:320,height:195,shapes:[{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2},{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5},{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5},{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2},{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5},{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5},{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2},{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}],labels:[{text:"wood — hard, comes from trees",at:[70,40],target:[70,76]},{text:"metal — shiny, strong",at:[170,40],target:[170,76]},{text:"plastic — light, bends",at:[270,40],target:[270,76]}],caption:"All engineering skills"}),
            body: "Engineering involves **defining problems**, **designing solutions**, following the **design process**, **testing** and **improving**, and **choosing materials** wisely.",
          },
          {
            heading: "Put it together",
            figure: acctTable(["Term","Definition"],[["Solution","How to fix it."],["Process","Steps to follow."],["Test","Try it out."],["Improve","Make better."]],{title:"Put it together",caption:"Key terms for Engineering Review"}),
            body: "Solve a problem using the full engineering design process.",
          },
        ],
        keyFormulas: [
          {
            name: "Engineering review",
            statement:
              "Problem + design + process + test + materials = all engineering skills.",
          },
        ],
        workedExample: {
          figure: cycleFigure([{title:"ask",detail:"what is the problem?"},{title:"plan",detail:"how will we solve it?"},{title:"build",detail:"make a model"},{title:"test & improve",detail:"try it and fix it"}],{caption:"Worked example — Engineering Review"}),
          problem:
            "Solve a problem using the full engineering process: define, design, build, test, improve.",
          solution: "All engineering skills = complete solution.",
        },
      },
      questions: [
        {
          id: "sci2-u8-engineering-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Engineering skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only building",
              },
              {
                id: "b",
                text: "define, design, process, test, materials",
              },
              {
                id: "c",
                text: "only testing",
              },
              {
                id: "d",
                text: "only materials",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All engineering skills.",
              },
            ],
            steps: [
              {
                reasoning: "All engineering skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all skills**",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "sci2-u8-engineering-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve a problem using the engineering design process: define problem, brainstorm, plan, build, test, improve.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All engineering", "Full process."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All engineering", "Full process."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Follows full process.",
                marks: 1,
                markCode: "M1",
              },
            ],
            commonErrors: [
              "**e.g., 'Problem: pencil rolls. Design: holder. Build: box. Test: works. Improve: wider.'**",
            ],
          },
        },
        {
          id: "sci2-u8-engineering-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The engineering design process helps us...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "guess",
              },
              {
                id: "b",
                text: "solve problems systematically",
              },
              {
                id: "c",
                text: "avoid thinking",
              },
              {
                id: "d",
                text: "make mistakes",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Systematic problem-solving.",
              },
            ],
            steps: [
              {
                reasoning: "Systematic problem-solving.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**systematic**",
            commonErrors: ["Thinks it's guessing."],
          },
        },
        {
          id: "sci2-u8-engineering-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Engineer" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Something to solve.",
              },
              {
                id: "b",
                text: "Designs solutions.",
              },
              {
                id: "c",
                text: "How to fix it.",
              },
              {
                id: "d",
                text: "Steps to follow.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Engineer" means Designs solutions.',
              },
            ],
            steps: [
              {
                reasoning: '"Engineer" means Designs solutions.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Engineer** = Designs solutions.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-engineering-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Problem" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How to fix it.",
              },
              {
                id: "b",
                text: "Steps to follow.",
              },
              {
                id: "c",
                text: "Try it out.",
              },
              {
                id: "d",
                text: "Something to solve.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Problem" means Something to solve.',
              },
            ],
            steps: [
              {
                reasoning: '"Problem" means Something to solve.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Problem** = Something to solve.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-engineering-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Solution" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Steps to follow.",
              },
              {
                id: "b",
                text: "How to fix it.",
              },
              {
                id: "c",
                text: "Try it out.",
              },
              {
                id: "d",
                text: "Make better.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Solution" means How to fix it.',
              },
            ],
            steps: [
              {
                reasoning: '"Solution" means How to fix it.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Solution** = How to fix it.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u8-engineering-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Process" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Try it out.",
              },
              {
                id: "b",
                text: "Make better.",
              },
              {
                id: "c",
                text: "What made of.",
              },
              {
                id: "d",
                text: "Steps to follow.",
              },
            ],
            correctChoiceId: "d",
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
          id: "sci2-u8-engineering-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Test" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Make better.",
              },
              {
                id: "b",
                text: "Try it out.",
              },
              {
                id: "c",
                text: "What made of.",
              },
              {
                id: "d",
                text: "What it must do.",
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
          id: "sci2-u8-engineering-review-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Engineering Review\". Using the meanings given in the table, (i) state the meaning of \"Engineer\"; and (ii) explain how \"Problem\" is relevant to Engineering review.",
          figure: acctTable(["Term","Definition"],[["\"Engineer\"","\"Designs solutions.\""],["\"Problem\"","\"Something to solve.\""],["\"Solution\"","\"How to fix it.\""],["\"Process\"","\"Steps to follow.\""],["\"Test\"","\"Try it out.\""],["\"Improve\"","\"Make better.\""]],{title:"Engineering Review",caption:"Key vocabulary for Engineering Review"}),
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
                reasoning: "Recall the definition of \"Engineer\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Engineer\" to explain its role in Engineering review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Problem\" from the table to explain its relevance to Engineering review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Engineer\" and \"Problem\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
