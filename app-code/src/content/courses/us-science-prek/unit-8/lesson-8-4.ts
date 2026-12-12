import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
} from "../figures.ts";

export const lesson84: Lesson = {
  id: "spk-u8-lesson-8-4",
  code: "8-4",
  title: "Review: Body and Senses",
  goal: "I CAN name body parts, match senses and describe healthy habits.",
  standards: ["ELOF-PK.SCI.REVIEW.4"],
  vocabulary: [
    { term: "Body part", definition: "Head, arm, leg, hand, foot, organ." },
    { term: "Sense", definition: "Sight, hearing, smell, taste, touch." },
    { term: "Brain", definition: "Controls body." },
    { term: "Healthy", definition: "Good habits." },
    { term: "Exercise", definition: "Move to stay strong." },
    { term: "Organ", definition: "Special body part." },
    { term: "Skin", definition: "Touch sense." },
    { term: "Tongue", definition: "Taste sense." },
  ],
  concepts: [
    {
      id: "spk-u8-review-body-senses",
      title: "Body and senses review",
      skill: "Combine body parts, senses and healthy habits.",
      lesson: {
        sections: [
          {
            heading: "Body + senses + health",
            figure: labeledFigure({width:320,height:200,shapes:[{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"},{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4}],labels:[{text:"head",at:[255,60],target:[224,78]},{text:"body",at:[40,60],target:[120,100]},{text:"legs",at:[40,185],target:[140,170]}],caption:"Body + senses + health"}),
            body: "Body parts (head, arms, legs, organs) do jobs. Senses (sight, hearing, smell, taste, touch) let us explore. Healthy habits (exercise, sleep, good food, clean) keep us strong.",
          },
          {
            heading: "Put it together",
            figure: labeledFigure({width:320,height:200,shapes:[{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"},{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4}],labels:[{text:"head",at:[255,60],target:[224,78]},{text:"body",at:[40,60],target:[120,100]},{text:"legs",at:[40,185],target:[140,170]}],caption:"Put it together"}),
            body: "Name body parts, match senses, and describe healthy habits for each.",
          },
        ],
        keyFormulas: [
          {
            name: "Review",
            statement:
              "Body parts + senses + health = understanding ourselves.",
          },
        ],
        workedExample: {
          figure: labeledFigure({width:320,height:200,shapes:[{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2},{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"},{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4},{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4}],labels:[{text:"head",at:[255,60],target:[224,78]},{text:"body",at:[40,60],target:[120,100]},{text:"legs",at:[40,185],target:[140,170]}],caption:"Worked example — Review: Body and Senses"}),
          problem: "Match senses to body parts and give a health tip for each.",
          solution:
            "Eyes=sight (rest), ears=hearing (protect), skin=touch (keep clean), tongue=taste (eat well), nose=smell (keep clean).",
        },
      },
      questions: [
        {
          id: "spk-u8-review-body-senses-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "The sense of touch is in the...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "eyes",
              },
              {
                id: "b",
                text: "skin",
              },
              {
                id: "c",
                text: "ears",
              },
              {
                id: "d",
                text: "tongue",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Skin = touch.",
              },
            ],
            steps: [
              {
                reasoning: "Skin = touch.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**skin**",
            commonErrors: ["Picks wrong part."],
          },
        },
        {
          id: "spk-u8-review-body-senses-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which helps keep you healthy?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "eating only candy",
              },
              {
                id: "b",
                text: "getting enough sleep",
              },
              {
                id: "c",
                text: "never exercising",
              },
              {
                id: "d",
                text: "not washing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Sleep is healthy.",
              },
            ],
            steps: [
              {
                reasoning: "Sleep is healthy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**enough sleep**",
            commonErrors: ["Picks unhealthy."],
          },
        },
        {
          id: "spk-u8-review-body-senses-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two body parts, match a sense to each, and give a healthy habit for each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Body + senses + health",
                statement: "Part + sense + habit.",
              },
            ],
            steps: [
              {
                reasoning: "Names 2 parts + senses.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Gives health habits.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Eyes=sight, rest them; legs=walking, exercise them.'**",
            commonErrors: ["Cannot match.", "No health tips."],
          },
        },
        {
          id: "spk-u8-review-body-senses-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Organs are...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "outside the body",
              },
              {
                id: "b",
                text: "inside body parts with special jobs",
              },
              {
                id: "c",
                text: "toys",
              },
              {
                id: "d",
                text: "clothes",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Organs are inside with special jobs.",
              },
            ],
            steps: [
              {
                reasoning: "Organs are inside with special jobs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**inside, special jobs**",
            commonErrors: ["Thinks organs are external."],
          },
        },
        {
          id: "spk-u8-review-body-senses-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Make a 'healthy body' poster: draw body parts, label senses, and add three healthy habits. Explain why each habit helps.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Body + health",
                statement: "Poster with parts, senses, habits.",
              },
            ],
            steps: [
              {
                reasoning: "Includes all elements.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explains health benefits.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'Brain=control, eyes=sight, legs=walk; habits: exercise, sleep, eat well.'**",
            commonErrors: ["Missing elements.", "No explanations."],
          },
        },
        {
          id: "spk-u8-review-body-senses-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Body part" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Sight, hearing, smell, taste, touch.",
              },
              {
                id: "b",
                text: "Head, arm, leg, hand, foot, organ.",
              },
              {
                id: "c",
                text: "Controls body.",
              },
              {
                id: "d",
                text: "Good habits.",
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
                  '"Body part" means Head, arm, leg, hand, foot, organ.',
              },
            ],
            steps: [
              {
                reasoning:
                  '"Body part" means Head, arm, leg, hand, foot, organ.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Body part** = Head, arm, leg, hand, foot, organ.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u8-review-body-senses-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sense" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Controls body.",
              },
              {
                id: "b",
                text: "Good habits.",
              },
              {
                id: "c",
                text: "Move to stay strong.",
              },
              {
                id: "d",
                text: "Sight, hearing, smell, taste, touch.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sense" means Sight, hearing, smell, taste, touch.',
              },
            ],
            steps: [
              {
                reasoning: '"Sense" means Sight, hearing, smell, taste, touch.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sense** = Sight, hearing, smell, taste, touch.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u8-review-body-senses-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Brain" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Good habits.",
              },
              {
                id: "b",
                text: "Controls body.",
              },
              {
                id: "c",
                text: "Move to stay strong.",
              },
              {
                id: "d",
                text: "Special body part.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Brain" means Controls body.',
              },
            ],
            steps: [
              {
                reasoning: '"Brain" means Controls body.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Brain** = Controls body.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u8-review-body-senses-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists the key vocabulary for \"Review: Body and Senses\". Using the meanings given in the table, (i) state the meaning of \"Body part\"; and (ii) explain how \"Sense\" is relevant to Body and senses review.",
          figure: acctTable(["Term","Definition"],[["\"Body part\"","\"Head, arm, leg, hand, foot, organ.\""],["\"Sense\"","\"Sight, hearing, smell, taste, touch.\""],["\"Brain\"","\"Controls body.\""],["\"Healthy\"","\"Good habits.\""],["\"Exercise\"","\"Move to stay strong.\""],["\"Organ\"","\"Special body part.\""]],{title:"Review: Body and Senses",caption:"Key vocabulary for Review: Body and Senses"}),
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
                reasoning: "Recall the definition of \"Body part\" exactly as given in the table.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Apply the meaning of \"Body part\" to explain its role in Body and senses review.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Use the definition of \"Sense\" from the table to explain its relevance to Body and senses review.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\"Body part\" and \"Sense\" defined and applied using the table.",
            commonErrors: ["Answering from memory instead of using the table.","Confusing the two terms."],
          },
        },
      ],
    },
  ],
};
