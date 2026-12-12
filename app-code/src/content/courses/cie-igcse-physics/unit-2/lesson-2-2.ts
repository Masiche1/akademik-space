import type { Lesson } from "../../../types.ts";
import { forceDiagram, vectorFigure } from "../figures.ts";

export const lessonp22: Lesson = {
  id: "ciep-u2-lesson-2-2",
  code: "2-2",
  title: "Newton's Laws and Friction",
  goal: "I CAN state and apply Newton's three laws and describe friction.",
  standards: ["0655 2.2"],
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
      id: "ciep-u2-newtons-laws",
      title: "Newton's three laws",
      skill: "State and apply Newton's laws to motion problems.",
      lesson: {
        sections: [
          {
            heading: "First law",
            figure: vectorFigure({
              vectors: [
                { label: "$v$ constant — no resultant force", deg: 0, len: 3 },
              ],
              caption:
                "Newton's 1st law: an object keeps its velocity unless a resultant force acts.",
            }),
            body: "An object remains at rest or in uniform motion **unless a resultant force acts**.\n\nExamples: book on table stays; car continues forward when brakes off (until friction stops).",
          },
          {
            heading: "Second law",
            figure: forceDiagram({
              body: { w: 2, h: 1.4, label: "mass $m$" },
              forces: [{ label: "$F = ma$", deg: 0, len: 2.8 }],
              caption:
                "Newton's 2nd law: acceleration is proportional to the resultant force.",
            }),
            body: "**F = ma** — resultant force = mass × acceleration.\n\n- Larger force → more acceleration\n- Larger mass → less acceleration for same force\n- F in newtons (N), m in kg, a in m/s²",
          },
          {
            heading: "Third law",
            figure: vectorFigure({
              vectors: [
                { label: "action on wall", deg: 0, len: 2.6 },
                { label: "reaction on hand", deg: 180, len: 2.6 },
              ],
              caption:
                "Newton's 3rd law: forces come in equal, opposite pairs on **different** objects.",
            }),
            body: "Every action has an **equal and opposite reaction**.\n\nExamples: walking (foot pushes ground, ground pushes back); rocket (gas down, rocket up); book on table (book pushes table down, table pushes up).",
          },
        ],
        keyFormulas: [
          { name: "Newton's 2nd", statement: "$F = ma$" },
          { name: "Weight", statement: "$W = mg$" },
        ],
        workedExample: {
          problem: "A 2 kg mass accelerates at 5 m/s². Find resultant force.",
          figure: forceDiagram({
            body: { w: 2, h: 1.6, label: "$m = 2$ kg" },
            forces: [{ label: "$F$", deg: 0, len: 2.6 }],
            caption: "$F = ma$.",
          }),
          solution: "F = ma = 2 × 5 = 10 N.",
        },
      },
      questions: [
        {
          id: "ciep-u2-newtons-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State Newton's second law.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F = m/a" },
              { id: "b", text: "a = F/m²" },
              { id: "c", text: "F = ma" },
              { id: "d", text: "F = mv" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** F = ma",
            commonErrors: ["Inverting to F=m/a."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resultant force of 20 N acts on a 4 kg mass. Find acceleration.",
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
          id: "ciep-u2-newtons-laws-q3",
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
          id: "ciep-u2-newtons-laws-q4",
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
          id: "ciep-u2-newtons-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's first law states that an object…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "slows down without any force" },
              {
                id: "b",
                text: "stays at rest or in uniform motion unless a resultant force acts",
              },
              { id: "c", text: "moves only when pushed" },
              { id: "d", text: "always accelerates" },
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
                working: "F_{resultant} = 0 \\Rightarrow a = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** stays at rest or in uniform motion unless a resultant force acts",
            commonErrors: ["Forgetting 'resultant' force."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resultant force of 24 N acts on a 6 kg mass. Calculate its acceleration.",
          response: {
            type: "numeric",
            parts: [{ label: "Acceleration", answer: 4, unit: "m/s²" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "a = F/m." },
            ],
            steps: [
              {
                reasoning: "a = 24/6.",
                working: "a = \\frac{24}{6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4 m/s²",
            commonErrors: ["Multiplying F × m."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Inertia is best described as…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "an object's resistance to change in its motion",
              },
              { id: "b", text: "the force of gravity" },
              { id: "c", text: "the momentum of an object" },
              { id: "d", text: "the speed of an object" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inertia",
                statement: "Resistance to change in motion; related to mass.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{inertia} \\propto m",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** an object's resistance to change in its motion",
            commonErrors: ["Confusing inertia with momentum."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Find the force needed to accelerate an 8 kg mass at 2.5 m/s². (b) Find the mass that accelerates at 3 m/s² under a 45 N force.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Force", answer: 20, unit: "N" },
              { label: "(b) Mass", answer: 15, unit: "kg" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "F = ma; m = F/a." },
            ],
            steps: [
              {
                reasoning: "F = 8 × 2.5.",
                working: "F = 8 \\times 2.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 N.", marks: 1, markCode: "A" },
              {
                reasoning: "m = 45/3.",
                working: "m = \\frac{45}{3}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 15 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 20 N (b) 15 kg",
            commonErrors: ["In (b) multiplying F × a instead of dividing."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give an example that illustrates Newton's first law.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 1st",
                statement: "No resultant force → continues current motion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Valid example: book on table, passenger lurching, car coasting.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Link to law: object stays in state unless force.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete explanation.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "e.g. a book resting on a table stays at rest because no resultant force acts on it — it will only move if a force is applied; or a passenger lurches forward when a bus brakes suddenly.",
            commonErrors: ["Example not clearly linked to the law."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In Newton's third law, the action and reaction forces…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "are equal and opposite but act on different objects",
              },
              { id: "b", text: "act on the same object" },
              { id: "c", text: "cancel each other out completely" },
              { id: "d", text: "are always unequal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 3rd",
                statement: "Action-reaction pairs act on different bodies.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F_{AB} = -F_{BA}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** are equal and opposite but act on different objects",
            commonErrors: ["They don't cancel — different objects."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A resultant force of 18 N produces an acceleration of 6 m/s² — find the mass. (b) Calculate the weight of a 12 kg mass (g = 9.8 N/kg).",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Mass", answer: 3, unit: "kg" },
              { label: "(b) Weight", answer: 117.6, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma, W=mg",
                statement: "m = F/a; W = mg.",
              },
            ],
            steps: [
              {
                reasoning: "m = 18/6.",
                working: "m = \\frac{18}{6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3 kg.", marks: 1, markCode: "A" },
              {
                reasoning: "W = 12 × 9.8.",
                working: "W = 12 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 117.6 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 3 kg (b) 117.6 N",
            commonErrors: ["Mixing up F=ma and W=mg."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A car with its engine off continues moving forward for a while. This is explained by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton's second law" },
              { id: "b", text: "the car's engine still pushing" },
              { id: "c", text: "Newton's third law" },
              {
                id: "d",
                text: "Newton's first law — it keeps its motion until a force (friction) acts",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 1st",
                statement: "Motion continues until resultant force.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{friction stops it eventually}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Newton's first law — it keeps its motion until a force (friction) acts",
            commonErrors: ["Ignoring friction as the stopping force."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how F = ma shows the effect of mass on acceleration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 2nd",
                statement: "a = F/m — larger mass, smaller a for same F.",
              },
            ],
            steps: [
              {
                reasoning: "Acceleration inversely proportional to mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Same force → heavier object accelerates less.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Example: pushing empty vs loaded trolley.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Since a = F/m, for a fixed force the acceleration is smaller for a larger mass — a heavy object is harder to accelerate, which is why mass measures inertia.",
            commonErrors: [
              "Saying heavier objects need more force always — only for same acceleration.",
            ],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The SI unit of force is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pascal" },
              { id: "b", text: "newton" },
              { id: "c", text: "watt" },
              { id: "d", text: "joule" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Force unit",
                statement: "Newton (N).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F = ma \\Rightarrow \\text{N}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** newton",
            commonErrors: ["Pascal is pressure; joule is energy."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A 50 N resultant force acts on a 25 kg trolley on a smooth floor.",
          parts: [
            { label: "a", prompt: "State Newton's first law.", marks: 3 },
            {
              label: "b",
              prompt: "Calculate the trolley's acceleration.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Describe the Newton's third law pair for the trolley pushing on the floor.",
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
                  "1st: no force no change; 2nd: F=ma; 3rd: action-reaction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rest/uniform motion unless resultant force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Condition stated.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "a = 50/25.",
                working: "a = \\frac{50}{25}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 2 m/s².", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit m/s².", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Trolley pushes floor backward.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Floor pushes trolley forward, equal force.",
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
              "(a) 1st law (b) 2 m/s² (c) equal opposite forces on different objects",
            commonErrors: ["In (c) saying forces cancel."],
          },
        },
        {
          id: "ciep-u2-newtons-laws-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A resultant force of 3000 N acts on a 1500 kg car — find the acceleration. (b) What force is needed to give an 800 kg van an acceleration of 1.5 m/s²?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Acceleration", answer: 2, unit: "m/s²" },
              { label: "(b) Force", answer: 1200, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "a = F/m; F = ma." },
            ],
            steps: [
              {
                reasoning: "a = 3000/1500.",
                working: "a = \\frac{3000}{1500}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m/s².", marks: 1, markCode: "A" },
              {
                reasoning: "F = 800 × 1.5.",
                working: "F = 800 \\times 1.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1200 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 2 m/s² (b) 1200 N",
            commonErrors: ["Using weight instead of mass."],
          },
        },
      ],
    },
    {
      id: "ciep-u2-friction",
      title: "Friction and resultant forces",
      skill: "Describe friction, resolve forces and apply to motion.",
      lesson: {
        sections: [
          {
            heading: "Friction",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.4, label: "block pulled →" },
              forces: [
                { label: "$F$ pull", deg: 0, len: 2.8 },
                { label: "$f$ friction", deg: 180, len: 2 },
                { label: "$W$", deg: -90, len: 2.2 },
                { label: "$R$", deg: 90, len: 2.2 },
              ],
              caption:
                "Maximum friction $\\propto$ normal reaction $R$; limiting friction reached before sliding.",
            }),
            body: "Force opposing relative motion between surfaces.\n- Depends on surfaces and normal force\n- Acts opposite to motion (or attempted motion)\n- Useful: walking, braking; harmful: engine wear",
          },
          {
            heading: "Resultant force",
            figure: vectorFigure({
              vectors: [
                { label: "30 N applied", deg: 0, len: 3 },
                { label: "10 N friction", deg: 180, len: 1.6 },
              ],
              resultant: { label: "resultant 20 N", deg: 0, len: 2.6 },
              caption:
                "Resultant = vector sum of all forces; only it produces acceleration ($F = ma$).",
            }),
            body: "Vector sum of all forces. If zero → no acceleration (Newton's 1st). If non-zero → F=ma.",
          },
          {
            heading: "Free body analysis",
            figure: forceDiagram({
              body: { w: 2.6, h: 1.4, label: "10 kg box" },
              forces: [
                { label: "applied 30 N", deg: 0, len: 2.8 },
                { label: "friction 10 N", deg: 180, len: 1.8 },
                { label: "$W = 98$ N", deg: -90, len: 2.4 },
                { label: "$R = 98$ N", deg: 90, len: 2.4 },
              ],
              caption:
                "Draw every force on the object; vertical pair cancels — only horizontal resultant matters.",
            }),
            body: "Draw all forces: weight (down), normal (up), friction (opposes motion), applied force. Find resultant → apply F=ma.",
          },
        ],
        keyFormulas: [
          { name: "Newton's 2nd", statement: "$F_{resultant} = ma$" },
        ],
        workedExample: {
          problem:
            "A 10 kg box on horizontal surface: weight=98N, normal=98N, applied=30N, friction=10N. Find acceleration.",
          figure: forceDiagram({
            body: { w: 2.6, h: 1.4, label: "10 kg box" },
            forces: [
              { label: "applied 30 N", deg: 0, len: 2.8 },
              { label: "friction 10 N", deg: 180, len: 1.8 },
              { label: "$W = 98$ N", deg: -90, len: 2.4 },
              { label: "$R = 98$ N", deg: 90, len: 2.4 },
            ],
            caption: "Resultant = 30 − 10 = 20 N; $a = F/m$.",
          }),
          solution: "Resultant = 30−10 = 20N. a = F/m = 20/10 = 2 m/s².",
        },
      },
      questions: [
        {
          id: "ciep-u2-friction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does friction oppose?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weight" },
              { id: "b", text: "Relative motion between surfaces" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Gravity" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** Relative motion between surfaces",
            commonErrors: ["Friction opposes motion not gravity."],
          },
        },
        {
          id: "ciep-u2-friction-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A car experiences 2000 N driving force and 500 N friction. What is the resultant force?",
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
          id: "ciep-u2-friction-q3",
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
          id: "ciep-u2-friction-q4",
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
          id: "ciep-u2-friction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Friction acts in a direction…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "randomly" },
              {
                id: "b",
                text: "opposite to the relative motion (or attempted motion)",
              },
              { id: "c", text: "in the direction of motion" },
              { id: "d", text: "always downward" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Opposes relative/attempted motion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F_{friction} \\text{ opposes motion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** opposite to the relative motion (or attempted motion)",
            commonErrors: [
              "Only acts when moving — also opposes attempted motion.",
            ],
          },
        },
        {
          id: "ciep-u2-friction-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A car experiences a driving force of 900 N and friction of 300 N. Calculate the resultant force.",
          response: {
            type: "numeric",
            parts: [{ label: "Resultant force", answer: 600, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resultant",
                statement: "Vector sum of opposing forces.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 900 − 300.",
                working: "900 - 300",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 600 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "600 N",
            commonErrors: ["Adding instead of subtracting opposing forces."],
          },
        },
        {
          id: "ciep-u2-friction-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Friction between two surfaces depends mainly on…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the speed of the object only" },
              { id: "b", text: "the mass of the Earth" },
              {
                id: "c",
                text: "the nature of the surfaces and the normal force",
              },
              { id: "d", text: "the colour of the surfaces" },
            ],
            correctChoiceId: "c",
          },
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
                reasoning: "Recall.",
                working: "\\text{surfaces} + N",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** the nature of the surfaces and the normal force",
            commonErrors: ["Not simply 'more mass = more friction'."],
          },
        },
        {
          id: "ciep-u2-friction-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) A 50 N applied force and 15 N friction act on a box — find the resultant force. (b) Find the box's acceleration if its mass is 7 kg.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Resultant force", answer: 35, unit: "N" },
              { label: "(b) Acceleration", answer: 5, unit: "m/s²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma",
                statement: "Resultant = applied − friction; a = F/m.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 50 − 15.",
                working: "50 - 15",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 35 N.", marks: 1, markCode: "A" },
              {
                reasoning: "a = 35/7.",
                working: "a = \\frac{35}{7}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 35 N (b) 5 m/s²",
            commonErrors: ["Using applied force instead of resultant for (b)."],
          },
        },
        {
          id: "ciep-u2-friction-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give three ways friction can be reduced in machines.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reducing friction",
                statement: "Lubricants, bearings, streamlining.",
              },
            ],
            steps: [
              { reasoning: "Lubricants/oil.", marks: 1, markCode: "M" },
              { reasoning: "Ball bearings.", marks: 1, markCode: "M" },
              {
                reasoning: "Streamlining/smoother surfaces.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Use lubricants (oil/grease), replace sliding with rolling using ball bearings, and streamline shapes or use smoother surfaces.",
            commonErrors: [
              "Increasing the normal force — that increases friction.",
            ],
          },
        },
        {
          id: "ciep-u2-friction-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A box is pushed but does not move. Friction at this point is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "greater than the weight" },
              { id: "b", text: "always the same value" },
              { id: "c", text: "equal to the applied force (static friction)" },
              { id: "d", text: "zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Static friction",
                statement: "Friction opposes attempted motion too.",
              },
            ],
            steps: [
              {
                reasoning: "No motion → friction balances applied force.",
                working: "F_{friction} = F_{applied}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** equal to the applied force (static friction)",
            commonErrors: ["Saying friction is zero when not moving."],
          },
        },
        {
          id: "ciep-u2-friction-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1200 kg car experiences a driving force of 3600 N and friction of 600 N. (a) Find the resultant force. (b) Find the acceleration.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Resultant force", answer: 3000, unit: "N" },
              { label: "(b) Acceleration", answer: 2.5, unit: "m/s²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma",
                statement: "Resultant = driving − friction; a = F/m.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 3600 − 600.",
                working: "3600 - 600",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3000 N.", marks: 1, markCode: "A" },
              {
                reasoning: "a = 3000/1200.",
                working: "a = \\frac{3000}{1200}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2.5 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 3000 N (b) 2.5 m/s²",
            commonErrors: ["Using driving force not resultant for (b)."],
          },
        },
        {
          id: "ciep-u2-friction-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When a car brakes, the main force slowing it is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "gravity" },
              { id: "b", text: "friction between the tyres and the road" },
              { id: "c", text: "air resistance only" },
              { id: "d", text: "the engine" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Braking",
                statement: "Tyre-road friction provides braking force.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{friction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** friction between the tyres and the road",
            commonErrors: [
              "Air resistance is small compared to braking friction.",
            ],
          },
        },
        {
          id: "ciep-u2-friction-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "List the forces acting on a box being pulled horizontally along a rough floor, and state the direction of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free body",
                statement:
                  "Weight down, normal up, applied force forward, friction backward.",
              },
            ],
            steps: [
              { reasoning: "Weight (mg) downward.", marks: 1, markCode: "M" },
              { reasoning: "Normal reaction upward.", marks: 1, markCode: "M" },
              {
                reasoning: "Applied force forward; friction backward.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weight downward, normal reaction upward, applied pull horizontally forwards, friction horizontally backwards.",
            commonErrors: [
              "Missing the normal reaction or friction direction.",
            ],
          },
        },
        {
          id: "ciep-u2-friction-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these relies on useful friction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "using oil in an engine" },
              { id: "b", text: "a ball bearing reducing wear" },
              { id: "c", text: "walking without slipping" },
              { id: "d", text: "streamlining a car" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Useful friction",
                statement: "Walking and braking need friction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{walking needs grip}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** walking without slipping",
            commonErrors: ["The others are friction-reduction methods."],
          },
        },
        {
          id: "ciep-u2-friction-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A 20 kg crate is pulled along a horizontal floor with a force of 100 N; friction is 30 N.",
          parts: [
            {
              label: "a",
              prompt: "Define friction and state its direction.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the resultant force on the crate.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Calculate the crate's acceleration.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction",
                statement:
                  "Opposes motion; resultant = applied − friction; a = F/m.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Force opposing relative motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Direction opposite to motion.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Resultant = 100 − 30.",
                working: "100 - 30",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 70 N.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit N.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "a = 70/20.",
                working: "a = \\frac{70}{20}",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 3.5 m/s².", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Unit m/s².", marks: 1, markCode: "B" },
            ],
            finalAnswer:
              "(a) opposes motion, opposite direction (b) 70 N (c) 3.5 m/s²",
            commonErrors: ["In (c) using 100 N not 70 N."],
          },
        },
        {
          id: "ciep-u2-friction-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A 5 kg box is pulled with 35 N against 20 N friction — find the resultant force. (b) What applied force is needed for the box to move at constant velocity (zero acceleration)?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Resultant force", answer: 15, unit: "N" },
              { label: "(b) Applied force", answer: 20, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Resultant",
                statement:
                  "Zero acceleration → zero resultant → applied = friction.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 35 − 20.",
                working: "35 - 20",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 15 N.", marks: 1, markCode: "A" },
              {
                reasoning:
                  "Constant velocity → resultant = 0 → applied = friction.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 15 N (b) 20 N",
            commonErrors: [
              "In (b) thinking force must exceed friction for constant speed — it equals it.",
            ],
          },
        },
        {
          id: "ciep-u2-friction-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The free-body diagram shows a 8 kg sledge being pulled across level snow. An applied force of 45 N acts horizontally; friction is 18 N; weight is 78.4 N and normal reaction is 78.4 N. (a) Calculate the resultant force. (b) Calculate the acceleration. (c) State the direction of the acceleration relative to the applied force.",
          figure: forceDiagram({
            body: { w: 2.6, h: 1.3, label: "8 kg sledge" },
            forces: [
              { label: "applied 45 N", deg: 0, len: 3 },
              { label: "friction 18 N", deg: 180, len: 1.9 },
              { label: "$W = 78.4$ N", deg: -90, len: 2.4 },
              { label: "$R = 78.4$ N", deg: 90, len: 2.4 },
            ],
            caption:
              "Read every arrow from the free-body diagram before resolving.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Resultant & F=ma",
                statement: "F = applied − friction; a = F/m.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant = 45 − 18 = 27 N.",
                working: "45 - 18",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "27 N.", marks: 1, markCode: "A" },
              {
                reasoning: "a = 27/8.",
                working: "a = \\frac{27}{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "= 3.375 m/s² in the direction of the applied force (weight and normal cancel).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 27 N (b) 3.4 m/s² (c) same direction as the applied force",
            commonErrors: [
              "Including weight in the horizontal resultant; adding friction instead of subtracting.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u2-newtons-friction-notes",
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
