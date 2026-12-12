import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  conductionFigure,
  convectionFigure,
  coolingCurveFigure,
  graphFigure,
  labeledFigure,
  radiationFigure,
  vacuumFlaskFigure,
} from "../figures.ts";

export const lessonp82: Lesson = {
  id: "olphys-u8-lesson-8-2",
  code: "8-2",
  title: "Specific Heat Capacity",
  goal: "I CAN calculate heat energy using specific heat capacity and thermal properties.",
  standards: ["5054 8.2"],
  vocabulary: [
    {
      term: "Specific heat capacity (c)",
      definition: "Energy to raise 1 kg by 1°C (J/kg°C).",
    },
    {
      term: "Thermal capacity",
      definition: "Energy to raise whole object 1°C.",
    },
    {
      term: "Latent heat",
      definition: "Energy for state change without temperature change.",
    },
    {
      term: "Specific latent heat (L)",
      definition: "Energy per kg for state change (J/kg).",
    },
    { term: "Fusion", definition: "Melting — solid to liquid." },
    { term: "Vaporisation", definition: "Boiling — liquid to gas." },
    {
      term: "Water anomaly",
      definition: "Water expands when freezing — ice floats.",
    },
    { term: "Insulation", definition: "Materials reducing heat transfer." },
  ],
  concepts: [
    {
      id: "olphys-u8-specific-heat",
      title: "Specific heat capacity calculations",
      skill: "Calculate heat energy using Q = mcΔT.",
      lesson: {
        sections: [
          {
            heading: "Specific heat capacity",
            figure: graphFigure({
              x: [0, 80],
              y: [0, 400000],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [40, 168000],
                    [80, 336000],
                  ],
                  color: "#2563eb",
                  label: "Q = 4200 ΔT (1 kg water)",
                },
              ],
              caption:
                "$Q = mc\\Delta T$: for 1 kg water the energy rises linearly with $\\Delta T$.",
            }),
            body: "**Q = mcΔT** — energy = mass × specific heat capacity × temperature change.\n\n- c in J/kg°C; water = 4200 J/kg°C (high!)\n- Higher c → more energy needed for same ΔT\n- Water's high c: moderates climate, cooking",
          },
          {
            heading: "Latent heat",
            figure: coolingCurveFigure({
              caption:
                "The flat sections are latent heats — energy is absorbed/released with no temperature change.",
            }),
            body: "State changes need energy **without temperature change**.\n\n- **Fusion** (melting): L_f specific latent heat of fusion\n- **Vaporisation** (boiling): L_v specific latent heat of vaporisation\n- L_v > L_f (more energy to separate completely)",
          },
          {
            heading: "Energy calculations",
            figure: graphFigure({
              x: [0, 400000],
              y: [-15, 15],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, -10],
                    [21000, 0],
                    [355000, 0],
                    [397000, 10],
                  ],
                  color: "#dc2626",
                  label: "temperature vs energy",
                },
              ],
              points: [
                { at: [21000, 0], label: "melted" },
                { at: [355000, 0], label: "all melted" },
              ],
              caption:
                "Heating 1 kg water −10°C → 10°C: warm ice (21 kJ), melt (334 kJ at 0°C), warm water (42 kJ).",
            }),
            body: "Q = mcΔT for temperature change.\nQ = mL for state change.\n\nCombined problems: heat to raise temp + change state.",
          },
        ],
        keyFormulas: [
          { name: "Specific heat", statement: "$Q = mc\\Delta T$" },
          { name: "Latent heat", statement: "$Q = mL$" },
        ],
        workedExample: {
          problem: "Energy to heat 2 kg water from 20°C to 80°C? (c=4200)",
          figure: graphFigure({
            x: [20, 80],
            y: [0, 550000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [20, 0],
                  [50, 252000],
                  [80, 504000],
                ],
                color: "#2563eb",
                label: "Q = 8400 ΔT",
              },
            ],
            points: [{ at: [80, 504000], label: "504 kJ" }],
            caption: "$Q = 2 \\times 4200\\,\\Delta T = 8400\\,\\Delta T$.",
          }),
          solution: "Q = mcΔT = 2 × 4200 × 60 = 504,000 J = 504 kJ.",
        },
      },
      questions: [
        {
          id: "olphys-u8-specific-heat-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is specific heat capacity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy to melt 1kg" },
              { id: "b", text: "Total heat stored" },
              { id: "c", text: "Heat per second" },
              { id: "d", text: "Energy to raise 1kg by 1°C" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "SHC", statement: "J/kg°C." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{J/kg°C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Energy to raise 1 kg by 1°C",
            commonErrors: ["Confusing with latent heat."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does water have high specific heat capacity?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Water",
                statement: "4200 J/kg°C — moderates climate.",
              },
            ],
            steps: [
              { reasoning: "High c value.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Water needs lots of energy to heat (4200 J/kg°C) — this moderates coastal climates and makes it useful for cooling/heating.",
            commonErrors: ["Not linking to applications."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate energy to heat 0.5 kg water from 25°C to 75°C. (c=4200 J/kg°C)",
          figure: graphFigure({
            x: [25, 75],
            y: [0, 130000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [25, 0],
                  [50, 52500],
                  [75, 105000],
                ],
                color: "#2563eb",
                label: "Q = 2100 ΔT",
              },
            ],
            points: [{ at: [75, 105000], label: "105 kJ" }],
            caption: "$Q = 0.5 \\times 4200\\,\\Delta T = 2100\\,\\Delta T$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "SHC", statement: "Q = mcΔT." },
            ],
            steps: [
              { reasoning: "Q = 0.5 × 4200 × 50.", marks: 1, markCode: "M" },
              { reasoning: "= 105,000 J.", marks: 1, markCode: "M" },
              { reasoning: "= 105 kJ.", marks: 1, markCode: "A" },
              { reasoning: "Unit J/kJ.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "105 kJ",
            commonErrors: ["Wrong ΔT (75-25=50)."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain specific heat capacity and latent heat.",
          parts: [
            { label: "a", prompt: "Define SHC and formula.", marks: 3 },
            { label: "b", prompt: "Define latent heat.", marks: 3 },
            {
              label: "c",
              prompt: "Why temperature constant during boiling?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermal",
                statement: "Q=mcΔT; Q=mL; state change no temp change.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Energy per kg per °C.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Q=mcΔT.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Energy for state change.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Q=mL.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Energy breaks bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Not raising KE.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) c, Q=mcΔT (b) state change energy (c) bonds not KE",
            commonErrors: ["In (c) saying 'no energy needed'."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Specific latent heat is the energy needed to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "raise 1 kg by 1°C" },
              { id: "b", text: "melt any amount of ice" },
              { id: "c", text: "heat water to boiling" },
              {
                id: "d",
                text: "change the state of 1 kg without a temperature change",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Latent heat",
                statement: "Energy per kg for state change at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{state change, no } \\Delta T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Change the state of 1 kg without a temperature change",
            commonErrors: ["Confusing with specific heat capacity."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the energy needed to melt 2.0 kg of ice at 0°C. (Specific latent heat of fusion $L = 3.34 \\times 10^{5}$ J/kg)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Mass $m$", "2.0 kg"],
              ["Specific latent heat $L_f$", "$3.34 \\times 10^{5}$ J/kg"],
              ["Formula", "$Q = mL$"],
            ],
            {
              title: "Melting ice at 0°C",
              caption:
                "No temperature change — all energy is latent heat of fusion.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 668000, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Latent heat", statement: "Q = mL." },
            ],
            steps: [
              {
                reasoning: "Q = 2.0 × 3.34 × 10⁵.",
                working: "Q = 2.0 \\times 3.34 \\times 10^{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 668000 J.",
                working: "Q = 668000 \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "668000 J",
            commonErrors: ["Multiplying by c instead of L."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the energy needed to raise the temperature of 3.0 kg of water from 15°C to 65°C. ($c = 4200$ J/kg°C)",
          figure: graphFigure({
            x: [15, 65],
            y: [0, 700000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [15, 0],
                  [40, 315000],
                  [65, 630000],
                ],
                color: "#2563eb",
                label: "Q = 12600 ΔT",
              },
            ],
            points: [{ at: [65, 630000], label: "630 kJ" }],
            caption: "$Q = 3.0 \\times 4200\\,\\Delta T = 12600\\,\\Delta T$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 630000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = 3.0 × 4200 × 50.",
              },
            ],
            steps: [
              {
                reasoning: "ΔT = 65 − 15 = 50°C; Q = 3.0 × 4200 × 50.",
                working:
                  "\\Delta T = 50^\\circ\\text{C};\\ Q = 3.0 \\times 4200 \\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 630000 J.",
                working: "Q = 630000 \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "630000 J",
            commonErrors: ["Using final temperature instead of the change."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the formula used to calculate the energy involved in a change of state.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Latent heat", statement: "Q = mL." },
            ],
            steps: [
              { reasoning: "Q = mL.", marks: 1, markCode: "M" },
              {
                reasoning: "Where L is specific latent heat.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Q = mL, where m is mass and L is specific latent heat.",
            commonErrors: ["Using Q = mcΔT — no temperature change occurs."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which requires more energy: completely boiling 1 kg of water, or melting 1 kg of ice?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Boiling the water" },
              { id: "b", text: "Neither needs energy" },
              { id: "c", text: "Melting the ice" },
              { id: "d", text: "They need exactly the same energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Latent heat",
                statement: "L_v > L_f — vaporisation needs more energy.",
              },
            ],
            steps: [
              {
                reasoning: "L_v of water > L_f.",
                working: "L_v > L_f",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Boiling the water",
            commonErrors: ["Thinking melting and boiling need equal energy."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the temperature of ice stays at 0°C while it is melting, even though heat is being supplied.",
          parts: [
            {
              label: "a",
              prompt: "Describe what the supplied energy is doing.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why the temperature does not rise.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Latent heat",
                statement:
                  "Energy breaks intermolecular bonds — not raising kinetic energy.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Energy is used to break the bonds holding molecules in the solid lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "This is the latent heat of fusion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Temperature measures average kinetic energy of particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Since KE is unchanged, temperature stays at 0°C until all ice has melted.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) energy breaks intermolecular bonds (latent heat) (b) KE unchanged so T stays at 0°C",
            commonErrors: ["Saying the ice 'stores' heat as temperature."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the total energy needed to raise 1.0 kg of ice from −10°C to 0°C and then melt it completely. (Specific heat capacity of ice $c = 2100$ J/kg°C; specific latent heat of fusion $L = 3.34 \\times 10^{5}$ J/kg)",
          figure: acctTable(
            ["Stage", "Formula", "Energy (J)"],
            [
              ["Warm ice −10°C → 0°C", "$Q_1 = mc\\Delta T$", "21000"],
              ["Melt at 0°C", "$Q_2 = mL$", "334000"],
              ["Total", "$Q = Q_1 + Q_2$", "355000"],
            ],
            {
              title: "Heating curve for 1.0 kg ice",
              strongRows: [2],
              caption:
                "Two stages: specific heat capacity then specific latent heat.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "total energy", answer: 355000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT + mL",
                statement:
                  "Both temperature rise and state change must be included.",
              },
            ],
            steps: [
              {
                reasoning: "Heating ice: Q = 1.0 × 2100 × 10 = 21000 J.",
                working: "Q_1 = 1.0 \\times 2100 \\times 10 = 21000 \\text{ J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Melting: Q = 1.0 × 3.34 × 10⁵ = 334000 J.",
                working:
                  "Q_2 = 1.0 \\times 3.34 \\times 10^{5} = 334000 \\text{ J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 21000 + 334000.",
                working: "Q_{\\text{total}} = 21000 + 334000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 355000 J.",
                working: "Q_{\\text{total}} = 355000 \\text{ J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "355000 J",
            commonErrors: [
              "Forgetting the energy needed to warm the ice before melting.",
            ],
          },
        },
        {
          id: "olphys-u8-specific-heat-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "While a liquid is boiling at its boiling point, the energy supplied is used to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "melt the container" },
              { id: "b", text: "create more molecules" },
              { id: "c", text: "separate the molecules completely into gas" },
              { id: "d", text: "raise the temperature of the liquid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vaporisation",
                statement: "Energy separates molecules — temperature constant.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{latent heat of vaporisation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Separate the molecules completely into gas",
            commonErrors: ["Thinking temperature keeps rising during boiling."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which needs more energy: raising 1.0 kg of water by 40°C, or raising 0.5 kg of water by 40°C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They need the same energy" },
              { id: "b", text: "1.0 kg of water" },
              { id: "c", text: "0.5 kg of water" },
              { id: "d", text: "Neither — water needs no energy" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q proportional to mass at fixed c and ΔT.",
              },
            ],
            steps: [
              {
                reasoning: "Q doubles with mass.",
                working: "Q \\propto m",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 1.0 kg of water",
            commonErrors: ["Ignoring mass in Q = mcΔT."],
          },
        },
        {
          id: "olphys-u8-specific-heat-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why more energy is needed to vaporise 1 kg of water than to melt 1 kg of ice.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Latent heat",
                statement:
                  "Vaporisation separates molecules completely — larger L_v than L_f.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Melting only loosens the structure — molecules stay close.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Vaporisation must separate molecules completely against attraction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore L_v > L_f for water.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Vaporisation separates molecules completely, requiring more energy than melting which only loosens the lattice — so L_v > L_f.",
            commonErrors: [
              "Saying boiling needs more energy because temperature is higher.",
            ],
          },
        },
        {
          id: "olphys-u8-specific-heat-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Ice floats on water because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "water is magnetic" },
              { id: "b", text: "ice is denser than water" },
              { id: "c", text: "ice is warmer than water" },
              {
                id: "d",
                text: "water expands when it freezes, making ice less dense",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Water anomaly",
                statement: "Water expands on freezing → ice floats.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ice less dense}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Water expands when it freezes, making ice less dense",
            commonErrors: [
              "Most substances contract on freezing — water is anomalous.",
            ],
          },
        },
        {
          id: "olphys-u8-specific-heat-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An energy supply provides 1.0 MJ to melt ice at 0°C. Calculate the mass of ice melted. (Specific latent heat of fusion $L = 3.34 \\times 10^{5}$ J/kg)",
          figure: graphFigure({
            x: [0, 3.5],
            y: [0, 1200000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1.5, 501000],
                  [3.0, 1002000],
                ],
                color: "#dc2626",
                label: "Q = 334000 m",
              },
            ],
            points: [{ at: [3.0, 1002000], label: "≈1 MJ" }],
            caption:
              "$Q = mL$ with $L = 3.34 \\times 10^{5}$ J/kg — rearrange for $m$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "mass", answer: 3.0, tolerance: 0.05, unit: "kg" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Latent heat", statement: "m = Q/L." },
            ],
            steps: [
              {
                reasoning: "m = 1.0 × 10⁶ / 3.34 × 10⁵.",
                working: "m = \\frac{1.0 \\times 10^{6}}{3.34 \\times 10^{5}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "≈ 3.0 kg.",
                working: "m = 3.0 \\text{ kg}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.0 kg",
            commonErrors: ["Multiplying Q by L instead of dividing."],
          },
        },
      ],
    },
    {
      id: "olphys-u8-heat-mechanisms",
      title: "Heat transfer mechanisms",
      skill: "Describe conduction, convection and radiation.",
      lesson: {
        sections: [
          {
            heading: "Conduction",
            figure: conductionFigure({
              caption:
                "Conduction: vibrating particles (and free electrons in metals) pass kinetic energy along.",
            }),
            body: "Heat transfer through solids by particle collisions.\n\n- Best in metals (free electrons)\n- Insulators: wood, plastic, air\n- Used in cooking pans, soldering",
          },
          {
            heading: "Convection",
            figure: convectionFigure({
              caption:
                "Convection: warm fluid expands, becomes less dense and rises; cool fluid sinks.",
            }),
            body: "Heat transfer in fluids by density differences.\n\n- Hot fluid rises (less dense), cold sinks\n- Convection currents\n- Used in heating systems, sea breezes",
          },
          {
            heading: "Radiation",
            figure: radiationFigure({
              caption:
                "Radiation: infrared waves carry energy — no medium needed; dark matt surfaces emit best.",
            }),
            body: "Heat transfer by infrared waves — no medium needed.\n\n- Best in dark, matt surfaces\n- Worst in shiny, white surfaces\n- Sun warms Earth by radiation",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why are saucepans metal but handles plastic?",
          figure: labeledFigure({
            width: 440,
            height: 260,
            shapes: [
              {
                t: "rect",
                x: 80,
                y: 140,
                w: 200,
                h: 90,
                rx: 10,
                fill: "url(#g-amber)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "rect",
                x: 280,
                y: 165,
                w: 110,
                h: 22,
                rx: 8,
                fill: "#e2e8f0",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "path",
                d: "M 90 120 Q 120 100 160 118",
                stroke: "#f97316",
                strokeWidth: 3,
                fill: "none",
              },
              {
                t: "path",
                d: "M 130 105 Q 160 88 200 105",
                stroke: "#f97316",
                strokeWidth: 3,
                fill: "none",
              },
              {
                t: "path",
                d: "M 170 95 Q 200 80 240 95",
                stroke: "#f97316",
                strokeWidth: 3,
                fill: "none",
              },
            ],
            labels: [
              {
                text: "metal body — conducts heat to food",
                at: [180, 230],
                anchor: "middle",
              },
              {
                text: "plastic handle — insulator, stays cool",
                at: [335, 215],
                target: [335, 190],
              },
              { text: "steam / heat rising", at: [170, 60], target: [160, 95] },
            ],
            caption:
              "Metal conducts heat well into the food; plastic is a poor conductor so the handle stays safe.",
          }),
          solution:
            "Metal conducts heat well to food; plastic insulates handle.",
        },
      },
      questions: [
        {
          id: "olphys-u8-heat-mechanisms-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which mechanism transfers heat without a medium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Conduction" },
              { id: "b", text: "Radiation" },
              { id: "c", text: "All" },
              { id: "d", text: "Convection" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heat transfer",
                statement: "Radiation needs no medium.",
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
            finalAnswer: "**(b)** Radiation",
            commonErrors: ["Conduction/convection need medium."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why are metals good conductors of heat?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conduction",
                statement: "Free electrons transfer energy.",
              },
            ],
            steps: [
              { reasoning: "Free electrons.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Metals have free electrons that rapidly transfer thermal energy through the material.",
            commonErrors: ["Saying 'dense' — it's electrons."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how convection currents form in a heated fluid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convection",
                statement: "Density differences drive currents.",
              },
            ],
            steps: [
              {
                reasoning: "Heating → expansion → less dense.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Hot rises, cold sinks.", marks: 1, markCode: "M" },
              { reasoning: "Current circulates.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Heating makes fluid expand and become less dense — it rises; cooler denser fluid sinks to replace it, creating convection currents.",
            commonErrors: ["Not mentioning density change."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare the three heat transfer mechanisms.",
          parts: [
            { label: "a", prompt: "Conduction description.", marks: 3 },
            { label: "b", prompt: "Convection description.", marks: 3 },
            { label: "c", prompt: "Radiation description.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heat transfer",
                statement: "Conduction/convection/radiation differences.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Solids particle collisions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Metals best.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Fluids density currents.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Hot rises cold sinks.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "IR waves no medium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Dark matt best.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) conduction solids (b) convection fluids (c) radiation EM",
            commonErrors: ["In (c) saying needs air."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a good conductor of heat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Plastic" },
              { id: "c", text: "Wood" },
              { id: "d", text: "Wool" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Conduction",
                statement: "Metals are good conductors.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{metals conduct}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Copper",
            commonErrors: ["Choosing insulators like wood or plastic."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sea breezes on a coast are caused by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "convection currents from differential heating of land and sea",
              },
              { id: "b", text: "conduction through the sand" },
              { id: "c", text: "the Moon's gravity" },
              { id: "d", text: "radiation from the Sun only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Convection",
                statement: "Land heats faster, warm air rises — sea breeze.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{convection}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Convection currents from differential heating of land and sea",
            commonErrors: [
              "Attributing it to conduction — it is fluid circulation.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why saucepan handles are made of wood or plastic rather than metal.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement:
                  "Wood/plastic are poor conductors — handles stay cool.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Wood and plastic are thermal insulators (poor conductors).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They conduct little heat from pan to hand, preventing burns.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Wood/plastic are insulators that conduct heat poorly, so the handle stays cool enough to hold while the pan body gets hot.",
            commonErrors: [
              "Saying plastic 'absorbs' the heat — it blocks conduction.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why a metal rail feels colder than a wooden rail on a frosty morning, even though both are at the same temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conduction",
                statement:
                  "Metal conducts heat away from skin faster — feels colder.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both rails are at air temperature, but metal is a good conductor.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Metal conducts heat away from your hand faster, so the skin loses heat more quickly and it feels colder.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metal conducts heat away from the hand much faster than wood, so the skin loses heat more quickly and the metal feels colder despite equal temperature.",
            commonErrors: [
              "Saying metal is actually colder — temperature is the same.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which surface would be most effective for a heating radiator?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Glossy white" },
              { id: "b", text: "Dull black" },
              { id: "c", text: "Mirror finish" },
              { id: "d", text: "Shiny silver" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Dull black surfaces emit radiation best.",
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
            finalAnswer: "**(b)** Dull black",
            commonErrors: ["Choosing shiny — shiny surfaces emit poorly."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how a hot cup of tea loses heat to its surroundings by all three mechanisms.",
          parts: [
            {
              label: "a",
              prompt: "Explain conduction through the cup.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain convection in the surrounding air.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Explain radiation from the cup's surface.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heat transfer",
                statement:
                  "Conduction through cup, convection in air, radiation from surface.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Heat conducts through the cup material by particle collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Air in contact with cup is warmed and carries heat away.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Warm air rises, cool air replaces it — convection currents.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cup emits infrared radiation from its surface.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) conduction through cup walls to air (b) convection currents carry warm air away (c) infrared radiation emitted from surface",
            commonErrors: ["Only describing one mechanism."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The silvered surfaces inside a vacuum flask mainly reduce heat loss by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "radiation" },
              { id: "b", text: "conduction" },
              { id: "c", text: "evaporation" },
              { id: "d", text: "convection" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiation",
                statement: "Shiny surfaces reflect infrared radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{silvered = reflect IR}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Radiation",
            commonErrors: [
              "The vacuum handles conduction/convection; silvering handles radiation.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a vacuum flask keeps drinks hot for a long time.",
          figure: vacuumFlaskFigure({
            caption:
              "The vacuum stops conduction/convection; silvered walls reflect infrared radiation.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement:
                  "Vacuum stops conduction/convection; silvering stops radiation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vacuum between walls has no particles, so no conduction or convection.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Silvered surfaces reflect infrared radiation back inside.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All three heat transfer paths are blocked, so the drink stays hot.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The vacuum eliminates conduction and convection while silvered walls reflect radiation, so heat cannot escape.",
            commonErrors: [
              "Saying vacuum 'absorbs' heat — it removes the medium.",
            ],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the best insulator against heat loss?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Steel" },
              { id: "b", text: "Aluminium" },
              { id: "c", text: "Copper" },
              { id: "d", text: "Wool" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Insulation",
                statement: "Wool/fibres trap air — poor conductors.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{wool insulates}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Wool",
            commonErrors: ["Metals are conductors, not insulators."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A copper rod 30 cm long has its ends maintained at 90°C and 30°C. Assuming heat flows uniformly along the rod, calculate the temperature gradient (temperature drop per cm).",
          figure: labeledFigure({
            width: 460,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 60,
                y: 80,
                w: 340,
                h: 40,
                rx: 8,
                fill: "url(#g-amber)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "rect",
                x: 60,
                y: 80,
                w: 170,
                h: 40,
                rx: 8,
                fill: "#f97316",
                opacity: 0.6,
              },
              {
                t: "path",
                d: "M 110 60 L 110 40 M 210 60 L 210 40 M 310 60 L 310 40",
                stroke: "#dc2626",
                strokeWidth: 2,
              },
              { t: "path", d: "M 105 45 L 110 35 L 115 45 Z", fill: "#dc2626" },
              { t: "path", d: "M 205 45 L 210 35 L 215 45 Z", fill: "#dc2626" },
              { t: "path", d: "M 305 45 L 310 35 L 315 45 Z", fill: "#dc2626" },
            ],
            labels: [
              { text: "90°C", at: [60, 60], target: [80, 80] },
              { text: "30°C", at: [400, 60], target: [390, 80] },
              { text: "heat flows →", at: [230, 30], anchor: "middle" },
              {
                text: "ΔT = 60°C over 30 cm",
                at: [230, 170],
                anchor: "middle",
              },
            ],
            caption:
              "Uniform rod: constant temperature gradient of 2°C per cm.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "temperature gradient", answer: 2, unit: "°C/cm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conduction",
                statement: "Uniform rod gives a constant gradient.",
              },
            ],
            steps: [
              {
                reasoning: "ΔT = 90 − 30 = 60°C over 30 cm.",
                working: "\\Delta T = 60^\\circ\\text{C};\\ \\frac{60}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2°C per cm.",
                working: "\\text{gradient} = 2^\\circ\\text{C/cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2°C/cm",
            commonErrors: ["Using 90°C instead of the difference 60°C."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why shiny aluminium foil is wrapped around hot water pipes to reduce heat loss.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiation",
                statement: "Shiny surface reflects infrared radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Hot pipe emits infrared radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Shiny foil is a poor emitter and good reflector of IR.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Radiation is reflected back toward the pipe, reducing heat loss.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The shiny foil reflects the pipe's infrared radiation back, reducing radiative heat loss.",
            commonErrors: ["Saying foil 'absorbs' heat — it reflects it."],
          },
        },
        {
          id: "olphys-u8-heat-mechanisms-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Heat energy of 4000 J flows through a metal bar in 20 s by conduction. Calculate the rate of heat transfer.",
          figure: graphFigure({
            x: [0, 25],
            y: [0, 5000],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [10, 2000],
                  [20, 4000],
                ],
                color: "#2563eb",
                label: "Q = 200 t",
              },
            ],
            points: [{ at: [20, 4000], label: "4000 J" }],
            caption:
              "Energy conducted through the bar grows steadily with time.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "rate", answer: 200, unit: "J/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "Rate = energy/time.",
              },
            ],
            steps: [
              {
                reasoning: "Rate = 4000/20.",
                working: "\\text{rate} = \\frac{4000}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 200 J/s.",
                working: "= 200 \\text{ J/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 J/s",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "cieolp-u8-heat-mechanisms-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A kettle contains 1.2 kg of water at 25°C. (a) Calculate the energy needed to raise it to 80°C. (b) Calculate the energy needed to vaporise the same mass of water at 100°C. (Specific heat capacity of water $c = 4200$ J/kg°C; specific latent heat of vaporisation $L = 2.26 \\times 10^{6}$ J/kg)",
          figure: acctTable(
            ["Stage", "Quantity", "Value"],
            [
              [
                "Heating water 25°C → 80°C",
                "$m = 1.2$ kg, $c = 4200$ J/kg°C, $\\Delta T = 55$°C",
                "Q = mcΔT",
              ],
              [
                "Vaporising at 100°C",
                "$m = 1.2$ kg, $L = 2.26 \\times 10^{6}$ J/kg",
                "Q = mL",
              ],
            ],
            {
              title: "Kettle energy calculation",
              caption:
                "Two different formulas: $mc\\Delta T$ for temperature rise, $mL$ for state change.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "energy to heat", answer: 277200, unit: "J" },
              { label: "energy to vaporise", answer: 2712000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Heating stage.",
              },
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Vaporising stage.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Q = 1.2 × 4200 × 55 = 277200 J.",
                working: "Q = 1.2 \\times 4200 \\times 55",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Q = 1.2 × 2.26 × 10⁶ = 2712000 J.",
                working: "Q = 1.2 \\times 2.26 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "277200 J to heat; 2712000 J to vaporise",
            commonErrors: [
              "Using $mc\\Delta T$ for boiling — vaporisation needs $mL$.",
              "Using °C change 55 K incorrectly — ΔT is the same in K.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u8-heat-mechanisms-notes",
      title: "Thermal physics — revision notes",
      summary: "Q=mcΔT, latent heat, conduction/convection/radiation.",
      sections: [
        {
          heading: "Key facts",
          body: "Q=mcΔT; Q=mL for state change. Conduction=solids, convection=fluids, radiation=EM waves. Water c=4200.",
        },
        {
          heading: "Exam technique",
          body: "- Temperature constant during state change.\n- Metals conduct, fluids convect, all radiate.\n- Dark matt surfaces radiate best.",
        },
      ],
    },
  ],
};
