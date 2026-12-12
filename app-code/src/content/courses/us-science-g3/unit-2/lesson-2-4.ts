import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure } from "../figures.ts";

export const lesson24: Lesson = {
  id: "sci3-u2-lesson-2-4",
  code: "2-4",
  title: "Animal Traits",
  goal: "I CAN describe animal traits and how they help survival.",
  standards: ["LS1.A", "LS1.B"],
  vocabulary: [
    { term: "Trait", definition: "A feature of an animal." },
    { term: "Adaptation", definition: "Feature for survival." },
    { term: "Fur", definition: "Covers body for warmth." },
    { term: "Feathers", definition: "For flight/warmth." },
    { term: "Scales", definition: "Protective covering." },
    { term: "Claws", definition: "For catching prey." },
    { term: "Camouflage", definition: "Blending in." },
    { term: "Speed", definition: "How fast moves." },
  ],
  concepts: [
    {
      id: "sci3-u2-animal-traits",
      title: "Animal traits",
      skill:
        "Describe animal traits (fur, feathers, scales, claws) and how they help survival.",
      lesson: {
        sections: [
          {
            heading: "Traits help survival",
            body: "Animals have **traits** (features) that help them survive — **fur** for warmth, **feathers** for flight, **scales** for protection, **claws** for catching prey.",
            figure: acctTable(
              ["Animal trait", "What it does", "Example animal"],
              [
                ["Fur", "Keeps warm", "polar bear, rabbit"],
                ["Feathers", "Flight and warmth", "eagle, penguin"],
                ["Scales", "Protects the body", "snake, fish"],
                ["Claws", "Catch prey, climb", "cat, eagle"],
                ["Camouflage", "Blends into surroundings", "chameleon, rabbit"],
              ],
              {
                caption:
                  "Each trait is a survival feature — it helps the animal stay warm, fly, hide or catch food.",
              },
            ),
          },
          {
            heading: "Camouflage",
            body: "Some animals use **camouflage** to blend in — chameleons change color, rabbits have brown fur in fall.",
            figure: labeledFigure({
              width: 340,
              height: 200,
              shapes: [
                // Brown background 'forest floor'.
                {
                  t: "rect",
                  x: 20,
                  y: 30,
                  w: 300,
                  h: 140,
                  rx: 10,
                  fill: "#92400e",
                  opacity: 0.55,
                },
                // Brown rabbit.
                { t: "ellipse", cx: 130, cy: 120, rx: 38, ry: 24, fill: "#a16207", stroke: "#713f12", strokeWidth: 2 },
                { t: "circle", cx: 168, cy: 105, r: 15, fill: "#a16207", stroke: "#713f12", strokeWidth: 2 },
                { t: "ellipse", cx: 163, cy: 86, rx: 5, ry: 14, fill: "#a16207", stroke: "#713f12", strokeWidth: 2 },
                { t: "ellipse", cx: 176, cy: 88, rx: 5, ry: 13, fill: "#a16207", stroke: "#713f12", strokeWidth: 2 },
                { t: "circle", cx: 172, cy: 103, r: 2.5, fill: "#1e293b" },
                // Green chameleon on a branch.
                {
                  t: "line",
                  x1: 200,
                  y1: 150,
                  x2: 300,
                  y2: 140,
                  stroke: "#16a34a",
                  strokeWidth: 8,
                },
                { t: "ellipse", cx: 255, cy: 132, rx: 26, ry: 12, fill: "#22c55e", stroke: "#15803d", strokeWidth: 2 },
                { t: "circle", cx: 282, cy: 124, r: 10, fill: "#22c55e", stroke: "#15803d", strokeWidth: 2 },
                { t: "circle", cx: 285, cy: 122, r: 3, fill: "#1e293b" },
              ],
              labels: [
                { text: "rabbit — brown fur blends into soil", at: [60, 60], target: [120, 100], anchor: "end" },
                { text: "chameleon — changes colour", at: [310, 100], target: [270, 125], anchor: "start" },
              ],
              caption:
                "Camouflage helps animals blend into their surroundings and avoid being seen.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Traits",
            statement:
              "Fur + feathers + scales + claws + camouflage = survival features.",
          },
        ],
        workedExample: {
          problem: "Why do polar bears have thick fur?",
          solution:
            "Thick fur keeps them **warm** in the cold arctic — it's an adaptation.",
          figure: acctTable(
            ["Polar bear trait", "How it helps survival"],
            [
              ["Thick fur + fat", "Keeps warm in freezing temperatures"],
              ["White coat", "Camouflage against the snow"],
              ["Webbed paws", "Helps it swim to catch prey"],
            ],
            {
              caption:
                "Thick fur is an adaptation — a trait that helps the polar bear survive the cold.",
            },
          ),
        },
      },
      questions: [
        {
          id: "sci3-u2-animal-traits-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'trait' is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a food",
              },
              {
                id: "b",
                text: "a feature of an animal",
              },
              {
                id: "c",
                text: "a habitat",
              },
              {
                id: "d",
                text: "a toy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Trait = feature of animal.",
              },
            ],
            steps: [
              {
                reasoning: "Trait = feature of animal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a feature of an animal",
            commonErrors: ["Thinks it's a habitat."],
          },
        },
        {
          id: "sci3-u2-animal-traits-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which trait helps birds fly?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "scales",
              },
              {
                id: "b",
                text: "feathers",
              },
              {
                id: "c",
                text: "fur",
              },
              {
                id: "d",
                text: "claws",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Feathers help birds fly.",
              },
            ],
            steps: [
              {
                reasoning: "Feathers help birds fly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "feathers",
            commonErrors: ["Thinks scales help fly."],
          },
        },
        {
          id: "sci3-u2-animal-traits-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Name two animal traits and explain how each helps survival.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Animal traits",
                statement: "2 traits + survival uses.",
              },
            ],
            steps: [
              {
                reasoning: "Names 2 traits + uses.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**e.g., 'Fur keeps warm; claws catch prey.'**",
            commonErrors: ["Cannot name traits.", "No survival uses."],
          },
        },
        {
          id: "sci3-u2-animal-traits-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Camouflage' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "being loud",
              },
              {
                id: "b",
                text: "blending in with surroundings",
              },
              {
                id: "c",
                text: "being fast",
              },
              {
                id: "d",
                text: "having big eyes",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Camouflage = blending in.",
              },
            ],
            steps: [
              {
                reasoning: "Camouflage = blending in.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "blending in with surroundings",
            commonErrors: ["Thinks it's about speed."],
          },
        },
        {
          id: "sci3-u2-animal-traits-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Describe how two animal traits help survival. Give an example animal for each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Animal traits",
                statement: "2 traits + examples.",
              },
            ],
            steps: [
              {
                reasoning: "Describes 2 traits.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gives example animals.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Fur: polar bear stays warm. Camouflage: chameleon hides.'**",
            commonErrors: ["Cannot describe traits.", "No examples."],
          },
        },
        {
          id: "sci3-u2-animal-traits-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Trait" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Feature for survival.",
              },
              {
                id: "b",
                text: "A feature of an animal.",
              },
              {
                id: "c",
                text: "Covers body for warmth.",
              },
              {
                id: "d",
                text: "For flight/warmth.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Trait" means A feature of an animal.',
              },
            ],
            steps: [
              {
                reasoning: '"Trait" means A feature of an animal.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Trait** = A feature of an animal.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u2-animal-traits-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Adaptation" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Covers body for warmth.",
              },
              {
                id: "b",
                text: "For flight/warmth.",
              },
              {
                id: "c",
                text: "Protective covering.",
              },
              {
                id: "d",
                text: "Feature for survival.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Adaptation" means Feature for survival.',
              },
            ],
            steps: [
              {
                reasoning: '"Adaptation" means Feature for survival.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Adaptation** = Feature for survival.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u2-animal-traits-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fur" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "For flight/warmth.",
              },
              {
                id: "b",
                text: "Covers body for warmth.",
              },
              {
                id: "c",
                text: "Protective covering.",
              },
              {
                id: "d",
                text: "For catching prey.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fur" means Covers body for warmth.',
              },
            ],
            steps: [
              {
                reasoning: '"Fur" means Covers body for warmth.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fur** = Covers body for warmth.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "sci3-u2-animal-traits-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows two animals with very different body coverings. Predict which one would struggle if moved to the other's habitat, and explain using the traits shown.",
          figure: acctTable(
            ["Animal", "Body covering", "Where it lives"],
            [
              ["penguin", "thick feathers + fat layer", "cold ocean"],
              ["iguana", "scaly skin, no fur", "hot, sunny rocks"],
            ],
            {
              caption:
                "Compare the body coverings — each is adapted to its own habitat.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Animal traits",
                statement: "Link body coverings to habitat survival.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The penguin would struggle on hot rocks — its thick feathers and fat would overheat it.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "The iguana could also struggle in the cold ocean — scaly skin gives no warmth.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**The penguin would overheat on hot rocks — its feathers and fat are built for the cold, not the heat.**",
            commonErrors: [
              "Says both animals would be fine.",
              "Does not link the covering to temperature.",
            ],
          },
        },
      ],
    },
  ],
};
