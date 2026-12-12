import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "physsl-u3-lesson-3-1",
  code: "3-1",
  title: "Temperature, Internal Energy and Latent Heat",
  goal: "I CAN distinguish temperature from internal energy, apply $Q = mc\\Delta T$ for specific heat capacity and $Q = mL$ for specific latent heat, and convert between degrees Celsius and kelvin.",
  standards: ["Paper 1", "Paper 2", "Topic B.1"],
  vocabulary: [
    {
      term: "Temperature",
      definition:
        "Measure of the average kinetic energy of the particles of a substance; measured in degrees Celsius (°C) or kelvin (K).",
    },
    {
      term: "Kelvin",
      definition:
        "SI unit of thermodynamic temperature; $T/\\text{K} = \\theta/^{\\circ}\\text{C} + 273$.",
    },
    {
      term: "Internal energy",
      definition:
        "Total random kinetic and potential energy of the particles of a substance, measured in joules.",
    },
    {
      term: "Specific heat capacity",
      definition:
        "Energy needed to raise the temperature of 1 kg of a substance by 1 K; $c$ in J/(kg·K).",
    },
    {
      term: "Specific latent heat",
      definition:
        "Energy needed to change the state of 1 kg of a substance without temperature change; $L$ in J/kg.",
    },
    {
      term: "Phase change",
      definition:
        "Transition between solid, liquid and gas states (melting, boiling, freezing, condensation).",
    },
  ],
  concepts: [
    {
      id: "physsl-u3-temperature",
      title: "Temperature scales and specific heat capacity",
      skill:
        "Convert between °C and K and calculate heat energy using $Q = mc\\Delta T$.",
      lesson: {
        sections: [
          {
            heading: "Temperature and internal energy",
            body: "**Temperature** measures the average kinetic energy of particles; **internal energy** is the total kinetic plus potential energy of all particles. Heating a substance raises its temperature (more particle KE) until a phase change begins, when added energy instead breaks or forms bonds (changing PE) and the temperature stays constant. Absolute zero is $-273$ °C ($0$ K); the kelvin scale is used in gas laws.",
          },
          {
            heading: "Specific heat capacity",
            body: "The energy needed to raise the temperature of mass $m$ by $\\Delta T$ is $Q = mc\\Delta T$, where $c$ is the **specific heat capacity** in J/(kg·K). Water has a high value ($c = 4200$ J/(kg·K)) so it warms and cools slowly; metals have low values and heat quickly. The temperature change $\\Delta T$ is the same in °C and K.",
          },
          {
            heading: "Heating calculations",
            body: "For a heater of power $P$ operating for time $t$, the electrical energy supplied is $E = Pt$. If all of it heats the substance, $Pt = mc\\Delta T$. Combine with latent heat stages for multi-step problems.",
          },
        ],
        keyFormulas: [
          {
            name: "Temperature conversion",
            statement: "T/K = \\theta/^{\\circ}\\text{C} + 273",
          },
          { name: "Heat energy", statement: "Q = mc\\Delta T" },
          { name: "Heater energy", statement: "E = Pt" },
        ],
        workedExample: {
          problem:
            "An electric kettle contains $0.80$ kg of water at $20$ °C. Calculate the energy needed to heat it to $100$ °C. Take $c = 4200$ J/(kg·K).",
          solution:
            "$Q = mc\\Delta T = 0.80 \\times 4200 \\times (100-20) = 0.80 \\times 4200 \\times 80 = 2.69 \\times 10^5$ J.",
        },
      },
      questions: [
        {
          id: "physsl-u3-temperature-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "What is absolute zero expressed in degrees Celsius?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-459$ °C" },
              { id: "b", text: "$-273$ °C" },
              { id: "c", text: "$0$ °C" },
              { id: "d", text: "$273$ °C" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Kelvin scale",
                statement: "0 K = -273 °C; T/K = θ/°C + 273.",
              },
            ],
            steps: [
              {
                reasoning: "Absolute zero is $0$ K, i.e. $-273$ °C.",
                working: "0 - 273",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $-273$ °C",
            commonErrors: [
              "Giving $0$ °C; giving $-273.15$ °C which is not the value required here.",
            ],
            examinerNote: "B1 for (b). IB accepts -273.",
          },
        },
        {
          id: "physsl-u3-temperature-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Convert a temperature of $27$ °C to kelvin.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$300$ K" },
              { id: "b", text: "$27$ K" },
              { id: "c", text: "$327$ K" },
              { id: "d", text: "$246$ K" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "T = θ + 273",
                statement: "T/K = \\theta/^{\\circ}\\text{C} + 273",
              },
            ],
            steps: [
              {
                reasoning: "Add 273 to the Celsius value.",
                working: "T = 27 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "T = 300\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $300$ K",
            commonErrors: [
              "Subtracting 273; forgetting kelvin has no degree symbol.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "Energy is supplied to $2.0$ kg of water to raise its temperature from $20$ °C to $60$ °C. Given $c = 4200$ J/(kg·K), how much energy is required?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$84$ kJ" },
              { id: "b", text: "$168$ kJ" },
              { id: "c", text: "$336$ kJ" },
              { id: "d", text: "$672$ kJ" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $\\Delta T = 60 - 20 = 40$ K.",
                working: "Q = 2.0 \\times 4200 \\times 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 336\\,000\\ \\text{J} = 336\\ \\text{kJ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $336$ kJ",
            commonErrors: [
              "Using $\\Delta T$ in °C incorrectly — 40 is correct since intervals match; halving the mass.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "An electric kettle contains $0.80$ kg of water initially at $20$ °C. The specific heat capacity of water is $4200$ J/(kg·K) and its specific latent heat of vaporisation is $2.26 \\times 10^6$ J/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the energy needed to heat the water from $20$ °C to $100$ °C.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the energy needed to vaporise all the water at $100$ °C.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total energy needed to produce steam at $100$ °C.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The kettle has a power of $3.0$ kW. Calculate the minimum time to complete the process in (c).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T.",
              },
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL for a phase change.",
              },
              {
                kind: "formula",
                name: "t = E/P",
                statement: "t = \\frac{E}{P}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Heating stage: $Q = mc\\Delta T$.",
                working: "Q = 0.80 \\times 4200 \\times 80",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "Q = 2.69 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Vaporisation stage: $Q = mL$.",
                working: "Q = 0.80 \\times 2.26 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "Q = 1.81 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add the heating and vaporisation energies.",
                working: "E = 2.69 \\times 10^5 + 1.81 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "E = 2.08 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Time $t = E/P$ with $P = 3000$ W.",
                working: "t = \\frac{2.08 \\times 10^6}{3000}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "t = 692\\ \\text{s}\\ (11.5\\ \\text{min})",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $2.69 \\times 10^5$ J (b) $1.81 \\times 10^6$ J (c) $2.08 \\times 10^6$ J (d) $692$ s",
            commonErrors: [
              "Using $mc\\Delta T$ for the vaporisation stage; forgetting to add both stages in (c).",
            ],
            examinerNote:
              "FT from (a) and (b) in (c) and (d). 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u3-temperature-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A temperature of $127$ °C is equivalent to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-146$ K" },
              { id: "b", text: "$154$ K" },
              { id: "c", text: "$400$ K" },
              { id: "d", text: "$127$ K" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "T = θ + 273",
                statement: "T/K = \\theta/^{\\circ}\\text{C} + 273",
              },
            ],
            steps: [
              {
                reasoning: "Add 273 to the Celsius value.",
                working: "T = 127 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "T = 400\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $400$ K",
            commonErrors: [
              "Subtracting 273 instead of adding; leaving the answer in °C.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Ice at $0$ °C melts into water at $0$ °C. During the melting, the energy absorbed is used to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increase the pressure of the ice" },
              { id: "b", text: "Raise the temperature of the ice" },
              {
                id: "c",
                text: "Increase the potential energy of the particles",
              },
              {
                id: "d",
                text: "Increase the average kinetic energy of the particles",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phase change",
                statement:
                  "During melting, added energy breaks intermolecular bonds, changing potential energy while temperature stays constant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Temperature is constant during a phase change, so kinetic energy does not rise.",
                working: "T = \\text{constant}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The energy goes into separating the molecules, i.e. potential energy.",
                working: "\\Delta U = \\Delta PE",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Increase the potential energy of the particles",
            commonErrors: [
              "Choosing kinetic energy; thinking temperature must rise when energy is added.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $2.0$ kW electric heater supplies energy to $1.5$ kg of water ($c = 4200$ J/(kg·K)) for $5.0$ minutes. Assuming no energy losses, the temperature rise of the water is closest to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$190$ K" },
              { id: "b", text: "$95$ K" },
              { id: "c", text: "$14$ K" },
              { id: "d", text: "$63$ K" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "E = Pt and Q = mcΔT",
                statement: "E = Pt\\ ;\\ \\Delta T = \\frac{E}{mc}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy supplied $E = Pt = 2000 \\times 300 = 6.0 \\times 10^{5}$ J.",
                working: "E = Pt = 6.0 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature rise $\\Delta T = E/mc$.",
                working:
                  "\\Delta T = \\frac{6.0 \\times 10^{5}}{1.5 \\times 4200} = 95\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $95$ K",
            commonErrors: [
              "Using time in minutes instead of seconds; forgetting to divide by $mc$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q8",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "Two blocks of equal mass receive the same quantity of energy. Block X has specific heat capacity $900$ J/(kg·K) and block Y has $4500$ J/(kg·K). Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It cannot be determined without knowing the mass",
              },
              { id: "b", text: "Both undergo the same temperature rise" },
              { id: "c", text: "Block X undergoes a larger temperature rise" },
              { id: "d", text: "Block Y undergoes a larger temperature rise" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement:
                  "\\Delta T = \\frac{Q}{mc}\\ \\text{is inversely proportional to}\\ c",
              },
            ],
            steps: [
              {
                reasoning:
                  "For equal $Q$ and $m$, $\\Delta T$ is inversely proportional to $c$.",
                working: "\\Delta T \\propto \\frac{1}{c}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Block X has the smaller $c$, so it heats more for the same energy.",
                working: "c_X < c_Y \\Rightarrow \\Delta T_X > \\Delta T_Y",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Block X undergoes a larger temperature rise",
            commonErrors: [
              "Thinking a larger specific heat capacity means faster heating.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A kettle rated at $3.0$ kW is used to vaporise $0.50$ kg of water already at $100$ °C. Take $L_v = 2.26 \\times 10^{6}$ J/kg. The time taken is approximately:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$754$ s" },
              { id: "b", text: "$377$ s" },
              { id: "c", text: "$188$ s" },
              { id: "d", text: "$42$ s" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mL and t = E/P",
                statement: "Q = mL_v\\ ;\\ t = \\frac{Q}{P}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy needed $Q = mL_v = 0.50 \\times 2.26 \\times 10^{6} = 1.13 \\times 10^{6}$ J.",
                working: "Q = mL_v = 1.13 \\times 10^{6}\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Time $t = Q/P = 1.13 \\times 10^{6}/3000$.",
                working: "t = 377\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $377$ s",
            commonErrors: [
              "Using $c\\Delta T$ instead of $mL_v$; forgetting to convert kW to W.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Calculate the energy needed to raise the temperature of $1.2$ kg of water from $15$ °C to $75$ °C. Take $c = 4200$ J/(kg·K).",
          response: {
            type: "numeric",
            parts: [{ label: "Energy (J)", answer: 302400, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the temperature change; intervals are the same in °C and K.",
                working: "\\Delta T = 75 - 15 = 60\\ \\text{K}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $Q = mc\\Delta T$.",
                working: "Q = 1.2 \\times 4200 \\times 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 3.02 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.02 \\times 10^{5}$ J",
            commonErrors: [
              "Using $\\Delta T = 75$ instead of $60$; omitting the mass.",
            ],
            examinerNote: "Allow 302400 J.",
          },
        },
        {
          id: "physsl-u3-temperature-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An electric heater of power $700$ W operates for $20$ minutes and supplies all of its energy to $0.50$ kg of water initially at $20$ °C. Take $c = 4200$ J/(kg·K).",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature rise (K)", answer: 400, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E = Pt", statement: "E = Pt" },
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "\\Delta T = \\frac{E}{mc}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy supplied $E = Pt$ with $t = 20 \\times 60 = 1200$ s.",
                working:
                  "E = 700 \\times 1200 = 8.4 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the energy.",
                working: "E = 840000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Temperature rise $\\Delta T = E/mc$.",
                working: "\\Delta T = \\frac{840000}{0.50 \\times 4200}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\Delta T = 400\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$400$ K",
            commonErrors: [
              "Using $t = 20$ s instead of $1200$ s; forgetting the factor of $mc$ in the denominator.",
            ],
            examinerNote: "FT from energy step.",
          },
        },
        {
          id: "physsl-u3-temperature-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $1.5$ kW immersion heater is used to heat $1.0$ kg of water from $20$ °C to $100$ °C. Take $c = 4200$ J/(kg·K). Calculate the minimum time for the heater to supply the required energy.",
          response: {
            type: "numeric",
            parts: [{ label: "Time (s)", answer: 224, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T",
              },
              {
                kind: "formula",
                name: "t = E/P",
                statement: "t = \\frac{E}{P}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy needed $Q = mc\\Delta T$ with $\\Delta T = 80$ K.",
                working:
                  "Q = 1.0 \\times 4200 \\times 80 = 3.36 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the energy.",
                working: "Q = 336000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Time $t = Q/P$ with $P = 1500$ W.",
                working: "t = \\frac{336000}{1500}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "t = 224\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$224$ s",
            commonErrors: [
              "Using kW without converting to W; using $\\Delta T = 100$ K.",
            ],
            examinerNote: "FT from the energy step.",
          },
        },
        {
          id: "physsl-u3-temperature-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Express a temperature of $350$ K in degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature (°C)", answer: 77, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "T = θ + 273",
                statement: "\\theta = T - 273",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange the kelvin conversion.",
                working: "\\theta = T - 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\theta = 350 - 273 = 77\\ ^{\\circ}\\text{C}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$77$ °C",
            commonErrors: ["Adding 273 instead of subtracting."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "An unknown liquid of mass $0.40$ kg absorbs $20$ kJ of energy and its temperature rises from $20$ °C to $45$ °C. Calculate the specific heat capacity of the liquid.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Specific heat capacity (J/(kg·K))",
                answer: 2000,
                unit: "J/(kg·K)",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "c = \\frac{Q}{m\\Delta T}",
              },
            ],
            steps: [
              {
                reasoning: "Temperature change $\\Delta T = 45 - 20 = 25$ K.",
                working: "\\Delta T = 25\\ \\text{K}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange and substitute $Q = 20000$ J.",
                working: "c = \\frac{20000}{0.40 \\times 25}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "c = 2000\\ \\text{J/(kg·K)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2000$ J/(kg·K)",
            commonErrors: [
              "Using $Q$ in kJ without converting; forgetting $\\Delta T$.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u3-temperature-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "An electric kettle contains $1.5$ kg of water at $10$ °C. The specific heat capacity of water is $4200$ J/(kg·K) and the kettle has a power of $2.4$ kW.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the energy needed to heat the water to $100$ °C.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the minimum time the kettle must be on to supply this energy.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "In practice the kettle takes longer than this minimum time. Suggest one reason for the difference.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the energy needed to heat only $0.30$ kg of the same water through the same temperature rise.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T.",
              },
              {
                kind: "formula",
                name: "t = E/P",
                statement: "t = \\frac{E}{P}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Heating stage: $Q = mc\\Delta T$ with $\\Delta T = 90$ K.",
                working: "Q = 1.5 \\times 4200 \\times 90",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "Q = 5.67 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Time $t = E/P$ with $P = 2400$ W.",
                working: "t = \\frac{5.67 \\times 10^{5}}{2400}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "t = 236\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Some of the electrical energy is lost to the surroundings and to heating the kettle itself.",
                working: "\\text{heat losses to surroundings}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Less energy reaches the water, so a longer time is needed.",
                working: "\\text{longer heating time}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Use $Q = mc\\Delta T$ with $m = 0.30$ kg and $\\Delta T = 90$ K.",
                working: "Q = 0.30 \\times 4200 \\times 90",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "Q = 1.13 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $5.67 \\times 10^{5}$ J (b) $236$ s (c) energy lost to surroundings/kettle (d) $1.13 \\times 10^{5}$ J",
            commonErrors: [
              "Using $\\Delta T = 100$ K; forgetting to convert kW to W in (b).",
            ],
            examinerNote:
              "FT from (a) in (b). Accept any valid energy-loss reason in (c).",
          },
        },
        {
          id: "physsl-u3-temperature-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A $0.60$ kg block of aluminium ($c = 900$ J/(kg·K)) at $20$ °C is placed on a hotplate that supplies energy at a constant rate of $500$ W for $4.0$ minutes. Assume for part (b) that all the energy is absorbed by the block.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the total energy supplied by the hotplate.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the final temperature of the block.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the measured final temperature would in practice be lower than your answer to (b).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "E = Pt", statement: "E = Pt." },
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "\\Delta T = \\frac{E}{mc}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Energy $E = Pt$ with $t = 4.0 \\times 60 = 240$ s.",
                working:
                  "E = 500 \\times 240 = 1.20 \\times 10^{5}\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "E = 120000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Temperature rise $\\Delta T = E/mc$.",
                working:
                  "\\Delta T = \\frac{120000}{0.60 \\times 900} = 222\\ \\text{K}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Final temperature $T = 20 + 222$.",
                working: "T = 242\\ ^{\\circ}\\text{C}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "In practice some energy is conducted away to the surroundings and the hotplate.",
                working: "\\text{heat losses}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Less energy is absorbed by the block so its temperature rise is smaller.",
                working: "\\text{smaller}\\ \\Delta T",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.20 \\times 10^{5}$ J (b) $242$ °C (c) heat losses to surroundings reduce the energy absorbed",
            commonErrors: [
              "Using $t = 4$ s; forgetting to add the initial $20$ °C in (b).",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
      ],
    },
    {
      id: "physsl-u3-latent",
      title: "Specific latent heat",
      skill:
        "Calculate energy for melting, freezing, boiling and condensation using $Q = mL$.",
      lesson: {
        sections: [
          {
            heading: "Latent heat",
            body: "During a **phase change** the temperature stays constant while energy is absorbed or released. **Specific latent heat** $L$ is the energy per kilogram: $Q = mL$. Two values matter at IB: specific latent heat of fusion $L_f$ (melting/freezing) and of vaporisation $L_v$ (boiling/condensation). For water, $L_f = 3.34 \\times 10^5$ J/kg and $L_v = 2.26 \\times 10^6$ J/kg — vaporisation costs much more because molecules must be fully separated.",
          },
          {
            heading: "Heating curves",
            body: "A heating curve plots temperature against energy supplied: sloped sections are temperature rises ($Q = mc\\Delta T$); flat sections are phase changes ($Q = mL$). Total energy is the sum of every stage. Cooling reverses the process, releasing the same energies.",
          },
          {
            heading: "Sign of the energy",
            body: "Melting, boiling and evaporation **absorb** energy (endothermic); freezing and condensation **release** energy (exothermic). Steam at $100$ °C releases far more energy than boiling water at $100$ °C because it also condenses.",
          },
        ],
        keyFormulas: [
          { name: "Latent heat", statement: "Q = mL" },
          {
            name: "Fusion",
            statement: "L_f = 3.34 \\times 10^5\\ \\text{J/kg for water}",
          },
          {
            name: "Vaporisation",
            statement: "L_v = 2.26 \\times 10^6\\ \\text{J/kg for water}",
          },
        ],
        workedExample: {
          problem:
            "Calculate the energy needed to melt $0.50$ kg of ice at $0$ °C. Take $L_f = 3.34 \\times 10^5$ J/kg.",
          solution:
            "$Q = mL = 0.50 \\times 3.34 \\times 10^5 = 1.67 \\times 10^5$ J.",
        },
      },
      questions: [
        {
          id: "physsl-u3-latent-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "While a pure substance is melting, its temperature:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays constant" },
              { id: "b", text: "Rises steadily" },
              { id: "c", text: "Falls steadily" },
              { id: "d", text: "Doubles" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Latent heat",
                statement:
                  "During a phase change temperature is constant while energy breaks bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy goes into changing state, not raising kinetic energy.",
                working: "T = \\text{constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Stays constant",
            commonErrors: [
              "Thinking temperature must rise whenever energy is added.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u3-latent-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "How much energy is needed to melt $0.50$ kg of ice at $0$ °C? Take $L_f = 3.34 \\times 10^5$ J/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3.34 \\times 10^5$ J" },
              { id: "b", text: "$8.35 \\times 10^4$ J" },
              { id: "c", text: "$6.68 \\times 10^5$ J" },
              { id: "d", text: "$1.67 \\times 10^5$ J" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Q = mL", statement: "Q = mL" },
            ],
            steps: [
              {
                reasoning:
                  "Substitute mass and specific latent heat of fusion.",
                working: "Q = 0.50 \\times 3.34 \\times 10^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 1.67 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $1.67 \\times 10^5$ J",
            commonErrors: [
              "Using $L_v$ instead of $L_f$; halving incorrectly.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-latent-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "Steam at $100$ °C condenses to water at $100$ °C. For $0.10$ kg of steam, how much energy is released? Take $L_v = 2.26 \\times 10^6$ J/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.26 \\times 10^5$ J" },
              { id: "b", text: "$4.23 \\times 10^4$ J" },
              { id: "c", text: "$2.26 \\times 10^6$ J" },
              { id: "d", text: "$4.20 \\times 10^4$ J" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL; condensation releases energy.",
              },
            ],
            steps: [
              {
                reasoning: "Energy released $= mL_v$.",
                working: "Q = 0.10 \\times 2.26 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 2.26 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $2.26 \\times 10^5$ J",
            commonErrors: [
              "Using $L_f$ (fusion) instead of $L_v$; forgetting the mass factor.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-latent-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A block of ice of mass $0.20$ kg at $-10$ °C is heated until it becomes steam at $100$ °C. Given $c_{\\text{ice}} = 2100$ J/(kg·K), $c_{\\text{water}} = 4200$ J/(kg·K), $L_f = 3.34 \\times 10^5$ J/kg and $L_v = 2.26 \\times 10^6$ J/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the energy needed to warm the ice from $-10$ °C to $0$ °C.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the energy needed to melt the ice at $0$ °C.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the energy needed to warm the water from $0$ °C to $100$ °C.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the energy needed to vaporise the water at $100$ °C.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T for temperature changes.",
              },
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL for phase changes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Warm ice: $Q = mc\\Delta T$ with $\\Delta T = 10$ K.",
                working: "Q = 0.20 \\times 2100 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "Q = 4200\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Melting: $Q = mL_f$.",
                working: "Q = 0.20 \\times 3.34 \\times 10^5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "Q = 6.68 \\times 10^4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Warm water: $Q = mc\\Delta T$ with $\\Delta T = 100$ K.",
                working: "Q = 0.20 \\times 4200 \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "Q = 8.40 \\times 10^4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Vaporisation: $Q = mL_v$.",
                working: "Q = 0.20 \\times 2.26 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "Q = 4.52 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $4.20 \\times 10^3$ J (b) $6.68 \\times 10^4$ J (c) $8.40 \\times 10^4$ J (d) $4.52 \\times 10^5$ J",
            commonErrors: [
              "Using $c_{\\text{water}}$ for the ice stage; using $L_f$ for vaporisation.",
            ],
            examinerNote:
              "Each part is independent; constants are given in the stem.",
          },
        },
        {
          id: "physsl-u3-latent-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "While a pure substance condenses from vapour to liquid, its temperature:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Falls steadily" },
              { id: "b", text: "Stays constant" },
              { id: "c", text: "Rises steadily" },
              { id: "d", text: "Doubles" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Latent heat",
                statement:
                  "During a phase change the temperature stays constant while energy is absorbed or released.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Condensation is a phase change; energy goes into forming bonds, not raising kinetic energy.",
                working: "T = \\text{constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Stays constant",
            commonErrors: [
              "Thinking the temperature must fall as the vapour condenses.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u3-latent-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "How much energy is needed to freeze $0.25$ kg of water at $0$ °C? Take $L_f = 3.34 \\times 10^5$ J/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6.68 \\times 10^4$ J" },
              { id: "b", text: "$3.34 \\times 10^5$ J" },
              { id: "c", text: "$1.34 \\times 10^5$ J" },
              { id: "d", text: "$8.35 \\times 10^4$ J" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL_f for freezing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute mass and specific latent heat of fusion.",
                working: "Q = 0.25 \\times 3.34 \\times 10^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 8.35 \\times 10^4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $8.35 \\times 10^4$ J",
            commonErrors: [
              "Using $L_v$ instead of $L_f$; forgetting the mass factor.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-latent-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For water, the specific latent heat of vaporisation $L_v$ is much larger than the specific latent heat of fusion $L_f$. This means that:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Melting $1$ kg of ice requires more energy than vaporising $1$ kg of water",
              },
              {
                id: "b",
                text: "Vaporising $1$ kg of water requires much more energy than melting $1$ kg of ice",
              },
              {
                id: "c",
                text: "$L_f$ applies only to solids while $L_v$ applies only to liquids",
              },
              {
                id: "d",
                text: "Melting and vaporising equal masses require the same energy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Latent heats of water",
                statement:
                  "$L_f = 3.34 \\times 10^5$ J/kg, $L_v = 2.26 \\times 10^6$ J/kg; $L_v \\gg L_f$ because molecules must be fully separated.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compare the two values for the same mass: $Q = mL$ is proportional to $L$.",
                working: "L_v > L_f",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vaporisation needs far more energy per kilogram.",
                working: "Q_v > Q_f",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Vaporising $1$ kg of water requires much more energy than melting $1$ kg of ice",
            commonErrors: [
              "Thinking larger latent heat means a smaller temperature change is needed.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-latent-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "On a heating curve for a pure substance, the flat horizontal sections represent:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Steady temperature rise of the substance" },
              { id: "b", text: "Cooling of the substance" },
              {
                id: "c",
                text: "Phase changes occurring at constant temperature",
              },
              { id: "d", text: "Changes in the pressure of the substance" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Heating curve",
                statement:
                  "Sloped sections are temperature changes ($Q = mc\\Delta T$); flat sections are phase changes ($Q = mL$).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Flat sections have zero temperature gradient, so $\\Delta T = 0$.",
                working: "\\Delta T = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Energy is absorbed while state changes at constant temperature.",
                working: "Q = mL",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Phase changes occurring at constant temperature",
            commonErrors: [
              "Confusing the sloped sections with the flat sections.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-latent-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Calculate the energy needed to melt $0.80$ kg of ice at $0$ °C. Take $L_f = 3.34 \\times 10^5$ J/kg.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy (J)", answer: 267200, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Q = mL", statement: "Q = mL_f" },
            ],
            steps: [
              {
                reasoning:
                  "Melting is a phase change, so use $L_f$; temperature stays at $0$ °C.",
                working: "\\text{use } L_f",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute mass and specific latent heat.",
                working: "Q = 0.80 \\times 3.34 \\times 10^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 2.67 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.67 \\times 10^5$ J",
            commonErrors: [
              "Using $L_v$; trying to use $mc\\Delta T$ which gives zero since $\\Delta T = 0$.",
            ],
            examinerNote: "Allow 267200 J or $2.7 \\times 10^5$ J.",
          },
        },
        {
          id: "physsl-u3-latent-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $0.50$ kg mass of water initially at $20$ °C is heated to $100$ °C and then completely vaporised. Take $c = 4200$ J/(kg·K) and $L_v = 2.26 \\times 10^6$ J/kg. Calculate the total energy required.",
          response: {
            type: "numeric",
            parts: [{ label: "Total energy (J)", answer: 1298000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T for the heating stage.",
              },
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL_v for the vaporisation stage.",
              },
            ],
            steps: [
              {
                reasoning: "Temperature change $\\Delta T = 100 - 20 = 80$ K.",
                working: "\\Delta T = 80\\ \\text{K}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy to heat the water: $Q_1 = mc\\Delta T$.",
                working:
                  "Q_1 = 0.50 \\times 4200 \\times 80 = 1.68 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy to vaporise: $Q_2 = mL_v$.",
                working:
                  "Q_2 = 0.50 \\times 2.26 \\times 10^6 = 1.13 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add both stages.",
                working:
                  "Q = 1.68 \\times 10^5 + 1.13 \\times 10^6 = 1.30 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.30 \\times 10^6$ J",
            commonErrors: [
              "Using $L_v$ for the heating stage; forgetting the heating stage entirely.",
            ],
            examinerNote:
              "Allow $1.298 \\times 10^6$ J or $1.3 \\times 10^6$ J.",
          },
        },
        {
          id: "physsl-u3-latent-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Calculate the energy released when $0.20$ kg of steam at $100$ °C condenses to water at $100$ °C. Take $L_v = 2.26 \\times 10^6$ J/kg.",
          response: {
            type: "numeric",
            parts: [
              { label: "Energy released (J)", answer: 452000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL_v; condensation releases energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Condensation is the reverse of vaporisation and releases $mL_v$.",
                working: "Q = mL_v",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute mass and specific latent heat.",
                working: "Q = 0.20 \\times 2.26 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 4.52 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.52 \\times 10^5$ J",
            commonErrors: [
              "Using $L_f$; giving a negative sign — the magnitude of energy released is required.",
            ],
            examinerNote: "Allow 452000 J.",
          },
        },
        {
          id: "physsl-u3-latent-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An electric kettle of power $2.0$ kW is used to vaporise $0.30$ kg of water already at $100$ °C. Take $L_v = 2.26 \\times 10^6$ J/kg. Assuming all the electrical energy vaporises the water, calculate the minimum time required.",
          response: {
            type: "numeric",
            parts: [{ label: "Time (s)", answer: 339, unit: "s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Q = mL", statement: "Q = mL_v." },
              {
                kind: "formula",
                name: "t = E/P",
                statement: "t = \\frac{E}{P}.",
              },
            ],
            steps: [
              {
                reasoning: "Energy needed $Q = mL_v$.",
                working:
                  "Q = 0.30 \\times 2.26 \\times 10^6 = 6.78 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the energy.",
                working: "Q = 678000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Time $t = Q/P$ with $P = 2000$ W.",
                working: "t = \\frac{678000}{2000}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "t = 339\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$339$ s",
            commonErrors: [
              "Using kW without converting to W; using $mc\\Delta T$ instead of $mL_v$.",
            ],
            examinerNote: "FT from the energy step.",
          },
        },
        {
          id: "physsl-u3-latent-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $0.40$ kg mass of water at $20$ °C is heated until it becomes steam at $100$ °C. Take $c = 4200$ J/(kg·K) and $L_v = 2.26 \\times 10^6$ J/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the energy needed to heat the water from $20$ °C to $100$ °C.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the energy needed to vaporise all the water at $100$ °C.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total energy needed to produce steam at $100$ °C.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A heater of power $2.5$ kW supplies all its energy to the water. Calculate the minimum time needed to complete the process in (c).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T for temperature changes.",
              },
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL for phase changes.",
              },
              {
                kind: "formula",
                name: "t = E/P",
                statement: "t = \\frac{E}{P}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Heating stage: $Q = mc\\Delta T$ with $\\Delta T = 80$ K.",
                working: "Q = 0.40 \\times 4200 \\times 80",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "Q = 1.34 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Vaporisation stage: $Q = mL_v$.",
                working: "Q = 0.40 \\times 2.26 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "Q = 9.04 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add the heating and vaporisation energies.",
                working: "E = 1.34 \\times 10^5 + 9.04 \\times 10^5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "E = 1.04 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Time $t = E/P$ with $P = 2500$ W.",
                working: "t = \\frac{1.04 \\times 10^6}{2500}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "t = 415\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.34 \\times 10^5$ J (b) $9.04 \\times 10^5$ J (c) $1.04 \\times 10^6$ J (d) $415$ s",
            commonErrors: [
              "Using $mc\\Delta T$ for the vaporisation stage; forgetting to add both stages in (c).",
            ],
            examinerNote:
              "FT from (a) and (b) in (c) and (d). 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u3-latent-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Calculate the total energy needed to convert $1.0$ kg of ice at $-10$ °C into water at $100$ °C. Take $c_{\\text{ice}} = 2100$ J/(kg·K), $c_{\\text{water}} = 4200$ J/(kg·K) and $L_f = 3.34 \\times 10^5$ J/kg.",
          response: {
            type: "numeric",
            parts: [{ label: "Total energy (J)", answer: 775000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Q = mcΔT",
                statement: "Q = mc\\Delta T for warming ice and water.",
              },
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL_f for melting.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Warm the ice: $Q_1 = mc_{ice}\\Delta T$ with $\\Delta T = 10$ K.",
                working:
                  "Q_1 = 1.0 \\times 2100 \\times 10 = 2.1 \\times 10^4\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Melt the ice: $Q_2 = mL_f$.",
                working:
                  "Q_2 = 1.0 \\times 3.34 \\times 10^5 = 3.34 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Warm the water: $Q_3 = mc_{water}\\Delta T$ with $\\Delta T = 100$ K.",
                working:
                  "Q_3 = 1.0 \\times 4200 \\times 100 = 4.2 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add all three stages.",
                working:
                  "Q = 2.1 \\times 10^4 + 3.34 \\times 10^5 + 4.2 \\times 10^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "Q = 7.75 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7.75 \\times 10^5$ J",
            commonErrors: [
              "Using $c_{water}$ for the ice stage; omitting the melting stage.",
            ],
            examinerNote: "M1 M1 M1 M1 A1.",
          },
        },
        {
          id: "physsl-u3-latent-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following processes releases energy to the surroundings?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Melting of ice" },
              { id: "b", text: "Condensation of steam" },
              { id: "c", text: "Evaporation of water" },
              { id: "d", text: "Boiling of water" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sign of latent heat",
                statement:
                  "Melting, boiling and evaporation absorb energy; freezing and condensation release energy.",
              },
            ],
            steps: [
              {
                reasoning: "Identify which option is exothermic.",
                working: "\\text{condensation releases}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Condensation forms bonds, releasing energy.",
                working: "Q = -mL_v",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Condensation of steam",
            commonErrors: ["Choosing boiling or melting which absorb energy."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-latent-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Scalds from steam are usually more severe than scalds from boiling water even though both are at $100$ °C. Take $L_v = 2.26 \\times 10^6$ J/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain, in terms of intermolecular bonds, why vaporisation requires much more energy than melting.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the energy released when $0.20$ kg of steam at $100$ °C condenses to water at $100$ °C.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State one reason why steam scalds are more severe than boiling-water scalds at the same temperature.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Latent heats",
                statement:
                  "$L_v \\gg L_f$ for water because vaporisation must separate molecules completely.",
              },
              {
                kind: "formula",
                name: "Q = mL",
                statement: "Q = mL_v for condensation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Melting only loosens the lattice; vaporisation must break all remaining intermolecular bonds.",
                working: "\\text{break all bonds}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Separating molecules completely requires much more potential energy.",
                working: "\\Delta PE_{vap} > \\Delta PE_{fus}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Energy released $Q = mL_v$.",
                working: "Q = 0.20 \\times 2.26 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "Q = 4.52 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Steam releases the large latent heat of condensation as well as cooling.",
                working: "\\text{extra } mL_v \\text{ released}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "More energy is transferred to the skin per kilogram.",
                working: "\\text{greater energy transfer}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) vaporisation breaks all intermolecular bonds, releasing more PE on condensation (b) $4.52 \\times 10^5$ J (c) steam also releases its latent heat of condensation",
            commonErrors: [
              "Saying steam is 'hotter' — it is at the same temperature; the difference is latent heat.",
            ],
            examinerNote:
              "FT not required; accept equivalent wording in (a) and (c).",
          },
        },
      ],
    },
  ],
};
