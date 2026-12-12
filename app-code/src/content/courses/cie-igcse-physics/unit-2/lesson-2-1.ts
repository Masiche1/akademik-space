import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  fluidPressureFigure,
  forceDiagram,
  processFigure,
  vectorFigure,
} from "../figures.ts";

export const lessonp21: Lesson = {
  id: "ciep-u2-lesson-2-1",
  code: "2-1",
  title: "Forces, Momentum and Pressure",
  goal: "I CAN describe forces, momentum, pressure and their calculations.",
  standards: ["0655 2.1", "0655 2.2", "0655 2.3"],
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
      id: "ciep-u2-forces-momentum",
      title: "Forces and momentum",
      skill: "Calculate weight, momentum, impulse and describe Newton's laws.",
      lesson: {
        sections: [
          {
            heading: "Weight and momentum",
            figure: vectorFigure({
              vectors: [
                { label: "$p = mv$ — momentum", deg: 0, len: 3.4 },
                { label: "$W = mg$ — weight", deg: -90, len: 2.4 },
              ],
              caption:
                "Momentum $p = mv$ is mass × velocity (kg m/s); weight $W = mg$ is the gravitational force (N).",
            }),
            body: "**W = mg** (g ≈ 9.8 or 10 N/kg).\n**p = mv** (momentum).\n**F = ma** (Newton's 2nd law).\n**Impulse = FΔt = Δ(mv)** — same momentum change, longer time = smaller force (crumple zones).",
          },
          {
            heading: "Newton's laws",
            figure: processFigure(
              [
                {
                  title: "1st law",
                  subtitle: "steady velocity unless a resultant force acts",
                  icon: "arrow-right",
                },
                {
                  title: "2nd law",
                  subtitle: "$F = ma$ — force = mass × acceleration",
                  icon: "zap",
                },
                {
                  title: "3rd law",
                  subtitle: "every action has an equal, opposite reaction",
                  icon: "repeat",
                },
              ],
              { layout: "row", caption: "Newton's three laws of motion." },
            ),
            body: "1. Object stays at rest/uniform motion unless acted on by force.\n2. F = ma.\n3. Every action has equal opposite reaction.",
          },
          {
            heading: "Friction",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.4, label: "object sliding →" },
              forces: [
                { label: "$F$ applied", deg: 0, len: 2.6 },
                { label: "$f$ friction (opposes motion)", deg: 180, len: 1.8 },
                { label: "$W$", deg: -90, len: 2 },
                { label: "$R$ normal", deg: 90, len: 2 },
              ],
              caption:
                "Friction acts opposite to relative motion (or attempted motion).",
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
          problem: "A 2 kg mass accelerates at 3 m/s². Find the force.",
          figure: forceDiagram({
            body: { w: 2, h: 1.6, label: "$m = 2$ kg" },
            forces: [{ label: "$F = ma$", deg: 0, len: 2.6 }],
            caption: "Resultant force produces acceleration: $F = ma$.",
          }),
          solution: "F = ma = 2 × 3 = 6 N.",
        },
      },
      questions: [
        {
          id: "ciep-u2-forces-momentum-q1",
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
          id: "ciep-u2-forces-momentum-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the weight of a 5 kg mass (g = 9.8 N/kg).",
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
          id: "ciep-u2-forces-momentum-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1000 kg car accelerates at 2 m/s². Calculate the force needed.",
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
          id: "ciep-u2-forces-momentum-q4",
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
          id: "ciep-u2-forces-momentum-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of momentum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "N" },
              { id: "b", text: "Pa" },
              { id: "c", text: "J" },
              { id: "d", text: "kg m/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Momentum unit",
                statement: "kg m/s (p = mv).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "p = mv \\Rightarrow \\text{kg m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** kg m/s",
            commonErrors: ["Newton is force, not momentum."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the momentum of a 5 kg mass moving at 4 m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "Momentum", answer: 20, unit: "kg m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Momentum", statement: "p = mv." },
            ],
            steps: [
              {
                reasoning: "p = 5 × 4.",
                working: "p = 5 \\times 4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 kg m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20 kg m/s",
            commonErrors: ["Using m²v or dividing."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The impulse on an object equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "force × distance" },
              { id: "b", text: "mass × acceleration" },
              { id: "c", text: "momentum ÷ mass" },
              { id: "d", text: "force × time = change in momentum" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Impulse", statement: "FΔt = Δ(mv)." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{impulse} = F \\Delta t",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** force × time = change in momentum",
            commonErrors: ["Force × distance is work, not impulse."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Find the force needed to accelerate a 3 kg mass at 6 m/s². (b) Find the momentum of a 2 kg mass moving at 9 m/s.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Force", answer: 18, unit: "N" },
              { label: "(b) Momentum", answer: 18, unit: "kg m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma, p=mv",
                statement: "F = ma; p = mv.",
              },
            ],
            steps: [
              {
                reasoning: "F = 3 × 6.",
                working: "F = 3 \\times 6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 18 N.", marks: 1, markCode: "A" },
              {
                reasoning: "p = 2 × 9.",
                working: "p = 2 \\times 9",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 18 kg m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 18 N (b) 18 kg m/s",
            commonErrors: ["Units — N for force, kg m/s for momentum."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "State Newton's third law and give a practical example.",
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
                reasoning: "Example: walking/rocket/book on table.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forces act on different objects.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Every action has an equal and opposite reaction — e.g. when walking, the foot pushes backward on the ground and the ground pushes forward on the foot with equal force.",
            commonErrors: ["Pair must act on different objects."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Crumple zones in cars reduce injury because they…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "eliminate friction" },
              { id: "b", text: "reduce the momentum change" },
              { id: "c", text: "increase the car's mass" },
              {
                id: "d",
                text: "increase the collision time, reducing the force",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Impulse",
                statement: "Same Δp over longer t → smaller F.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F = \\frac{\\Delta p}{\\Delta t}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** increase the collision time, reducing the force",
            commonErrors: ["Momentum change stays the same — force reduces."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the weight of a 25 kg mass (g = 9.8 N/kg). (b) Calculate the momentum of a 1500 kg car travelling at 20 m/s.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Weight", answer: 245, unit: "N" },
              { label: "(b) Momentum", answer: 30000, unit: "kg m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W=mg, p=mv",
                statement: "W = mg; p = mv.",
              },
            ],
            steps: [
              {
                reasoning: "W = 25 × 9.8.",
                working: "W = 25 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 245 N.", marks: 1, markCode: "A" },
              {
                reasoning: "p = 1500 × 20.",
                working: "p = 1500 \\times 20",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 30,000 kg m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 245 N (b) 30,000 kg m/s",
            commonErrors: ["Momentum is large — keep powers of ten correct."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which of these quantities is a vector?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time" },
              { id: "b", text: "Mass" },
              { id: "c", text: "Distance" },
              { id: "d", text: "Momentum" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Momentum",
                statement: "p = mv — vector.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{momentum is vector}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Momentum",
            commonErrors: ["Momentum has direction."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what Newton's second law $F = ma$ means physically.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's 2nd",
                statement:
                  "Resultant force causes acceleration proportional to force, inversely to mass.",
              },
            ],
            steps: [
              {
                reasoning: "Resultant force needed for acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Bigger force → bigger acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Bigger mass → less acceleration for same force.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A resultant force is required to change velocity; the acceleration produced is directly proportional to the force and inversely proportional to the mass — F = ma.",
            commonErrors: ["Ignoring 'resultant' — net force matters."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The SI unit of weight is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "kg" },
              { id: "b", text: "J" },
              { id: "c", text: "Pa" },
              { id: "d", text: "N" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Weight unit",
                statement: "Newton (N).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "W = mg \\Rightarrow \\text{N}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** N",
            commonErrors: ["kg is mass."],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A 1200 kg car accelerates uniformly from rest to 20 m/s in 8 s.",
          parts: [
            { label: "a", prompt: "Calculate the acceleration.", marks: 2 },
            {
              label: "b",
              prompt: "Calculate the resultant force using F = ma.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Calculate the final momentum of the car.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Motion",
                statement: "a=v/t; F=ma; p=mv.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "a = 20/8.",
                working: "a = \\frac{20}{8}",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 2.5 m/s².", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "F = 1200 × 2.5.",
                working: "F = 1200 \\times 2.5",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 3000 N.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit N.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "p = mv = 1200 × 20.",
                working: "p = 1200 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "= 24,000 kg m/s.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Momentum increased from zero.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Direction same as motion.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) 2.5 m/s² (b) 3000 N (c) 24,000 kg m/s",
            commonErrors: [
              "In (c) using acceleration instead of final velocity.",
            ],
          },
        },
        {
          id: "ciep-u2-forces-momentum-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 10 kg mass accelerates from rest to 8 m/s in 4 s. (a) Calculate the resultant force. (b) Calculate the impulse delivered.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Force", answer: 20, unit: "N" },
              { label: "(b) Impulse", answer: 80, unit: "N s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F=ma, impulse",
                statement: "a=v/t; F=ma; impulse = Δp = mv.",
              },
            ],
            steps: [
              {
                reasoning: "a = 8/4 = 2 m/s²; F = 10×2.",
                working: "F = 10 \\times \\frac{8}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 N.", marks: 1, markCode: "A" },
              {
                reasoning: "Impulse = Δp = 10 × 8.",
                working: "\\Delta p = 10 \\times 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 80 N s (= kg m/s).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 20 N (b) 80 N s",
            commonErrors: [
              "Impulse = force × time = 20 × 4 = 80 — same answer via either route.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u2-pressure",
      title: "Pressure and density",
      skill:
        "Calculate pressure and density and relate them to practical situations.",
      lesson: {
        sections: [
          {
            heading: "Pressure",
            figure: fluidPressureFigure({
              caption:
                "$P = F/A$ — same force over smaller area gives larger pressure.",
            }),
            body: "**P = F/A** (Pa = N/m²). Same force over smaller area → higher pressure. Why sharp knives/nails work; why tracks/snowshoes spread load.",
          },
          {
            heading: "Density",
            figure: acctTable(
              ["Substance", "Density $\\rho$ (kg/m³)", "Note"],
              [
                ["water", "1000", "reference value"],
                ["air", "≈ 1.2", "very low"],
                ["iron", "≈ 7900", "high"],
              ],
              { caption: "$\\rho = m/V$ — mass per unit volume." },
            ),
            body: "**ρ = m/V** (kg/m³). Float if ρ_object < ρ_fluid. Water = 1000 kg/m³; ice ~917 → floats.",
          },
          {
            heading: "Pressure in fluids",
            figure: fluidPressureFigure({
              caption:
                "$P = h\\rho g + P_0$ — pressure grows with depth $h$; acts equally in all directions.",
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
          problem: "A 100 N force acts on 0.5 m². Calculate pressure.",
          figure: forceDiagram({
            body: { w: 3, h: 0.9, label: "area $A = 0.5\\ \\text{m}^2$" },
            forces: [{ label: "$F = 100$ N", deg: 90, len: 2.4 }],
            caption: "Pressure = force ÷ area, $P = F/A$.",
          }),
          solution: "P = 100/0.5 = 200 Pa.",
        },
      },
      questions: [
        {
          id: "ciep-u2-pressure-q1",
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
          id: "ciep-u2-pressure-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 50 N force acts on 2 m². Calculate pressure.",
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
          id: "ciep-u2-pressure-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a sharp knife cuts better than a blunt one.",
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
          id: "ciep-u2-pressure-q4",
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
          id: "ciep-u2-pressure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Pressure is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "area ÷ force" },
              { id: "b", text: "force × area" },
              { id: "c", text: "mass ÷ volume" },
              { id: "d", text: "force ÷ area" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Pressure", statement: "P = F/A." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = \\frac{F}{A}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** force ÷ area",
            commonErrors: ["Inverting the formula."],
          },
        },
        {
          id: "ciep-u2-pressure-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A force of 80 N acts on an area of 4 m². Calculate the pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure", answer: 20, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Pressure", statement: "P = F/A." },
            ],
            steps: [
              {
                reasoning: "P = 80/4.",
                working: "P = \\frac{80}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 Pa.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20 Pa",
            commonErrors: ["Multiplying F × A."],
          },
        },
        {
          id: "ciep-u2-pressure-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "For the same force, a smaller contact area produces…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the same pressure" },
              { id: "b", text: "no pressure" },
              { id: "c", text: "higher pressure" },
              { id: "d", text: "lower pressure" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "P = F/A — smaller A → larger P.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "A \\downarrow \\Rightarrow P \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** higher pressure",
            commonErrors: ["Thinking larger area gives more pressure."],
          },
        },
        {
          id: "ciep-u2-pressure-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) A force of 100 N acts on 0.25 m² — find the pressure. (b) A block of mass 500 kg has volume 0.5 m³ — find its density.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Pressure", answer: 400, unit: "Pa" },
              { label: "(b) Density", answer: 1000, unit: "kg/m³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P=F/A, ρ=m/V",
                statement: "P = F/A; ρ = m/V.",
              },
            ],
            steps: [
              {
                reasoning: "P = 100/0.25.",
                working: "P = \\frac{100}{0.25}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 400 Pa.", marks: 1, markCode: "A" },
              {
                reasoning: "ρ = 500/0.5.",
                working: "\\rho = \\frac{500}{0.5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1000 kg/m³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 400 Pa (b) 1000 kg/m³",
            commonErrors: ["Decimal division errors."],
          },
        },
        {
          id: "ciep-u2-pressure-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why snowshoes or wide tracks reduce the pressure a person exerts on snow.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "P = F/A — larger area → lower pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Weight (force) stays the same.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wider area distributes force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "P = F/A decreases → less sinking.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The person's weight is unchanged, but the wide surface spreads it over a larger area; since P = F/A, the pressure on the snow is reduced so they sink less.",
            commonErrors: ["Saying weight decreases — it doesn't."],
          },
        },
        {
          id: "ciep-u2-pressure-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Pressure in a fluid such as water…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "depends only on surface area" },
              { id: "b", text: "decreases with depth" },
              { id: "c", text: "is the same at all depths" },
              { id: "d", text: "increases with depth" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fluid pressure",
                statement: "P = ρgh — increases with depth.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = \\rho gh",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** increases with depth",
            commonErrors: ["Thinking pressure is uniform in fluids."],
          },
        },
        {
          id: "ciep-u2-pressure-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the pressure at a depth of 2 m in water (ρ = 1000 kg/m³, g = 9.8 N/kg). (b) Find the density of a 2000 kg block with volume 4 m³.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Pressure", answer: 19600, unit: "Pa" },
              { label: "(b) Density", answer: 500, unit: "kg/m³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P=ρgh, ρ=m/V",
                statement: "P = ρgh; ρ = m/V.",
              },
            ],
            steps: [
              {
                reasoning: "P = 1000 × 9.8 × 2.",
                working: "P = 1000 \\times 9.8 \\times 2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 19,600 Pa.", marks: 1, markCode: "A" },
              {
                reasoning: "ρ = 2000/4.",
                working: "\\rho = \\frac{2000}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 500 kg/m³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 19,600 Pa (b) 500 kg/m³",
            commonErrors: ["Forgetting g in (a); unit errors."],
          },
        },
        {
          id: "ciep-u2-pressure-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A dam is built thicker at the bottom because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "it looks stronger" },
              { id: "b", text: "it saves material at the top only" },
              { id: "c", text: "water is heavier at the bottom" },
              { id: "d", text: "water pressure increases with depth" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fluid pressure",
                statement: "P = ρgh — greatest at base.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P \\propto h",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** water pressure increases with depth",
            commonErrors: ["Pressure is greatest at the base."],
          },
        },
        {
          id: "ciep-u2-pressure-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a sharp nail penetrates wood more easily than a blunt one, using pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "Same force, smaller area → higher pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Same hammer force applied.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Sharp tip = tiny area.", marks: 1, markCode: "M" },
              {
                reasoning: "P = F/A very large → pierces wood.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The same force acts on the nail, but the sharp tip has a much smaller area, so P = F/A gives a very high pressure that pierces the wood easily.",
            commonErrors: ["Saying the sharp nail has more force."],
          },
        },
        {
          id: "ciep-u2-pressure-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "One pascal is equivalent to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 N/m²" },
              { id: "b", text: "1 J/s" },
              { id: "c", text: "1 kg/m³" },
              { id: "d", text: "1 N m" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Pascal", statement: "1 Pa = 1 N/m²." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "1\\ \\text{Pa} = 1\\ \\text{N/m}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 1 N/m²",
            commonErrors: ["Confusing with joule or watt."],
          },
        },
        {
          id: "ciep-u2-pressure-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A wooden block of mass 2 kg and volume 0.004 m³ is placed in water (density 1000 kg/m³).",
          parts: [
            {
              label: "a",
              prompt: "Define pressure and state its formula and unit.",
              marks: 3,
            },
            { label: "b", prompt: "Calculate the block's density.", marks: 3 },
            {
              label: "c",
              prompt:
                "Predict whether the block floats or sinks and justify your answer.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P, ρ",
                statement: "P=F/A (Pa); ρ=m/V; floats if ρ_obj < ρ_fluid.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Pressure = force per unit area.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "P = F/A.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Unit pascal (Pa).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "ρ = 2/0.004.",
                working: "\\rho = \\frac{2}{0.004}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 500 kg/m³.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit kg/m³.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "500 < 1000 → less dense.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Floats.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Justify via buoyancy.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) P=F/A, Pa (b) 500 kg/m³ (c) floats — less dense than water",
            commonErrors: ["In (c) comparing mass not density."],
          },
        },
        {
          id: "ciep-u2-pressure-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A force of 240 N acts on an area of 0.6 m² — find the pressure. (b) What force is needed to produce a pressure of 300 Pa on an area of 2 m²?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Pressure", answer: 400, unit: "Pa" },
              { label: "(b) Force", answer: 600, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P=F/A",
                statement: "P = F/A → F = PA.",
              },
            ],
            steps: [
              {
                reasoning: "P = 240/0.6.",
                working: "P = \\frac{240}{0.6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 400 Pa.", marks: 1, markCode: "A" },
              {
                reasoning: "F = 300 × 2.",
                working: "F = 300 \\times 2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 600 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 400 Pa (b) 600 N",
            commonErrors: ["In (b) dividing instead of multiplying."],
          },
        },
        {
          id: "ciep-u2-pressure-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The force diagram shows a 4 kg crate on a horizontal floor. A horizontal pull of 30 N is applied; friction is 10 N. Weight is 39.2 N and the normal reaction is 39.2 N. (a) State the resultant force in the horizontal direction. (b) Calculate the acceleration of the crate. (c) Explain why the vertical forces do not affect the horizontal acceleration.",
          figure: forceDiagram({
            body: { w: 2.6, h: 1.4, label: "4 kg crate" },
            forces: [
              { label: "pull $30$ N", deg: 0, len: 3 },
              { label: "friction $10$ N", deg: 180, len: 1.8 },
              { label: "$W = 39.2$ N", deg: -90, len: 2.4 },
              { label: "$R = 39.2$ N", deg: 90, len: 2.4 },
            ],
            caption:
              "Free-body diagram — resolve forces along the direction of motion.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Resultant force",
                statement: "F = ma; vertical forces balance (R = W).",
              },
            ],
            steps: [
              {
                reasoning: "Horizontal resultant = 30 − 10.",
                working: "F = 30 - 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 N.", marks: 1, markCode: "A" },
              {
                reasoning: "a = F/m = 20/4.",
                working: "a = \\frac{20}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "= 5 m/s²; vertical forces cancel (no vertical acceleration).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 20 N (b) 5 m/s² (c) weight and normal reaction are equal and opposite — vertical resultant is zero",
            commonErrors: [
              "Adding friction to the pull instead of subtracting; including weight in the horizontal resultant.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u2-forces-pressure-notes",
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
