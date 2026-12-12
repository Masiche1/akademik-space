import type { Lesson } from "../../../types.ts";
import { forceDiagram, vectorFigure } from "../figures.ts";

export const lessonp22: Lesson = {
  id: "olphys-u2-lesson-2-2",
  code: "2-2",
  title: "Newton's Laws and Friction",
  goal: "I CAN state and apply Newton's three laws and describe friction.",
  standards: ["5054 2.2"],
  vocabulary: [
    {
      term: "Newton's first law",
      definition:
        "Object stays at rest/uniform motion unless resultant force acts.",
    },
    {
      term: "Newton's second law",
      definition: "F = ma — force = mass × acceleration.",
    },
    {
      term: "Newton's third law",
      definition: "Every action has equal and opposite reaction.",
    },
    { term: "Resultant force", definition: "Vector sum of all forces." },
    {
      term: "Inertia",
      definition: "Resistance of object to change in motion — related to mass.",
    },
    {
      term: "Friction",
      definition: "Force opposing relative motion between surfaces.",
    },
    {
      term: "Normal reaction",
      definition: "Force surface exerts perpendicular to object.",
    },
    { term: "Weight", definition: "W = mg downward force." },
  ],
  concepts: [
    {
      id: "olphys-u2-newtons-laws",
      title: "Newton's three laws",
      skill: "State and apply Newton's laws to motion problems.",
      lesson: {
        sections: [
          {
            heading: "First law",
            figure: forceDiagram({
              body: { label: "object" },
              forces: [
                { label: "forward force", deg: 0, len: 2.4 },
                { label: "backward force", deg: 180, len: 2.4 },
              ],
              caption: "First law: balanced forces mean constant velocity.",
            }),
            body: "An object remains at rest or in uniform motion **unless a resultant force acts**.\n\nExamples: book on table stays; car continues forward when brakes off (until friction stops).",
          },
          {
            heading: "Second law",
            figure: forceDiagram({
              body: { label: "mass m" },
              forces: [
                { label: "resultant F", deg: 0, len: 2.8 },
                { label: "weight", deg: 270, len: 1.4 },
              ],
              caption: "Second law: F = ma.",
            }),
            body: "**F = ma** — resultant force = mass × acceleration.\n\n- Larger force → more acceleration\n- Larger mass → less acceleration for same force\n- F in newtons (N), m in kg, a in m/s²",
          },
          {
            heading: "Third law",
            figure: vectorFigure({
              vectors: [
                { label: "action on object", deg: 0, len: 2.4 },
                { label: "reaction on person", deg: 180, len: 2.4 },
              ],
              view: { x: [-4, 4], y: [-1, 2] },
              caption:
                "Third law: forces are equal, opposite and act on different bodies.",
            }),
            body: "Every action has an **equal and opposite reaction**.\n\nExamples: walking (foot pushes ground, ground pushes back); rocket (gas down, rocket up); book on table (book pushes table down, table pushes up).",
          },
        ],
        keyFormulas: [
          { name: "Newton's 2nd", statement: "$F = ma$" },
          { name: "Weight", statement: "$W = mg$" },
        ],
        workedExample: {
          figure: forceDiagram({
            body: { label: "2 kg" },
            forces: [
              { label: "F=ma", deg: 0, len: 2.6 },
              { label: "weight", deg: 270, len: 1.3 },
            ],
            caption: "F = 2 × 5 = 10 N.",
          }),
          problem: "A 2 kg mass accelerates at 5 m/s². Find resultant force.",
          solution: "F = ma = 2 × 5 = 10 N.",
        },
      },
      questions: [
        {
          id: "olphys-u2-newtons-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State Newton's second law.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F = mv" },
              { id: "b", text: "a = F/m²" },
              { id: "c", text: "F = m/a" },
              { id: "d", text: "F = ma" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Newton's 2nd", statement: "F = ma." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F = ma",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** F = ma",
            commonErrors: ["Inverting to F=m/a."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resultant force of 20 N acts on a 4 kg mass. Find acceleration.",
          figure: forceDiagram({
            body: { label: "4 kg" },
            forces: [{ label: "F=20 N", deg: 0, len: 2.4 }],
            caption: "a = F/m.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "a = F/m." },
            ],
            steps: [
              {
                reasoning: "a = 20/4.",
                working: "a = \\frac{20}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5 m/s²",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain Newton's third law using the example of walking.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 3rd",
                statement: "Action = opposite reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Foot pushes ground backward.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ground pushes foot forward.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Equal and opposite.", marks: 1, markCode: "M" },
              { reasoning: "Conclude motion.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "When walking, your foot pushes backward on the ground (action); the ground pushes forward on your foot with equal force (reaction) — this forward force propels you.",
            commonErrors: [
              "Saying 'forces cancel' — they're on different objects.",
            ],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "State and apply Newton's three laws.",
          parts: [
            { label: "a", prompt: "State first law.", marks: 3 },
            { label: "b", prompt: "State second law with equation.", marks: 3 },
            { label: "c", prompt: "State third law with example.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's laws",
                statement:
                  "1st: no force no change; 2nd: F=ma; 3rd: action-reaction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rest/uniform unless force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Resultant force condition.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "F=ma.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "F resultant force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Units N,kg,m/s².",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Equal opposite reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Example: walking/rocket.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Different objects.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) no force→no change (b) F=ma (c) action=reaction diff objects",
            commonErrors: ["In (c) saying forces cancel — different objects."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's first law states that an object...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speeds up without force" },
              {
                id: "b",
                text: "Stays at rest or in uniform motion unless a resultant force acts",
              },
              { id: "c", text: "Always accelerates" },
              { id: "d", text: "Stops when force is removed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 1st",
                statement: "No resultant force → no change in motion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{no force} \\Rightarrow \\text{no change}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Stays at rest or in uniform motion unless a resultant force acts",
            commonErrors: ["Thinking force is needed to keep moving."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resultant force of 60 N acts on a 12 kg mass. Find its acceleration.",
          response: {
            type: "numeric",
            parts: [{ label: "acceleration", answer: 5, unit: "m/s²" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "a = F/m." },
            ],
            steps: [
              {
                reasoning: "a = 60/12.",
                working: "a = \\frac{60}{12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 5 m/s².",
                working: "a = 5 \\text{ m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 m/s²",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Newton's first law of motion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 1st",
                statement: "Rest or uniform motion unless resultant force.",
              },
            ],
            steps: [
              { reasoning: "State law.", marks: 1, markCode: "M" },
              {
                reasoning: "Mention resultant force condition.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "An object remains at rest or in uniform motion in a straight line unless a resultant external force acts on it.",
            commonErrors: ["Omitting 'resultant' or 'uniform'."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A car of mass 800 kg accelerates at 1.5 m/s². What is the resultant force on it?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1200 N" },
              { id: "b", text: "533 N" },
              { id: "c", text: "801.5 N" },
              { id: "d", text: "0.002 N" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma",
                statement: "F = 800×1.5 = 1200 N.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "F = 800 \\times 1.5 = 1200",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 1200 N",
            commonErrors: ["Dividing mass by acceleration."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A resultant force of 45 N produces an acceleration of 3 m/s² in an object. Calculate the mass of the object.",
          response: {
            type: "numeric",
            parts: [{ label: "mass", answer: 15, unit: "kg" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "m = F/a." },
            ],
            steps: [
              {
                reasoning: "Rearrange F=ma.",
                working: "m = \\frac{F}{a}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = 45/3.",
                working: "m = \\frac{45}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 15 kg.",
                working: "m = 15 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15 kg",
            commonErrors: ["Multiplying 45×3 instead of dividing."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a heavy lorry is harder to accelerate than a small car for the same engine force.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 2nd",
                statement: "a = F/m — larger mass gives smaller acceleration.",
              },
            ],
            steps: [
              { reasoning: "Same force F on both.", marks: 1, markCode: "M" },
              {
                reasoning: "Lorry has much larger mass m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "a = F/m smaller → less acceleration; larger inertia.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "From F = ma, acceleration a = F/m; the lorry's much larger mass means the same force produces a smaller acceleration, so it is harder to speed up (greater inertia).",
            commonErrors: [
              "Saying the lorry has less force — it needs a larger force for same acceleration.",
            ],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A book rests on a table. By Newton's third law, the reaction force to the book's weight acts on...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The book itself" },
              { id: "b", text: "The table (and Earth)" },
              { id: "c", text: "Nothing" },
              { id: "d", text: "The air" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 3rd",
                statement: "Action-reaction pair acts on different objects.",
              },
            ],
            steps: [
              {
                reasoning: "Earth pulls book down; book pulls Earth up.",
                working: "\\text{different objects}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The table (and Earth)",
            commonErrors: ["Thinking the pair acts on the same object."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two horizontal forces act on a 5 kg mass: 30 N forward and 10 N backward. (a) Calculate the resultant force. (b) Calculate the acceleration.",
          figure: vectorFigure({
            vectors: [
              { label: "30 N forward", deg: 0, len: 3 },
              { label: "10 N backward", deg: 180, len: 1 },
            ],
            resultant: { label: "20 N", deg: 0, len: 2 },
            caption: "Two horizontal forces on a 5 kg mass.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "resultant force", answer: 20, unit: "N" },
              { label: "acceleration", answer: 4, unit: "m/s²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resultant force",
                statement: "Vector sum; F=ma uses resultant.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 30 − 10.",
                working: "30 - 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 20 N forward.",
                working: "F = 20 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "a = 20/5.",
                working: "a = \\frac{20}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 4 m/s².",
                working: "a = 4 \\text{ m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 20 N (b) 4 m/s²",
            commonErrors: [
              "Adding the forces instead of subtracting opposing ones.",
            ],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe an example of Newton's third law in rocket propulsion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 3rd",
                statement: "Action = opposite reaction on different objects.",
              },
            ],
            steps: [
              {
                reasoning: "Rocket pushes exhaust gases downward.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gases push rocket upward with equal force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forces equal and opposite.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Acts on different objects (gas vs rocket).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The rocket exerts a downward force on the exhaust gases (action); the gases exert an equal upward force on the rocket (reaction). Because the forces act on different objects, the rocket accelerates upward.",
            commonErrors: [
              "Saying the forces cancel — they act on different objects.",
            ],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which quantity is a measure of an object's inertia?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mass" },
              { id: "b", text: "Momentum" },
              { id: "c", text: "Weight" },
              { id: "d", text: "Velocity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inertia",
                statement: "Resistance to change in motion — depends on mass.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{inertia} \\propto \\text{mass}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Mass",
            commonErrors: ["Confusing inertia with momentum."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A resultant force of 900 N gives a car an acceleration of 0.6 m/s². (a) Calculate the mass of the car. (b) Calculate the resultant force needed to give it an acceleration of 1.5 m/s².",
          response: {
            type: "numeric",
            parts: [
              { label: "mass", answer: 1500, unit: "kg" },
              { label: "force", answer: 2250, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "m=F/a; F=ma." },
            ],
            steps: [
              {
                reasoning: "m = 900/0.6.",
                working: "m = \\frac{900}{0.6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1500 kg.",
                working: "m = 1500 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "F = 1500×1.5.",
                working: "F = 1500 \\times 1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2250 N.",
                working: "F = 2250 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1500 kg (b) 2250 N",
            commonErrors: ["In (b) reusing 900 N instead of the new mass."],
          },
        },
        {
          id: "olphys-u2-newtons-laws-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A bus of mass 12000 kg accelerates uniformly at 0.8 m/s².",
          parts: [
            {
              label: "a",
              prompt: "Calculate the resultant force needed.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State Newton's first law and give an example.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State Newton's third law and give an example.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's laws",
                statement:
                  "F=ma; 1st: no force no change; 3rd: action-reaction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "F = 12000 × 0.8.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 9600 N.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "Rest/uniform unless resultant force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Example: passenger lurches when bus brakes.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Equal opposite reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Example: bus pushes road back, road pushes bus forward.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Different objects noted.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 9600 N (b) 1st law + example (c) 3rd law + example",
            commonErrors: ["In (c) saying forces cancel."],
          },
        },
      ],
    },
    {
      id: "olphys-u2-friction",
      title: "Friction and resultant forces",
      skill: "Describe friction, resolve forces and apply to motion.",
      lesson: {
        sections: [
          {
            heading: "Friction",
            figure: forceDiagram({
              body: { label: "block" },
              forces: [
                { label: "applied force", deg: 0, len: 2.6 },
                { label: "friction", deg: 180, len: 1.8 },
              ],
              caption: "Kinetic friction opposes sliding.",
            }),
            body: "Force opposing relative motion between surfaces.\n- Depends on surfaces and normal force\n- Acts opposite to motion (or attempted motion)\n- Useful: walking, braking; harmful: engine wear",
          },
          {
            heading: "Resultant force",
            figure: vectorFigure({
              vectors: [
                { label: "30 N forward", deg: 0, len: 3 },
                { label: "10 N backward", deg: 180, len: 1 },
              ],
              resultant: { label: "20 N", deg: 0, len: 2 },
              caption: "Resultant force is the vector sum.",
            }),
            body: "Vector sum of all forces. If zero → no acceleration (Newton's 1st). If non-zero → F=ma.",
          },
          {
            heading: "Free body analysis",
            figure: forceDiagram({
              body: { label: "5 kg", w: 3, h: 1.2 },
              forces: [
                { label: "weight", deg: 270, len: 2 },
                { label: "normal", deg: 90, len: 1.8 },
                { label: "applied", deg: 0, len: 2 },
                { label: "friction", deg: 180, len: 1.4 },
              ],
              caption: "Free-body diagram shows every force on the object.",
            }),
            body: "Draw all forces: weight (down), normal (up), friction (opposes motion), applied force. Find resultant → apply F=ma.",
          },
        ],
        keyFormulas: [
          { name: "Newton's 2nd", statement: "$F_{resultant} = ma$" },
        ],
        workedExample: {
          figure: forceDiagram({
            body: { label: "10 kg" },
            forces: [
              { label: "30 N", deg: 0, len: 2.8 },
              { label: "5 N friction", deg: 180, len: 1.5 },
            ],
            caption: "Resultant force and acceleration.",
          }),
          problem:
            "A 10 kg box on horizontal surface: weight=98N, normal=98N, applied=30N, friction=10N. Find acceleration.",
          solution: "Resultant = 30−10 = 20N. a = F/m = 20/10 = 2 m/s².",
        },
      },
      questions: [
        {
          id: "olphys-u2-friction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does friction oppose?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acceleration" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "Relative motion between surfaces" },
              { id: "d", text: "Weight" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Opposes relative motion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{relative motion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Relative motion between surfaces",
            commonErrors: ["Friction opposes motion not gravity."],
          },
        },
        {
          id: "olphys-u2-friction-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A car experiences 2000 N driving force and 500 N friction. What is the resultant force?",
          figure: forceDiagram({
            body: { label: "car" },
            forces: [
              { label: "2000 N driving", deg: 0, len: 2.8 },
              { label: "500 N friction", deg: 180, len: 1.4 },
            ],
            caption: "Resultant = driving - friction.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resultant",
                statement: "Vector sum of forces.",
              },
            ],
            steps: [
              {
                reasoning: "2000 − 500.",
                working: "2000 - 500",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1500 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1500 N",
            commonErrors: ["Adding instead of subtracting opposing forces."],
          },
        },
        {
          id: "olphys-u2-friction-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1500 kg car accelerates at 2 m/s² with 500 N friction. Find driving force.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma",
                statement: "F = ma; include friction.",
              },
            ],
            steps: [
              {
                reasoning: "F_resultant = 1500 × 2 = 3000 N.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Driving = 3000 + 500.", marks: 1, markCode: "M" },
              { reasoning: "= 3500 N.", marks: 1, markCode: "A" },
              { reasoning: "Unit N.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "3500 N",
            commonErrors: ["Forgetting to add friction back."],
          },
        },
        {
          id: "olphys-u2-friction-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain friction and its effects on motion.",
          parts: [
            { label: "a", prompt: "Define friction.", marks: 2 },
            { label: "b", prompt: "Explain useful friction.", marks: 3 },
            {
              label: "c",
              prompt: "Explain harmful friction and reduction.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction",
                statement: "Opposes relative motion; useful/harmful.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Force opposing relative motion.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Walking/braking.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Enables grip.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Wastes energy/wears.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Lubricants/ball bearings.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Streamlining.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) opposes motion (b) walking/braking (c) lubricants/streamline",
            commonErrors: ["Only negative view — friction useful too."],
          },
        },
        {
          id: "olphys-u2-friction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Friction acts in which direction relative to the motion of an object?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It has no direction" },
              { id: "b", text: "In the same direction as motion" },
              { id: "c", text: "Vertically downward" },
              { id: "d", text: "Opposite to the motion (or attempted motion)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Opposes relative motion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{opposes motion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Opposite to the motion (or attempted motion)",
            commonErrors: ["Friction direction is not always downward."],
          },
        },
        {
          id: "olphys-u2-friction-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A horizontal force of 40 N just fails to move a box; a force of 40 N then moves it at constant speed. What is the friction force?",
          response: {
            type: "numeric",
            parts: [{ label: "friction", answer: 40, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction",
                statement:
                  "At constant speed or just moving, friction equals applied force.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Constant speed → zero resultant → friction = applied.",
                working: "F_{friction} = 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 40 N.",
                working: "40 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 N",
            commonErrors: ["Saying friction is zero because it moves."],
          },
        },
        {
          id: "olphys-u2-friction-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two factors that affect the friction between two surfaces.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Friction",
                statement: "Depends on surfaces and normal force.",
              },
            ],
            steps: [
              {
                reasoning: "Nature/types of the surfaces in contact.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Normal reaction force pressing surfaces together.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The nature of the surfaces in contact (roughness/materials) and the normal reaction force pressing them together.",
            commonErrors: [
              "Listing speed — at O level speed is not the main factor.",
            ],
          },
        },
        {
          id: "olphys-u2-friction-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 4 kg object experiences a resultant force of 20 N. What is its acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0.2 m/s²" },
              { id: "b", text: "5 m/s²" },
              { id: "c", text: "80 m/s²" },
              { id: "d", text: "16 m/s²" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma",
                statement: "a = 20/4 = 5 m/s².",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "a = \\frac{20}{4} = 5",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 5 m/s²",
            commonErrors: ["Using total force without resolving friction."],
          },
        },
        {
          id: "olphys-u2-friction-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "A 1000 kg car experiences a driving force of 3000 N and a friction force of 1000 N. (a) Calculate the resultant force. (b) Calculate the acceleration.",
          response: {
            type: "numeric",
            parts: [
              { label: "resultant force", answer: 2000, unit: "N" },
              { label: "acceleration", answer: 2, unit: "m/s²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resultant",
                statement: "F_resultant = driving − friction; a = F/m.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 3000 − 1000.",
                working: "3000 - 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2000 N.",
                working: "F = 2000 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "a = 2000/1000.",
                working: "a = \\frac{2000}{1000}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2 m/s².",
                working: "a = 2 \\text{ m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2000 N (b) 2 m/s²",
            commonErrors: ["Using driving force alone for acceleration."],
          },
        },
        {
          id: "olphys-u2-friction-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how friction enables a person to walk.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction",
                statement: "Friction provides grip/opposes slipping.",
              },
            ],
            steps: [
              {
                reasoning: "Foot pushes backward on ground.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Friction acts forward on foot preventing slip.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This forward force propels the walker.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "When walking, the foot pushes backward on the ground; friction acts forward on the foot, providing grip. Without friction the foot would slip and no forward force would propel the person.",
            commonErrors: ["Describing friction only as a hindrance."],
          },
        },
        {
          id: "olphys-u2-friction-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When the resultant force on a moving object is zero, the object...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stops immediately" },
              { id: "b", text: "Continues at constant velocity" },
              { id: "c", text: "Must be stationary" },
              { id: "d", text: "Accelerates" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 1st",
                statement: "Zero resultant force → no acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "a = F/m = 0.",
                working: "F = 0 \\Rightarrow a = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Continues at constant velocity",
            commonErrors: ["Forgetting it could already be moving."],
          },
        },
        {
          id: "olphys-u2-friction-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An 800 kg car experiences a driving force of 2400 N and a friction force of 400 N. (a) Calculate the acceleration. (b) Calculate the driving force needed for an acceleration of 3 m/s².",
          response: {
            type: "numeric",
            parts: [
              { label: "acceleration", answer: 2.5, unit: "m/s²" },
              { label: "driving force", answer: 2800, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma",
                statement: "Driving = ma + friction.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 2400 − 400 = 2000 N; a = 2000/800.",
                working: "a = \\frac{2000}{800}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2.5 m/s².",
                working: "a = 2.5 \\text{ m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Need resultant = 800×3 = 2400 N; driving = 2400+400.",
                working: "F = 2400 + 400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2800 N.",
                working: "F = 2800 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2.5 m/s² (b) 2800 N",
            commonErrors: ["Forgetting to add friction back in part (b)."],
          },
        },
        {
          id: "olphys-u2-friction-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A horizontal force of 50 N is applied to a box on a rough surface but the box does not move. Explain this using forces.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Static friction",
                statement:
                  "Friction matches applied force up to a limit; zero resultant → no motion.",
              },
            ],
            steps: [
              {
                reasoning: "Friction acts opposite to applied force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Friction equals 50 N (balances it).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Resultant force is zero.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Newton's 1st law → no acceleration, box stays still.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Static friction acts opposite to the 50 N push and equals it, so the resultant force is zero; by Newton's first law the box does not accelerate and remains stationary.",
            commonErrors: [
              "Saying friction is zero when the box doesn't move.",
            ],
          },
        },
        {
          id: "olphys-u2-friction-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which method is most effective at reducing friction between moving parts?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing the contact area" },
              { id: "b", text: "Adding lubricant or using ball bearings" },
              { id: "c", text: "Pressing the surfaces harder together" },
              { id: "d", text: "Roughening the surfaces" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Friction reduction",
                statement: "Lubricants/ball bearings reduce friction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{lubricant} \\Rightarrow \\text{less friction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Adding lubricant or using ball bearings",
            commonErrors: ["Thinking rougher surfaces reduce friction."],
          },
        },
        {
          id: "olphys-u2-friction-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 10 kg mass on a smooth horizontal surface is pulled by a 30 N force while friction is 5 N. (a) Calculate the resultant force. (b) Calculate the acceleration.",
          figure: forceDiagram({
            body: { label: "10 kg" },
            forces: [
              { label: "30 N pull", deg: 0, len: 2.8 },
              { label: "5 N friction", deg: 180, len: 1.5 },
            ],
            caption: "Resultant force before acceleration.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "resultant force", answer: 25, unit: "N" },
              { label: "acceleration", answer: 2.5, unit: "m/s²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resultant",
                statement: "Resultant = applied − friction.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 30 − 5.",
                working: "30 - 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 25 N.",
                working: "F = 25 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "a = 25/10.",
                working: "a = \\frac{25}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2.5 m/s².",
                working: "a = 2.5 \\text{ m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 25 N (b) 2.5 m/s²",
            commonErrors: ["Adding friction to the applied force."],
          },
        },
        {
          id: "olphys-u2-friction-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A 20 kg crate on a horizontal floor is pulled with a 100 N force; friction is 30 N.",
          parts: [
            { label: "a", prompt: "Calculate the resultant force.", marks: 3 },
            {
              label: "b",
              prompt: "Calculate the acceleration of the crate.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain what happens to acceleration if the pulling force is reduced to 30 N.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resultant/friction",
                statement: "Resultant = applied − friction; F=ma.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Resultant = 100 − 30.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 70 N.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              { part: "b", reasoning: "a = 70/20.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "= 3.5 m/s².", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Applied = friction → resultant zero.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "No acceleration (constant velocity or rest).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Newton's 1st law applies.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 70 N (b) 3.5 m/s² (c) zero resultant → no acceleration",
            commonErrors: [
              "In (c) saying it decelerates — it moves at constant velocity.",
            ],
          },
        },
        {
          id: "cieolp-u2-friction-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows the horizontal forces acting on a 5 kg trolley. (a) Calculate the resultant force. (b) Calculate the acceleration. (c) State the direction of the friction force.",
          figure: vectorFigure({
            vectors: [
              { label: "40 N applied", deg: 0, len: 3 },
              { label: "15 N friction", deg: 180, len: 1.4 },
            ],
            resultant: { label: "25 N", deg: 0, len: 2.2 },
            caption: "Horizontal forces on the trolley.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Newton's second law",
                statement: "$F=ma$ and friction opposes motion.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract opposite forces.",
                working: "F = 40 - 15 = 25\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $a=F/m$.",
                working: "a = \\frac{25}{5} = 5\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Friction acts opposite to motion, to the left.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $25$ N (b) $5$ m/s² (c) opposite to motion",
            commonErrors: [
              "Adding the friction force instead of subtracting it.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u2-newtons-friction-notes",
      title: "Newton's laws and friction — revision notes",
      summary: "Three laws, F=ma, friction, resultant forces.",
      sections: [
        {
          heading: "Key facts",
          body: "1st: no force→no change. 2nd: F=ma. 3rd: action=reaction (different objects). Friction opposes relative motion. Resultant=vector sum.",
        },
        {
          heading: "Exam technique",
          body: "- F=ma uses RESULTANT force.\n- Include friction in force balance.\n- 3rd law pairs on different objects.",
        },
      ],
    },
  ],
};
