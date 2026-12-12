import type { Lesson } from "../../../types.ts";
import {
  blackbodySpectrumFigure,
  gasContainerFigure,
  heatTransferFigure,
  motionGraph,
  pvDiagram,
} from "../figures.ts";

export const lesson311: Lesson = {
  id: "cial-p-u3-lesson-3-1",
  code: "3-1",
  title: "Temperature and thermal energy",
  goal: "I CAN explain temperature scales, heat transfer mechanisms and specific heat capacity.",
  standards: ["9702 17: thermal physics"],
  vocabulary: [
    {
      term: "Temperature",
      definition: "Measure of average kinetic energy of particles — °C or K.",
    },
    {
      term: "Heat",
      definition: "Energy transferred due to temperature difference — J.",
    },
    {
      term: "Specific heat capacity",
      definition: "Energy to raise 1 kg by 1 K — $c$ (J/kg/K).",
    },
    {
      term: "Latent heat",
      definition:
        "Energy for phase change without temperature change — $L$ (J/kg).",
    },
    {
      term: "Thermal conductivity",
      definition: "Rate of heat conduction through material.",
    },
    {
      term: "Black body",
      definition: "Perfect emitter/absorber of radiation.",
    },
  ],
  concepts: [
    {
      id: "cial-p-u3-temperature",
      title: "Temperature and heat transfer",
      skill:
        "Calculate heat energy and explain conduction, convection and radiation.",
      lesson: {
        sections: [
          {
            heading: "Temperature scales",
            figure: motionGraph({
              x: [-60, 120],
              y: [200, 400],
              xLabel: "$t / °C$",
              yLabel: "$T / K$",
              points: [
                [-40, 233],
                [0, 273],
                [27, 300],
                [100, 373],
              ],
              marks: [{ at: [60, 335], label: "$T = t + 273$" }],
              caption:
                "Kelvin is Celsius shifted by 273 — absolute zero $0\\ K$ corresponds to $-273°C$.",
            }),
            body: "Celsius: 0°C = freezing, 100°C = boiling water. Kelvin: absolute scale — 0 K = absolute zero, $T(K) = t(°C) + 273$. Temperature measures average KE of particles; heat is energy transfer.",
          },
          {
            heading: "Heat transfer mechanisms",
            figure: heatTransferFigure(),
            body: "Conduction: particles collide — best in solids (metals). Convection: fluid movement — requires gravity. Radiation: EM waves — needs no medium, fastest (light speed). All objects emit radiation proportional to $T^4$ (Stefan-Boltzmann).",
          },
          {
            heading: "Specific heat and latent heat",
            figure: motionGraph({
              x: [0, 700],
              y: [0, 120],
              xLabel: "$Q / kJ$",
              yLabel: "$T / °C$",
              points: [
                [0, 20],
                [200, 60],
                [400, 60],
                [600, 100],
              ],
              marks: [
                { at: [100, 40], label: "$Q = mc\\Delta T$" },
                { at: [300, 70], label: "plateau: $Q = mL$" },
              ],
              caption:
                "Heating curve: sloped sections are $Q = mc\\Delta T$; the flat plateau is melting/boiling where $Q = mL$.",
            }),
            body: "$Q = mc\\Delta T$ for temperature change. $Q = mL$ for phase change (no temp change). Water: high $c$ (4180 J/kg/K) and high $L$ — good coolant/heat store. Metals: low $c$ — heat up quickly.",
          },
        ],
        keyFormulas: [
          { name: "Specific heat", statement: "$Q = mc\\Delta T$" },
          { name: "Latent heat", statement: "$Q = mL$" },
          { name: "Kelvin", statement: "$T = t + 273$" },
        ],
        workedExample: {
          problem:
            "How much energy is needed to raise 2 kg of water from 20°C to 80°C? ($c = 4180$)",
          figure: motionGraph({
            x: [0, 70],
            y: [0, 600],
            xLabel: "$\\Delta T / K$",
            yLabel: "$Q / kJ$",
            points: [
              [0, 0],
              [60, 502],
            ],
            marks: [{ at: [30, 280], label: "$Q = mc\\Delta T$" }],
            caption: "$Q = 2 \\times 4180 \\times 60 \\approx 502\\ kJ$.",
          }),
          solution:
            "$Q = mc\\Delta T = 2 \\times 4180 \\times 60 = 501,600\\ J \\approx 502\\ kJ$.",
        },
      },
      questions: [
        {
          id: "cial-p-u3-th-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the Kelvin equivalent of 27°C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$300°C$" },
              { id: "b", text: "$246\\ K$" },
              { id: "c", text: "$300\\ K$" },
              { id: "d", text: "$27\\ K$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Kelvin", statement: "$T = t + 273$." },
            ],
            steps: [
              { reasoning: "$27 + 273 = 300\\ K$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$300\\ K$",
          },
        },
        {
          id: "cial-p-u3-th-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate energy to heat 1 kg of aluminium ($c = 900$) from 20°C to 100°C.",
          figure: motionGraph({
            x: [0, 100],
            y: [0, 100],
            xLabel: "$\\Delta T / K$",
            yLabel: "$Q / kJ$",
            points: [
              [0, 0],
              [80, 72],
            ],
            caption:
              "$Q = mc\\Delta T = 1 \\times 900 \\times 80 = 72\\ kJ$ — linear in $\\Delta T$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Specific heat",
                statement: "$Q = mc\\Delta T$.",
              },
            ],
            steps: [
              {
                reasoning: "$Q = 1 \\times 900 \\times 80$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$Q = 72,000\\ J = 72\\ kJ$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Units correct (J).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$Q = 72\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-th-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why does water have a high specific heat capacity compared to metals?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Specific heat",
                statement:
                  "Strong hydrogen bonds require more energy to break.",
              },
            ],
            steps: [
              {
                reasoning: "Water molecules have hydrogen bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Breaking these bonds requires significant energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Metals have delocalised electrons — weaker bonding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hence water heats/cools slowly — good heat store.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Hydrogen bonds require more energy",
          },
        },
        {
          id: "cial-p-u3-th-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Thermal physics basics.",
          parts: [
            { label: "a", prompt: "Convert 100°C to Kelvin.", marks: 1 },
            { label: "b", prompt: "Define specific heat capacity.", marks: 2 },
            {
              label: "c",
              prompt: "Name three heat transfer mechanisms.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Why does a metal spoon feel hotter than a wooden spoon in hot soup?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thermal",
                statement: "Q=mcΔT; conduction/convection/radiation.",
              },
            ],
            steps: [
              { part: "a", reasoning: "$373\\ K$.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Energy to raise 1 kg by 1 K.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Units J/kg/K.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Conduction, convection, radiation.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Metal conducts heat faster to hand.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Delocalised electrons carry energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Wood insulates — poor conductor.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 373K (b) energy/kg/K (c) 3 mechanisms (d) metal conducts",
          },
        },
        {
          id: "cial-p-u3-th-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which conversion between Celsius and Kelvin is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$T(K) = t(°C)$" },
              { id: "b", text: "$T(K) = t(°C) - 273$" },
              { id: "c", text: "$T(K) = 273 - t(°C)$" },
              { id: "d", text: "$T(K) = t(°C) + 273$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Kelvin scale",
                statement: "$T = t + 273$; absolute zero is $0\\ K$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Kelvin temperature is Celsius temperature plus 273.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$T = t + 273$",
          },
        },
        {
          id: "cial-p-u3-th-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the energy required to raise the temperature of $2.0\\ kg$ of water by $30\\ K$. Take $c = 4180\\ J\\ kg^{-1}\\ K^{-1}$.",
          figure: motionGraph({
            x: [0, 40],
            y: [0, 300],
            xLabel: "$\\Delta T / K$",
            yLabel: "$Q / kJ$",
            points: [
              [0, 0],
              [30, 250.8],
            ],
            caption: "$Q = 2.0 \\times 4180 \\times 30 = 250.8\\ kJ$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 250800, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Specific heat capacity",
                statement: "$Q = mc\\Delta T$.",
              },
            ],
            steps: [
              {
                reasoning: "$Q = 2.0 \\times 4180 \\times 30$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$Q = 250\\,800\\ J$.", marks: 1, markCode: "M" },
              { reasoning: "$Q \\approx 251\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$Q = 250.8\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-th-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the energy needed to melt $0.50\\ kg$ of a substance with specific latent heat $L = 2.0 \\times 10^6\\ J\\ kg^{-1}$.",
          figure: motionGraph({
            x: [0, 700],
            y: [0, 120],
            xLabel: "$Q / kJ$",
            yLabel: "$T / °C$",
            points: [
              [0, 20],
              [200, 60],
              [400, 60],
              [600, 100],
            ],
            marks: [{ at: [300, 70], label: "plateau: $Q = mL$" }],
            caption:
              "Melting happens at constant temperature — the flat section of the heating curve.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Latent heat",
                statement: "$Q = mL$ for a change of state.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use $Q = mL$ because the temperature does not change during melting.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$Q = 0.50 \\times 2.0\\times10^6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$Q = 1.0\\times10^6\\ J = 1.0\\ MJ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$Q = 1.0\\ MJ$",
          },
        },
        {
          id: "cial-p-u3-th-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which mechanism transfers heat most effectively through a metal rod?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Evaporation" },
              { id: "b", text: "Radiation" },
              { id: "c", text: "Conduction" },
              { id: "d", text: "Convection" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heat transfer",
                statement:
                  "Conduction is efficient in solids because particles collide and free electrons transfer energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Metals are good thermal conductors due to lattice vibrations and delocalised electrons.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Conduction",
          },
        },
        {
          id: "cial-p-u3-th-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $-40°C$ on the Kelvin scale?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$313\\ K$" },
              { id: "b", text: "$233\\ K$" },
              { id: "c", text: "$-40\\ K$" },
              { id: "d", text: "$40\\ K$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Kelvin scale",
                statement: "$T = t + 273$.",
              },
            ],
            steps: [
              { reasoning: "$-40 + 273 = 233\\ K$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$233\\ K$",
          },
        },
        {
          id: "cial-p-u3-th-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why convection cannot occur in a solid but occurs readily in a fluid.",
          figure: heatTransferFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convection",
                statement: "Convection requires bulk movement of a fluid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In a fluid, heated regions become less dense and rise while cooler fluid sinks.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This bulk circulation carries thermal energy through the fluid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Particles in a solid are fixed in position and cannot flow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore convection is impossible in a solid under normal conditions.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Fluids can circulate; solids cannot",
          },
        },
        {
          id: "cial-p-u3-th-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about thermal radiation is correct?",
          figure: blackbodySpectrumFigure({
            caption:
              "Thermal radiation is electromagnetic — it needs no medium and travels through a vacuum at light speed.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It always travels slower than sound" },
              { id: "b", text: "It requires a material medium" },
              { id: "c", text: "It occurs only in liquids" },
              { id: "d", text: "It can travel through a vacuum" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermal radiation",
                statement: "Radiation is electromagnetic and needs no medium.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Thermal radiation travels as electromagnetic waves at the speed of light.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "It can travel through a vacuum",
          },
        },
        {
          id: "cial-p-u3-th-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A $1.0\\ kg$ mass of water is heated from $20°C$ to $60°C$. Calculate the energy supplied and the final temperature in kelvin. Take $c = 4180\\ J\\ kg^{-1}\\ K^{-1}$.",
          figure: motionGraph({
            x: [0, 50],
            y: [0, 200],
            xLabel: "$\\Delta T / K$",
            yLabel: "$Q / kJ$",
            points: [
              [0, 0],
              [40, 167.2],
            ],
            marks: [{ at: [45, 130], label: "$T = 60 + 273$" }],
            caption:
              "$Q = mc\\Delta T$; remember to report the final temperature in kelvin.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "energy supplied", answer: 167200, unit: "J" },
              { label: "final temperature", answer: 333, unit: "K" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Specific heat",
                statement: "$Q=mc\\Delta T$; $T=t+273$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\Delta T = 60-20 = 40\\ K$ and $Q = 1.0 \\times 4180 \\times 40$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$Q = 167\\,200\\ J$.", marks: 1, markCode: "A" },
              {
                reasoning: "Final temperature $= 60 + 273 = 333\\ K$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy = $167.2\\ kJ$ and temperature = $333\\ K$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$Q=167.2\\ kJ$; $T=333\\ K$",
          },
        },
        {
          id: "cial-p-u3-th-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Specific heat capacity is defined as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mass divided by volume" },
              { id: "b", text: "Rate of heat conduction" },
              {
                id: "c",
                text: "Energy needed to raise unit mass by unit temperature",
              },
              { id: "d", text: "Energy released during melting" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Specific heat capacity",
                statement:
                  "Energy required to raise $1\\ kg$ of substance by $1\\ K$.",
              },
            ],
            steps: [
              {
                reasoning: "It is measured in $J\\ kg^{-1}\\ K^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Energy per kilogram per kelvin",
          },
        },
        {
          id: "cial-p-u3-th-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the energy required to heat $2.0\\ kg$ of aluminium through $50\\ K$. Take $c = 900\\ J\\ kg^{-1}\\ K^{-1}$.",
          figure: motionGraph({
            x: [0, 60],
            y: [0, 120],
            xLabel: "$\\Delta T / K$",
            yLabel: "$Q / kJ$",
            points: [
              [0, 0],
              [50, 90],
            ],
            caption:
              "$Q = mc\\Delta T = 2.0 \\times 900 \\times 50 = 90\\ kJ$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 90000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Specific heat capacity",
                statement: "$Q = mc\\Delta T$.",
              },
            ],
            steps: [
              {
                reasoning: "$Q = 2.0 \\times 900 \\times 50$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$Q = 90\\,000\\ J$.", marks: 1, markCode: "M" },
              { reasoning: "Energy = $90\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$Q = 90\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-th-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Temperature and heat transfer.",
          parts: [
            { label: "a", prompt: "Convert $37°C$ to kelvin.", marks: 1 },
            {
              label: "b",
              prompt: "Define specific heat capacity and give its unit.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Name the three mechanisms of heat transfer.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "A vacuum flask reduces heat transfer. Explain how for each mechanism.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thermal physics",
                statement:
                  "$Q=mc\\Delta T$; conduction, convection and radiation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$37 + 273 = 310\\ K$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Energy needed to raise $1\\ kg$ by $1\\ K$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Unit is $J\\ kg^{-1}\\ K^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Conduction, convection and radiation.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Vacuum prevents conduction and convection because there is no material medium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Silvered surfaces reflect thermal radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Insulating stopper reduces conduction through the opening.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 310 K (b) energy/kg/K (c) 3 mechanisms (d) vacuum+reflection",
          },
        },
        {
          id: "cial-p-u3-th-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the energy needed to heat $0.50\\ kg$ of water from $10°C$ to $40°C$, and separately the energy needed to melt $0.50\\ kg$ of ice at its melting point with $L = 3.34 \\times 10^5\\ J\\ kg^{-1}$. Take $c_{water}=4180\\ J\\ kg^{-1}\\ K^{-1}$.",
          figure: motionGraph({
            x: [0, 200],
            y: [0, 40],
            xLabel: "$Q / kJ$",
            yLabel: "$T / °C$",
            points: [
              [0, 10],
              [62.7, 40],
              [62.7, 0],
              [229.7, 0],
            ],
            marks: [{ at: [140, 8], label: "melt plateau: $Q = mL$" }],
            caption:
              "Heating uses $Q = mc\\Delta T$; melting at $0°C$ uses $Q = mL$ — no temperature change.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "energy to heat water", answer: 62700, unit: "J" },
              { label: "energy to melt ice", answer: 167000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Thermal energy",
                statement:
                  "$Q=mc\\Delta T$ for temperature change and $Q=mL$ for melting.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$Q_{heat} = 0.50 \\times 4180 \\times 30 = 62\\,700\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy to heat water = $62.7\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$Q_{melt} = 0.50 \\times 3.34\\times10^5 = 167\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy to melt ice = $167\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$Q_{heat}=62.7\\ kJ$; $Q_{melt}=167\\ kJ$",
          },
        },
      ],
    },
    {
      id: "cial-p-u3-gases",
      title: "Kinetic theory and ideal gases",
      skill: "Apply ideal gas law $PV = nRT$ and explain gas behaviour.",
      lesson: {
        sections: [
          {
            heading: "Kinetic theory",
            figure: gasContainerFigure(),
            body: "Gas particles in constant random motion; collisions elastic; negligible volume; no intermolecular forces (ideal). Temperature ∝ average KE of particles. Pressure = force per unit area from particle collisions.",
          },
          {
            heading: "Ideal gas law",
            figure: pvDiagram({
              caption:
                "$PV = nRT$: each curve is an isotherm at fixed $T$; area under the $p$–$V$ curve relates to work done.",
            }),
            body: "$PV = nRT$ where $P$ = pressure (Pa), $V$ = volume (m³), $n$ = moles, $T$ = temperature (K), $R = 8.31\\ J\\ K^{-1}\\ mol^{-1}$. Combined gas law: $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$.",
          },
          {
            heading: "Gas laws",
            figure: motionGraph({
              x: [0, 700],
              y: [0, 5],
              xLabel: "$T / K$",
              yLabel: "$V / m^3$",
              points: [
                [300, 2],
                [450, 3],
                [600, 4],
              ],
              marks: [{ at: [450, 3.6], label: "$V \\propto T$ (const $P$)" }],
              caption:
                "Charles's law: $V \\propto T$ at constant pressure; Boyle ($P \\propto 1/V$) and pressure law ($P \\propto T$) are the other pairs.",
            }),
            body: "Boyle's law: $P \\propto 1/V$ (constant T). Charles's law: $V \\propto T$ (constant P). Pressure law: $P \\propto T$ (constant V). All combine into ideal gas law.",
          },
        ],
        keyFormulas: [
          { name: "Ideal gas", statement: "$PV = nRT$" },
          {
            name: "Combined",
            statement: "$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$",
          },
          { name: "R", statement: "$8.31\\ J\\ K^{-1}\\ mol^{-1}$" },
        ],
        workedExample: {
          problem:
            "A gas occupies 2 m³ at 300 K and 100 kPa. Find volume at 600 K and same pressure.",
          figure: motionGraph({
            x: [200, 700],
            y: [0, 5],
            xLabel: "$T / K$",
            yLabel: "$V / m^3$",
            points: [
              [300, 2],
              [600, 4],
            ],
            marks: [{ at: [600, 4.4], label: "$V_2 = 4\\ m^3$" }],
            caption:
              "Constant pressure → $V \\propto T$: doubling $T$ doubles $V$.",
          }),
          solution:
            "Charles's law: $V_2 = V_1 \\times T_2/T_1 = 2 \\times 600/300 = 4\\ m^3$.",
        },
      },
      questions: [
        {
          id: "cial-p-u3-gas-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the ideal gas law $PV = nRT$ relate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Density and velocity" },
              { id: "b", text: "Force, mass and acceleration" },
              { id: "c", text: "Heat and work only" },
              { id: "d", text: "Pressure, volume, moles and temperature" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Ideal gas", statement: "$PV = nRT$." },
            ],
            steps: [
              {
                reasoning: "Relates P, V, n, T for ideal gas.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "P, V, n, T",
          },
        },
        {
          id: "cial-p-u3-gas-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas at 200 kPa, 3 m³, 300 K is compressed to 1.5 m³ at same temperature. Find new pressure.",
          figure: pvDiagram({
            caption:
              "Isothermal compression: $P_1V_1 = P_2V_2$ → halving $V$ doubles $P$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$P_1V_1 = P_2V_2$ at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "$P_2 = P_1V_1/V_2 = 200 \\times 3/1.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$P_2 = 400\\ kPa$.", marks: 1, markCode: "M" },
              {
                reasoning: "Pressure doubles as volume halves.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P_2 = 400\\ kPa$",
          },
        },
        {
          id: "cial-p-u3-gas-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gas pressure increases when temperature rises at constant volume.",
          figure: gasContainerFigure({
            caption:
              "Higher $T$ → faster particles → more frequent, harder wall collisions → higher $P$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Higher T → faster particles → more frequent/harder collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Temperature ∝ average KE of particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher T → particles move faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More frequent and harder wall collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Greater force per unit area → higher pressure.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Faster particles → more collisions → higher P",
          },
        },
        {
          id: "cial-p-u3-gas-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Ideal gases.",
          parts: [
            { label: "a", prompt: "State the ideal gas law.", marks: 2 },
            {
              label: "b",
              prompt: "State Boyle's, Charles's and pressure laws.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Why can't real gases perfectly obey the ideal gas law?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A gas at 100 kPa, 2 m³, 300 K is heated to 600 K at constant pressure. Find new volume.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas laws",
                statement: "$PV=nRT$; combined gas law.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$PV = nRT$; R = 8.31.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Boyle: P∝1/V; Charles: V∝T; Pressure: P∝T.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Real gases have intermolecular forces and finite volume.",
                marks: 2,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "$V_2 = V_1 \\times T_2/T_1 = 2 \\times 600/300 = 4\\ m^3$.",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) PV=nRT (b) 3 laws (c) real gases deviate (d) 4 m³",
          },
        },
        {
          id: "cial-p-u3-gas-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which equation is the ideal gas law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$V = nRT$" },
              { id: "b", text: "$P = nRT/V^2$" },
              { id: "c", text: "$PV = nRT$" },
              { id: "d", text: "$PV = nR/T$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Ideal gas law", statement: "$PV=nRT$." },
            ],
            steps: [
              {
                reasoning:
                  "Pressure, volume, amount and absolute temperature are related by $PV=nRT$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$PV=nRT$",
          },
        },
        {
          id: "cial-p-u3-gas-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A fixed mass of gas at constant temperature has pressure $100\\ kPa$ and volume $4.0\\ m^3$. If the volume is halved, what is the new pressure?",
          figure: pvDiagram({
            caption:
              "Constant $T$: $P \\propto 1/V$ — the isotherm steepens as $V$ falls.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$50\\ kPa$" },
              { id: "b", text: "$200\\ kPa$" },
              { id: "c", text: "$400\\ kPa$" },
              { id: "d", text: "$100\\ kPa$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$P_1V_1=P_2V_2$ at constant temperature.",
              },
            ],
            steps: [
              {
                reasoning: "$P_2 = 100 \\times 4.0/2.0 = 200\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$200\\ kPa$",
          },
        },
        {
          id: "cial-p-u3-gas-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas occupies $2.0\\ m^3$ at $300\\ K$. At constant pressure it is heated to $600\\ K$. Calculate the new volume.",
          figure: motionGraph({
            x: [0, 700],
            y: [0, 5],
            xLabel: "$T / K$",
            yLabel: "$V / m^3$",
            points: [
              [300, 2],
              [600, 4],
            ],
            caption:
              "Constant $P$: $V \\propto T$, so doubling $T$ doubles $V$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "$V \\propto T$ at constant pressure.",
              },
            ],
            steps: [
              {
                reasoning: "$V_2/V_1 = T_2/T_1 = 600/300 = 2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$V_2 = 2.0 \\times 2$.", marks: 1, markCode: "M" },
              { reasoning: "$V_2 = 4.0\\ m^3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$V_2 = 4.0\\ m^3$",
          },
        },
        {
          id: "cial-p-u3-gas-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why must temperature be measured in kelvin when using the ideal gas law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Celsius cannot exceed 100" },
              { id: "b", text: "The law uses absolute temperature" },
              { id: "c", text: "Kelvin is the only unit for volume" },
              { id: "d", text: "Pressure is measured in kelvin" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ideal gas law",
                statement:
                  "$T$ must be in kelvin because it is an absolute temperature scale.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gas laws depend on absolute temperature; Celsius is relative to the freezing point of water.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Absolute temperature is required",
          },
        },
        {
          id: "cial-p-u3-gas-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas occupies $0.020\\ m^3$ at pressure $100\\ kPa$ and temperature $300\\ K$. Calculate the amount of gas in moles. Take $R = 8.31\\ J\\ K^{-1}\\ mol^{-1}$.",
          figure: pvDiagram({
            caption:
              "$n = PV/(RT)$ — read off $P$, $V$, $T$ for the gas state shown.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "amount of gas",
                answer: 0.802,
                unit: "mol",
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Ideal gas law",
                statement: "$n = PV/(RT)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$n = (100\\,000 \\times 0.020)/(8.31 \\times 300)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$n = 2000/2493 = 0.802\\ mol$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Amount = $0.802\\ mol$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$n = 0.802\\ mol$",
          },
        },
        {
          id: "cial-p-u3-gas-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain, using the kinetic theory, why gas pressure increases when temperature rises at constant volume.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Temperature is proportional to average kinetic energy of gas particles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Raising temperature increases the average kinetic energy of the particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The particles move faster and collide with the walls more frequently.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each collision also transfers a larger momentum change to the wall.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The greater force per unit area produces a higher pressure.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Faster particles collide more often and harder, increasing pressure",
          },
        },
        {
          id: "cial-p-u3-gas-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Boyle's law states that for a fixed mass of gas at constant temperature:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P \\propto 1/V$" },
              { id: "b", text: "$P \\propto T$" },
              { id: "c", text: "$P \\propto V$" },
              { id: "d", text: "$V \\propto T$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$PV = constant$ at constant temperature.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pressure and volume are inversely proportional for an isothermal process.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P \\propto 1/V$",
          },
        },
        {
          id: "cial-p-u3-gas-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A fixed mass of gas initially has $P_1 = 100\\ kPa$, $V_1 = 3.0\\ m^3$ and $T_1 = 300\\ K$. It is heated to $T_2 = 450\\ K$ and its pressure becomes $P_2 = 200\\ kPa$. Calculate the final volume.",
          figure: pvDiagram({
            caption:
              "Combined gas law: $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ across the two states.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "final volume",
                answer: 2.25,
                unit: "m^3",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$.",
              },
            ],
            steps: [
              {
                reasoning: "$V_2 = \\frac{P_1V_1T_2}{T_1P_2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$V_2 = \\frac{100 \\times 3.0 \\times 450}{300 \\times 200}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$V_2 = 135000/60000 = 2.25\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final volume = $2.25\\ m^3$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$V_2 = 2.25\\ m^3$",
          },
        },
        {
          id: "cial-p-u3-gas-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is an assumption of the ideal gas model?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gas particles attract strongly" },
              { id: "b", text: "Gas particles have negligible volume" },
              { id: "c", text: "The gas cannot be compressed" },
              { id: "d", text: "Collisions between particles are inelastic" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ideal gas",
                statement:
                  "Particles have negligible volume, move randomly and collide elastically with no intermolecular forces.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The ideal model assumes point particles and elastic collisions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Negligible particle volume",
          },
        },
        {
          id: "cial-p-u3-gas-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "$0.50\\ mol$ of an ideal gas is at $300\\ K$ and pressure $200\\ kPa$. Calculate its volume, and hence its volume after heating to $600\\ K$ at the same pressure. Take $R = 8.31\\ J\\ K^{-1}\\ mol^{-1}$.",
          figure: motionGraph({
            x: [200, 700],
            y: [0, 0.015],
            xLabel: "$T / K$",
            yLabel: "$V / m^3$",
            points: [
              [300, 0.00623],
              [600, 0.01247],
            ],
            caption:
              "$V = nRT/P$; at constant $P$, $V \\propto T$ — doubling $T$ doubles $V$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "initial volume",
                answer: 0.00623,
                unit: "m^3",
                tolerance: 0.00001,
              },
              {
                label: "final volume",
                answer: 0.01247,
                unit: "m^3",
                tolerance: 0.00001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Ideal gas law",
                statement: "$V=nRT/P$; at constant $P$, $V\\propto T$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$V = nRT/P = 0.50 \\times 8.31 \\times 300/200\\,000$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$V = 1246.5/200\\,000 = 0.00623\\ m^3$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Doubling temperature doubles volume at constant pressure: $V_2 = 2 \\times 0.00623$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$V_2 = 0.01247\\ m^3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$V=0.00623\\ m^3$; $V_2=0.01247\\ m^3$",
          },
        },
        {
          id: "cial-p-u3-gas-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Ideal gases and gas laws.",
          parts: [
            { label: "a", prompt: "State the ideal gas law.", marks: 2 },
            {
              label: "b",
              prompt: "State Boyle's, Charles's and pressure laws.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "A gas at $120\\ kPa$, $2.0\\ m^3$ and $300\\ K$ is compressed to $1.0\\ m^3$ at $450\\ K$. Find the final pressure.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why real gases deviate from ideal behaviour at high pressure.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas laws",
                statement: "$PV=nRT$; $P_1V_1/T_1=P_2V_2/T_2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$PV = nRT$ with $R = 8.31\\ J\\ K^{-1}\\ mol^{-1}$.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Boyle: $P\\propto1/V$; Charles: $V\\propto T$; pressure law: $P\\propto T$.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$P_2 = \\frac{P_1V_1T_2}{T_1V_2} = \\frac{120 \\times 2.0 \\times 450}{300 \\times 1.0}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$P_2 = 360\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "At high pressure particles are closer together, so their own volume is no longer negligible.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Intermolecular forces also become significant, so the gas is less ideal.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) PV=nRT (b) 3 laws (c) 360 kPa (d) volume+forces",
          },
        },
        {
          id: "cial-p-u3-gas-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A fixed mass of gas occupies $2.0\\ m^3$ at $300\\ K$ and $100\\ kPa$. It is heated at constant volume to $600\\ K$, then compressed isothermally to $1.0\\ m^3$. Find the pressure after heating and after compression.",
          figure: pvDiagram({
            caption:
              "First step is isochoric ($P \\propto T$), second is isothermal ($P \\propto 1/V$).",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "pressure after heating", answer: 200, unit: "kPa" },
              { label: "pressure after compression", answer: 400, unit: "kPa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas laws",
                statement:
                  "$P\\propto T$ at constant $V$; $P\\propto1/V$ at constant $T$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At constant volume, doubling temperature doubles pressure: $P = 200\\ kPa$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pressure after heating = $200\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "At constant temperature, halving volume doubles pressure: $P = 400\\ kPa$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pressure after compression = $400\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P=200\\ kPa$ then $400\\ kPa$",
          },
        },
        {
          id: "cial-p-u3-gas-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A fixed mass of gas undergoes an isothermal compression from $V_1 = 3.0\\ m^3$ to $V_2 = 1.5\\ m^3$, as shown on the $p$–$V$ graph where $P_1 = 100\\ kPa$. It is then heated at constant volume until $T_2 = 450\\ K$ (initial temperature was $300\\ K$).",
          figure: motionGraph({
            x: [0, 3.5],
            y: [0, 650],
            xLabel: "$V / m^3$",
            yLabel: "$p / kPa$",
            points: [
              [0.75, 400],
              [1.5, 200],
              [3.0, 100],
            ],
            marks: [
              { at: [3.0, 130], label: "$(3.0, 100)$" },
              { at: [1.5, 230], label: "$(1.5, 200)$" },
              { at: [0.9, 350], label: "$pV = 300$" },
            ],
            caption:
              "Isotherm at $300\\ K$: $pV = 300\\ kPa\\,m^3$, so $p = 300/V$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "pressure after compression", answer: 200, unit: "kPa" },
              { label: "pressure after heating", answer: 300, unit: "kPa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas laws",
                statement:
                  "$P\\propto1/V$ at constant $T$; $P\\propto T$ at constant $V$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Constant $T$: $P_2V_2 = P_1V_1 = 100 \\times 3.0 = 300\\ kPa\\,m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$P_2 = 300/1.5 = 200\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Constant $V$: $P_3/P_2 = T_3/T_2 = 450/300 = 1.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$P_3 = 200 \\times 1.5 = 300\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P = 200\\ kPa$ then $300\\ kPa$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u3-thermal-notes",
      title: "Thermal physics — revision notes",
      summary:
        "Temperature scales, heat transfer, specific/latent heat, ideal gas law.",
      sections: [
        {
          heading: "Heat & temperature",
          body: "$Q = mc\\Delta T$; $Q = mL$; $T = t + 273$. Conduction (solids), convection (fluids), radiation (EM). Water: high c and L — good heat store.",
        },
        {
          heading: "Ideal gases",
          body: "$PV = nRT$; $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$. Boyle: P∝1/V; Charles: V∝T; Pressure: P∝T. Temperature ∝ average KE.",
        },
        {
          heading: "Exam checklist",
          body: "Use Kelvin in gas laws. For heat problems distinguish temperature change (mcΔT) from phase change (mL).",
        },
      ],
    },
  ],
};
