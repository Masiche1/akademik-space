import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson35: Lesson = {
  id: "sci2-u3-lesson-3-5",
  code: "3-5",
  title: "Light and Sound Review",
  goal: "I CAN describe light travel, reflection, vibration and uses.",
  standards: ["NGSS 2-PS4-1", "NGSS 2-PS4-2", "NGSS 2-PS4-3"],
  vocabulary: [
    { term: "Light", definition: "What lets us see." },
    { term: "Reflect", definition: "Bounce off." },
    { term: "Mirror", definition: "Reflects clearly." },
    { term: "Sound", definition: "What we hear." },
    { term: "Vibration", definition: "Creates sound." },
    { term: "Loud", definition: "Strong sound." },
    { term: "Quiet", definition: "Soft sound." },
    { term: "Use", definition: "How we use it." },
  ],
  concepts: [
    {
      id: "sci2-u3-light-sound-review",
      title: "Light and sound review",
      skill: "Combine light travel, reflection, vibration and uses.",
      lesson: {
        sections: [
          {
            heading: "All light/sound skills",
            figure: labeledFigure({width:320,height:215,shapes:[{t:"line",x1:170,y1:30,x2:170,y2:190,stroke:"#475569",strokeWidth:5},{t:"line",x1:50,y1:60,x2:170,y2:125,stroke:"#f59e0b",strokeWidth:3},{t:"line",x1:170,y1:125,x2:295,y2:60,stroke:"#f59e0b",strokeWidth:3},{t:"line",x1:170,y1:30,x2:170,y2:190,stroke:"#94a3b8",strokeWidth:1,dashed:true}],labels:[{text:"mirror",at:[185,200],target:[170,185]},{text:"light ray in",at:[95,45],target:[105,88]},{text:"light ray out (bounces)",at:[245,45],target:[240,88]}],caption:"All light/sound skills"}),
            body: "Light travels **straight**, **reflects** off surfaces, and is used to **see** and **signal**. Sound is made by **vibrations**, can be **loud** or **quiet**, and is used to **hear** and **warn**.",
          },
          {
            heading: "Put it together",
            figure: labeledFigure({width:340,height:145,shapes:[{t:"circle",cx:45,cy:60,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:75,y1:50,x2:280,y2:50,stroke:"#f59e0b",strokeWidth:3},{t:"line",x1:75,y1:80,x2:280,y2:80,stroke:"#f59e0b",strokeWidth:3},{t:"line",x1:75,y1:110,x2:280,y2:110,stroke:"#f59e0b",strokeWidth:3},{t:"circle",cx:290,cy:80,r:24,fill:"#fef3c7",stroke:"#b45309",strokeWidth:2},{t:"circle",cx:296,cy:80,r:9,fill:"#1f2937"},{t:"path",d:"M310 70 Q322 80 310 90",fill:"none",stroke:"#b45309",strokeWidth:3}],labels:[{text:"light source",at:[45,25],target:[45,40]},{text:"light travels in straight lines",at:[180,35],target:[180,48]},{text:"eye",at:[325,55],target:[296,62]}],caption:"Put it together"}),
            body: "Describe how light and sound work and how we use them.",
          },
        ],
        keyFormulas: [
          {
            name: "Light/sound review",
            statement:
              "Light travel + reflection + vibration + uses = all skills.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:340,height:145,shapes:[{t:"circle",cx:45,cy:60,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:75,y1:50,x2:280,y2:50,stroke:"#f59e0b",strokeWidth:3},{t:"line",x1:75,y1:80,x2:280,y2:80,stroke:"#f59e0b",strokeWidth:3},{t:"line",x1:75,y1:110,x2:280,y2:110,stroke:"#f59e0b",strokeWidth:3},{t:"circle",cx:290,cy:80,r:24,fill:"#fef3c7",stroke:"#b45309",strokeWidth:2},{t:"circle",cx:296,cy:80,r:9,fill:"#1f2937"},{t:"path",d:"M310 70 Q322 80 310 90",fill:"none",stroke:"#b45309",strokeWidth:3}],labels:[{text:"light source",at:[45,25],target:[45,40]},{text:"light travels in straight lines",at:[180,35],target:[180,48]},{text:"eye",at:[325,55],target:[296,62]}],caption:"Worked example — Light and Sound Review"}),
          problem: "Explain how a flashlight works and how a drum makes sound.",
          solution:
            "Flashlight: light source + travels straight. Drum: vibration creates sound.",
        },
      },
      questions: [
        {
          id: "sci2-u3-light-sound-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Light and sound skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only colors",
              },
              {
                id: "b",
                text: "travel, reflection, vibration, uses",
              },
              {
                id: "c",
                text: "only sounds",
              },
              {
                id: "d",
                text: "only lights",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All light/sound skills.",
              },
            ],
            steps: [
              {
                reasoning: "All light/sound skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all skills**",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe how light travels, how it reflects, and how sound is made.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  [
                    "skill",
                    "All light/sound",
                    "Light travel + reflection + vibration.",
                  ],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  [
                    "skill",
                    "All light/sound",
                    "Light travel + reflection + vibration.",
                  ],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Describes all three.",
                marks: 1,
                markCode: "M1",
              },
            ],
            commonErrors: [
              "**e.g., 'Light travels straight, reflects off surfaces; sound made by vibrations.'**",
            ],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Sound is made by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "light",
              },
              {
                id: "b",
                text: "vibration",
              },
              {
                id: "c",
                text: "color",
              },
              {
                id: "d",
                text: "heat",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Vibration creates sound.",
              },
            ],
            steps: [
              {
                reasoning: "Vibration creates sound.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**vibration**",
            commonErrors: ["Picks wrong cause."],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Light" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Bounce off.",
              },
              {
                id: "b",
                text: "What lets us see.",
              },
              {
                id: "c",
                text: "Reflects clearly.",
              },
              {
                id: "d",
                text: "What we hear.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Light" means What lets us see.',
              },
            ],
            steps: [
              {
                reasoning: '"Light" means What lets us see.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Light** = What lets us see.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Reflect" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reflects clearly.",
              },
              {
                id: "b",
                text: "What we hear.",
              },
              {
                id: "c",
                text: "Creates sound.",
              },
              {
                id: "d",
                text: "Bounce off.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Reflect" means Bounce off.',
              },
            ],
            steps: [
              {
                reasoning: '"Reflect" means Bounce off.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Reflect** = Bounce off.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mirror" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "What we hear.",
              },
              {
                id: "b",
                text: "Reflects clearly.",
              },
              {
                id: "c",
                text: "Creates sound.",
              },
              {
                id: "d",
                text: "Strong sound.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mirror" means Reflects clearly.',
              },
            ],
            steps: [
              {
                reasoning: '"Mirror" means Reflects clearly.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mirror** = Reflects clearly.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sound" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Creates sound.",
              },
              {
                id: "b",
                text: "Strong sound.",
              },
              {
                id: "c",
                text: "Soft sound.",
              },
              {
                id: "d",
                text: "What we hear.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sound" means What we hear.',
              },
            ],
            steps: [
              {
                reasoning: '"Sound" means What we hear.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sound** = What we hear.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Vibration" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Strong sound.",
              },
              {
                id: "b",
                text: "Creates sound.",
              },
              {
                id: "c",
                text: "Soft sound.",
              },
              {
                id: "d",
                text: "How we use it.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Vibration" means Creates sound.',
              },
            ],
            steps: [
              {
                reasoning: '"Vibration" means Creates sound.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Vibration** = Creates sound.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u3-light-sound-review-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Light and Sound Review\". Using the meanings given in the table, (i) state the meaning of \"Light\"; and (ii) explain how \"Reflect\" is relevant to Light and sound review.",
          figure: acctTable(["Term","Definition"],[["\"Light\"","\"What lets us see.\""],["\"Reflect\"","\"Bounce off.\""],["\"Mirror\"","\"Reflects clearly.\""],["\"Sound\"","\"What we hear.\""],["\"Vibration\"","\"Creates sound.\""],["\"Loud\"","\"Strong sound.\""]],{title:"Light and Sound Review",caption:"Key vocabulary for Light and Sound Review"}),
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
                reasoning: "Recall the definition of \"Light\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Light\" to explain its role in Light and sound review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Reflect\" from the table to explain its relevance to Light and sound review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Light\" and \"Reflect\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
