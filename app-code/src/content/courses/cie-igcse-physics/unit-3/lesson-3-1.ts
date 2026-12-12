import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  forceDiagram,
  pendulumFigure,
  processFigure,
} from "../figures.ts";

export const lessonp31: Lesson = {
  id: "ciep-u3-lesson-3-1",
  code: "3-1",
  title: "Energy, Work and Power",
  goal: "I CAN calculate work, energy changes, power and efficiency.",
  standards: ["0655 3.1", "0655 3.2", "0655 3.3"],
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
      id: "ciep-u3-work-energy",
      title: "Work, energy and power",
      skill:
        "Calculate work done, kinetic/potential energy, power and efficiency.",
      lesson: {
        sections: [
          {
            heading: "Work and energy",
            figure: forceDiagram({
              body: { w: 3, h: 1.4, label: "object moved $s$" },
              forces: [{ label: "$F$", deg: 0, len: 3 }],
              caption:
                "$W = Fs$ — work done = force × distance moved in the force's direction; unit joule (J).",
            }),
            body: "**W = Fd** (J) — only when force moves object in its direction.\n**KE = ½mv²**\n**GPE = mgh**\n**P = W/t** (W = J/s)\n\nEnergy transfers: kinetic ↔ potential; some always lost as heat/sound.",
          },
          {
            heading: "Efficiency",
            figure: processFigure(
              [
                {
                  title: "Energy in",
                  subtitle: "total energy supplied",
                  icon: "zap",
                },
                {
                  title: "Useful energy out",
                  subtitle: "$E_{useful}$",
                  icon: "check-circle",
                },
                {
                  title: "Wasted energy",
                  subtitle: "usually heat / sound",
                  icon: "thermometer",
                },
              ],
              {
                caption:
                  "$\\eta = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%$",
              },
            ),
            body: "**Efficiency = (useful output ÷ total input) × 100%**\n\nNo machine is 100% efficient — energy lost as heat/friction. Example: motor 80% efficient → 20% lost.",
          },
          {
            heading: "Conservation of energy",
            figure: processFigure(
              [
                {
                  title: "Energy stores",
                  subtitle:
                    "kinetic, gravitational PE, elastic, thermal, chemical…",
                  icon: "atom",
                },
                {
                  title: "Transfers",
                  subtitle: "mechanical work, heating, radiation",
                  icon: "repeat",
                },
                {
                  title: "Total stays constant",
                  subtitle: "energy is never created or destroyed",
                  icon: "check-circle",
                },
              ],
              {
                layout: "cycle",
                loop: true,
                caption: "Energy changes stores but the total is conserved.",
              },
            ),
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
          problem: "A 2 kg mass is lifted 5 m. Calculate GPE gained (g = 10).",
          figure: forceDiagram({
            body: { w: 1.6, h: 1.2, label: "$m = 2$ kg" },
            forces: [
              { label: "$W = mg$", deg: -90, len: 2.2 },
              { label: "lift $h = 5$ m", deg: 90, len: 2.2 },
            ],
            caption: "$GPE = mgh$ gained when lifted.",
          }),
          solution: "GPE = mgh = 2 × 10 × 5 = 100 J.",
        },
      },
      questions: [
        {
          id: "ciep-u3-work-energy-q1",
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
          id: "ciep-u3-work-energy-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 10 N force moves an object 3 m in its direction. Calculate work done.",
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
          id: "ciep-u3-work-energy-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 0.5 kg ball is thrown upward at 4 m/s. Calculate its kinetic energy.",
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
          id: "ciep-u3-work-energy-q4",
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
          id: "ciep-u3-work-energy-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Joule" },
              { id: "b", text: "Pascal" },
              { id: "c", text: "Newton" },
              { id: "d", text: "Watt" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Power unit",
                statement: "Watt (W) = J/s.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "1\\ \\text{W} = 1\\ \\text{J/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Watt",
            commonErrors: ["Confusing energy (J) with power (W)."],
          },
        },
        {
          id: "ciep-u3-work-energy-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A $30\\ \\text{N}$ force moves a box $5\\ \\text{m}$ in the direction of the force. Calculate the work done.",
          response: {
            type: "numeric",
            parts: [{ label: "Work done", answer: 150, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Work", statement: "W = Fd." },
            ],
            steps: [
              {
                reasoning: "W = Fd.",
                working: "W = 30 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 150 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "150 J",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "ciep-u3-work-energy-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work is done on an object only when…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the object has a large mass" },
              { id: "b", text: "a force is applied to it" },
              {
                id: "c",
                text: "the force causes the object to move in its direction",
              },
              { id: "d", text: "heat is transferred to the surroundings" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Work",
                statement: "W = Fd — displacement in force direction needed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall condition.",
                working: "W = Fd \\Rightarrow d \\neq 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** the force causes the object to move in its direction",
            commonErrors: ["Thinking any applied force does work."],
          },
        },
        {
          id: "ciep-u3-work-energy-q8",
          difficulty: "core",
          totalMarks: 3,
          stem: "A $3\\ \\text{kg}$ mass moves at $4\\ \\text{m/s}$. Calculate its kinetic energy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE = ½mv²." },
            ],
            steps: [
              { reasoning: "Identify m = 3, v = 4.", marks: 1, markCode: "M" },
              {
                reasoning: "KE = ½ × 3 × 4² = ½ × 3 × 16.",
                working: "KE = \\frac{1}{2} \\times 3 \\times 4^2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 24 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "24 J",
            commonErrors: ["Forgetting to square v."],
          },
        },
        {
          id: "ciep-u3-work-energy-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A $4\\ \\text{kg}$ ball is dropped from rest $5\\ \\text{m}$ above the ground ($g = 10\\ \\text{m/s}^2$, ignore air resistance). (a) Calculate its gravitational potential energy at the top. (b) Calculate its kinetic energy just before it lands.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) GPE at top", answer: 200, unit: "J" },
              { label: "(b) KE at bottom", answer: 200, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "GPE lost = KE gained.",
              },
            ],
            steps: [
              {
                reasoning: "GPE = mgh = 4 × 10 × 5.",
                working: "GPE = 4 \\times 10 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "GPE = 200 J.", marks: 1, markCode: "A" },
              {
                reasoning: "By conservation, KE at bottom = GPE lost = 200 J.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "KE = 200 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 200 J (b) 200 J",
            commonErrors: [
              "Calculating KE = 0 because the ball 'starts at rest'.",
            ],
          },
        },
        {
          id: "ciep-u3-work-energy-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A machine uses $800\\ \\text{J}$ of energy to do $600\\ \\text{J}$ of useful work. What is its efficiency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "75%" },
              { id: "b", text: "80%" },
              { id: "c", text: "133%" },
              { id: "d", text: "60%" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful ÷ total × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "η = 600/800 × 100 = 75%.",
                working: "\\eta = \\frac{600}{800} \\times 100",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 75%",
            commonErrors: ["Inverting the ratio to get 133%."],
          },
        },
        {
          id: "ciep-u3-work-energy-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the energy transfers that take place when a car engine burns petrol to move the car.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfers",
                statement: "Chemical → kinetic + heat/sound.",
              },
            ],
            steps: [
              {
                reasoning: "Petrol stores chemical energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Burning releases thermal energy which does work.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Kinetic energy of the car increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Some energy wasted as heat and sound.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Chemical energy in petrol → thermal energy in engine → kinetic energy of car, with some energy dissipated as heat and sound.",
            commonErrors: ["Omitting the wasted energy."],
          },
        },
        {
          id: "ciep-u3-work-energy-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A motor does $480\\ \\text{J}$ of work in $24\\ \\text{s}$. Calculate its power.",
          response: {
            type: "numeric",
            parts: [{ label: "Power", answer: 20, unit: "W" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = W/t." },
            ],
            steps: [
              {
                reasoning: "P = W/t = 480/24.",
                working: "P = \\frac{480}{24}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 W.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20 W",
            commonErrors: ["Inverting to t/W."],
          },
        },
        {
          id: "ciep-u3-work-energy-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "One watt is equivalent to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1\\ \\text{N} \\times 1\\ \\text{m}$" },
              { id: "b", text: "$1\\ \\text{J} \\div 1\\ \\text{s}$" },
              { id: "c", text: "$1\\ \\text{J} \\times 1\\ \\text{h}$" },
              { id: "d", text: "$1\\ \\text{J} \\times 1\\ \\text{s}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Watt", statement: "1 W = 1 J/s." },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "1\\ \\text{W} = 1\\ \\text{J/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $1\\ \\text{J} \\div 1\\ \\text{s}$",
            commonErrors: ["Confusing J/s with J×s."],
          },
        },
        {
          id: "ciep-u3-work-energy-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A $5\\ \\text{kg}$ mass is lifted vertically through $2.5\\ \\text{m}$ ($g = 10\\ \\text{m/s}^2$). Calculate the gravitational potential energy gained.",
          response: {
            type: "numeric",
            parts: [{ label: "GPE gained", answer: 125, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "GPE", statement: "GPE = mgh." },
            ],
            steps: [
              {
                reasoning: "GPE = mgh = 5 × 10 × 2.5.",
                working: "GPE = 5 \\times 10 \\times 2.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 125 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "125 J",
            commonErrors: ["Using mass in grams or forgetting g."],
          },
        },
        {
          id: "ciep-u3-work-energy-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ball is thrown vertically upwards. Explain, using energy ideas, why its speed decreases as it rises and why it returns to the thrower's hand.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfer",
                statement: "KE → GPE going up; GPE → KE coming down.",
              },
            ],
            steps: [
              {
                reasoning: "KE decreases as GPE increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At highest point KE = 0 momentarily.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "GPE converts back to KE on the way down.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Returns with (approximately) same speed — energy conserved.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Going up, kinetic energy transfers to gravitational potential energy so speed falls; at the top all is GPE. Coming down, GPE transfers back to KE so the ball returns to the hand.",
            commonErrors: ["Saying energy is 'used up' on the way up."],
          },
        },
        {
          id: "ciep-u3-work-energy-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An electric motor is 80% efficient. If $2500\\ \\text{J}$ of electrical energy is supplied, how much useful energy is produced?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3125\\ \\text{J}$" },
              { id: "b", text: "$2500\\ \\text{J}$" },
              { id: "c", text: "$2000\\ \\text{J}$" },
              { id: "d", text: "$1500\\ \\text{J}$" },
            ],
            correctChoiceId: "c",
          },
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
                reasoning: "0.80 × 2500 = 2000 J.",
                working: "0.8 \\times 2500",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $2000\\ \\text{J}$",
            commonErrors: ["Calculating the wasted energy instead."],
          },
        },
      ],
    },
    {
      id: "ciep-u3-energy-transfers",
      title: "Energy transfers and conservation",
      skill:
        "Describe energy transformations and apply conservation of energy.",
      lesson: {
        sections: [
          {
            heading: "Energy transformations",
            figure: processFigure(
              [
                {
                  title: "Chemical",
                  subtitle: "fuel / food stores",
                  icon: "flask",
                },
                {
                  title: "Kinetic + thermal",
                  subtitle: "engine / muscles work",
                  icon: "zap",
                },
                {
                  title: "Dissipated",
                  subtitle: "sound + heat lost to surroundings",
                  icon: "thermometer",
                },
              ],
              {
                caption:
                  "Useful energy is only part of the total — the rest is wasted.",
              },
            ),
            body: "- Falling object: GPE → KE (speed increases).\n- Pendulum: KE ↔ GPE continuously.\n- Car engine: chemical → kinetic + heat/sound.\n- Power station: chemical/mechanical → electrical.",
          },
          {
            heading: "Conservation in practice",
            figure: pendulumFigure({
              caption:
                "Ignoring air resistance, total energy stays constant — GPE ⇄ KE each swing.",
            }),
            body: "At any point: total energy before = total after. Some always 'lost' as heat to surroundings — can't recover.",
          },
          {
            heading: "Renewable vs non-renewable",
            figure: acctTable(
              ["Source", "Renewable?", "Example use"],
              [
                ["solar", "yes", "photovoltaic panels"],
                ["wind", "yes", "turbines"],
                ["hydro", "yes", "dams"],
                ["fossil fuels", "no", "coal, oil, gas"],
                ["nuclear", "no (fuel limited)", "power stations"],
              ],
              {
                caption:
                  "Renewables replenish naturally; non-renewables will run out.",
              },
            ),
            body: "Renewable: solar, wind, hydro, biomass (sustainable).\nNon-renewable: fossil fuels, nuclear (finite, pollution).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A pendulum at its highest point has maximum what? Minimum what?",
          figure: pendulumFigure({
            caption:
              "At the highest point the bob is momentarily stationary — max GPE, min KE.",
          }),
          solution:
            "Max GPE, min KE (momentarily stationary). At bottom: max KE, min GPE.",
        },
      },
      questions: [
        {
          id: "ciep-u3-energy-transfers-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to GPE as an object falls?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays same" },
              { id: "b", text: "Becomes heat" },
              { id: "c", text: "Decreases, converts to KE" },
              { id: "d", text: "Increases" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Decreases, converts to KE",
            commonErrors: ["GPE doesn't disappear — transfers to KE."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q2",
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
          id: "ciep-u3-energy-transfers-q3",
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
          id: "ciep-u3-energy-transfers-q4",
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
          id: "ciep-u3-energy-transfers-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A stretched elastic band stores energy as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "elastic potential energy" },
              { id: "b", text: "thermal energy" },
              { id: "c", text: "gravitational potential energy" },
              { id: "d", text: "kinetic energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Elastic PE",
                statement: "Energy stored in stretched/compressed objects.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{elastic PE}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** elastic potential energy",
            commonErrors: ["Confusing with gravitational PE."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A $3\\ \\text{kg}$ mass is dropped from rest $12\\ \\text{m}$ above the ground ($g = 10\\ \\text{m/s}^2$, ignore air resistance). Calculate its kinetic energy just before it hits the ground.",
          response: {
            type: "numeric",
            parts: [{ label: "KE", answer: 360, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "GPE lost = KE gained.",
              },
            ],
            steps: [
              {
                reasoning: "GPE at top = mgh = 3 × 10 × 12.",
                working: "GPE = 3 \\times 10 \\times 12",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "GPE = 360 J.", marks: 1, markCode: "A" },
              {
                reasoning: "By conservation KE at bottom = 360 J.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "360 J",
            commonErrors: [
              "Calculating KE = 0 because the mass starts at rest.",
            ],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At the lowest point of a swinging pendulum's arc…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "kinetic energy is maximum and gravitational PE is minimum",
              },
              { id: "b", text: "kinetic and potential energies are equal" },
              {
                id: "c",
                text: "gravitational PE is maximum and kinetic energy is zero",
              },
              { id: "d", text: "all the energy has been lost as heat" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pendulum",
                statement: "Bottom: max KE, min GPE.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{bottom} \\to \\text{max KE}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** kinetic energy is maximum and gravitational PE is minimum",
            commonErrors: ["Swapping the top and bottom points."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the energy transfers that take place in a hydroelectric power station, from stored water to electrical energy delivered to homes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfers",
                statement: "GPE → KE → electrical; losses as heat/sound.",
              },
            ],
            steps: [
              {
                reasoning: "Water stored at height has gravitational PE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Falling water gains kinetic energy and turns a turbine.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Turbine drives generator producing electrical energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Some energy wasted as heat and sound.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gravitational PE of stored water → KE of falling water → mechanical energy of turbine → electrical energy from generator, with some energy dissipated as heat and sound.",
            commonErrors: [
              "Omitting the turbine/generator stage or the wasted energy.",
            ],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A $60\\ \\text{W}$ light bulb is switched on for $30\\ \\text{s}$. Calculate the electrical energy it uses.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 1800, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power",
                statement: "E = Pt (1 W = 1 J/s).",
              },
            ],
            steps: [
              {
                reasoning: "E = Pt = 60 × 30.",
                working: "60 \\times 30",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1800 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1800 J",
            commonErrors: ["Dividing P by t instead of multiplying."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "A wind turbine receives $800\\ \\text{J}$ of kinetic energy from the wind and delivers $600\\ \\text{J}$ of electrical energy. Calculate its efficiency.",
          response: {
            type: "numeric",
            parts: [{ label: "Efficiency", answer: 75, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful ÷ total × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "η = 600/800 × 100.",
                working: "\\eta = \\frac{600}{800} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 75%.", marks: 1, markCode: "A" },
              { reasoning: "Include % sign.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "75%",
            commonErrors: ["Inverting the ratio to get 133%."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a renewable energy source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Coal" },
              { id: "b", text: "Wind" },
              { id: "c", text: "Diesel" },
              { id: "d", text: "Natural gas" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Renewable sources",
                statement: "Solar, wind, hydro, biomass.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{wind} \\to \\text{renewable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Wind",
            commonErrors: ["Coal, gas and diesel are non-renewable."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the energy transfers that occur when a ball is dropped and bounces a few times before coming to rest.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfers",
                statement: "GPE→KE→elastic/sound/heat.",
              },
            ],
            steps: [
              {
                reasoning: "GPE converts to KE as the ball falls.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "On impact KE transfers to elastic PE and sound/heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each bounce is lower — energy gradually lost to surroundings as heat and sound.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "GPE → KE on the way down; on each bounce KE → elastic PE/sound/heat, so the ball rebounds lower each time until it rests.",
            commonErrors: [
              "Saying the ball 'loses energy' — it is transferred to surroundings.",
            ],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Energy that appears to be 'lost' to the surroundings as heat is best described as…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "transferred to the surroundings, still conserved overall",
              },
              { id: "b", text: "destroyed forever" },
              { id: "c", text: "converted into mass" },
              { id: "d", text: "stored in the machine permanently" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "Energy is transferred, not destroyed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{conserved, dissipated}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** transferred to the surroundings, still conserved overall",
            commonErrors: ["Thinking wasted energy is destroyed."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A power station uses $800\\ \\text{MJ}$ of chemical energy in fuel and generates $500\\ \\text{MJ}$ of electrical energy. Calculate the efficiency of the station.",
          response: {
            type: "numeric",
            parts: [{ label: "Efficiency", answer: 62.5, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful ÷ total × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "η = 500/800 × 100.",
                working: "\\eta = \\frac{500}{800} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 62.5%.", marks: 1, markCode: "A" },
              {
                reasoning: "Units cancel (MJ/MJ); state %.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "62.5%",
            commonErrors: ["Inverting to get 160%."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "The amplitude of a freely swinging pendulum gradually decreases because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "energy is destroyed at the top of each swing" },
              {
                id: "b",
                text: "energy is transferred to the surroundings as heat and sound",
              },
              { id: "c", text: "the pendulum's mass decreases" },
              { id: "d", text: "gravity weakens over time" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Damping",
                statement: "Energy dissipated to surroundings.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{heat/sound losses}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** energy is transferred to the surroundings as heat and sound",
            commonErrors: ["Claiming energy is destroyed."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a non-renewable energy source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solar" },
              { id: "b", text: "Biomass" },
              { id: "c", text: "Hydro" },
              { id: "d", text: "Coal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Non-renewable sources",
                statement: "Fossil fuels, nuclear — finite.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{coal} \\to \\text{non-renewable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Coal",
            commonErrors: ["Solar, hydro and biomass are renewable."],
          },
        },
        {
          id: "ciep-u3-energy-transfers-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The pendulum diagram shows a bob swinging between its highest points A and B. (a) State which store holds the maximum energy at point A. (b) State which store holds the maximum energy at the lowest point. (c) Explain where the 'missing' energy goes as the swing gets smaller.",
          figure: pendulumFigure({
            caption:
              "A = highest point (left), B = highest point (right), bottom = lowest point.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy stores",
                statement:
                  "GPE = mgh; KE = ½mv²; energy conserved but transfers to surroundings.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At A the bob is highest and momentarily stationary → max GPE, zero KE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At the lowest point speed is greatest → max KE, minimum GPE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Air resistance does work against motion — energy leaves as heat/sound to surroundings.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) gravitational potential energy (b) kinetic energy (c) transferred to surroundings as heat and sound by air resistance — total energy is conserved",
            commonErrors: [
              "Saying energy is destroyed; forgetting air resistance is the dissipating mechanism.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u3-energy-notes",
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
