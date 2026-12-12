import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  line,
  pendulumFigure,
  processFigure,
} from "../figures.ts";

export const lessonp31: Lesson = {
  id: "olphys-u3-lesson-3-1",
  code: "3-1",
  title: "Energy, Work and Power",
  goal: "I CAN calculate work, energy changes, power and efficiency.",
  standards: ["5054 3.1", "5054 3.2", "5054 3.3"],
  vocabulary: [
    { term: "Work", definition: "Energy transferred by a force: W = Fd (J)." },
    {
      term: "Energy",
      definition: "Capacity to do work; measured in joules (J).",
    },
    { term: "Kinetic energy", definition: "Energy of motion: KE = ½mv²." },
    {
      term: "Gravitational PE",
      definition: "Energy due to height: GPE = mgh.",
    },
    { term: "Power", definition: "Rate of energy transfer: P = W/t (W)." },
    { term: "Efficiency", definition: "Useful output ÷ total input × 100%." },
    {
      term: "Conservation of energy",
      definition: "Energy can't be created/destroyed, only transferred.",
    },
    {
      term: "Elastic PE",
      definition: "Energy stored in stretched/compressed objects (springs).",
    },
  ],
  concepts: [
    {
      id: "olphys-u3-work-energy",
      title: "Work, energy and power",
      skill:
        "Calculate work done, kinetic/potential energy, power and efficiency.",
      lesson: {
        sections: [
          {
            heading: "Work and energy",
            figure: labeledFigure({
              width: 430,
              height: 210,
              shapes: [
                {
                  t: "rect",
                  x: 80,
                  y: 80,
                  w: 200,
                  h: 55,
                  rx: 8,
                  fill: "url(#g-blue)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                line(60, 108, 330, 108, "#dc2626", 3),
                line(350, 108, 410, 108, "#dc2626", 3),
              ],
              labels: [
                { text: "force F", at: [370, 88], target: [360, 105] },
                {
                  text: "displacement s",
                  at: [180, 175],
                  target: [180, 138],
                  anchor: "middle",
                },
              ],
              caption: "Work is done when a force moves through a distance.",
            }),
            body: "**W = Fd** (J) — only when force moves object in its direction.\n**KE = ½mv²**\n**GPE = mgh**\n**P = W/t** (W = J/s)\n\nEnergy transfers: kinetic ↔ potential; some always lost as heat/sound.",
          },
          {
            heading: "Efficiency",
            figure: processFigure(
              [
                { title: "Useful output" },
                { title: "Wasted output" },
                { title: "Efficiency = useful/input × 100%" },
              ],
              {
                layout: "row",
                caption: "Efficiency compares useful energy with total input.",
              },
            ),
            body: "**Efficiency = (useful output ÷ total input) × 100%**\n\nNo machine is 100% efficient — energy lost as heat/friction. Example: motor 80% efficient → 20% lost.",
          },
          {
            heading: "Conservation of energy",
            figure: pendulumFigure({
              caption: "Energy is conserved but transfers between stores.",
            }),
            body: "Total energy of universe constant — energy changes form but isn't created/destroyed. Falling object: GPE → KE (ignoring air resistance).",
          },
        ],
        keyFormulas: [
          { name: "Work", statement: "$W = Fd$" },
          { name: "Kinetic energy", statement: "$KE = \\tfrac{1}{2}mv^2$" },
          { name: "Gravitational PE", statement: "$GPE = mgh$" },
          { name: "Power", statement: "$P = \\dfrac{W}{t}$" },
          {
            name: "Efficiency",
            statement:
              "$\\eta = \\dfrac{\\text{useful}}{\\text{total}} \\times 100\\%$",
          },
        ],
        workedExample: {
          figure: labeledFigure({
            width: 420,
            height: 210,
            shapes: [
              {
                t: "rect",
                x: 80,
                y: 80,
                w: 180,
                h: 60,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(70, 110, 320, 110, "#16a34a", 3),
              line(340, 110, 400, 110, "#16a34a", 3),
            ],
            labels: [
              { text: "m=2 kg", at: [170, 45], anchor: "middle" },
              { text: "h=5 m", at: [360, 110], target: [262, 110] },
            ],
            caption: "GPE = mgh.",
          }),
          problem: "A 2 kg mass is lifted 5 m. Calculate GPE gained (g = 10).",
          solution: "GPE = mgh = 2 × 10 × 5 = 100 J.",
        },
      },
      questions: [
        {
          id: "olphys-u3-work-energy-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton" },
              { id: "b", text: "Watt" },
              { id: "c", text: "Pascal" },
              { id: "d", text: "Joule" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Energy unit",
                statement: "Joule (J).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{J}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Joule",
            commonErrors: ["Watt = power."],
          },
        },
        {
          id: "olphys-u3-work-energy-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 10 N force moves an object 3 m in its direction. Calculate work done.",
          figure: labeledFigure({
            width: 400,
            height: 190,
            shapes: [
              {
                t: "rect",
                x: 90,
                y: 80,
                w: 180,
                h: 50,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(80, 105, 320, 105, "#dc2626", 3),
            ],
            labels: [
              { text: "F=10 N", at: [340, 90], target: [325, 102] },
              {
                text: "s=3 m",
                at: [180, 165],
                target: [180, 133],
                anchor: "middle",
              },
            ],
            caption: "W = Fs.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Work",
                statement: "W = Fd = 10×3 = 30 J.",
              },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "W = 10 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "30 \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 J",
            commonErrors: ["Work only if force moves object in its direction."],
          },
        },
        {
          id: "olphys-u3-work-energy-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 0.5 kg ball is thrown upward at 4 m/s. Calculate its kinetic energy.",
          figure: labeledFigure({
            width: 400,
            height: 190,
            shapes: [
              {
                t: "circle",
                cx: 180,
                cy: 100,
                r: 35,
                fill: "url(#g-amber)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(180, 100, 250, 60, "#dc2626", 3),
            ],
            labels: [
              { text: "m=0.5 kg", at: [180, 165], anchor: "middle" },
              { text: "v=4 m/s", at: [280, 50], target: [240, 65] },
            ],
            caption: "KE = ½mv².",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE = ½mv²." },
            ],
            steps: [
              { reasoning: "Identify m=0.5, v=4.", marks: 1, markCode: "M" },
              {
                reasoning: "KE = ½×0.5×16.",
                working: "KE = \\frac{1}{2} \\times 0.5 \\times 4^2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4 J.", marks: 1, markCode: "A" },
              { reasoning: "State.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "4 J",
            commonErrors: ["Forgetting the ½ or squaring v."],
          },
        },
        {
          id: "olphys-u3-work-energy-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A machine uses 1000 J of energy to lift a load, delivering 800 J of useful work. Calculate efficiency and energy lost.",
          parts: [
            { label: "a", prompt: "Calculate efficiency.", marks: 4 },
            { label: "b", prompt: "Calculate energy lost.", marks: 2 },
            {
              label: "c",
              prompt: "Explain where the lost energy goes.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/total × 100%.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "η = 800/1000 × 100.",
                working: "\\frac{800}{1000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 80%.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "With %.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "Lost = 1000−800 = 200 J.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Heat/friction/sound.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Not destroyed — transferred.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 80% (b) 200 J (c) heat/friction",
            commonErrors: ["In (b) inverting — lost = input − output."],
          },
        },
        {
          id: "olphys-u3-work-energy-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of work done?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton" },
              { id: "b", text: "Watt" },
              { id: "c", text: "Joule" },
              { id: "d", text: "Pascal" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Work unit",
                statement: "W = Fd → J = N m.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{J}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Joule",
            commonErrors: ["Watt is power, not work."],
          },
        },
        {
          id: "olphys-u3-work-energy-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A horizontal force of 25 N pushes a box 8 m in the direction of the force. Calculate the work done.",
          response: {
            type: "numeric",
            parts: [{ label: "work done", answer: 200, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Work", statement: "W = Fd." },
            ],
            steps: [
              {
                reasoning: "W = 25 × 8.",
                working: "W = 25 \\times 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 200 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "200 J",
            commonErrors: ["Multiplying by time instead of distance."],
          },
        },
        {
          id: "olphys-u3-work-energy-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the condition for work to be done by a force.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work",
                statement: "Force must move object in its direction.",
              },
            ],
            steps: [
              { reasoning: "Force acts on object.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Object must move in the direction of the force (distance > 0).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Work is done when a force causes an object to move in the direction of the force — if there is no displacement in the force's direction, no work is done.",
            commonErrors: ["Saying any force does work — needs movement."],
          },
        },
        {
          id: "olphys-u3-work-energy-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 2 kg mass is lifted vertically through 3 m. Taking g = 10 N/kg, what is the gain in GPE?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "20 J" },
              { id: "b", text: "6 J" },
              { id: "c", text: "60 J" },
              { id: "d", text: "600 J" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "GPE",
                statement: "GPE = mgh = 2×10×3 = 60 J.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "GPE = 2 \\times 10 \\times 3 = 60",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 60 J",
            commonErrors: ["Using weight then forgetting height."],
          },
        },
        {
          id: "olphys-u3-work-energy-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the kinetic energy of a 4 kg object moving at 5 m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "kinetic energy", answer: 50, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE = ½mv²." },
            ],
            steps: [
              { reasoning: "KE = ½ × 4 × 5².", marks: 1, markCode: "M" },
              { reasoning: "= ½ × 4 × 25.", marks: 1, markCode: "M" },
              { reasoning: "= 50 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "50 J",
            commonErrors: ["Not squaring velocity."],
          },
        },
        {
          id: "olphys-u3-work-energy-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the energy transfer when a ball is thrown vertically upward.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Energy transfer",
                statement: "KE → GPE as ball rises.",
              },
            ],
            steps: [
              { reasoning: "Ball has KE at launch.", marks: 1, markCode: "M" },
              {
                reasoning: "As it rises, KE decreases and GPE increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At top: maximum GPE, minimum KE.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Kinetic energy transfers to gravitational potential energy as the ball rises; at maximum height KE is minimum and GPE maximum.",
            commonErrors: ["Saying energy is destroyed at the top."],
          },
        },
        {
          id: "olphys-u3-work-energy-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which object has the greatest kinetic energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4 kg at 2 m/s" },
              { id: "b", text: "3 kg at 2 m/s" },
              { id: "c", text: "1 kg at 4 m/s" },
              { id: "d", text: "2 kg at 3 m/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE",
                statement: "KE = ½mv²; compute each.",
              },
            ],
            steps: [
              {
                reasoning: "a)9, b)8, c)8, d)6 J — a largest.",
                working: "KE = \\tfrac{1}{2}mv^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 2 kg at 3 m/s",
            commonErrors: ["Ignoring the squared velocity."],
          },
        },
        {
          id: "olphys-u3-work-energy-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 50 N force lifts a crate vertically through 4 m in 8 s. (a) Calculate the work done. (b) Calculate the power developed.",
          response: {
            type: "numeric",
            parts: [
              { label: "work done", answer: 200, unit: "J" },
              { label: "power", answer: 25, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Work/power",
                statement: "W = Fd; P = W/t.",
              },
            ],
            steps: [
              {
                reasoning: "W = 50 × 4.",
                working: "W = Fd = 50 \\times 4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 200 J.", marks: 1, markCode: "A" },
              {
                reasoning: "P = 200/8.",
                working: "P = \\frac{200}{8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 25 W.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 200 J (b) 25 W",
            commonErrors: ["In (b) multiplying by time instead of dividing."],
          },
        },
        {
          id: "olphys-u3-work-energy-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A motor with 60% efficiency receives 1000 J of energy. (a) Calculate the useful energy output. (b) State where the remaining energy goes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "Useful = efficiency × input.",
              },
            ],
            steps: [
              {
                reasoning: "Useful = 0.60 × 1000.",
                working: "0.6 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 600 J.", marks: 1, markCode: "A" },
              {
                reasoning: "Rest = 400 J as heat/friction/sound.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Dissipated to surroundings, not destroyed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 600 J (b) 400 J dissipated as heat/sound/friction to the surroundings.",
            commonErrors: [
              "Saying the energy is destroyed — it is transferred.",
            ],
          },
        },
        {
          id: "olphys-u3-work-energy-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work done is zero when...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A force is applied and the object moves in its direction",
              },
              { id: "b", text: "Gravity acts on an object" },
              { id: "c", text: "An object speeds up" },
              {
                id: "d",
                text: "A force is applied but the object does not move",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work",
                statement: "W = Fd; d = 0 → W = 0.",
              },
            ],
            steps: [
              {
                reasoning: "No displacement.",
                working: "d = 0 \\Rightarrow W = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** A force is applied but the object does not move",
            commonErrors: ["Thinking holding a weight does work continuously."],
          },
        },
        {
          id: "olphys-u3-work-energy-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 0.2 kg ball is thrown vertically upward at 15 m/s. Take g = 10 N/kg. Assume all KE is converted to GPE at the top. (a) Calculate its initial KE. (b) Calculate the maximum height reached.",
          response: {
            type: "numeric",
            parts: [
              { label: "initial KE", answer: 22.5, unit: "J" },
              { label: "max height", answer: 11.25, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE/GPE",
                statement: "KE=½mv²; GPE=mgh; KE=GPE at top.",
              },
            ],
            steps: [
              {
                reasoning: "KE = ½ × 0.2 × 15².",
                working: "KE = \\tfrac{1}{2} \\times 0.2 \\times 225",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 22.5 J.", marks: 1, markCode: "A" },
              {
                reasoning: "h = KE/(mg) = 22.5/(0.2×10).",
                working: "h = \\frac{22.5}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 11.25 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 22.5 J (b) 11.25 m",
            commonErrors: ["Ignoring the ½ in KE."],
          },
        },
        {
          id: "olphys-u3-work-energy-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A hoist lifts a 50 kg crate through 12 m in 20 s. Take g = 10 N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the work done against gravity.",
              marks: 3,
            },
            { label: "b", prompt: "Calculate the power developed.", marks: 3 },
            {
              label: "c",
              prompt:
                "State one assumption made and one reason real power would be higher.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Work/power",
                statement: "W = mgh; P = W/t.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "W = 50 × 10 × 12.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 6000 J.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              { part: "b", reasoning: "P = 6000/20.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "= 300 W.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Assumption: no friction/100% efficient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Real: friction and losses need more energy.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) 6000 J (b) 300 W (c) assumes no losses — real power higher due to friction",
            commonErrors: ["In (a) forgetting to multiply by g."],
          },
        },
      ],
    },
    {
      id: "olphys-u3-energy-transfers",
      title: "Energy transfers and conservation",
      skill:
        "Describe energy transformations and apply conservation of energy.",
      lesson: {
        sections: [
          {
            heading: "Energy transformations",
            figure: processFigure(
              [
                { title: "Chemical store" },
                { title: "Kinetic store" },
                { title: "Thermal store" },
                { title: "Sound store" },
              ],
              {
                layout: "row",
                caption: "Useful devices transfer energy between stores.",
              },
            ),
            body: "- Falling object: GPE → KE (speed increases).\n- Pendulum: KE ↔ GPE continuously.\n- Car engine: chemical → kinetic + heat/sound.\n- Power station: chemical/mechanical → electrical.",
          },
          {
            heading: "Conservation in practice",
            figure: pendulumFigure({
              caption:
                "Total energy stays constant when friction is negligible.",
            }),
            body: "At any point: total energy before = total after. Some always 'lost' as heat to surroundings — can't recover.",
          },
          {
            heading: "Renewable vs non-renewable",
            figure: processFigure(
              [
                { title: "Renewable input" },
                { title: "Useful output" },
                { title: "Lower waste" },
              ],
              {
                layout: "row",
                caption: "Renewable sources can reduce wasted fuel energy.",
              },
            ),
            body: "Renewable: solar, wind, hydro, biomass (sustainable).\nNon-renewable: fossil fuels, nuclear (finite, pollution).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          figure: pendulumFigure({
            caption: "At the top: maximum GPE. At the bottom: maximum KE.",
          }),
          problem:
            "A pendulum at its highest point has maximum what? Minimum what?",
          solution:
            "Max GPE, min KE (momentarily stationary). At bottom: max KE, min GPE.",
        },
      },
      questions: [
        {
          id: "olphys-u3-energy-transfers-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to GPE as an object falls?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Becomes heat" },
              { id: "b", text: "Increases" },
              { id: "c", text: "Stays same" },
              { id: "d", text: "Decreases, converts to KE" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Falling object",
                statement: "GPE→KE.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "GPE \\to KE",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Decreases, converts to KE",
            commonErrors: ["GPE doesn't disappear — transfers to KE."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the principle of conservation of energy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement:
                  "Energy can't be created/destroyed, only transferred.",
              },
            ],
            steps: [
              { reasoning: "State principle.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Energy cannot be created or destroyed — it can only be transferred from one form to another or one place to another.",
            commonErrors: [
              "Saying 'energy is lost' — it's dissipated, not destroyed.",
            ],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the energy transfers in a swinging pendulum.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pendulum",
                statement: "GPE↔KE continuously.",
              },
            ],
            steps: [
              {
                reasoning: "At top: max GPE, min KE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At bottom: max KE, min GPE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Between: continuous transfer.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "At highest points GPE is maximum and KE minimum; at lowest point KE maximum and GPE minimum — energy continuously transfers between the two.",
            commonErrors: [
              "Saying 'energy is used up' — it's conserved (minus small losses).",
            ],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare renewable and non-renewable energy sources.",
          parts: [
            { label: "a", prompt: "Define each type.", marks: 3 },
            { label: "b", prompt: "Give two examples of each.", marks: 2 },
            {
              label: "c",
              prompt: "State one advantage of renewable sources.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Energy sources",
                statement:
                  "Renewable: replenished naturally. Non-renewable: finite.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Renewable definition.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Non-renewable definition.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Solar/wind/hydro.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Fossil fuels/nuclear.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Sustainable/inexhaustible.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Less pollution.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid advantage.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) renewable=replenished, non=finite (b) solar/wind vs fossil/nuclear (c) sustainable/clean",
            commonErrors: ["In (c) only one advantage."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "As an object falls under gravity, the energy transfer is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "GPE to KE" },
              { id: "b", text: "KE to GPE" },
              { id: "c", text: "Chemical to electrical" },
              { id: "d", text: "Thermal to kinetic" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Falling", statement: "GPE → KE." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "GPE \\to KE",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** GPE to KE",
            commonErrors: ["Reversing the direction."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 2 kW electric heater runs for 30 minutes. Calculate the energy used in kWh.",
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 1, unit: "kWh" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "kWh",
                statement: "Energy = power × time in hours.",
              },
            ],
            steps: [
              { reasoning: "30 min = 0.5 h.", marks: 1, markCode: "M" },
              { reasoning: "E = 2 × 0.5.", marks: 1, markCode: "M" },
              { reasoning: "= 1 kWh.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1 kWh",
            commonErrors: ["Using minutes instead of hours."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two energy stores.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy stores",
                statement:
                  "Kinetic, GPE, thermal, chemical, nuclear, elastic, electrical, sound.",
              },
            ],
            steps: [
              { reasoning: "Any valid store.", marks: 1, markCode: "M" },
              { reasoning: "Second valid store.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Any two of: kinetic, gravitational potential, elastic potential, thermal, chemical, nuclear, electrical, sound.",
            commonErrors: [
              "Naming 'heat' as a store rather than thermal energy.",
            ],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a car engine, chemical energy in the fuel is mainly transferred to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Kinetic energy of the car plus heat and sound",
              },
              { id: "b", text: "Nuclear energy" },
              { id: "c", text: "Only electrical energy" },
              { id: "d", text: "Light only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Engine",
                statement: "Chemical → kinetic + thermal + sound.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{chemical} \\to \\text{kinetic} + \\text{heat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Kinetic energy of the car plus heat and sound",
            commonErrors: ["Ignoring wasted energy."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 60 W light bulb is left on for 10 hours. Calculate the energy used in kWh.",
          response: {
            type: "numeric",
            parts: [
              { label: "energy", answer: 0.6, unit: "kWh", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "kWh",
                statement: "E = Pt; 60 W = 0.06 kW.",
              },
            ],
            steps: [
              {
                reasoning: "Convert 60 W to kW.",
                working: "60 \\text{ W} = 0.06 \\text{ kW}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "E = 0.06 × 10.", marks: 1, markCode: "M" },
              { reasoning: "= 0.6 kWh.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.6 kWh",
            commonErrors: ["Forgetting to convert W to kW."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the energy transfers in a hydroelectric power station.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hydro station",
                statement: "GPE of water → KE of turbine → electrical.",
              },
            ],
            steps: [
              {
                reasoning: "Water stored at height has GPE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Falling water gains KE, spins turbine.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Generator converts to electrical energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Water stored behind a dam has gravitational PE; as it falls it gains KE which turns a turbine; the generator converts this to electrical energy, with some lost as heat and sound.",
            commonErrors: ["Skipping a transfer stage."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which of these is a renewable energy source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nuclear fuel" },
              { id: "b", text: "Wind" },
              { id: "c", text: "Coal" },
              { id: "d", text: "Natural gas" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Renewable",
                statement: "Replenished naturally, not used up.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{wind} \\Rightarrow \\text{renewable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Wind",
            commonErrors: ["Confusing sustainable with non-renewable."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A device receives 500 J of energy and delivers 350 J of useful output. (a) Calculate its efficiency. (b) Calculate the wasted energy.",
          figure: acctTable(
            ["Energy", "Joules"],
            [
              ["Input", "500"],
              ["Useful output", "350"],
              ["Wasted", "150"],
            ],
            { title: "Energy budget", caption: "Efficiency = useful ÷ input." },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "efficiency", answer: 70, unit: "%" },
              { label: "wasted energy", answer: 150, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/input ×100%; wasted = input − useful.",
              },
            ],
            steps: [
              {
                reasoning: "η = 350/500 × 100.",
                working: "\\frac{350}{500} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 70%.", marks: 1, markCode: "A" },
              {
                reasoning: "Wasted = 500 − 350 = 150 J.",
                working: "500 - 350",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 70% (b) 150 J",
            commonErrors: ["Inverting useful and total."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why energy is said to be 'dissipated' rather than 'destroyed' when wasted.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "Energy cannot be destroyed — only transferred.",
              },
            ],
            steps: [
              {
                reasoning: "Wasted energy becomes heat/sound in surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It still exists as thermal/sound energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Spread over surroundings, hard to recover usefully.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude dissipated not destroyed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Wasted energy is not destroyed — it is transferred to the surroundings as thermal energy (and sound), where it is spread out and difficult to recover for useful work, so we say it is dissipated.",
            commonErrors: ["Saying energy is 'lost' — it is conserved."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A swinging pendulum gradually loses energy mainly because of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The bob gaining mass" },
              {
                id: "b",
                text: "Air resistance and friction at the pivot dissipating energy as heat",
              },
              { id: "c", text: "Energy being destroyed" },
              { id: "d", text: "Gravity disappearing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pendulum losses",
                statement: "Air resistance/pivot friction → heat.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{dissipation} \\to \\text{heat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Air resistance and friction at the pivot dissipating energy as heat",
            commonErrors: ["Saying energy is destroyed — it's dissipated."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A mass of 2 kg is lifted through 10 m. Take g = 9.8 N/kg. (a) Calculate the GPE gained. (b) Calculate the work done against gravity.",
          figure: pendulumFigure({
            caption: "Mass lifted through 10 m gains GPE = mgh.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "GPE gained", answer: 196, unit: "J" },
              { label: "work done", answer: 196, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "GPE/work",
                statement: "GPE = mgh; work against gravity = mgh.",
              },
            ],
            steps: [
              {
                reasoning: "GPE = 2 × 9.8 × 10.",
                working: "GPE = 2 \\times 9.8 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 196 J.", marks: 1, markCode: "A" },
              {
                reasoning: "Work = same = 196 J.",
                working: "W = mgh = 196",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 196 J (b) 196 J",
            commonErrors: ["Using g=10 without noting."],
          },
        },
        {
          id: "olphys-u3-energy-transfers-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Energy transfers occur in everyday devices.",
          parts: [
            {
              label: "a",
              prompt: "Describe the energy transfers in an electric kettle.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State the principle of conservation of energy.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why some energy is always wasted.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfers",
                statement: "Electrical → thermal; conserved; dissipation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Electrical energy input.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Transferred to thermal energy of water/element.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Some lost as heat to surroundings/sound.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Energy cannot be created/destroyed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Only transferred between stores/places.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Friction/resistance generate heat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cannot recover all dissipated energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude always wasted.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) electrical→thermal (b) conserved/transfers only (c) dissipation→waste heat",
            commonErrors: ["In (a) saying 'used up' instead of transferred."],
          },
        },
        {
          id: "cieolp-u3-energy-transfers-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table shows the energy budget of a device. (a) Calculate its efficiency. (b) Calculate the percentage of energy wasted. (c) State one way the wasted energy might be reduced.",
          figure: acctTable(
            ["Energy", "J"],
            [
              ["Input", "800"],
              ["Useful output", "560"],
              ["Wasted", "240"],
            ],
            {
              title: "Device energy budget",
              caption: "Useful output + wasted = input.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "$\\eta=\\frac{\\text{useful output}}{\\text{input}}\\times100\\%$.",
              },
            ],
            steps: [
              {
                reasoning: "Use the table values.",
                working: "\\eta = \\frac{560}{800} \\times 100\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate efficiency and wasted percentage.",
                working: "\\eta = 70\\%;\\ \\text{wasted} = 30\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Suggest reducing friction, heat loss or improving the mechanism.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $70$% (b) $30$% (c) reduce friction/heat loss",
            commonErrors: [
              "Dividing wasted energy by useful output instead of input.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u3-energy-notes",
      title: "Energy, work and power — revision notes",
      summary: "W=Fd, KE=½mv², GPE=mgh, P=W/t, efficiency, conservation.",
      sections: [
        {
          heading: "Key facts",
          body: "W=Fd, KE=½mv², GPE=mgh, P=W/t. Efficiency=useful/total×100%. Energy conserved — transfers GPE↔KE etc., some lost as heat.",
        },
        {
          heading: "Exam technique",
          body: "- Always check units (J, W, N).\n- Efficiency always <100% — rest lost as heat.",
        },
      ],
    },
  ],
};
