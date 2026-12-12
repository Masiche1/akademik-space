import type { Lesson } from "../../../types.ts";
import {
  fluidPressureFigure,
  forceDiagram,
  graphFigure,
  labeledFigure,
  line,
  vectorFigure,
} from "../figures.ts";

export const lessonp21: Lesson = {
  id: "olphys-u2-lesson-2-1",
  code: "2-1",
  title: "Forces, Momentum and Pressure",
  goal: "I CAN describe forces, momentum, pressure and their calculations.",
  standards: ["5054 2.1", "5054 2.2", "5054 2.3"],
  vocabulary: [
    {
      term: "Force",
      definition:
        "Push or pull measured in newtons (N); changes motion or shape.",
    },
    { term: "Weight", definition: "Force of gravity on a mass: W = mg." },
    {
      term: "Mass",
      definition: "Amount of matter (kg); weight depends on gravity.",
    },
    { term: "Momentum", definition: "Mass × velocity (kg m/s); vector." },
    { term: "Impulse", definition: "Force × time = change in momentum." },
    { term: "Pressure", definition: "Force per unit area (Pa = N/m²)." },
    { term: "Density", definition: "Mass per unit volume (kg/m³)." },
    {
      term: "Friction",
      definition: "Force opposing relative motion between surfaces.",
    },
  ],
  concepts: [
    {
      id: "olphys-u2-forces-momentum",
      title: "Forces and momentum",
      skill: "Calculate weight, momentum, impulse and describe Newton's laws.",
      lesson: {
        sections: [
          {
            heading: "Weight and momentum",
            figure: vectorFigure({
              vectors: [
                { label: "weight W=mg", deg: 270, len: 2.4 },
                { label: "momentum p=mv", deg: 0, len: 2.6 },
              ],
              view: { x: [-1, 4], y: [-3, 2] },
              caption: "Weight is a force; momentum is mass × velocity.",
            }),
            body: "**W = mg** (g ≈ 9.8 or 10 N/kg).\n**p = mv** (momentum).\n**F = ma** (Newton's 2nd law).\n**Impulse = FΔt = Δ(mv)** — same momentum change, longer time = smaller force (crumple zones).",
          },
          {
            heading: "Newton's laws",
            figure: forceDiagram({
              body: { label: "object" },
              forces: [
                { label: "applied F", deg: 0, len: 2.4 },
                { label: "weight W", deg: 270, len: 2 },
              ],
              caption:
                "Newton's laws relate resultant force, mass and acceleration.",
            }),
            body: "1. Object stays at rest/uniform motion unless acted on by force.\n2. F = ma.\n3. Every action has equal opposite reaction.",
          },
          {
            heading: "Friction",
            figure: forceDiagram({
              body: { label: "moving object" },
              forces: [
                { label: "driving force", deg: 0, len: 2.6 },
                { label: "friction", deg: 180, len: 1.8 },
              ],
              caption: "Friction opposes relative motion.",
            }),
            body: "Opposes motion; useful (walking, braking) or wasteful (heat). Reduced by lubricants, bearings, streamlining.",
          },
        ],
        keyFormulas: [
          { name: "Weight", statement: "$W = mg$" },
          { name: "Momentum", statement: "$p = mv$" },
          { name: "Newton's 2nd", statement: "$F = ma$" },
          { name: "Impulse", statement: "$F\\Delta t = \\Delta(mv)$" },
        ],
        workedExample: {
          figure: forceDiagram({
            body: { label: "2 kg" },
            forces: [
              { label: "F=ma", deg: 0, len: 2.6 },
              { label: "weight", deg: 270, len: 1.4 },
            ],
            caption: "F = ma = 2 × 3 = 6 N.",
          }),
          problem: "A 2 kg mass accelerates at 3 m/s². Find the force.",
          solution: "F = ma = 2 × 3 = 6 N.",
        },
      },
      questions: [
        {
          id: "olphys-u2-forces-momentum-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton" },
              { id: "b", text: "Pascal" },
              { id: "c", text: "Joule" },
              { id: "d", text: "Watt" },
            ],
            correctChoiceId: "a",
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
                working: "\\text{N}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Newton",
            commonErrors: ["Joule = energy."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the weight of a 5 kg mass (g = 9.8 N/kg).",
          figure: forceDiagram({
            body: { label: "5 kg" },
            forces: [{ label: "W=mg", deg: 270, len: 2.2 }],
            caption: "Weight = mg.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Weight",
                statement: "W = mg = 5×9.8 = 49 N.",
              },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "W = 5 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "49 \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "49 N",
            commonErrors: ["Using mass as weight — weight needs g."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1000 kg car accelerates at 2 m/s². Calculate the force needed.",
          figure: forceDiagram({
            body: { label: "1000 kg" },
            forces: [
              { label: "F=ma", deg: 0, len: 2.4 },
              { label: "weight", deg: 270, len: 1.3 },
            ],
            caption: "Required force = 1000 × 2 = 2000 N.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma",
                statement: "F = 1000×2 = 2000 N.",
              },
            ],
            steps: [
              {
                reasoning: "Apply F=ma.",
                working: "F = 1000 \\times 2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2000 N.", marks: 1, markCode: "A" },
              { reasoning: "State with units.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "2000 N (2 kN)",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain how crumple zones reduce injury in collisions using impulse.",
          parts: [
            {
              label: "a",
              prompt: "State the impulse-momentum relationship.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how increasing collision time helps.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give one other safety feature using this principle.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "FΔt = Δ(mv); longer time → smaller force.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Impulse = F×time.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "= change in momentum.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Same Δp, longer Δt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Force reduced.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Crumple zone extends stopping time.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Airbags / seatbelts.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Same principle.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) FΔt=Δp (b) longer time→smaller force (c) airbags",
            commonErrors: [
              "In (b) saying 'reduces momentum' — it reduces FORCE.",
            ],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of momentum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Joule" },
              { id: "b", text: "kg m/s" },
              { id: "c", text: "Pascal" },
              { id: "d", text: "Newton" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Momentum unit",
                statement: "p = mv → kg m/s.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{kg m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** kg m/s",
            commonErrors: ["Newton is force, not momentum."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the momentum of a 2 kg object moving at 7 m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "momentum", answer: 14, unit: "kg m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Momentum", statement: "p = mv." },
            ],
            steps: [
              {
                reasoning: "p = 2 × 7.",
                working: "p = mv = 2 \\times 7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 14 kg m/s.",
                working: "p = 14 \\text{ kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14 kg m/s",
            commonErrors: ["Quoting kg or m/s separately."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Newton's third law of motion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 3rd",
                statement: "Every action has an equal and opposite reaction.",
              },
            ],
            steps: [
              { reasoning: "State law.", marks: 1, markCode: "M" },
              {
                reasoning: "Mention equal, opposite, different objects.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Every action force has an equal and opposite reaction force; the two forces act on different objects.",
            commonErrors: [
              "Saying forces cancel — they act on different objects.",
            ],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 3 kg mass accelerates at 4 m/s². What resultant force acts on it?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "12 N" },
              { id: "b", text: "1.33 N" },
              { id: "c", text: "0.75 N" },
              { id: "d", text: "7 N" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F=ma", statement: "F = 3×4 = 12 N." },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "F = ma = 3 \\times 4 = 12",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 12 N",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A force of 60 N acts on a stationary object for 0.5 s. Calculate the impulse delivered.",
          response: {
            type: "numeric",
            parts: [{ label: "impulse", answer: 30, unit: "N s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "Impulse = FΔt = Δ(mv).",
              },
            ],
            steps: [
              {
                reasoning: "Impulse = F × t.",
                working: "\\text{impulse} = F \\Delta t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 60 × 0.5.",
                working: "60 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 30 N s.",
                working: "30 \\text{ N s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 N s",
            commonErrors: ["Dividing force by time instead of multiplying."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between mass and weight.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mass vs weight",
                statement:
                  "Mass is amount of matter (kg); weight = mg is a force (N).",
              },
            ],
            steps: [
              {
                reasoning: "Mass: amount of matter, constant everywhere.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weight: force due to gravity, W = mg.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weight varies with g; mass does not.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mass is the amount of matter in an object (kg) and is constant; weight is the gravitational force on it, W = mg (N), which changes with gravitational field strength.",
            commonErrors: ["Treating them as the same quantity."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which situation best illustrates Newton's first law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A ball speeding up when thrown" },
              { id: "b", text: "A rocket accelerating upward" },
              { id: "c", text: "A car turning a corner" },
              { id: "d", text: "A book remaining at rest on a table" },
            ],
            correctChoiceId: "d",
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
                reasoning: "Book stays at rest with zero resultant force.",
                working: "\\text{no force} \\Rightarrow \\text{no change}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A book remaining at rest on a table",
            commonErrors: [
              "Choosing an accelerating example — that needs a force.",
            ],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 0.5 kg ball moving at 10 m/s is struck and moves off at 15 m/s in the same direction in 0.02 s. (a) Calculate the change in momentum. (b) Calculate the average force exerted.",
          response: {
            type: "numeric",
            parts: [
              { label: "change in momentum", answer: 2.5, unit: "kg m/s" },
              { label: "average force", answer: 125, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "FΔt = Δ(mv); F = Δp/Δt.",
              },
            ],
            steps: [
              {
                reasoning: "Δp = m(v−u) = 0.5×(15−10).",
                working: "\\Delta p = 0.5 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2.5 kg m/s.",
                working: "\\Delta p = 2.5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "F = Δp/Δt = 2.5/0.02.",
                working: "F = \\frac{2.5}{0.02}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 125 N.",
                working: "F = 125 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2.5 kg m/s (b) 125 N",
            commonErrors: ["Using 15−0 instead of 15−10 for Δv."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how Newton's second law relates force, mass and acceleration, using an example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 2nd",
                statement:
                  "F = ma — resultant force produces acceleration proportional to force, inversely proportional to mass.",
              },
            ],
            steps: [
              { reasoning: "State F = ma.", marks: 1, markCode: "M" },
              {
                reasoning: "Bigger force → bigger acceleration for same mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Bigger mass → smaller acceleration for same force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Valid example with numbers or scenario.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Newton's second law states F = ma: the resultant force equals mass times acceleration. For a fixed mass, doubling the force doubles acceleration; for a fixed force, doubling the mass halves acceleration — e.g. a 1000 kg car accelerating at 2 m/s² needs 2000 N.",
            commonErrors: ["Not mentioning resultant force."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Two objects have the same momentum. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They must have the same velocity" },
              {
                id: "b",
                text: "The object with larger mass has smaller velocity",
              },
              { id: "c", text: "They must have the same mass" },
              { id: "d", text: "Momentum is a scalar quantity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "p=mv",
                statement: "Same p: larger m → smaller v.",
              },
            ],
            steps: [
              {
                reasoning: "p = mv constant.",
                working: "p = mv = \\text{const}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** The object with larger mass has smaller velocity",
            commonErrors: ["Forgetting momentum is a vector."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1200 kg car accelerates from 10 m/s to 25 m/s in 15 s. (a) Calculate the change in momentum. (b) Calculate the average resultant force.",
          response: {
            type: "numeric",
            parts: [
              { label: "change in momentum", answer: 18000, unit: "kg m/s" },
              { label: "average force", answer: 1200, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Impulse", statement: "F = Δ(mv)/Δt." },
            ],
            steps: [
              {
                reasoning: "Δp = 1200×(25−10).",
                working: "\\Delta p = 1200 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 18000 kg m/s.",
                working: "\\Delta p = 18000",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "F = 18000/15.",
                working: "F = \\frac{18000}{15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1200 N.",
                working: "F = 1200 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 18000 kg m/s (b) 1200 N",
            commonErrors: ["Using total momentum not the change."],
          },
        },
        {
          id: "olphys-u2-forces-momentum-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A car of mass 800 kg accelerates uniformly from 5 m/s to 17 m/s in 8 s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the change in momentum.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the average resultant force.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State which Newton's law you applied and why.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse/Newton's 2nd",
                statement: "Δp = mΔv; F = Δp/t = ma.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Δp = 800×(17−5).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "= 9600 kg m/s.",
                marks: 1,
                markCode: "A",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              { part: "b", reasoning: "F = 9600/8.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "= 1200 N.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Newton's 2nd law (F=ma / impulse form).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Force causes change in motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State clearly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 9600 kg m/s (b) 1200 N (c) Newton's 2nd law",
            commonErrors: ["In (b) forgetting to divide by time."],
          },
        },
      ],
    },
    {
      id: "olphys-u2-pressure",
      title: "Pressure and density",
      skill:
        "Calculate pressure and density and relate them to practical situations.",
      lesson: {
        sections: [
          {
            heading: "Pressure",
            figure: labeledFigure({
              width: 420,
              height: 220,
              shapes: [
                {
                  t: "rect",
                  x: 80,
                  y: 70,
                  w: 180,
                  h: 80,
                  rx: 8,
                  fill: "url(#g-blue)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                line(70, 110, 250, 110, "#dc2626", 3),
                line(310, 110, 390, 110, "#dc2626", 3),
              ],
              labels: [
                { text: "block", at: [170, 110], anchor: "middle" },
                { text: "force F downward", at: [330, 90], target: [320, 108] },
                {
                  text: "area A",
                  at: [170, 180],
                  target: [170, 152],
                  anchor: "middle",
                },
              ],
              caption: "Pressure = force ÷ area.",
            }),
            body: "**P = F/A** (Pa = N/m²). Same force over smaller area → higher pressure. Why sharp knives/nails work; why tracks/snowshoes spread load.",
          },
          {
            heading: "Density",
            figure: labeledFigure({
              width: 440,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 50,
                  y: 60,
                  w: 120,
                  h: 90,
                  rx: 8,
                  fill: "#dbeafe",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 270,
                  y: 60,
                  w: 120,
                  h: 90,
                  rx: 8,
                  fill: "#fef3c7",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "same volume", at: [110, 170], anchor: "middle" },
                {
                  text: "density = mass ÷ volume",
                  at: [330, 170],
                  anchor: "middle",
                },
              ],
              caption: "Compare masses in equal volumes.",
            }),
            body: "**ρ = m/V** (kg/m³). Float if ρ_object < ρ_fluid. Water = 1000 kg/m³; ice ~917 → floats.",
          },
          {
            heading: "Pressure in fluids",
            figure: fluidPressureFigure({
              caption:
                "Pressure in a fluid increases with depth: P = hρg + P₀.",
            }),
            body: "Increases with depth (P = ρgh). Explains dam design (thicker at base), diving, barometers.",
          },
        ],
        keyFormulas: [
          { name: "Pressure", statement: "$P = \\dfrac{F}{A}$" },
          { name: "Density", statement: "$\\rho = \\dfrac{m}{V}$" },
          { name: "Fluid pressure", statement: "$P = \\rho gh$" },
        ],
        workedExample: {
          figure: labeledFigure({
            width: 420,
            height: 210,
            shapes: [
              {
                t: "rect",
                x: 90,
                y: 80,
                w: 220,
                h: 70,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(80, 115, 320, 115, "#dc2626", 3),
              line(340, 115, 400, 115, "#dc2626", 3),
            ],
            labels: [
              { text: "F=100 N", at: [360, 95], target: [350, 112] },
              {
                text: "A=0.5 m²",
                at: [210, 180],
                target: [210, 152],
                anchor: "middle",
              },
            ],
            caption: "P = F/A.",
          }),
          problem: "A 100 N force acts on 0.5 m². Calculate pressure.",
          solution: "P = 100/0.5 = 200 Pa.",
        },
      },
      questions: [
        {
          id: "olphys-u2-pressure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pascal" },
              { id: "b", text: "Newton" },
              { id: "c", text: "Watt" },
              { id: "d", text: "Joule" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pressure unit",
                statement: "Pascal (Pa).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Pa}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Pascal",
            commonErrors: ["Newton = force."],
          },
        },
        {
          id: "olphys-u2-pressure-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 50 N force acts on 2 m². Calculate pressure.",
          figure: labeledFigure({
            width: 400,
            height: 190,
            shapes: [
              {
                t: "rect",
                x: 100,
                y: 75,
                w: 200,
                h: 60,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(90, 105, 300, 105, "#dc2626", 3),
            ],
            labels: [
              { text: "F=50 N", at: [320, 90], target: [305, 102] },
              {
                text: "A=2 m²",
                at: [200, 170],
                target: [200, 140],
                anchor: "middle",
              },
            ],
            caption: "P = F/A.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure",
                statement: "P = F/A = 50/2 = 25 Pa.",
              },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "P = \\frac{50}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "25 \\text{Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25 Pa",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u2-pressure-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a sharp knife cuts better than a blunt one.",
          figure: labeledFigure({
            width: 460,
            height: 210,
            shapes: [
              {
                t: "path",
                d: "M120 80 L180 150 L120 150 Z",
                fill: "#e0f2fe",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "path",
                d: "M280 80 L340 150 L280 150 Z",
                fill: "#fee2e2",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
            ],
            labels: [
              { text: "sharp — small area", at: [120, 50], anchor: "middle" },
              { text: "blunt — large area", at: [310, 50], anchor: "middle" },
              {
                text: "same force gives larger pressure",
                at: [230, 190],
                anchor: "middle",
              },
            ],
            caption: "Sharp blades reduce area and increase pressure.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "Smaller area → higher pressure for same force.",
              },
            ],
            steps: [
              { reasoning: "Same force applied.", marks: 1, markCode: "M" },
              {
                reasoning: "Sharp edge = smaller area.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "P = F/A → higher pressure.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude cuts easier.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A sharp knife has a much smaller cutting area, so the same force produces much higher pressure, cutting through material easily.",
            commonErrors: ["Saying 'more force' — same force, smaller area."],
          },
        },
        {
          id: "olphys-u2-pressure-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain why objects float or sink based on density.",
          parts: [
            { label: "a", prompt: "State the density formula.", marks: 2 },
            { label: "b", prompt: "Explain floating condition.", marks: 3 },
            { label: "c", prompt: "Give an example and explain.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "ρ=m/V; floats if ρ_obj < ρ_fluid.",
              },
            ],
            steps: [
              { part: "a", reasoning: "ρ = m/V.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Units kg/m³.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Object floats if less dense than fluid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Buoyancy supports weight.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete condition.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ice floats on water (917<1000).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Wood floats, stone sinks.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid example.",
                marks: 1,
                markCode: "B",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) ρ=m/V (b) floats if ρ<fluid (c) ice floats on water",
            commonErrors: [
              "In (b) saying 'lighter' — it's density not weight.",
            ],
          },
        },
        {
          id: "olphys-u2-pressure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of density?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "N/m²" },
              { id: "b", text: "kg m/s" },
              { id: "c", text: "J/kg" },
              { id: "d", text: "kg/m³" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Density unit",
                statement: "ρ = m/V → kg/m³.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{kg/m}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** kg/m³",
            commonErrors: ["Confusing with pressure unit Pa."],
          },
        },
        {
          id: "olphys-u2-pressure-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A block has mass 240 kg and volume 2 m³. Calculate its density.",
          response: {
            type: "numeric",
            parts: [{ label: "density", answer: 120, unit: "kg/m³" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Density", statement: "ρ = m/V." },
            ],
            steps: [
              {
                reasoning: "ρ = 240/2.",
                working: "\\rho = \\frac{240}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 120 kg/m³.",
                working: "\\rho = 120 \\text{ kg/m}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "120 kg/m³",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "olphys-u2-pressure-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the formula for pressure in a fluid at depth h, and what it shows about depth.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Fluid pressure",
                statement: "P = ρgh — increases with depth.",
              },
            ],
            steps: [
              { reasoning: "P = ρgh.", marks: 1, markCode: "M" },
              {
                reasoning: "Pressure increases with depth h.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "P = ρgh; pressure in a fluid increases with depth because h is larger.",
            commonErrors: ["Saying pressure is constant throughout a fluid."],
          },
        },
        {
          id: "olphys-u2-pressure-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A force of 200 N acts on an area of 0.04 m². What is the pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8 Pa" },
              { id: "b", text: "8000 Pa" },
              { id: "c", text: "5000 Pa" },
              { id: "d", text: "50 Pa" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure",
                statement: "P = F/A = 200/0.04 = 5000 Pa.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "P = \\frac{200}{0.04} = 5000",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 5000 Pa",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u2-pressure-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A person of mass 60 kg stands on one foot of area 0.02 m². Calculate the pressure exerted. (g = 10 N/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 30000, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure",
                statement: "P = F/A; weight W = mg.",
              },
            ],
            steps: [
              {
                reasoning: "Weight = 60 × 10 = 600 N.",
                working: "W = mg = 60 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "P = 600/0.02.",
                working: "P = \\frac{600}{0.02}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 30000 Pa.",
                working: "P = 30000 \\text{ Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30000 Pa",
            commonErrors: ["Using mass instead of weight as the force."],
          },
        },
        {
          id: "olphys-u2-pressure-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why heavy vehicles use wide tracks instead of narrow wheels.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "P = F/A; larger area → lower pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Vehicle weight (force) unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Tracks give much larger contact area.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "P = F/A decreases → less sinking into soft ground.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Tracks spread the vehicle's weight over a much larger area, so P = F/A gives a lower pressure and the vehicle does not sink into soft ground.",
            commonErrors: [
              "Saying tracks increase the force — area is what changes.",
            ],
          },
        },
        {
          id: "olphys-u2-pressure-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The pressure in a fluid...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Decreases with depth" },
              { id: "b", text: "Is the same at all depths" },
              { id: "c", text: "Increases with depth" },
              { id: "d", text: "Depends only on the fluid's colour" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Fluid pressure",
                statement: "P = ρgh.",
              },
            ],
            steps: [
              {
                reasoning: "P increases with h.",
                working: "P \\propto h",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Increases with depth",
            commonErrors: ["Thinking pressure is constant in a fluid."],
          },
        },
        {
          id: "olphys-u2-pressure-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A force of 1000 N acts on a piston of area 0.05 m². (a) Calculate the pressure. (b) Calculate the force needed on an area of 0.02 m² to produce the same pressure.",
          response: {
            type: "numeric",
            parts: [
              { label: "pressure", answer: 20000, unit: "Pa" },
              { label: "force", answer: 400, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Pressure", statement: "P = F/A." },
            ],
            steps: [
              {
                reasoning: "P = 1000/0.05.",
                working: "P = \\frac{1000}{0.05}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 20000 Pa.",
                working: "P = 20000 \\text{ Pa}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "F = P×A = 20000×0.02.",
                working: "F = 20000 \\times 0.02",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 400 N.",
                working: "F = 400 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 20000 Pa (b) 400 N",
            commonErrors: [
              "Multiplying pressure by area incorrectly in part (b).",
            ],
          },
        },
        {
          id: "olphys-u2-pressure-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a dam is built much thicker at its base than at the top.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Fluid pressure",
                statement: "P = ρgh increases with depth.",
              },
            ],
            steps: [
              {
                reasoning: "Water pressure greatest at base (largest h).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Base must withstand largest force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Thicker base = larger area → lower pressure on dam material.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude structural requirement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pressure in the water increases with depth (P = ρgh), so the base experiences the greatest force; making the dam thicker there spreads the load over a larger area and provides the strength needed.",
            commonErrors: [
              "Saying water pushes harder because of speed — it's depth.",
            ],
          },
        },
        {
          id: "olphys-u2-pressure-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which object will float in water (density 1000 kg/m³)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gold ring, density 19300 kg/m³" },
              { id: "b", text: "Cork, density 240 kg/m³" },
              { id: "c", text: "Iron nail, density 7900 kg/m³" },
              { id: "d", text: "Steel ball, density 7800 kg/m³" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Floating",
                statement: "Floats if ρ_object < ρ_fluid.",
              },
            ],
            steps: [
              {
                reasoning: "240 < 1000.",
                working: "240 < 1000 \\Rightarrow \\text{floats}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Cork, density 240 kg/m³",
            commonErrors: ["Comparing weight instead of density."],
          },
        },
        {
          id: "olphys-u2-pressure-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A uniform block of mass 80 kg rests on a surface of area 0.4 m². (a) Calculate the pressure on the surface. (b) If the block is turned so only half the area touches the surface, calculate the new pressure. (g = 10 N/kg)",
          response: {
            type: "numeric",
            parts: [
              { label: "original pressure", answer: 2000, unit: "Pa" },
              { label: "new pressure", answer: 4000, unit: "Pa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure",
                statement: "P = F/A; halving area doubles pressure.",
              },
            ],
            steps: [
              {
                reasoning: "W = 80×10 = 800 N.",
                working: "W = mg = 800 \\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "P = 800/0.4 = 2000 Pa.",
                working: "P = \\frac{800}{0.4}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "New A = 0.2 m²; P = 800/0.2.",
                working: "P = \\frac{800}{0.2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 4000 Pa.",
                working: "P = 4000 \\text{ Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2000 Pa (b) 4000 Pa",
            commonErrors: ["Halving the pressure instead of doubling it."],
          },
        },
        {
          id: "olphys-u2-pressure-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Consider pressure, density and floating.",
          parts: [
            {
              label: "a",
              prompt: "State the formula for pressure and its unit.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State the condition for an object to float.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why a needle exerts high pressure but a snowshoe does not.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure/density",
                statement: "P=F/A (Pa); floats if ρ_obj<ρ_fluid.",
              },
            ],
            steps: [
              { part: "a", reasoning: "P = F/A.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Unit pascal = N/m².",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "ρ_object < ρ_fluid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Buoyancy supports weight.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Same force, tiny area vs large area.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "P=F/A: needle high, snowshoe low.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) P=F/A, Pa (b) floats if ρ<fluid (c) needle small area→high P, snowshoe large area→low P",
            commonErrors: ["In (c) saying the force differs — it is the area."],
          },
        },
        {
          id: "cieolp-u2-pressure-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows how gauge pressure in a liquid varies with depth. (a) Calculate the pressure at 15 m depth. (b) Calculate the depth at which the pressure is 1800 Pa. (c) State what the gradient of the graph represents.",
          figure: graphFigure({
            x: [0, 20],
            y: [0, 2400],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [10, 1200],
                  [20, 2400],
                ],
                label: "P-depth",
              },
            ],
            points: [{ at: [15, 1800], label: "(15 m, 1800 Pa)" }],
            caption: "Pressure versus depth for the liquid.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Fluid pressure",
                statement:
                  "$P=h\\rho g$ for gauge pressure; gradient = $\\rho g$.",
              },
            ],
            steps: [
              {
                reasoning: "Read the pressure at 15 m from the graph.",
                working: "P = 1800\\ \\text{Pa}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Use the gradient: 120 Pa per metre, so 1800 Pa corresponds to 15 m.",
                working: "h = \\frac{1800}{120} = 15\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State that the gradient equals rho g.",
                working: "\\text{gradient} = \\rho g",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $1800$ Pa (b) $15$ m (c) $\\rho g$",
            commonErrors: [
              "Reading pressure at the surface instead of using depth.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u2-forces-pressure-notes",
      title: "Forces, momentum and pressure — revision notes",
      summary: "W=mg, p=mv, F=ma, impulse, P=F/A, ρ=m/V.",
      sections: [
        {
          heading: "Key facts",
          body: "W=mg, p=mv, F=ma, impulse FΔt=Δp. P=F/A (smaller area→higher P). ρ=m/V; floats if ρ<fluid. Fluid pressure P=ρgh increases with depth.",
        },
        {
          heading: "Exam technique",
          body: "- Newton's 2nd: F=ma.\n- Impulse: same momentum change, longer time = smaller force.",
        },
      ],
    },
  ],
};
