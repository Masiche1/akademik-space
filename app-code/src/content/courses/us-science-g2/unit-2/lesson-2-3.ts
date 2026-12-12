import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  statesFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "sci2-u2-lesson-2-3",
  code: "2-3",
  title: "Solids, Liquids, Gases",
  goal: "I CAN observe how matter changes between states.",
  standards: ["NGSS 2-PS1-1"],
  vocabulary: [
    { term: "Freeze", definition: "Liquid to solid." },
    { term: "Melt", definition: "Solid to liquid." },
    { term: "Evaporate", definition: "Liquid to gas." },
    { term: "Condense", definition: "Gas to liquid." },
    { term: "Ice", definition: "Frozen water." },
    { term: "Water", definition: "Liquid water." },
    { term: "Steam", definition: "Water vapor." },
    { term: "Change", definition: "Different state." },
  ],
  concepts: [
    {
      id: "sci2-u2-solids-liquids-gases",
      title: "Matter changes state",
      skill: "Observe how matter changes between solid, liquid and gas states.",
      lesson: {
        sections: [
          {
            heading: "Matter changes",
            figure: statesFigure({caption:"Matter changes"}),
            body: "Matter can **change** states: water **freezes** to ice (liquid to solid), **melts** back to water, **evaporates** to steam (liquid to gas), and **condenses** back to liquid.",
          },
          {
            heading: "Water cycle",
            figure: labeledFigure({width:310,height:140,shapes:[{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2},{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3},{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3},{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3},{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3},{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3},{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2},{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3},{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}],labels:[{text:"sun",at:[55,8],target:[55,22]},{text:"cloud",at:[290,35],target:[225,45]},{text:"rain",at:[290,95],target:[210,95]}],caption:"Water cycle"}),
            body: "These changes happen in the **water cycle**: ice melts, water evaporates, steam condenses into clouds, clouds make rain.",
          },
        ],
        keyFormulas: [
          { name: "Freeze", statement: "Liquid -> solid (cold)." },
          { name: "Melt", statement: "Solid -> liquid (heat)." },
          { name: "Evaporate", statement: "Liquid -> gas (heat)." },
          { name: "Condense", statement: "Gas -> liquid (cool)." },
        ],
        workedExample: {
          figure: statesFigure({caption:"Worked example — Solids, Liquids, Gases"}),
          problem: "What happens to ice when it warms up?",
          solution: "It **melts** — changes from solid to liquid.",
        },
      },
      questions: [
        {
          id: "sci2-u2-solids-liquids-gases-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Melting' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "liquid to solid",
              },
              {
                id: "b",
                text: "solid to liquid",
              },
              {
                id: "c",
                text: "liquid to gas",
              },
              {
                id: "d",
                text: "gas to liquid",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Melting = solid to liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Melting = solid to liquid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**solid to liquid**",
            commonErrors: ["Confuses with freezing."],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Water turning into steam is called...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "melting",
              },
              {
                id: "b",
                text: "evaporating",
              },
              {
                id: "c",
                text: "freezing",
              },
              {
                id: "d",
                text: "condensing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Evaporating = liquid to gas.",
              },
            ],
            steps: [
              {
                reasoning: "Evaporating = liquid to gas.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**evaporating**",
            commonErrors: ["Picks wrong change."],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Describe the water cycle: ice -> water -> steam -> cloud -> rain.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "State changes",
                statement: "Freeze/melt/evaporate/condense.",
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
              "**e.g., 'Ice melts, water evaporates, steam condenses to rain.'**",
            commonErrors: ["Wrong order.", "Cannot describe."],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Condensing' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "gas to liquid",
              },
              {
                id: "b",
                text: "liquid to gas",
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
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Condensing = gas to liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Condensing = gas to liquid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**gas to liquid**",
            commonErrors: ["Confuses with evaporating."],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Observe ice melting and water freezing. Describe both changes.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "State changes",
                statement: "Melt + freeze.",
              },
            ],
            steps: [
              {
                reasoning: "Describes melting.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Describes freezing.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer:
              "**e.g., 'Ice melts to water when warm; water freezes to ice when cold.'**",
            commonErrors: ["Cannot observe.", "Only one change."],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Freeze" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Solid to liquid.",
              },
              {
                id: "b",
                text: "Liquid to solid.",
              },
              {
                id: "c",
                text: "Liquid to gas.",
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
                statement: '"Freeze" means Liquid to solid.',
              },
            ],
            steps: [
              {
                reasoning: '"Freeze" means Liquid to solid.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Freeze** = Liquid to solid.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Melt" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Liquid to gas.",
              },
              {
                id: "b",
                text: "Gas to liquid.",
              },
              {
                id: "c",
                text: "Frozen water.",
              },
              {
                id: "d",
                text: "Solid to liquid.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Melt" means Solid to liquid.',
              },
            ],
            steps: [
              {
                reasoning: '"Melt" means Solid to liquid.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Melt** = Solid to liquid.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Evaporate" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Gas to liquid.",
              },
              {
                id: "b",
                text: "Liquid to gas.",
              },
              {
                id: "c",
                text: "Frozen water.",
              },
              {
                id: "d",
                text: "Liquid water.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Evaporate" means Liquid to gas.',
              },
            ],
            steps: [
              {
                reasoning: '"Evaporate" means Liquid to gas.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Evaporate** = Liquid to gas.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci2-u2-solids-liquids-gases-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Solids, Liquids, Gases\". Using the meanings given in the table, (i) state the meaning of \"Freeze\"; and (ii) explain how \"Melt\" is relevant to Matter changes state.",
          figure: acctTable(["Term","Definition"],[["\"Freeze\"","\"Liquid to solid.\""],["\"Melt\"","\"Solid to liquid.\""],["\"Evaporate\"","\"Liquid to gas.\""],["\"Condense\"","\"Gas to liquid.\""],["\"Ice\"","\"Frozen water.\""],["\"Water\"","\"Liquid water.\""]],{title:"Solids, Liquids, Gases",caption:"Key vocabulary for Solids, Liquids, Gases"}),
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
                reasoning: "Recall the definition of \"Freeze\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Freeze\" to explain its role in Matter changes state.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Melt\" from the table to explain its relevance to Matter changes state.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Freeze\" and \"Melt\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
