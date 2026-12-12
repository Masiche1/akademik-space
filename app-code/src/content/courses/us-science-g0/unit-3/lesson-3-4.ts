import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  forcesFigure,
  labeledFigure,
} from "../figures.ts";

export const lesson34: Lesson = {
  id: "s0-u3-lesson-3-4",
  code: "3-4",
  title: "Observing Motion",
  goal: "I CAN describe how objects move and what makes them move.",
  standards: ["K-PS2-1", "K-PS2-2"],
  vocabulary: [
    { term: "Motion", definition: "Movement." },
    { term: "Fast", definition: "Quick movement." },
    { term: "Slow", definition: "Not quick." },
    { term: "Speed", definition: "How fast." },
    { term: "Direction", definition: "Which way." },
    { term: "Path", definition: "The route something takes." },
    { term: "Cause", definition: "What makes it happen." },
    { term: "Effect", definition: "What happens." },
    { term: "Change", definition: "Something different." },
  ],
  concepts: [
    {
      id: "s0-u3-motion-observe",
      title: "Observing motion",
      skill: "Describe object motion: speed, direction, path and cause.",
      lesson: {
        sections: [
          {
            heading: "Describe motion",
            figure: labeledFigure({width:340,height:220,shapes:[{t:"path",d:"M40 150 Q170 60 300 150",fill:"none",stroke:"#94a3b8",strokeWidth:2,dashed:true},{t:"circle",cx:300,cy:150,r:14,fill:"#e11d48",stroke:"#9f1239",strokeWidth:2},{t:"line",x1:40,y1:190,x2:310,y2:190,stroke:"#16a34a",strokeWidth:3},{t:"line",x1:120,y1:60,x2:120,y2:80,stroke:"#2563eb",strokeWidth:3},{t:"path",d:"M120 80 L115 70 M120 80 L125 70",fill:"none",stroke:"#2563eb",strokeWidth:3}],labels:[{text:"path the ball takes",at:[160,45],target:[170,78]},{text:"ball",at:[315,135],target:[302,140]},{text:"push makes it move",at:[80,55],target:[118,72]}],caption:"Describe motion"}),
            body: "Objects **move** in different ways — **fast** or **slow**, in different **directions**, along different **paths** (straight, curved, zigzag).",
          },
          {
            heading: "Cause and effect",
            figure: forcesFigure({forces:[{name:"gravity",direction:"down"},{name:"push",direction:"right"}],objectLabel:"object",caption:"Cause and effect"}),
            body: "Something **causes** motion — a push, pull, or gravity. The **effect** is the movement we observe.",
          },
        ],
        keyFormulas: [
          {
            name: "Motion",
            statement:
              "Speed + direction + path + cause = describing movement.",
          },
        ],
        workedExample: {
          figure: forcesFigure({forces:[{name:"push",direction:"right"},{name:"pull",direction:"left"},{name:"gravity",direction:"down"}],objectLabel:"object",caption:"Worked example — Observing Motion"}),
          problem:
            "Describe a toy car rolling down a ramp: fast or slow? What direction? What path?",
          solution:
            "**Fast**, moving **down** the ramp, in a **straight** path.",
        },
      },
      questions: [
        {
          id: "s0-u3-motion-observe-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Motion' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "being still",
              },
              {
                id: "b",
                text: "movement",
              },
              {
                id: "c",
                text: "a color",
              },
              {
                id: "d",
                text: "a shape",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Motion = movement.",
              },
            ],
            steps: [
              {
                reasoning: "Motion = movement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**movement**",
            commonErrors: ["Confuses with stillness."],
          },
        },
        {
          id: "s0-u3-motion-observe-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'cause' of motion is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the result",
              },
              {
                id: "b",
                text: "what makes it move",
              },
              {
                id: "c",
                text: "the path",
              },
              {
                id: "d",
                text: "the speed",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Cause = what makes it move.",
              },
            ],
            steps: [
              {
                reasoning: "Cause = what makes it move.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**what makes it move**",
            commonErrors: ["Confuses with effect."],
          },
        },
        {
          id: "s0-u3-motion-observe-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Watch an object move (a ball, a car, a person). Describe: fast/slow, direction, path.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Motion",
                statement: "Speed + direction + path.",
              },
            ],
            steps: [
              {
                reasoning: "Describes motion fully.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**e.g., 'Ball rolled fast down the hill in a curve.'**",
            commonErrors: ["Cannot describe.", "Missing parts."],
          },
        },
        {
          id: "s0-u3-motion-observe-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Path' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "speed",
              },
              {
                id: "b",
                text: "the route something takes",
              },
              {
                id: "c",
                text: "direction only",
              },
              {
                id: "d",
                text: "a cause",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Path = route taken.",
              },
            ],
            steps: [
              {
                reasoning: "Path = route taken.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**route**",
            commonErrors: ["Confuses with direction."],
          },
        },
        {
          id: "s0-u3-motion-observe-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Make an object move. Describe its motion: how fast, which direction, what path, and what caused it.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Motion",
                statement: "Full motion description.",
              },
            ],
            steps: [
              {
                reasoning: "Describes speed + direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Describes path + cause.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'I pushed the ball; it rolled fast to the left in a straight path.'**",
            commonErrors: ["Cannot describe.", "Missing parts."],
          },
        },
        {
          id: "s0-u3-motion-observe-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Motion" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Quick movement.",
              },
              {
                id: "b",
                text: "Movement.",
              },
              {
                id: "c",
                text: "Not quick.",
              },
              {
                id: "d",
                text: "How fast.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Motion" means Movement.',
              },
            ],
            steps: [
              {
                reasoning: '"Motion" means Movement.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Motion** = Movement.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u3-motion-observe-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fast" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Not quick.",
              },
              {
                id: "b",
                text: "How fast.",
              },
              {
                id: "c",
                text: "Which way.",
              },
              {
                id: "d",
                text: "Quick movement.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fast" means Quick movement.',
              },
            ],
            steps: [
              {
                reasoning: '"Fast" means Quick movement.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fast** = Quick movement.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u3-motion-observe-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Slow" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How fast.",
              },
              {
                id: "b",
                text: "Not quick.",
              },
              {
                id: "c",
                text: "Which way.",
              },
              {
                id: "d",
                text: "The route something takes.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Slow" means Not quick.',
              },
            ],
            steps: [
              {
                reasoning: '"Slow" means Not quick.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Slow** = Not quick.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "s0-u3-motion-observe-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Observing Motion\". Using the meanings given in the table, (i) state the meaning of \"Motion\"; and (ii) explain how \"Fast\" is relevant to Observing motion.",
          figure: acctTable(["Term","Definition"],[["\"Motion\"","\"Movement.\""],["\"Fast\"","\"Quick movement.\""],["\"Slow\"","\"Not quick.\""],["\"Speed\"","\"How fast.\""],["\"Direction\"","\"Which way.\""],["\"Path\"","\"The route something takes.\""]],{title:"Observing Motion",caption:"Key vocabulary for Observing Motion"}),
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
                reasoning: "Recall the definition of \"Motion\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Motion\" to explain its role in Observing motion.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Fast\" from the table to explain its relevance to Observing motion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Motion\" and \"Fast\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
