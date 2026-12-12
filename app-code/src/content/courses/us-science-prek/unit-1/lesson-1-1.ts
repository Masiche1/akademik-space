import type { Lesson } from "../../../types.ts";
import { labeledFigure, acctTable } from "../figures.ts";

export const lesson11: Lesson = {
  id: "spk-u1-lesson-1-1",
  code: "1-1",
  title: "The Five Senses",
  goal: "I CAN name and use my five senses to explore.",
  standards: ["ELOF-PK.SCI.SENSE.1"],
  vocabulary: [
    { term: "Sense", definition: "A way we notice the world." },
    { term: "See", definition: "Use eyes to notice light and color." },
    { term: "Hear", definition: "Use ears to notice sounds." },
    { term: "Touch", definition: "Use skin to notice feel and temperature." },
    { term: "Smell", definition: "Use nose to notice odors." },
    { term: "Taste", definition: "Use tongue to notice flavors." },
  ],
  concepts: [
    {
      id: "spk-u1-five-senses",
      title: "The five senses",
      skill: "Name and use the five senses to explore the world.",
      lesson: {
        sections: [
          {
            heading: "Our senses",
            body: "We have **five senses**: sight (eyes), hearing (ears), touch (skin), smell (nose) and taste (tongue). Each sense lets us notice different things.",
            figure: labeledFigure({
              width: 320,
              height: 230,
              shapes: [
                {
                  t: "circle",
                  cx: 160,
                  cy: 115,
                  r: 72,
                  fill: "url(#g-amber)",
                  opacity: 0.45,
                  stroke: "#d97706",
                  strokeWidth: 2,
                },
                { t: "circle", cx: 132, cy: 100, r: 9, fill: "#1f2937" },
                { t: "circle", cx: 188, cy: 100, r: 9, fill: "#1f2937" },
                {
                  t: "ellipse",
                  cx: 88,
                  cy: 115,
                  rx: 11,
                  ry: 20,
                  fill: "#fde68a",
                  stroke: "#d97706",
                  strokeWidth: 1.5,
                },
                {
                  t: "ellipse",
                  cx: 232,
                  cy: 115,
                  rx: 11,
                  ry: 20,
                  fill: "#fde68a",
                  stroke: "#d97706",
                  strokeWidth: 1.5,
                },
                {
                  t: "path",
                  d: "M160 108 L148 130 L172 130 Z",
                  fill: "#f59e0b",
                  stroke: "#b45309",
                  strokeWidth: 1,
                },
                {
                  t: "path",
                  d: "M132 152 Q160 168 188 152",
                  fill: "none",
                  stroke: "#b45309",
                  strokeWidth: 3,
                },
              ],
              labels: [
                { text: "eyes — see", at: [40, 30], target: [135, 95] },
                { text: "ears — hear", at: [300, 30], target: [228, 100] },
                { text: "nose — smell", at: [40, 205], target: [155, 128] },
                { text: "tongue — taste", at: [300, 205], target: [170, 155] },
                { text: "skin — touch", at: [160, 225], target: [195, 150] },
              ],
              caption: "Our five senses live on and in our body.",
            }),
          },
          {
            heading: "Use them all",
            body: "When you explore, use **all your senses**: What do you see? Hear? Feel? Smell? Taste? Scientists use their senses to observe the world.",
            figure: acctTable(
              ["Sense", "Body part", "What it notices"],
              [
                ["Sight", "Eyes", "Light, color, shape"],
                ["Hearing", "Ears", "Sounds"],
                ["Touch", "Skin", "Feel, temperature"],
                ["Smell", "Nose", "Odors"],
                ["Taste", "Tongue", "Flavors"],
              ],
              {
                title: "The five senses",
                caption: "Each sense notices something different.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Five senses",
            statement:
              "Sight, hearing, touch, smell, taste — each notices something different.",
          },
        ],
        workedExample: {
          problem: "You smell cookies baking. Which sense are you using?",
          solution: "You are using your **nose** — the sense of **smell**.",
          figure: labeledFigure({
            width: 260,
            height: 180,
            shapes: [
              { t: "circle", cx: 90, cy: 110, r: 34, fill: "#b45309" },
              { t: "circle", cx: 90, cy: 110, r: 22, fill: "#d97706" },
              { t: "circle", cx: 80, cy: 104, r: 3, fill: "#451a03" },
              { t: "circle", cx: 100, cy: 104, r: 3, fill: "#451a03" },
              {
                t: "path",
                d: "M70 120 Q90 132 110 120",
                fill: "none",
                stroke: "#451a03",
                strokeWidth: 2,
              },
              { t: "circle", cx: 200, cy: 110, r: 30, fill: "#7c3aed", opacity: 0.7 },
              {
                t: "path",
                d: "M175 80 Q200 60 225 80",
                fill: "none",
                stroke: "#86efac",
                strokeWidth: 3,
              },
              {
                t: "line",
                x1: 200,
                y1: 140,
                x2: 200,
                y2: 165,
                stroke: "#92400e",
                strokeWidth: 4,
              },
            ],
            labels: [
              { text: "cookies", at: [40, 60], target: [80, 80] },
              { text: "smell travels to your nose", at: [200, 30], target: [195, 75] },
            ],
            caption: "Smells travel through the air to your nose.",
          }),
        },
      },
      questions: [
        {
          id: "spk-u1-five-senses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sense do you use to see colors?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "ears",
              },
              {
                id: "b",
                text: "eyes",
              },
              {
                id: "c",
                text: "nose",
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
                statement: "Eyes give us sight — we see colors and shapes.",
              },
            ],
            steps: [
              {
                reasoning: "Eyes give us sight — we see colors and shapes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Eyes (sight)**",
            commonErrors: ["Confuses sight with another sense."],
          },
        },
        {
          id: "spk-u1-five-senses-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sense do you use to hear music?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "eyes",
              },
              {
                id: "b",
                text: "ears",
              },
              {
                id: "c",
                text: "skin",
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
                statement: "Ears give us hearing — we hear sounds.",
              },
            ],
            steps: [
              {
                reasoning: "Ears give us hearing — we hear sounds.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Ears (hearing)**",
            commonErrors: ["Confuses hearing with sight."],
          },
        },
        {
          id: "spk-u1-five-senses-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Name two things you can notice with your sense of touch.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Touch",
                statement: "Feel texture, temperature, shape.",
              },
            ],
            steps: [
              {
                reasoning: "Names 2 touchable properties.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**e.g., 'soft/hard, hot/cold, rough/smooth'**",
            commonErrors: [
              "Cannot name touchable things.",
              "Names non-touchable.",
            ],
          },
        },
        {
          id: "spk-u1-five-senses-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sense tells you if milk is sour?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "eyes",
              },
              {
                id: "b",
                text: "ears",
              },
              {
                id: "c",
                text: "nose/tongue",
              },
              {
                id: "d",
                text: "skin",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "Smell (nose) and taste (tongue) tell you if milk is sour.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Smell (nose) and taste (tongue) tell you if milk is sour.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Nose/tongue**",
            commonErrors: ["Thinks only eyes can tell."],
          },
        },
        {
          id: "spk-u1-five-senses-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explore an object (a toy, a rock, a leaf). Describe what you notice with at least three senses.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Use senses",
                statement: "Observe with sight, touch, smell, etc.",
              },
            ],
            steps: [
              {
                reasoning: "Observes with 3+ senses.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Describes what each sense notices.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**e.g., 'I see it's red, feel it's rough, smell nothing.'**",
            commonErrors: ["Uses only 1 sense.", "Cannot describe."],
          },
        },
        {
          id: "spk-u1-five-senses-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Sense" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use eyes to notice light and color.",
              },
              {
                id: "b",
                text: "A way we notice the world.",
              },
              {
                id: "c",
                text: "Use ears to notice sounds.",
              },
              {
                id: "d",
                text: "Use skin to notice feel and temperature.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Sense" means A way we notice the world.',
              },
            ],
            steps: [
              {
                reasoning: '"Sense" means A way we notice the world.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Sense** = A way we notice the world.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-five-senses-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "See" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use ears to notice sounds.",
              },
              {
                id: "b",
                text: "Use skin to notice feel and temperature.",
              },
              {
                id: "c",
                text: "Use nose to notice odors.",
              },
              {
                id: "d",
                text: "Use eyes to notice light and color.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"See" means Use eyes to notice light and color.',
              },
            ],
            steps: [
              {
                reasoning: '"See" means Use eyes to notice light and color.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**See** = Use eyes to notice light and color.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-five-senses-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Hear" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use skin to notice feel and temperature.",
              },
              {
                id: "b",
                text: "Use ears to notice sounds.",
              },
              {
                id: "c",
                text: "Use nose to notice odors.",
              },
              {
                id: "d",
                text: "Use tongue to notice flavors.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Hear" means Use ears to notice sounds.',
              },
            ],
            steps: [
              {
                reasoning: '"Hear" means Use ears to notice sounds.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Hear** = Use ears to notice sounds.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "spk-u1-five-senses-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Look at the picture. Ben tastes a strawberry. Which body part is Ben using?",
          figure: labeledFigure({
            width: 300,
            height: 180,
            shapes: [
              {
                t: "circle",
                cx: 90,
                cy: 95,
                r: 55,
                fill: "#dc2626",
                opacity: 0.8,
                stroke: "#7f1d1d",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M70 75 Q80 60 95 68 Q105 55 118 68 Q135 62 130 80 Q125 95 105 90 Q85 98 75 85 Q65 80 70 75 Z",
                fill: "#16a34a",
                stroke: "#15803d",
                strokeWidth: 1.5,
              },
              { t: "circle", cx: 230, cy: 95, r: 50, fill: "url(#g-amber)", opacity: 0.5, stroke: "#d97706" },
              { t: "path", d: "M215 70 Q230 60 245 70", fill: "none", stroke: "#7c2d12", strokeWidth: 3 },
              { t: "path", d: "M210 120 Q230 132 250 120", fill: "none", stroke: "#7c2d12", strokeWidth: 3 },
            ],
            labels: [
              { text: "strawberry", at: [30, 30], target: [75, 60] },
              { text: "Ben's face", at: [235, 30], target: [235, 55] },
              { text: "mouth", at: [290, 140], target: [245, 125] },
            ],
            caption: "The picture shows Ben about to taste a strawberry.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "eyes",
              },
              {
                id: "b",
                text: "ears",
              },
              {
                id: "c",
                text: "tongue",
              },
              {
                id: "d",
                text: "skin",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Tasting uses the tongue — the sense of taste.",
              },
            ],
            steps: [
              {
                reasoning: "Tasting uses the tongue — the sense of taste.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Tongue (taste)**",
            commonErrors: ["Confuses taste with smell or sight."],
          },
        },
      ],
    },
  ],
};
