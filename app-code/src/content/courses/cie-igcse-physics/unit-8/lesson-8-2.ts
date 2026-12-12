import type { Lesson } from "../../../types.ts";
import {
  conductionFigure,
  convectionFigure,
  coolingCurveFigure,
  graphFigure,
  labeledFigure,
  processFigure,
  radiationFigure,
  statesFigure,
  vacuumFlaskFigure,
} from "../figures.ts";

export const lessonp82: Lesson = {
  id: "ciep-u8-lesson-8-2",
  code: "8-2",
  title: "Specific Heat Capacity",
  goal: "I CAN calculate heat energy using specific heat capacity and thermal properties.",
  standards: ["0655 8.2"],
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
      id: "ciep-u8-specific-heat",
      title: "Specific heat capacity calculations",
      skill: "Calculate heat energy using Q = mcΔT.",
      lesson: {
        sections: [
          {
            heading: "Specific heat capacity",
            figure: graphFigure({
              x: [0, 100],
              y: [0, 450000],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [25, 105000],
                    [50, 210000],
                    [75, 315000],
                    [100, 420000],
                  ],
                  color: "#2563eb",
                },
              ],
              points: [
                { at: [100, 420000], label: "Q for 1 kg water, ΔT = 100 °C" },
              ],
              caption:
                "Energy needed rises linearly with temperature change: $Q = mc\\Delta T$.",
            }),
            body: "**Q = mcΔT** — energy = mass × specific heat capacity × temperature change.\n\n- c in J/kg°C; water = 4200 J/kg°C (high!)\n- Higher c → more energy needed for same ΔT\n- Water's high c: moderates climate, cooking",
          },
          {
            heading: "Latent heat",
            figure: coolingCurveFigure({
              caption:
                "The flat sections of a heating/cooling curve are state changes — temperature stays constant while latent heat is supplied or removed.",
            }),
            body: "State changes need energy **without temperature change**.\n\n- **Fusion** (melting): L_f specific latent heat of fusion\n- **Vaporisation** (boiling): L_v specific latent heat of vaporisation\n- L_v > L_f (more energy to separate completely)",
          },
          {
            heading: "Energy calculations",
            figure: statesFigure({
              caption:
                "Heating/cooling problems often combine temperature changes within a state and state changes between states.",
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
            x: [0, 600000],
            y: [0, 100],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 20],
                  [168000, 40],
                  [336000, 60],
                  [504000, 80],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [0, 20], label: "20 °C" },
              { at: [504000, 80], label: "80 °C at Q = 504 kJ" },
            ],
            caption:
              "Temperature rises steadily with energy supplied: $Q = mc\\Delta T$ for $m = 2$ kg of water.",
          }),
          solution: "Q = mcΔT = 2 × 4200 × 60 = 504,000 J = 504 kJ.",
        },
      },
      questions: [
        {
          id: "ciep-u8-specific-heat-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is specific heat capacity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy to melt 1kg" },
              { id: "b", text: "Heat per second" },
              { id: "c", text: "Energy to raise 1kg by 1°C" },
              { id: "d", text: "Total heat stored" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Energy to raise 1 kg by 1°C",
            commonErrors: ["Confusing with latent heat."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q2",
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
          id: "ciep-u8-specific-heat-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate energy to heat 0.5 kg water from 25°C to 75°C. (c=4200 J/kg°C)",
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
          id: "ciep-u8-specific-heat-q4",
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
          id: "ciep-u8-specific-heat-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Specific heat capacity is defined as the energy needed to raise:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 kg to boiling point" },
              { id: "b", text: "1 kg by 1°C" },
              { id: "c", text: "The whole object by 1°C" },
              { id: "d", text: "1 g by 1°C" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SHC",
                statement: "Energy per kg per °C.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the definition.",
                working: "\\text{1 kg by 1}^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 1 kg by 1°C",
            commonErrors: ["Using the whole object rather than unit mass."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the energy needed to heat 0.6 kg of water by 40°C. Take $c = 4200$ J/kg°C.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 100800, unit: "J" }],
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
                working: "Q = 0.6 \\times 4200 \\times 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product.",
                working: "Q = 100800\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "1.008 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100800$ J",
            commonErrors: ["Using °C change incorrectly or omitting mass."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Latent heat is the energy needed for:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A change of state without temperature change" },
              { id: "b", text: "Increasing pressure" },
              { id: "c", text: "Melting only at 0°C" },
              { id: "d", text: "Raising temperature" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Latent heat",
                statement: "Energy for state change at constant temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Recall latent heat definition.",
                working: "\\text{state change, no } \\Delta T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** A change of state without temperature change",
            commonErrors: ["Confusing latent heat with specific heat."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the energy needed to melt 0.5 kg of ice. Take specific latent heat of fusion $L_f = 334000$ J/kg.",
          figure: statesFigure({
            caption:
              "Melting is a change of state — use $Q = mL$, not $Q = mc\\Delta T$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 167000, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Latent heat", statement: "$Q = mL$" },
            ],
            steps: [
              {
                reasoning: "Use $Q = mL$.",
                working: "Q = 0.5 \\times 334000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "Q = 167000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$167000$ J",
            commonErrors: ["Using $Q=mc\\Delta T$ for a state change."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "During boiling, the temperature of water:",
          figure: coolingCurveFigure({
            caption:
              "On a heating curve the plateau corresponds to boiling — energy is used to separate particles, not raise temperature.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays constant while liquid changes to gas" },
              { id: "b", text: "Rises steadily" },
              { id: "c", text: "Depends on mass only" },
              { id: "d", text: "Falls" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Boiling",
                statement: "Temperature constant during vaporisation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall state-change behaviour.",
                working: "\\text{constant }T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Stays constant while liquid changes to gas",
            commonErrors: ["Thinking temperature must rise during boiling."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which quantity is larger for water: specific heat capacity or specific latent heat of vaporisation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cannot be compared" },
              { id: "b", text: "Specific heat capacity" },
              { id: "c", text: "Specific latent heat of vaporisation" },
              { id: "d", text: "They are equal" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Water",
                statement: "$L_v > L_f$ and latent heat values are large.",
              },
            ],
            steps: [
              {
                reasoning: "Recall relative magnitudes.",
                working: "L_v > L_f",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Specific latent heat of vaporisation",
            commonErrors: [
              "Comparing units incorrectly without understanding the processes.",
            ],
          },
        },
        {
          id: "ciep-u8-specific-heat-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "50 000 J of energy heats 2 kg of a substance by 25°C. Calculate its specific heat capacity.",
          response: {
            type: "numeric",
            parts: [
              { label: "Specific heat capacity", answer: 1000, unit: "J/kg°C" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$c = Q/(m\\Delta T)$",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $Q=mc\\Delta T$.",
                working: "c = Q/(m\\Delta T)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the values.",
                working: "c = 50000/(2 \\times 25)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the specific heat capacity.",
                working: "c = 1000\\ \\text{J/kg}^\\circ\\text{C}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1000$ J/kg°C",
            commonErrors: ["Dividing by mass only and forgetting $\\Delta T$."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Water has a high specific heat capacity, so compared with other substances it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Always conducts better" },
              { id: "b", text: "Cannot store heat" },
              {
                id: "c",
                text: "Needs more energy for the same temperature rise",
              },
              { id: "d", text: "Heats up very quickly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Water",
                statement: "High $c$ means large energy needed per °C.",
              },
            ],
            steps: [
              {
                reasoning: "Interpret high specific heat.",
                working: "\\text{more energy per }\\Delta T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Needs more energy for the same temperature rise",
            commonErrors: ["Thinking high $c$ means rapid heating."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the energy needed to vaporise 0.2 kg of water. Take specific latent heat of vaporisation $L_v = 2.26 \\times 10^{6}$ J/kg.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 452000, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Latent heat", statement: "$Q = mL$" },
            ],
            steps: [
              {
                reasoning: "Use $Q = mL$.",
                working: "Q = 0.2 \\times 2.26 \\times 10^{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "Q = 4.52 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$452000$ J",
            commonErrors: ["Using $Q=mc\\Delta T$ for vaporisation."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "During melting, energy supplied is used mainly to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Break bonds between particles" },
              { id: "b", text: "Increase kinetic energy of particles" },
              { id: "c", text: "Increase pressure" },
              { id: "d", text: "Create new particles" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Latent heat",
                statement: "Energy breaks intermolecular bonds.",
              },
            ],
            steps: [
              {
                reasoning: "Recall why temperature stays constant.",
                working: "\\text{bond breaking}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Break bonds between particles",
            commonErrors: ["Thinking the energy raises temperature."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the total energy to heat 1 kg of water from 20°C to 100°C and then vaporise it completely. Take $c = 4200$ J/kg°C and $L_v = 2.26 \\times 10^{6}$ J/kg.",
          figure: processFigure(
            [
              {
                title: "Heat liquid",
                subtitle: "20 °C → 100 °C: $Q_1 = mc\\Delta T$",
              },
              {
                title: "Boil at 100 °C",
                subtitle: "temperature constant: $Q_2 = mL_v$",
              },
              { title: "Total", subtitle: "$Q = Q_1 + Q_2$" },
            ],
            {
              caption:
                "Two stages: a temperature change, then a state change at constant temperature.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Total energy", answer: 2596000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Combined thermal energy",
                statement: "$Q = mc\\Delta T + mL$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heating energy is $Q_1 = 1 \\times 4200 \\times 80$.",
                working: "Q_1 = 336000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Vaporisation energy is $Q_2 = 1 \\times 2.26 \\times 10^{6}$.",
                working: "Q_2 = 2260000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add both energies.",
                working: "Q = 2596000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2596000$ J",
            commonErrors: ["Forgetting to add the latent heat stage."],
          },
        },
        {
          id: "ciep-u8-specific-heat-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Explain specific heat capacity and latent heat with calculations.",
          parts: [
            {
              label: "a",
              prompt: "Define specific heat capacity and give the formula.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Define specific latent heat and give the formula.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why temperature stays constant during a state change.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermal energy",
                statement:
                  "$Q=mc\\Delta T$ for heating; $Q=mL$ for state change.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "It is energy needed to raise 1 kg by 1°C.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Formula is $Q = mc\\Delta T$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "It is energy needed to change state per kg.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Formula is $Q = mL$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Energy is used to break bonds rather than raise kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Therefore temperature remains constant during the change.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $Q=mc\\Delta T$ (b) $Q=mL$ (c) energy breaks bonds so $T$ constant",
            commonErrors: [
              "Using the specific heat formula for melting or boiling.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u8-heat-mechanisms",
      title: "Heat transfer mechanisms",
      skill: "Describe conduction, convection and radiation.",
      lesson: {
        sections: [
          {
            heading: "Conduction",
            figure: conductionFigure({
              caption:
                "Heat spreads through a solid by particle collisions — fastest in metals with free electrons.",
            }),
            body: "Heat transfer through solids by particle collisions.\n\n- Best in metals (free electrons)\n- Insulators: wood, plastic, air\n- Used in cooking pans, soldering",
          },
          {
            heading: "Convection",
            figure: convectionFigure({
              caption:
                "Warm fluid expands, becomes less dense and rises; cooler fluid sinks to replace it.",
            }),
            body: "Heat transfer in fluids by density differences.\n\n- Hot fluid rises (less dense), cold sinks\n- Convection currents\n- Used in heating systems, sea breezes",
          },
          {
            heading: "Radiation",
            figure: radiationFigure({
              caption:
                "Infrared waves carry heat — they need no medium and are emitted best by dull dark surfaces.",
            }),
            body: "Heat transfer by infrared waves — no medium needed.\n\n- Best in dark, matt surfaces\n- Worst in shiny, white surfaces\n- Sun warms Earth by radiation",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why are saucepans metal but handles plastic?",
          figure: labeledFigure({
            width: 460,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 90,
                y: 120,
                w: 180,
                h: 55,
                rx: 8,
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "rect",
                x: 60,
                y: 112,
                w: 30,
                h: 70,
                rx: 6,
                fill: "#64748b",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 285,
                y: 125,
                w: 150,
                h: 20,
                rx: 10,
                fill: "#f8fafc",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 285,
                y: 148,
                w: 150,
                h: 18,
                rx: 9,
                fill: "#e2e8f0",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 210 128 q 20 -14 40 0",
                stroke: "#dc2626",
                strokeWidth: 2,
                fill: "none",
              },
            ],
            labels: [
              {
                text: "metal base — good conductor",
                at: [180, 165],
                target: [180, 178],
                anchor: "middle",
              },
              {
                text: "plastic handle — insulator",
                at: [360, 200],
                target: [360, 168],
                anchor: "middle",
              },
              {
                text: "heat flows to food",
                at: [215, 105],
                target: [230, 128],
              },
            ],
            caption:
              "The metal base conducts heat into the food while the plastic handle stays cool.",
          }),
          solution:
            "Metal conducts heat well to food; plastic insulates handle.",
        },
      },
      questions: [
        {
          id: "ciep-u8-heat-mechanisms-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which mechanism transfers heat without a medium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convection" },
              { id: "b", text: "All" },
              { id: "c", text: "Conduction" },
              { id: "d", text: "Radiation" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Radiation",
            commonErrors: ["Conduction/convection need medium."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q2",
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
          id: "ciep-u8-heat-mechanisms-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how convection currents form in a heated fluid.",
          figure: convectionFigure({
            caption:
              "Heating at the base makes fluid expand, become less dense and rise — cooler fluid sinks to take its place.",
          }),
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
          id: "ciep-u8-heat-mechanisms-q4",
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
          id: "ciep-u8-heat-mechanisms-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Conduction is best described as heat transfer by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Infrared waves" },
              { id: "b", text: "Particle collisions in a solid" },
              { id: "c", text: "Fluid currents" },
              { id: "d", text: "Evaporation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conduction",
                statement: "Heat transfer through solids by collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall conduction mechanism.",
                working: "\\text{particle collisions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Particle collisions in a solid",
            commonErrors: ["Confusing conduction with convection."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A metal rod transfers 60 J of heat per second. If its cross-sectional area doubles and all other factors stay the same, estimate the new rate of heat transfer.",
          response: {
            type: "numeric",
            parts: [{ label: "Rate", answer: 120, unit: "J/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Conduction",
                statement: "Heat flow increases with conducting area.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Doubling area approximately doubles conductive heat flow.",
                working: "60 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the new rate.",
                working: "120\\ \\text{J/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$120$ J/s",
            commonErrors: ["Thinking area has no effect on conduction."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which surface is the worst emitter of infrared radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Matte grey" },
              { id: "b", text: "Shiny white" },
              { id: "c", text: "Dull black" },
              { id: "d", text: "Dark red" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Shiny light surfaces are poor emitters.",
              },
            ],
            steps: [
              {
                reasoning: "Recall surface properties.",
                working: "\\text{shiny white poor emitter}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Shiny white",
            commonErrors: ["Thinking all dark surfaces are poor emitters."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A convection current transfers 40 J of heat per second. If the circulation speed doubles while the temperature difference stays the same, estimate the new rate.",
          response: {
            type: "numeric",
            parts: [{ label: "Rate", answer: 80, unit: "J/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convection",
                statement: "Faster circulation increases heat transfer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Doubling circulation speed approximately doubles heat transfer.",
                working: "40 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the new rate.",
                working: "80\\ \\text{J/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80$ J/s",
            commonErrors: [
              "Thinking convection rate depends only on temperature.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which mechanism transfers heat mainly in liquids and gases?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Conduction" },
              { id: "b", text: "Radiation only" },
              { id: "c", text: "Sublimation" },
              { id: "d", text: "Convection" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convection",
                statement: "Occurs in fluids by circulation.",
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
            finalAnswer: "**(d)** Convection",
            commonErrors: ["Confusing convection with conduction in solids."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Metals are good conductors mainly because they contain:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vacuum gaps" },
              { id: "b", text: "Free electrons" },
              { id: "c", text: "Only protons" },
              { id: "d", text: "No electrons" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conduction",
                statement: "Free electrons transfer thermal energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall why metals conduct well.",
                working: "\\text{free electrons}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Free electrons",
            commonErrors: ["Attributing conduction only to density."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A pan transfers 80 J of heat per second. If the temperature difference across it doubles and its material stays the same, estimate the new rate.",
          response: {
            type: "numeric",
            parts: [{ label: "Rate", answer: 160, unit: "J/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Conduction",
                statement:
                  "Heat flow is proportional to temperature difference.",
              },
            ],
            steps: [
              {
                reasoning: "Doubling $\\Delta T$ doubles conductive heat flow.",
                working: "80 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the new rate.",
                working: "160\\ \\text{J/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$160$ J/s",
            commonErrors: [
              "Thinking heat flow is independent of temperature difference.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Infrared radiation is best absorbed by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Transparent materials only" },
              { id: "b", text: "Vacuum" },
              { id: "c", text: "Dull dark surfaces" },
              { id: "d", text: "Shiny surfaces" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radiation",
                statement: "Dull dark surfaces absorb best.",
              },
            ],
            steps: [
              {
                reasoning: "Recall absorption properties.",
                working: "\\text{dull dark}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Dull dark surfaces",
            commonErrors: ["Choosing shiny surfaces, which reflect radiation."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A saucepan base has a thermal conductivity that transfers heat efficiently. If the base thickness is halved while other factors stay the same, estimate the change in heat transfer rate.",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Conduction",
                statement: "Thinner conducting layer increases heat flow.",
              },
            ],
            steps: [
              {
                reasoning: "Halving thickness approximately doubles heat flow.",
                working: "2 \\times \\text{rate}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Thinking thicker metal always conducts better."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Convection currents are caused by differences in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Colour" },
              { id: "b", text: "Density" },
              { id: "c", text: "Mass only" },
              { id: "d", text: "Shape" },
            ],
            correctChoiceId: "b",
          },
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
                reasoning: "Recall convection cause.",
                working: "\\text{density differences}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Density",
            commonErrors: ["Attributing currents to colour or shape."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A vacuum flask prevents conduction and convection between its walls. How many of the three heat transfer mechanisms can still occur across the vacuum gap?",
          figure: vacuumFlaskFigure({
            caption:
              "The vacuum gap blocks conduction and convection — but infrared radiation can still cross it.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Mechanisms", answer: 1, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vacuum flask",
                statement:
                  "Vacuum prevents conduction and convection; radiation remains.",
              },
            ],
            steps: [
              {
                reasoning: "Conduction and convection need a medium.",
                working: "\\text{blocked}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Radiation can still occur through a vacuum.",
                working: "\\text{radiation remains}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$ mechanism",
            commonErrors: [
              "Thinking no heat transfer can occur across a vacuum.",
            ],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare conduction, convection and radiation as heat transfer mechanisms.",
          parts: [
            {
              label: "a",
              prompt: "Describe conduction and its medium.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe convection and its medium.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe radiation and its medium.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Heat mechanisms",
                statement:
                  "Conduction solids, convection fluids, radiation no medium.",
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
                reasoning: "Metals conduct best due to free electrons.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Warm fluid rises and cool fluid sinks.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "This requires a liquid or gas medium.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Heat transfers by infrared electromagnetic waves.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "It can occur through a vacuum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) solids/collisions (b) fluids/currents (c) EM waves/no medium",
            commonErrors: ["Saying radiation needs air or another medium."],
          },
        },
        {
          id: "ciep-u8-heat-mechanisms-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows 0.5 kg of water cooling from steam to ice. Read the energy removed during the plateau at 100 °C and calculate the specific latent heat of vaporisation of water.",
          figure: graphFigure({
            x: [0, 800],
            y: [0, 100],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 100],
                  [500, 100],
                  [800, 0],
                ],
                color: "#dc2626",
              },
            ],
            points: [
              { at: [250, 100], label: "plateau at 100 °C" },
              { at: [800, 0], label: "ice at 0 °C" },
            ],
            caption:
              "Energy removed (kJ) plotted against temperature — the flat section at 100 °C is condensation.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Specific latent heat", answer: 1000000, unit: "J/kg" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Latent heat",
                statement:
                  "Specific latent heat $L = Q/m$ — energy removed per kilogram during a state change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The plateau at 100 °C is the state change steam → water; read the energy removed from the graph.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The plateau spans 0 to 500 kJ of energy removed, so $Q = 500\\ \\text{kJ} = 5.0 \\times 10^{5}$ J.",
                working: "Q = 500 \\times 10^{3}\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $L = Q/m$ with $m = 0.5$ kg.",
                working: "L = \\frac{5.0 \\times 10^{5}}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Specific latent heat of vaporisation is $1.0 \\times 10^{6}$ J/kg.",
                working: "L = 1.0 \\times 10^{6}\\ \\text{J/kg}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.0 \\times 10^{6}$ J/kg",
            commonErrors: [
              "Using the total energy removed (800 kJ) instead of only the plateau energy.",
              "Forgetting to convert kJ to J.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u8-heat-mechanisms-notes",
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
