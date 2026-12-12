import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  gasLawGraph,
  graphFigure,
  heatTransferFigure,
  labeledFigure,
  radiationFigure,
} from "../figures.ts";

export const lessonp81: Lesson = {
  id: "olphys-u8-lesson-8-1",
  code: "8-1",
  title: "Thermal Physics",
  goal: "I CAN describe temperature, heat transfer and gas laws.",
  standards: ["5054 8.1", "5054 8.2", "5054 8.3"],
  vocabulary: [
    {
      term: "Temperature",
      definition: "Measure of average kinetic energy (°C/K).",
    },
    {
      term: "Heat",
      definition: "Energy transferred due to temperature difference (J).",
    },
    {
      term: "Conduction",
      definition: "Heat transfer through solids via particle collisions.",
    },
    {
      term: "Convection",
      definition: "Heat transfer in fluids by circulation currents.",
    },
    {
      term: "Radiation",
      definition: "Heat transfer by electromagnetic waves; no medium needed.",
    },
    {
      term: "Specific heat capacity",
      definition: "Energy to raise 1 kg by 1°C (J/kg°C).",
    },
    { term: "Boyle's law", definition: "P ∝ 1/V at constant temperature." },
    { term: "Charles's law", definition: "V ∝ T at constant pressure." },
  ],
  concepts: [
    {
      id: "olphys-u8-heat-transfer",
      title: "Heat transfer",
      skill:
        "Describe conduction, convection, radiation and specific heat capacity.",
      lesson: {
        sections: [
          {
            heading: "Three methods",
            figure: heatTransferFigure({
              caption:
                "Conduction (solids), convection (fluids) and radiation (no medium) compared.",
            }),
            body: "| Method | Mechanism | Medium |\n|---|---|---|\n| Conduction | particle collisions | solids |\n| Convection | fluid circulation | liquids/gases |\n| Radiation | EM waves | none needed |",
          },
          {
            heading: "Specific heat capacity",
            figure: acctTable(
              ["Material", "Specific heat capacity c (J/kg°C)", "Comment"],
              [
                ["Water", "4200", "Very high — good coolant and heat store"],
                ["Aluminium", "900", "Moderate"],
                ["Iron", "450", "Low"],
                ["Copper", "400", "Low"],
              ],
              {
                title: "Specific heat capacities of common materials",
                caption:
                  "$Q = mc\\Delta T$: a larger $c$ means more energy needed per degree rise.",
              },
            ),
            body: "**Q = mcΔT** — energy = mass × c × temp change. Water c=4200 J/kg°C (high → good coolant/heat store).",
          },
          {
            heading: "Radiation",
            figure: radiationFigure({
              caption:
                "Dull black surfaces are the best emitters and absorbers; shiny surfaces reflect.",
            }),
            body: "Best emitters/absorbers: dull black surfaces. Worst: shiny white. Greenhouse effect: atmosphere traps IR radiation.",
          },
        ],
        keyFormulas: [
          { name: "Heat energy", statement: "$Q = mc\\Delta T$" },
          { name: "Boyle's law", statement: "$P_1V_1 = P_2V_2$" },
          {
            name: "Charles's law",
            statement: "$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$",
          },
        ],
        workedExample: {
          problem: "How much energy heats 2 kg water by 10°C? (c=4200)",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 100000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 42000],
                  [10, 84000],
                ],
                color: "#dc2626",
                label: "Q vs ΔT",
              },
            ],
            points: [{ at: [10, 84000], label: "84000 J" }],
            caption:
              "$Q = mc\\Delta T$ with $m=2$ kg, $c=4200$ J/kg°C: $Q$ is proportional to $\\Delta T$.",
          }),
          solution: "Q = mcΔT = 2 × 4200 × 10 = 84,000 J.",
        },
      },
      questions: [
        {
          id: "olphys-u8-heat-transfer-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which heat transfer method needs no medium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radiation" },
              { id: "b", text: "All need medium" },
              { id: "c", text: "Convection" },
              { id: "d", text: "Conduction" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "EM waves — no medium.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{radiation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Radiation",
            commonErrors: ["Convection needs fluid."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the formula for heat energy transferred.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Q=mcΔT", statement: "Q = mcΔT." },
            ],
            steps: [
              { reasoning: "Formula.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Q = mcΔT",
            commonErrors: ["Missing ΔT or using wrong variables."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a metal spoon gets hot in hot soup but a wooden one doesn't.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Conduction",
                statement: "Metals conduct well; wood insulates.",
              },
            ],
            steps: [
              { reasoning: "Metal = good conductor.", marks: 1, markCode: "M" },
              {
                reasoning: "Free electrons transfer heat fast.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wood = poor conductor/insulator.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Metals are good thermal conductors (free electrons transfer heat quickly), while wood is a poor conductor/insulator — so metal spoon heats up, wooden doesn't.",
            commonErrors: [
              "Saying 'metal absorbs more heat' — it's conduction rate.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the three methods of heat transfer.",
          parts: [
            { label: "a", prompt: "Describe conduction.", marks: 3 },
            { label: "b", prompt: "Describe convection.", marks: 3 },
            { label: "c", prompt: "Describe radiation.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Heat transfer",
                statement:
                  "Conduction: particles; convection: fluids; radiation: EM waves.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Particle collisions in solids.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Best in metals.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Fluid circulation currents.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Warm rises, cool sinks.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "EM waves, no medium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Best emitters dull black.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) collisions/solids (b) circulation/fluids (c) EM waves/no medium",
            commonErrors: [
              "In (c) saying 'needs air' — radiation works in vacuum.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Convection is the main method of heat transfer in...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "metals only" },
              { id: "b", text: "vacuum" },
              { id: "c", text: "liquids and gases" },
              { id: "d", text: "solids only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convection",
                statement: "Heat transfer by fluid circulation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fluids}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Liquids and gases",
            commonErrors: ["Thinking convection works in solids."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the energy needed to raise the temperature of 1.0 kg of water by 5°C. (Specific heat capacity of water $c = 4200$ J/kg°C)",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 26000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2.5, 10500],
                  [5, 21000],
                ],
                color: "#2563eb",
                label: "Q = 4200 ΔT",
              },
            ],
            points: [{ at: [5, 21000], label: "21000 J" }],
            caption: "For $m=1.0$ kg water, $Q=4200\\,\\Delta T$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 21000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = 1.0 × 4200 × 5.",
              },
            ],
            steps: [
              {
                reasoning: "Q = mcΔT = 1.0 × 4200 × 5.",
                working: "Q = 1.0 \\times 4200 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 21000 J.",
                working: "Q = 21000 \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "21000 J",
            commonErrors: ["Forgetting to multiply by mass."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which surface is the best emitter and absorber of thermal radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shiny silver" },
              { id: "b", text: "Shiny white" },
              { id: "c", text: "Dull black" },
              { id: "d", text: "Clear glass" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Dull black = best emitter/absorber.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{dull black}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Dull black",
            commonErrors: [
              "Choosing shiny — shiny surfaces are poor emitters.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the mechanism of conduction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conduction",
                statement:
                  "Heat transferred by particle collisions, mainly in solids.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Particles gain kinetic energy and pass it on by collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Occurs mainly in solids (best in metals).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Conduction is heat transfer through a solid by particle collisions transferring kinetic energy — fastest in metals.",
            commonErrors: ["Describing convection currents instead."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 2.0 kg block of aluminium ($c = 900$ J/kg°C) is heated from 20°C to 80°C. Calculate the energy required.",
          figure: graphFigure({
            x: [20, 80],
            y: [0, 120000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [20, 0],
                  [50, 54000],
                  [80, 108000],
                ],
                color: "#2563eb",
                label: "Q = 1800 ΔT",
              },
            ],
            points: [{ at: [80, 108000], label: "108000 J" }],
            caption:
              "$Q = mc\\Delta T = 1800\\,\\Delta T$ for the aluminium block.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 108000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = 2.0 × 900 × 60.",
              },
            ],
            steps: [
              {
                reasoning: "ΔT = 80 − 20 = 60°C.",
                working: "\\Delta T = 60^\\circ\\text{C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Q = 2.0 × 900 × 60 = 108000 J.",
                working: "Q = 2.0 \\times 900 \\times 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 108000 J.",
                working: "Q = 108000 \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "108000 J",
            commonErrors: ["Using 80°C directly instead of the change 60°C."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why water is used as a coolant in engines and central heating systems.",
          parts: [
            {
              label: "a",
              prompt: "State the relevant property of water.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how this property helps.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Specific heat",
                statement:
                  "Water c = 4200 J/kg°C — absorbs lots of heat per degree.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Water has a high specific heat capacity (4200 J/kg°C).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It is also a liquid that can circulate by convection.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It absorbs large amounts of heat with only a small temperature rise.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Carries heat away from engine / distributes heat evenly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) high specific heat capacity + flows as liquid (b) absorbs much heat with little temperature rise, carrying it away",
            commonErrors: ["Saying water 'creates' cold — it absorbs heat."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 2.0 kg block of copper ($c = 400$ J/kg°C) cools from 100°C to 20°C. Calculate the heat energy released.",
          figure: graphFigure({
            x: [20, 100],
            y: [0, 70000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [20, 0],
                  [60, 32000],
                  [100, 64000],
                ],
                color: "#dc2626",
                label: "energy released",
              },
            ],
            points: [{ at: [100, 64000], label: "64000 J" }],
            caption:
              "$Q = 800\\,(100-\\theta)$ — energy released as copper cools.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy released", answer: 64000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = 2.0 × 400 × 80.",
              },
            ],
            steps: [
              {
                reasoning: "Q = 2.0 × 400 × (100 − 20) = 2.0 × 400 × 80.",
                working: "Q = 2.0 \\times 400 \\times 80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 64000 J released.",
                working: "Q = 64000 \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "64000 J",
            commonErrors: [
              "Giving a negative answer — report magnitude released.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A white shiny surface compared with a dull black surface of the same temperature will...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "emit and absorb radiation equally" },
              { id: "b", text: "conduct heat better" },
              { id: "c", text: "emit and absorb radiation more effectively" },
              { id: "d", text: "emit and absorb radiation less effectively" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Shiny = poor emitter/absorber; dull black = good.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{shiny poor}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Emit and absorb radiation less effectively",
            commonErrors: ["Thinking colour doesn't matter."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which needs the most energy to raise its temperature by 10°C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 kg of copper" },
              { id: "b", text: "1 kg of aluminium" },
              { id: "c", text: "1 kg of water" },
              { id: "d", text: "1 kg of iron" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Specific heat",
                statement:
                  "Water c = 4200 J/kg°C — highest of common materials.",
              },
            ],
            steps: [
              {
                reasoning: "Q = mcΔT — largest c wins.",
                working: "c_{\\text{water}} = 4200",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 1 kg of water",
            commonErrors: ["Thinking all materials need the same energy."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain the greenhouse effect.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Greenhouse",
                statement:
                  "Atmosphere absorbs/re-emits infrared radiation, trapping heat.",
              },
            ],
            steps: [
              {
                reasoning: "Sun's visible light warms the Earth's surface.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Surface emits infrared radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Greenhouse gases absorb and re-radiate some IR back → warming.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The atmosphere absorbs and re-emits infrared radiation from the Earth's surface, trapping heat and warming the planet.",
            commonErrors: [
              "Saying greenhouse gases 'create' heat — they trap outgoing IR.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Convection currents in a fluid form because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "fluids cannot circulate" },
              { id: "b", text: "cold fluid always rises" },
              {
                id: "c",
                text: "warm fluid expands, becomes less dense and rises",
              },
              { id: "d", text: "warm fluid becomes denser and sinks" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convection",
                statement: "Warm fluid less dense → rises; cool sinks.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{warm rises}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Warm fluid expands, becomes less dense and rises",
            commonErrors: ["Reversing the density relationship."],
          },
        },
        {
          id: "olphys-u8-heat-transfer-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 0.20 kg copper pan ($c = 400$ J/kg°C) and 1.0 kg of water ($c = 4200$ J/kg°C) are both heated from 20°C to 70°C. (a) Calculate the energy needed for the pan. (b) Calculate the total energy needed for pan and water together.",
          figure: graphFigure({
            x: [20, 70],
            y: [0, 230000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [20, 0],
                  [70, 4000],
                ],
                color: "#dc2626",
                label: "pan Q",
              },
              {
                kind: "points",
                points: [
                  [20, 0],
                  [70, 210000],
                ],
                color: "#2563eb",
                label: "water Q",
              },
            ],
            caption:
              "$Q=mc\\Delta T$: pan needs 4000 J, water needs 210000 J for the same $\\Delta T=50$°C.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "energy for pan", answer: 4000, unit: "J" },
              { label: "total energy", answer: 214000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q_pan = 0.2×400×50; Q_water = 1.0×4200×50.",
              },
            ],
            steps: [
              {
                reasoning: "Q_pan = 0.20 × 400 × 50 = 4000 J.",
                working: "Q_{\\text{pan}} = 0.20 \\times 400 \\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Q_water = 1.0 × 4200 × 50 = 210000 J.",
                working: "Q_{\\text{water}} = 1.0 \\times 4200 \\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 4000 + 210000 = 214000 J.",
                working: "Q_{\\text{total}} = 214000 \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Pan: 4000 J; total: 214000 J",
            commonErrors: [
              "Forgetting the pan's own heat capacity when finding total.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u8-gas-laws",
      title: "Gas laws",
      skill: "Apply Boyle's and Charles's laws to gas behaviour.",
      lesson: {
        sections: [
          {
            heading: "Boyle's law",
            figure: gasLawGraph({
              law: "boyle",
              caption:
                "At constant temperature $P \\propto 1/V$ — the curve is a rectangular hyperbola.",
            }),
            body: "At constant temperature: **P ∝ 1/V** → P₁V₁ = P₂V₂. Compress gas → pressure rises.",
          },
          {
            heading: "Charles's law",
            figure: gasLawGraph({
              law: "charles",
              caption:
                "At constant pressure $V \\propto T$ (absolute temperature) — a straight line through the origin.",
            }),
            body: "At constant pressure: **V ∝ T** (absolute temp in K). Heat gas → expands.",
          },
          {
            heading: "Ideal gas",
            figure: labeledFigure({
              width: 440,
              height: 260,
              shapes: [
                {
                  t: "rect",
                  x: 60,
                  y: 120,
                  w: 320,
                  h: 100,
                  rx: 6,
                  fill: "#eff6ff",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "rect",
                  x: 120,
                  y: 60,
                  w: 200,
                  h: 60,
                  rx: 6,
                  fill: "#bfdbfe",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "line",
                  x1: 60,
                  y1: 90,
                  x2: 380,
                  y2: 90,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                ...[
                  [160, 150],
                  [220, 140],
                  [280, 155],
                  [190, 185],
                  [260, 195],
                  [320, 170],
                  [140, 200],
                  [300, 210],
                ].map(([cx, cy]) => ({
                  t: "circle" as const,
                  cx,
                  cy,
                  r: 8,
                  fill: "#2563eb",
                  opacity: 0.7,
                })),
              ],
              labels: [
                { text: "gas particles $n$", at: [220, 250], anchor: "middle" },
                { text: "piston", at: [330, 82], target: [320, 90] },
                {
                  text: "container volume $V$",
                  at: [400, 170],
                  target: [380, 170],
                },
              ],
              caption:
                "$PV = nRT$ links pressure, volume, amount and absolute temperature.",
            }),
            body: "PV = nRT. Pressure × volume = moles × gas constant × temperature.",
          },
        ],
        keyFormulas: [
          { name: "Boyle's law", statement: "$P_1V_1 = P_2V_2$" },
          {
            name: "Charles's law",
            statement: "$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$",
          },
        ],
        workedExample: {
          problem:
            "Gas at 200 cm³, 100 kPa compressed to 100 cm³. Find new pressure (constant T).",
          figure: graphFigure({
            x: [0, 250],
            y: [0, 260],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [50, 400],
                  [100, 200],
                  [200, 100],
                ],
                color: "#dc2626",
                label: "P = 20000/V",
              },
            ],
            points: [
              { at: [200, 100], label: "(200, 100)" },
              { at: [100, 200], label: "(100, 200)" },
            ],
            caption:
              "Boyle's law at constant $T$: $P_1V_1 = P_2V_2 = 20000$ kPa·cm³.",
          }),
          solution: "P₂ = P₁V₁/V₂ = 100×200/100 = 200 kPa.",
        },
      },
      questions: [
        {
          id: "olphys-u8-gas-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Boyle's law state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P ∝ V" },
              { id: "b", text: "V ∝ T" },
              { id: "c", text: "P ∝ 1/V" },
              { id: "d", text: "P ∝ T" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's",
                statement: "P ∝ 1/V at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P \\propto \\frac{1}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** P ∝ 1/V",
            commonErrors: ["Confusing with Charles's law."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Charles's law.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's",
                statement: "V ∝ T at constant P.",
              },
            ],
            steps: [
              { reasoning: "State law.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "At constant pressure, volume is proportional to absolute temperature (V ∝ T).",
            commonErrors: ["Using °C — must use Kelvin."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas at 300 cm³, 100 kPa is compressed to 150 cm³ at constant temperature. Calculate new pressure.",
          figure: graphFigure({
            x: [0, 350],
            y: [0, 260],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [75, 400],
                  [150, 200],
                  [300, 100],
                ],
                color: "#dc2626",
                label: "P = 30000/V",
              },
            ],
            points: [
              { at: [300, 100], label: "start" },
              { at: [150, 200], label: "end" },
            ],
            caption: "$P_1V_1 = P_2V_2 = 30000$ kPa·cm³ at constant $T$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Boyle's", statement: "P₁V₁=P₂V₂." },
            ],
            steps: [
              {
                reasoning: "P₂ = P₁V₁/V₂.",
                working: "P_2 = \\frac{100 \\times 300}{150}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 200 kPa.", marks: 1, markCode: "A" },
              { reasoning: "State with units.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "200 kPa",
            commonErrors: ["Halving pressure — should double (volume halved)."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain gas behaviour using the kinetic particle model.",
          parts: [
            {
              label: "a",
              prompt: "Explain Boyle's law with particles.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Explain Charles's law with particles.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State what happens to pressure when temperature rises.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas laws",
                statement:
                  "Smaller V→more collisions→higher P; higher T→faster particles→higher P.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Compress → same particles in less space.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More frequent wall collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Higher pressure.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Heat → faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "More force per collision + faster.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Expand if P constant.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Pressure increases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reason: faster particles.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) less space→more collisions→higher P (b) faster→expand (c) P rises with T",
            commonErrors: [
              "In (b) saying particles 'expand' — they move faster.",
            ],
          },
        },
        {
          id: "olphys-u8-gas-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If a gas is compressed at constant temperature, its pressure...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "decreases" },
              { id: "b", text: "becomes zero" },
              { id: "c", text: "stays the same" },
              { id: "d", text: "increases" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "P \propto 1/V — smaller V gives larger P.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "V \\downarrow \\Rightarrow P \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Increases",
            commonErrors: ["Thinking compression lowers pressure."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas at 200 kPa and 500 cm³ is compressed to 250 cm³ at constant temperature. Calculate the new pressure. ($P_1V_1 = P_2V_2$)",
          figure: graphFigure({
            x: [0, 550],
            y: [0, 460],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [125, 400],
                  [250, 200],
                  [500, 100],
                ],
                color: "#dc2626",
                label: "P = 100000/V",
              },
            ],
            points: [
              { at: [500, 100], label: "start" },
              { at: [250, 200], label: "end" },
            ],
            caption: "$P_1V_1 = 200 \\times 500 = 100000$ kPa·cm³.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 400, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "P₁V₁ = P₂V₂.",
              },
            ],
            steps: [
              {
                reasoning: "P₂ = P₁V₁/V₂ = 200 × 500/250.",
                working: "P_2 = \\frac{200 \\times 500}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 400 kPa.",
                working: "P_2 = 400 \\text{ kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "400 kPa",
            commonErrors: ["Halving the pressure instead of doubling."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Charles's law must be applied using temperature in...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "kelvin" },
              { id: "b", text: "degrees Celsius" },
              { id: "c", text: "degrees Fahrenheit" },
              { id: "d", text: "any unit works" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V proportional to absolute temperature (K).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{kelvin}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Kelvin",
            commonErrors: ["Using °C — must convert to K."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what happens to the volume of a gas when it is heated at constant pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V proportional to T — heating expands gas.",
              },
            ],
            steps: [
              { reasoning: "Volume increases.", marks: 1, markCode: "M" },
              {
                reasoning: "In proportion to absolute temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The volume increases in proportion to the absolute temperature (V proportional to T).",
            commonErrors: [
              "Saying pressure rises — pressure is constant here.",
            ],
          },
        },
        {
          id: "olphys-u8-gas-laws-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A gas occupies 600 cm³ at 300 K and constant pressure. Calculate its volume at 400 K. ($V_1/T_1 = V_2/T_2$, temperatures in kelvin)",
          figure: graphFigure({
            x: [0, 450],
            y: [0, 900],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [200, 400],
                  [300, 600],
                  [400, 800],
                ],
                color: "#2563eb",
                label: "V = 2T",
              },
            ],
            points: [
              { at: [300, 600], label: "start" },
              { at: [400, 800], label: "end" },
            ],
            caption: "$V \\propto T$ at constant pressure: $V = 2T$ cm³.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 800, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V₁/T₁ = V₂/T₂.",
              },
            ],
            steps: [
              {
                reasoning: "V₂ = V₁ × T₂/T₁ = 600 × 400/300.",
                working: "V_2 = 600 \\times \\frac{400}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 800 cm³.",
                working: "V_2 = 800 \\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "State with unit.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "800 cm³",
            commonErrors: ["Adding 100 K to the volume instead of scaling."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain Boyle's law using the kinetic particle model of a gas.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe what happens to the gas particles when the volume is reduced.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why the pressure increases.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boyle's law",
                statement:
                  "Smaller volume gives more frequent collisions, hence higher pressure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Same number of particles in a smaller space.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Particles move the same speed (constant T) but travel shorter distances.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Collisions with walls become more frequent.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "More force per unit time gives higher pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) same particles in less space collide more often (b) more collisions per second gives higher pressure",
            commonErrors: [
              "Saying particles move faster — temperature is constant.",
            ],
          },
        },
        {
          id: "olphys-u8-gas-laws-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "If the volume of a gas at constant temperature is halved, its pressure...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "doubles" },
              { id: "b", text: "stays the same" },
              { id: "c", text: "halves" },
              { id: "d", text: "quadruples" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "P proportional to 1/V — V halved so P doubles.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "V \\rightarrow \\frac{V}{2} \\Rightarrow P \\rightarrow 2P",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Doubles",
            commonErrors: ["Halving pressure — inverse relationship."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "If the temperature of a fixed mass of gas rises while its volume is kept constant, the pressure...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "decreases" },
              { id: "b", text: "becomes zero" },
              { id: "c", text: "stays the same" },
              { id: "d", text: "increases" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas behaviour",
                statement:
                  "Higher T means faster particles and higher pressure at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T \\uparrow \\Rightarrow P \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Increases",
            commonErrors: ["Thinking pressure only depends on volume."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A gas occupies 250 cm³ at 250 K at constant pressure. Calculate its volume at 500 K.",
          figure: graphFigure({
            x: [0, 550],
            y: [0, 550],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [250, 250],
                  [500, 500],
                ],
                color: "#2563eb",
                label: "V = T",
              },
            ],
            points: [
              { at: [250, 250], label: "start" },
              { at: [500, 500], label: "end" },
            ],
            caption: "$V = T$ in cm³ when $V_1/T_1 = 1$ cm³/K.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 500, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V proportional to T.",
              },
            ],
            steps: [
              {
                reasoning: "V₂ = 250 × 500/250.",
                working: "V_2 = 250 \\times \\frac{500}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 500 cm³ — doubled since T doubled.",
                working: "V_2 = 500 \\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "500 cm³",
            commonErrors: ["Forgetting kelvin — doubling works only in K."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a sealed packet of crisps puffs up when taken to high altitude.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boyle's law",
                statement:
                  "Lower external pressure lets the gas inside expand.",
              },
            ],
            steps: [
              {
                reasoning: "Air pressure is lower at high altitude.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gas inside packet expands to equalise pressure (Boyle's law).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Packet inflates/puffs up.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Lower outside pressure lets the gas inside expand (Boyle's law), puffing up the sealed packet.",
            commonErrors: [
              "Saying the crisps 'release gas' — it is expansion of trapped air.",
            ],
          },
        },
        {
          id: "olphys-u8-gas-laws-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the ideal gas equation $PV = nRT$, the symbol $n$ represents...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "number of molecules" },
              { id: "b", text: "number of moles of gas" },
              { id: "c", text: "volume" },
              { id: "d", text: "pressure" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ideal gas",
                statement: "PV = nRT — n is moles.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "n = \\text{moles}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Number of moles of gas",
            commonErrors: ["Confusing n (moles) with number of molecules."],
          },
        },
        {
          id: "olphys-u8-gas-laws-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas is at 200 cm³ and 100 kPa at constant temperature. (a) Calculate its volume at 250 kPa. (b) Calculate its pressure at 400 cm³.",
          figure: graphFigure({
            x: [0, 450],
            y: [0, 260],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [80, 250],
                  [200, 100],
                  [400, 50],
                ],
                color: "#dc2626",
                label: "P = 20000/V",
              },
            ],
            points: [
              { at: [200, 100], label: "start" },
              { at: [80, 250], label: "(a)" },
              { at: [400, 50], label: "(b)" },
            ],
            caption:
              "$P_1V_1 = 20000$ kPa·cm³ — both parts lie on the same curve.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "volume at 250 kPa", answer: 80, unit: "cm³" },
              { label: "pressure at 400 cm³", answer: 50, unit: "kPa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "P₁V₁ = P₂V₂.",
              },
            ],
            steps: [
              {
                reasoning: "V₂ = P₁V₁/P₂ = 100 × 200/250.",
                working: "V_2 = \\frac{100 \\times 200}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V₂ = 80 cm³.",
                working: "V_2 = 80 \\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "P₂ = P₁V₁/V₂ = 100 × 200/400 = 50 kPa.",
                working: "P_2 = \\frac{100 \\times 200}{400} = 50 \\text{ kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80 cm³; 50 kPa",
            commonErrors: ["Using the wrong variable as the unknown."],
          },
        },
        {
          id: "cieolp-u8-gas-laws-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas is at 240 cm³, 180 kPa and 320 K. (a) Calculate the pressure when the volume is reduced to 160 cm³ at constant temperature. (b) Calculate the volume at 400 K if the pressure is kept at 180 kPa.",
          figure: graphFigure({
            x: [0, 300],
            y: [0, 260],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [160, 270],
                  [240, 180],
                ],
                color: "#dc2626",
                label: "P = 43200/V",
              },
            ],
            points: [
              { at: [240, 180], label: "start (a)" },
              { at: [160, 270], label: "P at 160 cm³" },
            ],
            caption:
              "(a) Boyle's law: $P_1V_1 = 180 \\times 240 = 43200$ kPa·cm³.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "pressure at 160 cm³", answer: 270, unit: "kPa" },
              { label: "volume at 400 K", answer: 300, unit: "cm³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "P₁V₁ = P₂V₂.",
              },
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V₁/T₁ = V₂/T₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "P₂ = P₁V₁/V₂ = 180 × 240/160.",
                working: "P_2 = \\frac{180 \\times 240}{160}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "V₂ = V₁T₂/T₁ = 240 × 400/320 = 300 cm³ (at constant P).",
                working: "V_2 = 240 \\times \\frac{400}{320}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "270 kPa; 300 cm³",
            commonErrors: [
              "Using °C instead of kelvin in part (b).",
              "Inverting Boyle's law in part (a).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u8-thermal-notes",
      title: "Thermal physics — revision notes",
      summary:
        "Conduction/convection/radiation, Q=mcΔT, Boyle's and Charles's laws.",
      sections: [
        {
          heading: "Key facts",
          body: "Conduction: solids/collisions; convection: fluids/currents; radiation: EM waves/no medium. Q=mcΔT. Boyle: P∝1/V; Charles: V∝T (K). Pressure rises with temperature.",
        },
        {
          heading: "Exam technique",
          body: "- Charles's law needs Kelvin not °C.\n- Dull black = best radiator/absorber.",
        },
      ],
    },
  ],
};
