import type { Lesson } from "../../../types.ts";
import {
  conductionFigure,
  gasLawGraph,
  graphFigure,
  heatTransferFigure,
  radiationFigure,
} from "../figures.ts";

export const lessonp81: Lesson = {
  id: "ciep-u8-lesson-8-1",
  code: "8-1",
  title: "Thermal Physics",
  goal: "I CAN describe temperature, heat transfer and gas laws.",
  standards: ["0655 8.1", "0655 8.2", "0655 8.3"],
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
      id: "ciep-u8-heat-transfer",
      title: "Heat transfer",
      skill:
        "Describe conduction, convection, radiation and specific heat capacity.",
      lesson: {
        sections: [
          {
            heading: "Three methods",
            figure: heatTransferFigure({
              caption:
                "Heat moves by conduction (solids), convection (fluids) and radiation (no medium needed).",
            }),
            body: "| Method | Mechanism | Medium |\n|---|---|---|\n| Conduction | particle collisions | solids |\n| Convection | fluid circulation | liquids/gases |\n| Radiation | EM waves | none needed |",
          },
          {
            heading: "Specific heat capacity",
            figure: graphFigure({
              x: [0, 60],
              y: [0, 300000],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [15, 63000],
                    [30, 126000],
                    [45, 189000],
                    [60, 252000],
                  ],
                  color: "#2563eb",
                },
              ],
              caption:
                "Energy needed rises in proportion to temperature change: $Q = mc\\Delta T$.",
            }),
            body: "**Q = mcΔT** — energy = mass × c × temp change. Water c=4200 J/kg°C (high → good coolant/heat store).",
          },
          {
            heading: "Radiation",
            figure: radiationFigure({
              caption:
                "Dull black surfaces are the best emitters and absorbers of infrared radiation; shiny white surfaces are the worst.",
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
            x: [0, 15],
            y: [0, 150000],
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
                color: "#2563eb",
              },
            ],
            points: [{ at: [10, 84000], label: "Q = 84 000 J" }],
            caption:
              "For $m = 2$ kg of water, each 1 °C rise needs $mc = 8400$ J.",
          }),
          solution: "Q = mcΔT = 2 × 4200 × 10 = 84,000 J.",
        },
      },
      questions: [
        {
          id: "ciep-u8-heat-transfer-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which heat transfer method needs no medium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Conduction" },
              { id: "b", text: "All need medium" },
              { id: "c", text: "Radiation" },
              { id: "d", text: "Convection" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Radiation",
            commonErrors: ["Convection needs fluid."],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q2",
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
          id: "ciep-u8-heat-transfer-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a metal spoon gets hot in hot soup but a wooden one doesn't.",
          figure: conductionFigure({
            caption:
              "Heat spreads quickly through metal (free electrons) but slowly through wood.",
          }),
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
          id: "ciep-u8-heat-transfer-q4",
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
          id: "ciep-u8-heat-transfer-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Conduction is most effective in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vacuum" },
              { id: "b", text: "Space" },
              { id: "c", text: "Solids, especially metals" },
              { id: "d", text: "Only gases" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Conduction",
                statement: "Best in solids, especially metals.",
              },
            ],
            steps: [
              {
                reasoning: "Recall conduction medium.",
                working: "\\text{solids/metals}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Solids, especially metals",
            commonErrors: ["Thinking conduction occurs in vacuum."],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the energy needed to heat 1.5 kg of water by 8°C. Take $c = 4200$ J/kg°C.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 50400, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$Q = mc\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning: "Use $Q = mc\\Delta T$.",
                working: "Q = 1.5 \\times 4200 \\times 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product.",
                working: "Q = 50400\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "5.04 \\times 10^{4}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50400$ J",
            commonErrors: ["Forgetting to include the temperature change."],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which surface is the best emitter and absorber of infrared radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Polished silver" },
              { id: "b", text: "Transparent glass" },
              { id: "c", text: "Dull black" },
              { id: "d", text: "Shiny white" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Dull black surfaces emit and absorb best.",
              },
            ],
            steps: [
              {
                reasoning: "Recall surface properties for radiation.",
                working: "\\text{dull black}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Dull black",
            commonErrors: [
              "Choosing a shiny surface, which reflects radiation.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the energy needed to heat 0.8 kg of oil by 50°C. Take $c = 900$ J/kg°C.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 36000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$Q = mc\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning: "Use $Q = mc\\Delta T$.",
                working: "Q = 0.8 \\times 900 \\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product.",
                working: "Q = 36000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "3.6 \\times 10^{4}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$36000$ J",
            commonErrors: [
              "Using water's specific heat capacity instead of oil's.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Convection occurs in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only solids" },
              { id: "b", text: "Only metals" },
              { id: "c", text: "Liquids and gases" },
              { id: "d", text: "Vacuum" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convection",
                statement: "Requires a fluid medium.",
              },
            ],
            steps: [
              {
                reasoning: "Recall convection medium.",
                working: "\\text{fluids}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Liquids and gases",
            commonErrors: ["Thinking convection can occur in solids."],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Water is useful for storing heat because it has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "High specific heat capacity" },
              { id: "b", text: "Low specific heat capacity" },
              { id: "c", text: "No thermal expansion" },
              { id: "d", text: "High conductivity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Water",
                statement: "High $c$ stores energy well.",
              },
            ],
            steps: [
              {
                reasoning: "Recall water's thermal property.",
                working: "c = 4200\\ \\text{J/kg°C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** High specific heat capacity",
            commonErrors: [
              "Confusing high specific heat with high conductivity.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the energy needed to heat 2 kg of water by 15°C. Take $c = 4200$ J/kg°C.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 126000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$Q = mc\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning: "Use $Q = mc\\Delta T$.",
                working: "Q = 2 \\times 4200 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product.",
                working: "Q = 126000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "1.26 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$126000$ J",
            commonErrors: ["Using °C change incorrectly or omitting mass."],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which heat transfer method can occur through a vacuum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convection" },
              { id: "b", text: "Conduction" },
              { id: "c", text: "Radiation" },
              { id: "d", text: "None" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Transfers by electromagnetic waves without medium.",
              },
            ],
            steps: [
              {
                reasoning: "Recall vacuum heat transfer.",
                working: "\\text{radiation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Radiation",
            commonErrors: ["Thinking all heat transfer needs a medium."],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the energy needed to heat 3 kg of aluminium by 20°C. Take $c = 900$ J/kg°C.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 54000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$Q = mc\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning: "Use $Q = mc\\Delta T$.",
                working: "Q = 3 \\times 900 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product.",
                working: "Q = 54000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "5.4 \\times 10^{4}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$54000$ J",
            commonErrors: [
              "Using water's specific heat capacity for aluminium.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a convection current, warm fluid:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays still" },
              { id: "b", text: "Condenses" },
              { id: "c", text: "Rises" },
              { id: "d", text: "Sinks" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convection",
                statement: "Warm fluid becomes less dense and rises.",
              },
            ],
            steps: [
              {
                reasoning: "Recall convection current direction.",
                working: "\\text{warm rises}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Rises",
            commonErrors: ["Reversing the density change."],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Energy of 84 000 J is supplied to 2 kg of water. Calculate the temperature rise. Take $c = 4200$ J/kg°C.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature rise", answer: 10, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$\\Delta T = Q/(mc)$",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $Q=mc\\Delta T$.",
                working: "\\Delta T = 84000/(2 \\times 4200)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the denominator.",
                working: "84000/8400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the temperature rise.",
                working: "\\Delta T = 10^\\circ\\text{C}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$°C",
            commonErrors: [
              "Dividing by mass only and forgetting specific heat.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-transfer-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe the three methods of heat transfer and specific heat capacity.",
          parts: [
            {
              label: "a",
              prompt: "Describe conduction and give an example.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe convection and give an example.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the formula for heat energy and what $c$ means.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heat transfer",
                statement: "Conduction/convection/radiation; $Q=mc\\Delta T$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Heat moves through solids by particle collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Example: metal spoon in hot soup.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Warm fluid rises and cool fluid sinks in fluids.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Example: sea breeze or boiling water circulation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $Q = mc\\Delta T$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$c$ is energy needed to raise 1 kg by 1°C.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) collisions/solids e.g. metal spoon (b) circulation/fluids e.g. sea breeze (c) $Q=mc\\Delta T$, $c$ per kg°C",
            commonErrors: [
              "Omitting examples or confusing $c$ with heat capacity.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u8-gas-laws",
      title: "Gas laws",
      skill: "Apply Boyle's and Charles's laws to gas behaviour.",
      lesson: {
        sections: [
          {
            heading: "Boyle's law",
            figure: gasLawGraph({
              law: "boyle",
              caption:
                "At constant temperature, pressure and volume follow a rectangular hyperbola: $P_1V_1 = P_2V_2$.",
            }),
            body: "At constant temperature: **P ∝ 1/V** → P₁V₁ = P₂V₂. Compress gas → pressure rises.",
          },
          {
            heading: "Charles's law",
            figure: gasLawGraph({
              law: "charles",
              caption:
                "At constant pressure, volume is proportional to absolute temperature — the line meets absolute zero at $V = 0$.",
            }),
            body: "At constant pressure: **V ∝ T** (absolute temp in K). Heat gas → expands.",
          },
          {
            heading: "Ideal gas",
            figure: gasLawGraph({
              law: "pressure",
              caption:
                "At constant volume, pressure is proportional to absolute temperature.",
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
          figure: gasLawGraph({
            law: "boyle",
            caption:
              "Compressing the gas at constant $T$ moves it along the curve to a higher pressure.",
          }),
          solution: "P₂ = P₁V₁/V₂ = 100×200/100 = 200 kPa.",
        },
      },
      questions: [
        {
          id: "ciep-u8-gas-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Boyle's law state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "V ∝ T" },
              { id: "b", text: "P ∝ 1/V" },
              { id: "c", text: "P ∝ T" },
              { id: "d", text: "P ∝ V" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** P ∝ 1/V",
            commonErrors: ["Confusing with Charles's law."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q2",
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
          id: "ciep-u8-gas-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas at 300 cm³, 100 kPa is compressed to 150 cm³ at constant temperature. Calculate new pressure.",
          figure: gasLawGraph({
            law: "boyle",
            caption:
              "Halving the volume at constant $T$ doubles the pressure along the $P \\propto 1/V$ curve.",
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
          id: "ciep-u8-gas-laws-q4",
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
          id: "ciep-u8-gas-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Boyle's law applies when which quantity is kept constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Temperature" },
              { id: "b", text: "Pressure" },
              { id: "c", text: "Volume" },
              { id: "d", text: "Mass" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$P \\propto 1/V$ at constant $T$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the constant condition.",
                working: "\\text{constant }T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Temperature",
            commonErrors: ["Thinking pressure is constant in Boyle's law."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas at pressure 100 kPa and volume 250 cm³ is compressed to 125 cm³ at constant temperature. Calculate the new pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure", answer: 200, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$P_1V_1 = P_2V_2$",
              },
            ],
            steps: [
              {
                reasoning: "Use $P_2 = P_1V_1/V_2$.",
                working: "P_2 = 100 \\times 250/125",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product and division.",
                working: "25000/125 = 200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the pressure.",
                working: "P_2 = 200\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$200$ kPa",
            commonErrors: ["Halving the pressure when volume is halved."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Charles's law uses temperature in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Any unit" },
              { id: "b", text: "Kelvin" },
              { id: "c", text: "Degrees Fahrenheit" },
              { id: "d", text: "Degrees Celsius" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "$V \\propto T$ with $T$ in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the required temperature scale.",
                working: "\\text{K}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Kelvin",
            commonErrors: ["Using Celsius temperatures directly."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A gas has volume 200 cm³ at 300 K. At constant pressure it is heated to 400 K. Calculate the new volume.",
          figure: gasLawGraph({
            law: "charles",
            caption:
              "At constant pressure, volume follows a straight line through the origin against absolute temperature.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Volume", answer: 266.7, tolerance: 0.1, unit: "cm³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "$V_1/T_1 = V_2/T_2$",
              },
            ],
            steps: [
              {
                reasoning: "Use $V_2 = V_1T_2/T_1$.",
                working: "V_2 = 200 \\times 400/300",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the expression.",
                working: "80000/300 = 266.7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the volume.",
                working: "V_2 = 266.7\\ \\text{cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$266.7$ cm³",
            commonErrors: ["Using Celsius instead of kelvin temperatures."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The ideal gas law is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = nRT/V$ only" },
              { id: "b", text: "$PV = nRT$" },
              { id: "c", text: "$V = nRT$" },
              { id: "d", text: "$P = V/nRT$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ideal gas law",
                statement: "$PV = nRT$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the ideal gas equation.",
                working: "PV = nRT",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $PV = nRT$",
            commonErrors: ["Rearranging incorrectly or omitting $nR$."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "If the temperature of a fixed mass of gas increases at constant volume, the pressure:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays the same" },
              { id: "b", text: "Increases" },
              { id: "c", text: "Decreases" },
              { id: "d", text: "Becomes zero" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas pressure",
                statement:
                  "Higher temperature increases particle speed and pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall gas behaviour with temperature.",
                working: "\\text{P increases}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Increases",
            commonErrors: ["Thinking pressure depends only on volume."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A gas at pressure 80 kPa and volume 400 cm³ is expanded to 200 cm³ at constant temperature. Calculate the new pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure", answer: 160, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$P_1V_1 = P_2V_2$",
              },
            ],
            steps: [
              {
                reasoning: "Use $P_2 = P_1V_1/V_2$.",
                working: "P_2 = 80 \\times 400/200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the expression.",
                working: "32000/200 = 160",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the pressure.",
                working: "P_2 = 160\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$160$ kPa",
            commonErrors: ["Doubling pressure when volume doubles."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Gas pressure is caused by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity pulling particles down" },
              { id: "b", text: "Particles colliding with the container walls" },
              { id: "c", text: "Particles attracting the walls" },
              { id: "d", text: "Light shining on the gas" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas pressure",
                statement: "Wall collisions create pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall kinetic particle explanation.",
                working: "\\text{collisions with walls}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Particles colliding with the container walls",
            commonErrors: [
              "Thinking pressure is caused by attraction to walls.",
            ],
          },
        },
        {
          id: "ciep-u8-gas-laws-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A gas has volume 150 cm³ at 250 K. At constant pressure its volume becomes 180 cm³. Calculate the new temperature.",
          figure: gasLawGraph({
            law: "charles",
            caption:
              "The straight-line $V$–$T$ relationship lets you find the temperature for any volume.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 300, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "$V_1/T_1 = V_2/T_2$",
              },
            ],
            steps: [
              {
                reasoning: "Use $T_2 = T_1V_2/V_1$.",
                working: "T_2 = 250 \\times 180/150",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the expression.",
                working: "45000/150 = 300",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the temperature.",
                working: "T_2 = 300\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$300$ K",
            commonErrors: ["Reporting the answer in Celsius."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "If a fixed mass of gas is compressed at constant temperature, its pressure:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increases" },
              { id: "b", text: "Stays constant" },
              { id: "c", text: "Depends only on mass" },
              { id: "d", text: "Decreases" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$P \\propto 1/V$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall Boyle's law.",
                working: "\\text{P increases as V decreases}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Increases",
            commonErrors: ["Thinking smaller volume means lower pressure."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A gas at pressure 120 kPa and volume 150 cm³ is compressed to 100 cm³ at constant temperature. Calculate the new pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure", answer: 180, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$P_1V_1 = P_2V_2$",
              },
            ],
            steps: [
              {
                reasoning: "Use $P_2 = P_1V_1/V_2$.",
                working: "P_2 = 120 \\times 150/100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the expression.",
                working: "18000/100 = 180",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the pressure.",
                working: "P_2 = 180\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$180$ kPa",
            commonErrors: ["Using the wrong volume ratio."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Explain Boyle's law and Charles's law using the particle model of a gas.",
          parts: [
            {
              label: "a",
              prompt: "Explain Boyle's law in terms of particle collisions.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain Charles's law in terms of particle speed.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the condition for each law.",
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
                  "Compression increases collision frequency; heating increases particle speed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Smaller volume means more frequent wall collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Pressure therefore increases as volume decreases.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Heating makes particles move faster.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "At constant pressure the gas expands to keep collision rate balanced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Boyle's law requires constant temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Charles's law requires constant pressure and kelvin temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) smaller V→more collisions→higher P (b) faster particles→expansion at constant P (c) Boyle constant T, Charles constant P",
            commonErrors: ["Using Celsius temperature in Charles's law."],
          },
        },
        {
          id: "ciep-u8-gas-laws-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the volume of a fixed mass of gas against absolute temperature at constant pressure. (a) State the relationship shown by the graph. (b) The gas occupies 0.90 m³ at 300 K — use the graph to find its volume at 500 K.",
          figure: graphFigure({
            x: [0, 350],
            y: [0, 1.2],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [100, 0.3],
                  [200, 0.6],
                  [300, 0.9],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [300, 0.9], label: "0.90 m³ at 300 K" },
              { at: [200, 0.6], label: "0.60 m³ at 200 K" },
            ],
            caption:
              "Volume against absolute temperature for a fixed mass of gas at constant pressure.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Volume at 500 K", answer: 1.5, unit: "m³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement:
                  "At constant pressure $V \\propto T$ with $T$ in kelvin — the graph is a straight line through the origin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The points lie on a straight line through the origin, so volume is proportional to absolute temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use the ratio: $\\frac{V_2}{V_1} = \\frac{T_2}{T_1}$ with $V_1 = 0.90$ m³ at $T_1 = 300$ K.",
                working: "\\frac{V_2}{0.90} = \\frac{500}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for the new volume.",
                working: "V_2 = 0.90 \\times \\frac{500}{300} = 1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the volume in cubic metres.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $V \\propto T$ (b) 1.5 m³",
            commonErrors: [
              "Using Celsius temperatures instead of kelvin.",
              "Multiplying by the temperature ratio the wrong way round.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u8-thermal-notes",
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
