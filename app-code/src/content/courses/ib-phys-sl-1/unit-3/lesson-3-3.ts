import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "physsl-u3-lesson-3-3",
  code: "3-3",
  title: "The Gas Laws",
  goal: "I CAN apply Boyle's law, Charles' law and the pressure law to a fixed mass of gas, and use the ideal gas equation $pV = nRT$.",
  standards: ["Paper 1", "Paper 2", "Topic B.2"],
  vocabulary: [
    {
      term: "Pressure",
      definition:
        "Force per unit area, measured in pascals (Pa); $1\\ \\text{Pa} = 1\\ \\text{N/m}^2$.",
    },
    {
      term: "Boyle's law",
      definition:
        "For a fixed mass of gas at constant temperature, $pV = \\text{constant}$ (pressure inversely proportional to volume).",
    },
    {
      term: "Charles' law",
      definition:
        "For a fixed mass of gas at constant pressure, $\\frac{V}{T} = \\text{constant}$ (volume proportional to absolute temperature).",
    },
    {
      term: "Pressure law",
      definition:
        "For a fixed mass of gas at constant volume, $\\frac{p}{T} = \\text{constant}$ (pressure proportional to absolute temperature).",
    },
    {
      term: "Ideal gas equation",
      definition:
        "$pV = nRT$ where $n$ is amount in moles, $T$ absolute temperature and $R = 8.31$ J/(mol·K).",
    },
    {
      term: "Kelvin temperature",
      definition:
        "Absolute temperature required in all gas law calculations; $T = \\theta + 273$.",
    },
  ],
  concepts: [
    {
      id: "physsl-u3-gaslaws",
      title: "Boyle's law and Charles' law",
      skill:
        "Apply $p_1V_1 = p_2V_2$ at constant temperature and $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ at constant pressure.",
      lesson: {
        sections: [
          {
            heading: "Boyle's law",
            body: "For a **fixed mass** of gas at **constant temperature**, pressure and volume are inversely proportional: $p_1V_1 = p_2V_2$. Compressing the gas (smaller $V$) raises its pressure; expanding it lowers the pressure. Temperature must be in kelvin for any calculation involving heat.",
          },
          {
            heading: "Charles' law and the pressure law",
            body: "At **constant pressure**, volume is proportional to absolute temperature: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$. At **constant volume**, pressure is proportional to absolute temperature: $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$. Heating a gas makes its particles move faster and collide more often and harder with the walls.",
          },
          {
            heading: "Combined gas law",
            body: "When temperature, pressure and volume all change, combine the laws:\n\n$$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$$\n\nAll temperatures must be in kelvin; any one variable may be held constant to recover the simpler laws.",
          },
        ],
        keyFormulas: [
          {
            name: "Boyle's law",
            statement: "p_1V_1 = p_2V_2\\ (T \\text{ constant})",
          },
          {
            name: "Charles' law",
            statement:
              "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}\\ (p \\text{ constant})",
          },
          {
            name: "Combined gas law",
            statement: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}",
          },
        ],
        workedExample: {
          problem:
            "A fixed mass of gas at constant temperature has $p_1 = 100$ kPa and $V_1 = 0.50$ m³. It is compressed to $V_2 = 0.20$ m³. Find $p_2$.",
          solution:
            "$p_2 = \\frac{p_1V_1}{V_2} = \\frac{100 \\times 0.50}{0.20} = 250$ kPa.",
        },
      },
      questions: [
        {
          id: "physsl-u3-gaslaws-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Boyle's law states that for a fixed mass of gas at constant temperature:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$p \\propto \\frac{1}{V}$" },
              { id: "b", text: "$p \\propto V$" },
              { id: "c", text: "$V \\propto T$" },
              { id: "d", text: "$p \\propto T$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "pV = constant at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Pressure is inversely proportional to volume.",
                working: "pV = \\text{const}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $p \\propto \\frac{1}{V}$",
            commonErrors: ["Confusing Boyle's law with Charles' law."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u3-gaslaws-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A fixed mass of gas at constant temperature occupies $0.50$ m³ at a pressure of $100$ kPa. It is compressed to $0.20$ m³. What is the new pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$200$ kPa" },
              { id: "b", text: "$40$ kPa" },
              { id: "c", text: "$500$ kPa" },
              { id: "d", text: "$250$ kPa" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "p_1V_1 = p_2V_2",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into $p_2 = \\frac{p_1V_1}{V_2}$.",
                working: "p_2 = \\frac{100 \\times 0.50}{0.20}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 250\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $250$ kPa",
            commonErrors: [
              "Multiplying pressure by the volume ratio instead of dividing; inverting the ratio.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A fixed mass of gas at constant pressure occupies $2.0$ m³ at $27$ °C. What volume does it occupy at $127$ °C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8.0$ m³" },
              { id: "b", text: "$2.67$ m³" },
              { id: "c", text: "$1.50$ m³" },
              { id: "d", text: "$3.0$ m³" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles' law",
                statement:
                  "\\frac{V_1}{T_1} = \\frac{V_2}{T_2};\\ T \\text{ in kelvin}.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert to kelvin: $300$ K and $400$ K; $V_2 = V_1 \\times \\frac{T_2}{T_1}$.",
                working: "V_2 = 2.0 \\times \\frac{400}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V_2 = 2.67\\ \\text{m}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $2.67$ m³",
            commonErrors: [
              "Using Celsius temperatures directly (giving $2.0 \\times \\frac{127}{27}$); inverting the ratio.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A fixed mass of gas at constant temperature initially has pressure $80$ kPa and volume $3.0$ m³. It is then compressed to $1.2$ m³. Afterwards it is heated at constant volume to $450$ K and finally cooled at constant volume to $150$ K. The initial temperature is $300$ K.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the pressure after the compression at constant temperature.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain, in terms of particle motion, why the pressure rises when the gas is compressed.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the volume of the gas after it is heated at constant pressure to $450$ K.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the final pressure after cooling at constant volume to $150$ K.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "p_1V_1 = p_2V_2 at constant T.",
              },
              {
                kind: "law",
                name: "Charles' law",
                statement: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2} at constant p.",
              },
              {
                kind: "law",
                name: "Pressure law",
                statement: "\\frac{p_1}{T_1} = \\frac{p_2}{T_2} at constant V.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Boyle's law: $p_2 = \\frac{p_1V_1}{V_2}$.",
                working: "p_2 = \\frac{80 \\times 3.0}{1.2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p_2 = 200\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Smaller volume means particles collide with the walls more frequently.",
                working: "\\text{more frequent collisions}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each collision also transfers more momentum, raising the force per unit area.",
                working: "\\text{greater force per unit area}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Charles' law at constant pressure from the state after (a): $p=200$ kPa, $V=1.2$ m³, $T=300$ K; heating to $450$ K.",
                working: "V_3 = 1.2 \\times \\frac{450}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "V_3 = 1.8\\ \\text{m}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Pressure law at constant volume: $p_4 = p_3 \\times \\frac{T_4}{T_3}$ with $p_3 = 200$ kPa.",
                working: "p_4 = 200 \\times \\frac{150}{450}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "p_4 = 66.7\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $200$ kPa (b) particles collide more often and with more momentum per unit area (c) $1.8$ m³ (d) $66.7$ kPa",
            commonErrors: [
              "Using Celsius instead of kelvin; carrying the wrong pressure into (d) — pressure after (c) is still $200$ kPa.",
            ],
            examinerNote: "In (c) accept combined gas law. FT through stages.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Charles' law states that for a fixed mass of gas at constant pressure:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$p \\propto T$" },
              { id: "b", text: "$V \\propto T$" },
              { id: "c", text: "$p \\propto V$" },
              { id: "d", text: "$p \\propto \\frac{1}{V}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles' law",
                statement:
                  "\\frac{V}{T} = \\text{constant at constant pressure, so } V \\propto T.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At constant pressure volume is proportional to absolute temperature.",
                working: "V \\propto T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $V \\propto T$",
            commonErrors: ["Confusing Charles' law with Boyle's law."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u3-gaslaws-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A fixed mass of gas at constant temperature has pressure $200$ kPa and volume $0.30$ m³. It is compressed to $0.12$ m³. What is the new pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$240$ kPa" },
              { id: "b", text: "$120$ kPa" },
              { id: "c", text: "$80$ kPa" },
              { id: "d", text: "$500$ kPa" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "p_1V_1 = p_2V_2.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into $p_2 = \\frac{p_1V_1}{V_2}$.",
                working: "p_2 = \\frac{200 \\times 0.30}{0.12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 500\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $500$ kPa",
            commonErrors: [
              "Inverting the volume ratio; multiplying instead of dividing.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A fixed mass of gas at constant volume has pressure $100$ kPa at $300$ K. What is the pressure at $400$ K?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$400$ kPa" },
              { id: "b", text: "$133$ kPa" },
              { id: "c", text: "$75$ kPa" },
              { id: "d", text: "$300$ kPa" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "\\frac{p_1}{T_1} = \\frac{p_2}{T_2}\\ \\text{at constant } V.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute into $p_2 = p_1 \\times \\frac{T_2}{T_1}$.",
                working: "p_2 = 100 \\times \\frac{400}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 133\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $133$ kPa",
            commonErrors: [
              "Using Celsius temperatures; inverting the temperature ratio.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Boyle's law applies to a gas when which quantities are kept constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The pressure and the volume" },
              { id: "b", text: "The mass and the pressure only" },
              { id: "c", text: "The volume and the temperature" },
              { id: "d", text: "The mass of gas and its temperature" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement:
                  "pV = constant requires fixed mass and constant temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Boyle's law needs a fixed mass of gas.",
                working: "\\text{fixed mass}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Temperature must also be constant for $pV = \\text{constant}$.",
                working: "T = \\text{constant}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** The mass of gas and its temperature",
            commonErrors: ["Forgetting the fixed-mass condition."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A fixed mass of gas initially at $100$ kPa, $0.50$ m³ and $300$ K is compressed to $0.40$ m³ and heated to $400$ K. What is the final pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$200$ kPa" },
              { id: "b", text: "$133$ kPa" },
              { id: "c", text: "$167$ kPa" },
              { id: "d", text: "$250$ kPa" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the combined gas law.",
                working:
                  "p_2 = \\frac{100 \\times 0.50 \\times 400}{0.40 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 167\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $167$ kPa",
            commonErrors: [
              "Swapping the $T$ and $V$ ratios; using Celsius temperatures.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A fixed mass of gas at constant temperature has pressure $150$ kPa and volume $0.80$ m³. It expands to a volume of $0.30$ m³. Calculate the new pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure (kPa)", answer: 400, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "p_1V_1 = p_2V_2.",
              },
            ],
            steps: [
              {
                reasoning: "State and rearrange Boyle's law.",
                working: "p_2 = \\frac{p_1V_1}{V_2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the values.",
                working: "p_2 = \\frac{150 \\times 0.80}{0.30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 400\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$400$ kPa",
            commonErrors: [
              "Inverting the ratio; forgetting constant temperature is required.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A fixed mass of gas at constant pressure occupies $1.5$ m³ at $290$ K. Calculate the volume it occupies at $580$ K.",
          response: {
            type: "numeric",
            parts: [{ label: "Volume (m³)", answer: 3.0, unit: "m³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles' law",
                statement: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}.",
              },
            ],
            steps: [
              {
                reasoning: "State Charles' law with kelvin temperatures.",
                working: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange for $V_2$ and substitute.",
                working: "V_2 = 1.5 \\times \\frac{580}{290}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V_2 = 3.0\\ \\text{m}^3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the final volume with unit.",
                working: "3.0\\ \\text{m}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.0$ m³",
            commonErrors: ["Using Celsius temperature; inverting the ratio."],
            examinerNote: "M1 M1 A1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A fixed mass of gas at constant volume has pressure $80$ kPa at $250$ K. Calculate the pressure when the temperature rises to $400$ K.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure (kPa)", answer: 128, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "\\frac{p_1}{T_1} = \\frac{p_2}{T_2}\\ \\text{at constant } V.",
              },
            ],
            steps: [
              {
                reasoning: "State the pressure law.",
                working: "\\frac{p_1}{T_1} = \\frac{p_2}{T_2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange and substitute.",
                working: "p_2 = 80 \\times \\frac{400}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 128\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the final pressure with unit.",
                working: "128\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$128$ kPa",
            commonErrors: [
              "Using Celsius temperatures; forgetting constant volume condition.",
            ],
            examinerNote: "M1 M1 A1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A fixed mass of gas is initially at $120$ kPa, $0.60$ m³ and $300$ K. It is then brought to $200$ kPa and $400$ K. Calculate the new volume.",
          response: {
            type: "numeric",
            parts: [{ label: "Volume (m³)", answer: 0.48, unit: "m³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}.",
              },
            ],
            steps: [
              {
                reasoning: "State the combined gas law.",
                working: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange for $V_2$ and substitute.",
                working:
                  "V_2 = \\frac{120 \\times 0.60 \\times 400}{200 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "V_2 = \\frac{28800}{60000}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V_2 = 0.48\\ \\text{m}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.48$ m³",
            commonErrors: [
              "Placing $T$ ratios upside down; using Celsius temperatures.",
            ],
            examinerNote: "M1 M1 M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A fixed mass of gas occupies $0.80$ m³ at $100$ kPa and $27$ °C. It is heated to $127$ °C and compressed to $0.50$ m³. Calculate the final pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure (kPa)", answer: 213, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement:
                  "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2},\\ T \\text{ in kelvin}.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert temperatures to kelvin: $300$ K and $400$ K.",
                working: "T_1 = 300\\ \\text{K},\\ T_2 = 400\\ \\text{K}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the combined gas law and rearrange for $p_2$.",
                working: "p_2 = \\frac{p_1V_1T_2}{V_2T_1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the values.",
                working:
                  "p_2 = \\frac{100 \\times 0.80 \\times 400}{0.50 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "p_2 = \\frac{32000}{150}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 213\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$213$ kPa",
            commonErrors: [
              "Using $27$ and $127$ °C directly; swapping $V$ and $T$ ratios.",
            ],
            examinerNote: "M1 M1 M1 M1 A1.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A fixed mass of gas is sealed in a rigid container so its volume cannot change.",
          parts: [
            {
              label: "a",
              prompt:
                "State the pressure law and explain it in terms of the motion of gas particles.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The gas has pressure $90$ kPa at $270$ K. Calculate the pressure at $360$ K.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why all gas law calculations must use kelvin rather than Celsius temperature.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "\\frac{p}{T} = \\text{constant at constant volume.}",
              },
              {
                kind: "principle",
                name: "Kinetic model",
                statement:
                  "Higher absolute temperature means faster particles and more frequent, harder collisions with the walls.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "At constant volume, pressure is proportional to absolute temperature.",
                working: "p \\propto T",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Higher $T$ means faster particles hitting the walls more often and harder, raising force per unit area.",
                working: "\\text{faster, harder collisions}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Substitute into $p_2 = p_1 \\times \\frac{T_2}{T_1}$.",
                working: "p_2 = 90 \\times \\frac{360}{270}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "p_2 = 120\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Celsius temperature does not start at absolute zero and has arbitrary zero.",
                working: "\\text{Celsius zero is arbitrary}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "At $0$ °C the gas particles still have kinetic energy, so proportionality only works in kelvin.",
                working: "V, p \\propto T_{\\text{absolute}}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $p \\propto T$ at constant $V$; faster particles collide more often and harder (b) $120$ kPa (c) Celsius zero is arbitrary; kelvin measures absolute temperature",
            commonErrors: [
              "Describing pressure as 'more particles' rather than more energetic collisions.",
            ],
            examinerNote: "FT from (a) not required.",
          },
        },
        {
          id: "physsl-u3-gaslaws-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A fixed mass of gas is initially at $100$ kPa, $0.50$ m³ and $300$ K.",
          parts: [
            {
              label: "a",
              prompt:
                "The gas is compressed isothermally to a volume of $0.20$ m³. Calculate the new pressure.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The gas is then heated at constant pressure to $450$ K. Calculate the new volume.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The gas is finally cooled at constant volume to $150$ K. Calculate the final pressure.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain, in terms of particle motion, why the pressure increased during the compression in (a).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "p_1V_1 = p_2V_2 at constant T.",
              },
              {
                kind: "law",
                name: "Charles' law",
                statement: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2} at constant p.",
              },
              {
                kind: "law",
                name: "Pressure law",
                statement: "\\frac{p_1}{T_1} = \\frac{p_2}{T_2} at constant V.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Isothermal compression: $p_2 = \\frac{p_1V_1}{V_2}$.",
                working: "p_2 = \\frac{100 \\times 0.50}{0.20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p_2 = 250\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Isobaric heating from $V = 0.20$ m³, $T = 300$ K to $450$ K.",
                working: "V_3 = 0.20 \\times \\frac{450}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "V_3 = 0.30\\ \\text{m}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Isochoric cooling: $p_4 = p_3 \\times \\frac{T_4}{T_3}$ with $p_3 = 250$ kPa.",
                working: "p_4 = 250 \\times \\frac{150}{450}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "p_4 = 83.3\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Smaller volume means particles collide with the walls more frequently.",
                working: "\\text{more frequent collisions}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The collisions also transfer more momentum, so force per unit area rises.",
                working: "\\text{greater force per unit area}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $250$ kPa (b) $0.30$ m³ (c) $83.3$ kPa (d) particles collide more often and with more momentum per unit area",
            commonErrors: [
              "Using the pressure after (a) incorrectly in (b) — pressure stays $250$ kPa during isobaric heating.",
            ],
            examinerNote:
              "FT through stages; kelvin temperatures required throughout.",
          },
        },
      ],
    },
    {
      id: "physsl-u3-idealgas",
      title: "The ideal gas equation",
      skill:
        "Use $pV = nRT$ and the combined gas law to solve problems involving gases.",
      lesson: {
        sections: [
          {
            heading: "The ideal gas equation",
            body: "For an **ideal gas**, $pV = nRT$, where $n$ is the amount of gas in moles, $T$ the absolute temperature in kelvin, $R = 8.31$ J/(mol·K) the molar gas constant, $p$ the pressure in Pa and $V$ the volume in m³. Real gases behave nearly ideally at low pressure and high temperature.",
          },
          {
            heading: "Choosing the method",
            body: "Use $pV = nRT$ when the amount $n$ is known or can be found from $n = \\frac{pV}{RT}$. Use the combined gas law $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ when a fixed mass of gas changes state and $n$ is not needed. Both require kelvin temperatures.",
          },
          {
            heading: "Worked strategy",
            body: "List the knowns with SI units (Pa, m³, K, mol). If two states of the same gas are given, use the combined law. If the gas amount is involved, use $pV = nRT$. Check that pressures are in Pa and volumes in m³ before substituting.",
          },
        ],
        keyFormulas: [
          {
            name: "Ideal gas equation",
            statement: "pV = nRT,\\ R = 8.31\\ \\text{J/(mol·K)}",
          },
          { name: "Amount of gas", statement: "n = \\frac{pV}{RT}" },
          {
            name: "Combined gas law",
            statement: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}",
          },
        ],
        workedExample: {
          problem:
            "Calculate the pressure exerted by $0.50$ mol of an ideal gas occupying $0.020$ m³ at $320$ K.",
          solution:
            "$p = \\frac{nRT}{V} = \\frac{0.50 \\times 8.31 \\times 320}{0.020} = \\frac{1330}{0.020} = 6.65 \\times 10^4$ Pa.",
        },
      },
      questions: [
        {
          id: "physsl-u3-idealgas-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In the ideal gas equation $pV = nRT$, the constant $R$ is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8.31$ J/(kg·K)" },
              { id: "b", text: "$0.082$ J/(mol·K)" },
              { id: "c", text: "$8.31$ J/(mol·K)" },
              { id: "d", text: "$1.0$ J/(mol·K)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Molar gas constant",
                statement: "R = 8.31 J/(mol·K).",
              },
            ],
            steps: [
              {
                reasoning: "R is the universal molar gas constant.",
                working: "R = 8.31\\ \\text{J/(mol·K)}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $8.31$ J/(mol·K)",
            commonErrors: ["Confusing R with specific gas constant (per kg)."],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u3-idealgas-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An ideal gas has $n = 0.80$ mol, $T = 320$ K and occupies $V = 0.020$ m³. Calculate its pressure. Take $R = 8.31$ J/(mol·K).",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.74 \\times 10^4$ Pa" },
              { id: "b", text: "$1.06 \\times 10^5$ Pa" },
              { id: "c", text: "$6.65 \\times 10^6$ Pa" },
              { id: "d", text: "$2.13 \\times 10^3$ Pa" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pV = nRT",
                statement: "p = \\frac{nRT}{V}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into $p = \\frac{nRT}{V}$.",
                working: "p = \\frac{0.80 \\times 8.31 \\times 320}{0.020}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p = 1.06 \\times 10^5\\ \\text{Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $1.06 \\times 10^5$ Pa",
            commonErrors: [
              "Using $p = nRT$ without dividing by $V$; using Celsius temperature.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-idealgas-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A fixed mass of gas at $300$ K, $100$ kPa and $0.40$ m³ is heated to $400$ K and compressed to $0.25$ m³. What is the final pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$160$ kPa" },
              { id: "b", text: "$267$ kPa" },
              { id: "c", text: "$213$ kPa" },
              { id: "d", text: "$240$ kPa" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the combined gas law.",
                working:
                  "p_2 = \\frac{100 \\times 0.40 \\times 400}{0.25 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p_2 = 213\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $213$ kPa",
            commonErrors: [
              "Swapping the ratios of $T$ and $V$; forgetting kelvin conversion (here already given in K).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-idealgas-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A cylinder contains a fixed mass of ideal gas initially at pressure $120$ kPa, volume $0.30$ m³ and temperature $290$ K. Take $R = 8.31$ J/(mol·K).",
          parts: [
            {
              label: "a",
              prompt:
                "The gas is heated to $390$ K and expands to $0.45$ m³. Calculate the new pressure.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the amount of gas in the cylinder in moles.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The gas is nitrogen of molar mass $0.028$ kg/mol. Calculate the mass of gas in the cylinder.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The gas is then cooled back to $290$ K at constant volume $0.45$ m³. Calculate the final pressure.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}.",
              },
              {
                kind: "formula",
                name: "n = pV/RT",
                statement: "n = \\frac{pV}{RT}.",
              },
              {
                kind: "formula",
                name: "m = nM",
                statement: "Mass = moles × molar mass.",
              },
              {
                kind: "law",
                name: "Pressure law",
                statement: "p \\propto T at constant V.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Combined gas law: $p_2 = \\frac{p_1V_1T_2}{V_2T_1}$.",
                working:
                  "p_2 = \\frac{120 \\times 0.30 \\times 390}{0.45 \\times 290}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate (SI: Pa).",
                working:
                  "p_2 = 1.08 \\times 10^5\\ \\text{Pa} = 108\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use $n = \\frac{pV}{RT}$ with SI units: $p = 120\\,000$ Pa.",
                working: "n = \\frac{120000 \\times 0.30}{8.31 \\times 290}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "n = 14.9\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Mass $m = nM$.",
                working: "m = 14.9 \\times 0.028",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "m = 0.418\\ \\text{kg}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Constant volume: $p_3 = p_2 \\times \\frac{T_3}{T_2}$.",
                working: "p_3 = 107.6 \\times \\frac{290}{390}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "p_3 = 80.0\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $108$ kPa (b) $14.9$ mol (c) $0.418$ kg (d) $80.0$ kPa",
            commonErrors: [
              "Mixing kPa and Pa in $pV=nRT$; using the pressure after (a) inconsistently in (d) — it is $108$ kPa at $390$ K.",
            ],
            examinerNote: "FT through parts. SI units required in (b).",
          },
        },
        {
          id: "physsl-u3-idealgas-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In the ideal gas equation $pV = nRT$, the product $pV$ has units of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pascals" },
              { id: "b", text: "Joules" },
              { id: "c", text: "Newtons" },
              { id: "d", text: "Watts" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pV = nRT",
                statement: "pV has units of energy since $nRT$ is in joules.",
              },
            ],
            steps: [
              {
                reasoning: "$nRT$ has units J, so $pV$ must also have units J.",
                working: "[pV] = \\text{J}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Joules",
            commonErrors: [
              "Confusing pressure units (Pa) with energy units (J).",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u3-idealgas-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An ideal gas has $p = 1.0 \\times 10^5$ Pa, $V = 0.024$ m³ and $T = 300$ K. Calculate the amount of gas in moles. Take $R = 8.31$ J/(mol·K).",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.04$ mol" },
              { id: "b", text: "$0.96$ mol" },
              { id: "c", text: "$2.4$ mol" },
              { id: "d", text: "$0.24$ mol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = pV/RT",
                statement: "n = \\frac{pV}{RT}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into $n = \\frac{pV}{RT}$.",
                working:
                  "n = \\frac{1.0 \\times 10^5 \\times 0.024}{8.31 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "n = 0.96\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $0.96$ mol",
            commonErrors: [
              "Forgetting to convert kPa to Pa; inverting the formula.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-idealgas-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Real gases behave most like ideal gases under which conditions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Any conditions, exactly" },
              { id: "b", text: "High pressure and low temperature" },
              { id: "c", text: "High pressure and high temperature" },
              { id: "d", text: "Low pressure and high temperature" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ideal gas",
                statement:
                  "Ideal gas behaviour is approached at low pressure and high temperature where intermolecular forces are negligible.",
              },
            ],
            steps: [
              {
                reasoning: "Low pressure keeps molecules far apart.",
                working: "\\text{low } p",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "High temperature makes molecular volume negligible compared with container volume.",
                working: "\\text{high } T",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Low pressure and high temperature",
            commonErrors: ["Thinking high pressure makes gases more ideal."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-idealgas-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In all gas law calculations, the temperature must be expressed in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Kelvin" },
              { id: "b", text: "Degrees Fahrenheit" },
              { id: "c", text: "Any temperature scale" },
              { id: "d", text: "Degrees Celsius" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Absolute temperature",
                statement:
                  "Gas laws are proportionalities in absolute temperature, which is measured in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Gas laws require absolute temperature.",
                working: "T_{\\text{absolute}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Kelvin is the SI unit of absolute temperature.",
                working: "\\text{kelvin}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Kelvin",
            commonErrors: ["Using Celsius directly; forgetting $+273$."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-idealgas-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For a fixed mass of gas changing between two states, $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The gas volume never changes" },
              { id: "b", text: "The gas pressure never changes" },
              { id: "c", text: "The gas temperature never changes" },
              { id: "d", text: "$n$ and $R$ are constant for the same gas" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement:
                  "\\frac{pV}{T} = nR = \\text{constant for fixed } n.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For a fixed mass, $n$ is constant and $R$ is universal.",
                working: "nR = \\text{const}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore $\\frac{pV}{T}$ is the same in both states.",
                working: "\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $n$ and $R$ are constant for the same gas",
            commonErrors: [
              "Thinking one of $p$, $V$ or $T$ must stay constant.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-idealgas-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "An ideal gas has $n = 0.25$ mol, $T = 300$ K and occupies $V = 0.010$ m³. Calculate its pressure. Take $R = 8.31$ J/(mol·K).",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure (Pa)", answer: 62300, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pV = nRT",
                statement: "p = \\frac{nRT}{V}",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $pV = nRT$ for $p$.",
                working: "p = \\frac{nRT}{V}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the values.",
                working: "p = \\frac{0.25 \\times 8.31 \\times 300}{0.010}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p = 6.23 \\times 10^4\\ \\text{Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.23 \\times 10^4$ Pa",
            commonErrors: [
              "Forgetting to divide by $V$; using kPa inconsistently.",
            ],
            examinerNote: "Allow 62325 Pa or $6.2 \\times 10^4$ Pa.",
          },
        },
        {
          id: "physsl-u3-idealgas-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An ideal gas has pressure $150$ kPa, volume $0.050$ m³ and temperature $350$ K. Calculate the amount of gas in moles. Take $R = 8.31$ J/(mol·K).",
          response: {
            type: "numeric",
            parts: [{ label: "Amount (mol)", answer: 2.58, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = pV/RT",
                statement: "n = \\frac{pV}{RT},\\ p \\text{ in Pa}.",
              },
            ],
            steps: [
              {
                reasoning: "Convert pressure to SI: $p = 150\\,000$ Pa.",
                working: "p = 1.5 \\times 10^5\\ \\text{Pa}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $n = \\frac{pV}{RT}$.",
                working: "n = \\frac{150000 \\times 0.050}{8.31 \\times 350}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "n = \\frac{7500}{2908.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "n = 2.58\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.58$ mol",
            commonErrors: [
              "Using $150$ kPa without converting to Pa; inverting the formula.",
            ],
            examinerNote: "M1 M1 M1 A1.",
          },
        },
        {
          id: "physsl-u3-idealgas-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An ideal gas has $n = 0.60$ mol, $p = 200$ kPa and $T = 400$ K. Calculate the volume it occupies. Take $R = 8.31$ J/(mol·K).",
          response: {
            type: "numeric",
            parts: [{ label: "Volume (m³)", answer: 0.00997, unit: "m³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pV = nRT",
                statement: "V = \\frac{nRT}{p},\\ p \\text{ in Pa}.",
              },
            ],
            steps: [
              {
                reasoning: "Convert pressure to SI: $p = 200\\,000$ Pa.",
                working: "p = 2.0 \\times 10^5\\ \\text{Pa}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange for $V$ and substitute.",
                working: "V = \\frac{0.60 \\times 8.31 \\times 400}{200000}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the numerator.",
                working: "nRT = 1994.4\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V = 9.97 \\times 10^{-3}\\ \\text{m}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9.97 \\times 10^{-3}$ m³",
            commonErrors: [
              "Using kPa without converting; inverting the formula.",
            ],
            examinerNote:
              "M1 M1 M1 A1. Accept $9.97$ dm³ expressed in m³ only.",
          },
        },
        {
          id: "physsl-u3-idealgas-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Oxygen gas at $100$ kPa, $0.040$ m³ and $300$ K behaves ideally. Take $R = 8.31$ J/(mol·K) and the molar mass of oxygen $M = 0.032$ kg/mol. Calculate the mass of the gas.",
          response: {
            type: "numeric",
            parts: [{ label: "Mass (kg)", answer: 0.0513, unit: "kg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = pV/RT",
                statement: "n = \\frac{pV}{RT}.",
              },
              {
                kind: "formula",
                name: "m = nM",
                statement: "Mass = moles × molar mass.",
              },
            ],
            steps: [
              {
                reasoning: "Convert pressure: $p = 100\\,000$ Pa.",
                working: "p = 1.0 \\times 10^5\\ \\text{Pa}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find amount $n = \\frac{pV}{RT}$.",
                working: "n = \\frac{100000 \\times 0.040}{8.31 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $n$.",
                working: "n = 1.60\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Mass $m = nM$.",
                working: "m = 1.60 \\times 0.032",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "m = 0.0513\\ \\text{kg}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.0513$ kg",
            commonErrors: [
              "Using kPa directly; forgetting the final multiplication by molar mass.",
            ],
            examinerNote: "M1 M1 A1 M1 A1. Accept 0.051 kg.",
          },
        },
        {
          id: "physsl-u3-idealgas-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A fixed mass of ideal gas is initially at $100$ kPa, $0.030$ m³ and $300$ K. It is then changed to a volume of $0.020$ m³ at a temperature of $400$ K. Take $R = 8.31$ J/(mol·K). Calculate the final pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure (Pa)", answer: 200000, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = pV/RT",
                statement: "n = \\frac{pV}{RT}.",
              },
              {
                kind: "formula",
                name: "pV = nRT",
                statement: "p = \\frac{nRT}{V}.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find $n$ from the initial state with $p = 100\\,000$ Pa.",
                working: "n = \\frac{100000 \\times 0.030}{8.31 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $n$.",
                working: "n = 1.20\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Find final pressure $p = \\frac{nRT}{V}$ with $V = 0.020$ m³, $T = 400$ K.",
                working: "p = \\frac{1.20 \\times 8.31 \\times 400}{0.020}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "p = \\frac{3990}{0.020}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p = 2.00 \\times 10^5\\ \\text{Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.00 \\times 10^5$ Pa",
            commonErrors: [
              "Mixing kPa and Pa; forgetting the mass of gas is fixed so $n$ is constant.",
            ],
            examinerNote: "M1 A1 M1 M1 A1. Accept $200$ kPa expressed in Pa.",
          },
        },
        {
          id: "physsl-u3-idealgas-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "An ideal gas is stored in a cylinder at $120$ kPa, $0.045$ m³ and $330$ K. Take $R = 8.31$ J/(mol·K).",
          parts: [
            {
              label: "a",
              prompt:
                "State the ideal gas equation and give the SI unit of each quantity.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the amount of gas in the cylinder in moles.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State one assumption made about the particles of an ideal gas.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pV = nRT",
                statement:
                  "p in Pa, V in m³, n in mol, T in K, R = 8.31 J/(mol·K).",
              },
              {
                kind: "definition",
                name: "Ideal gas assumptions",
                statement:
                  "Point particles with negligible volume and no intermolecular forces except during collisions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "State $pV = nRT$.",
                working: "pV = nRT",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Give units: Pa, m³, mol, K.",
                working: "\\text{Pa, m}^3, \\text{mol, K}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Substitute into $n = \\frac{pV}{RT}$ with $p = 120\\,000$ Pa.",
                working: "n = \\frac{120000 \\times 0.045}{8.31 \\times 330}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "n = 1.97\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "State a valid assumption, e.g. particles have negligible volume.",
                working: "\\text{negligible particle volume}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Or no intermolecular forces except during collisions / perfectly elastic collisions.",
                working: "\\text{no intermolecular forces}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $pV = nRT$; Pa, m³, mol, K (b) $1.97$ mol (c) e.g. particles have negligible volume",
            commonErrors: [
              "Quoting units incorrectly; giving a property of real gases instead of an assumption.",
            ],
            examinerNote: "Any valid ideal-gas assumption accepted in (c).",
          },
        },
        {
          id: "physsl-u3-idealgas-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A cylinder contains a fixed mass of ideal gas initially at $110$ kPa, $0.25$ m³ and $280$ K. Take $R = 8.31$ J/(mol·K).",
          parts: [
            {
              label: "a",
              prompt: "Calculate the amount of gas in the cylinder in moles.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The gas is heated at constant volume to $380$ K. Calculate the new pressure.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The gas is nitrogen of molar mass $0.028$ kg/mol. Calculate the mass of gas in the cylinder.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The gas is then cooled at constant volume back to $290$ K. Calculate the final pressure.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = pV/RT",
                statement: "n = \\frac{pV}{RT}.",
              },
              {
                kind: "law",
                name: "Pressure law",
                statement: "p \\propto T at constant V.",
              },
              { kind: "formula", name: "m = nM", statement: "m = nM." },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Substitute into $n = \\frac{pV}{RT}$ with $p = 110\\,000$ Pa.",
                working: "n = \\frac{110000 \\times 0.25}{8.31 \\times 280}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "n = 11.8\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Constant volume: $p_2 = p_1 \\times \\frac{T_2}{T_1}$.",
                working: "p_2 = 110 \\times \\frac{380}{280}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "p_2 = 149\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Mass $m = nM$.",
                working: "m = 11.8 \\times 0.028",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "m = 0.330\\ \\text{kg}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Constant volume: $p_3 = p_2 \\times \\frac{T_3}{T_2}$ with $p_2 = 149$ kPa at $380$ K.",
                working: "p_3 = 149 \\times \\frac{290}{380}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "p_3 = 114\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $11.8$ mol (b) $149$ kPa (c) $0.330$ kg (d) $114$ kPa",
            commonErrors: [
              "Using kPa without converting in (a); forgetting volume stays constant in (d).",
            ],
            examinerNote:
              "FT from (a) in (c) and (b) in (d). Accept 113–114 kPa in (d).",
          },
        },
      ],
    },
  ],
};
