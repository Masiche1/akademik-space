import type { Lesson } from "../../../types.ts";

export const lesson21: Lesson = {
  id: "mypp5-u2-lesson-2-1",
  code: "2-1",
  title: "Gas Laws and Latent Heat",
  goal: "I CAN apply Boyle's and Charles' laws quantitatively and use specific latent heat to analyse heating and cooling processes.",
  standards: [
    "Key concept: Thermal physics",
    "MYP Sciences: Energy",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Boyle's law",
      definition:
        "For a fixed mass of gas at constant temperature, pressure is inversely proportional to volume: $pV = \\text{constant}$.",
    },
    {
      term: "Charles' law",
      definition:
        "For a fixed mass of gas at constant pressure, volume is proportional to absolute temperature: $V/T = \\text{constant}$.",
    },
    {
      term: "Absolute temperature",
      definition:
        "Temperature measured from absolute zero in kelvin; $T(K) = t(\\text{°C}) + 273$; zero at $-273$ °C.",
    },
    {
      term: "Specific latent heat of fusion",
      definition:
        "Energy needed to change 1 kg of solid to liquid at melting point without temperature change; $L_f$ in J/kg.",
    },
    {
      term: "Specific latent heat of vaporisation",
      definition:
        "Energy needed to change 1 kg of liquid to vapour at boiling point without temperature change; $L_v$ in J/kg.",
    },
    {
      term: "Kinetic theory",
      definition:
        "Explains gas laws: pressure comes from particles colliding with walls; heating raises particle speeds and collision rate.",
    },
  ],
  concepts: [
    {
      id: "mypp5-u2-gas",
      title: "Boyle's law and Charles' law",
      skill:
        "Use gas law relationships to solve problems with pressure, volume and temperature.",
      lesson: {
        sections: [
          {
            heading: "Boyle's law",
            body: "For a fixed mass of gas at **constant temperature**: $p_1V_1 = p_2V_2$. Compressing a gas (smaller $V$) raises pressure — syringes, tyre pumps and scuba tanks rely on this. Pressure and volume are inversely proportional.",
          },
          {
            heading: "Charles' law",
            body: "For a fixed mass of gas at **constant pressure**: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$, with $T$ in kelvin. Heating gas expands it (hot air balloons, rising air in convection). Must convert °C to K by adding 273.",
          },
          {
            heading: "Combining the laws",
            body: "Together: $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ for a fixed mass. Ideal gas assumption: particles have negligible volume and no intermolecular forces. Real gases deviate at high pressure and low temperature.",
          },
        ],
        keyFormulas: [
          { name: "Boyle's law", statement: "$p_1V_1 = p_2V_2$" },
          {
            name: "Charles' law",
            statement: "$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$, $T$ in K",
          },
          {
            name: "Combined",
            statement: "$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$",
          },
        ],
        workedExample: {
          problem:
            "A gas at 200 kPa and 3 dm³ is compressed to 2 dm³ at the same temperature. Find the new pressure.",
          solution: "$p_2 = \\frac{200 \\times 3}{2} = 300$ kPa.",
        },
      },
      questions: [
        {
          id: "mypp5-u2-gas-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which unit must temperature be expressed when using Charles' law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "°F" },
              { id: "b", text: "°C" },
              { id: "c", text: "kelvin" },
              { id: "d", text: "joules" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Charles' law",
                statement:
                  "Volume proportional to absolute temperature in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Gas laws require absolute temperature.",
                working: "\\text{K}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** kelvin",
            commonErrors: ["Using Celsius directly."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypp5-u2-gas-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas occupies 4 dm³ at 100 kPa. It is compressed to 2 dm³ at constant temperature. What is the new pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "200 kPa" },
              { id: "b", text: "400 kPa" },
              { id: "c", text: "50 kPa" },
              { id: "d", text: "100 kPa" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$p_2 = p_1V_1/V_2 = 100 \\times 4/2$",
              },
            ],
            steps: [
              {
                reasoning: "Pressure inversely proportional to volume.",
                working: "\\frac{100\\times4}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "200\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 kPa",
            commonErrors: ["Halving pressure instead of doubling it."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-gas-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A gas at 27 °C occupies 5 dm³ at constant pressure. What volume will it occupy at 127 °C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8.3 dm³" },
              { id: "b", text: "6.7 dm³" },
              { id: "c", text: "10 dm³" },
              { id: "d", text: "7.5 dm³" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles' law",
                statement: "$V_2 = V_1 \\times T_2/T_1$ with $T$ in K",
              },
            ],
            steps: [
              {
                reasoning: "Convert: $T_1 = 300$ K, $T_2 = 400$ K.",
                working: "T_1=300,\\ T_2=400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$V_2 = 5 \\times 400/300$.",
                working: "5\\times\\frac{400}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$V_2 \\approx 6.7$ dm³.",
                working: "6.7\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6.7 dm³",
            commonErrors: [
              "Using °C directly: $5 \\times 127/27$ gives wrong answer.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u2-gas-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A fixed mass of gas is trapped in a cylinder with a movable piston. Initially $p = 150$ kPa, $V = 2.0$ dm³, $T = 20$ °C.",
          parts: [
            {
              label: "a",
              prompt: "Convert the initial temperature to kelvin.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "The gas is compressed to 1.0 dm³ at the same temperature. Calculate the new pressure.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The pressure is then restored to 150 kPa while the temperature rises to 77 °C. Calculate the new volume.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain, in terms of particle behaviour, why compressing the gas at constant temperature increases its pressure.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "Describe a fair test to verify Boyle's law using a pressure sensor and syringe, identifying variables.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Combined gas law",
                statement: "$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$",
              },
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Smaller volume → more frequent wall collisions → higher pressure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$T_1 = 20 + 273 = 293$ K.",
                working: "T_1=293\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$p_2 = 150 \\times 2.0/1.0$.",
                working: "150\\times2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$p_2 = 300$ kPa.",
                working: "300\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$V_2 = V_1 \\times T_2/T_1 = 1.0 \\times 350/293$.",
                working: "1.0\\times\\frac{350}{293}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$V_2 \\approx 1.19$ dm³.",
                working: "1.19\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Same particles in smaller volume collide with walls more often → greater force per area.",
                working: "\\text{more collisions}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Trap air in syringe connected to pressure sensor; vary volume slowly, record p at each V, keep temperature constant with water bath; independent = V, dependent = p, controlled = T, mass of gas.",
                working: "\\text{fair test}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 293 K (b) 300 kPa (c) 1.19 dm³ (d) more frequent collisions (e) vary volume at constant T",
            commonErrors: [
              "Forgetting kelvin conversion in (c); not holding temperature constant.",
            ],
            examinerNote:
              "A1 for (a); M1 A1 for (b); M1 A1 for (c); A1 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u2-gas-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Boyle's law applies when which quantities are held constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mass and temperature" },
              { id: "b", text: "Mass and pressure" },
              { id: "c", text: "Pressure and temperature" },
              { id: "d", text: "Volume and temperature" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Boyle's law",
                statement:
                  "Fixed mass of gas at constant temperature: $pV$ = constant.",
              },
            ],
            steps: [
              {
                reasoning: "Boyle's law requires constant T and constant mass.",
                working: "m,T \\text{ const}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** mass and temperature",
            commonErrors: [
              "Thinking pressure is held constant — that is Charles' law.",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "mypp5-u2-gas-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A gas at 100 kPa occupies 4 dm³ at constant temperature. It is compressed to 1 dm³. Calculate the new pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 400, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$p_2 = p_1V_1/V_2 = 100 \\times 4/1$",
              },
            ],
            steps: [
              {
                reasoning: "$p_2 = 400$ kPa.",
                working: "100\\times4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "400 kPa",
            commonErrors: [
              "Dividing instead of multiplying; halving pressure.",
            ],
            examinerNote: "A1 for 400.",
          },
        },
        {
          id: "mypp5-u2-gas-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A fixed mass of gas is heated at constant pressure. What happens to its volume?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It increases in proportion to absolute temperature",
              },
              { id: "b", text: "It stays constant" },
              { id: "c", text: "It decreases" },
              { id: "d", text: "It becomes zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles' law",
                statement: "$V/T$ = constant at constant pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Volume proportional to absolute temperature.",
                working: "V \\propto T",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heating → expansion.",
                working: "V\\uparrow",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** increases proportionally to T",
            commonErrors: [
              "Thinking volume stays fixed when pressure is constant.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-gas-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas occupies 3 dm³ at 300 K and constant pressure. What volume does it occupy at 400 K?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles' law",
                statement: "$V_2 = V_1 T_2/T_1 = 3 \\times 400/300$",
              },
            ],
            steps: [
              {
                reasoning: "$V_2 = 3 \\times 400/300 = 4$ dm³.",
                working: "3\\times\\frac{400}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "4\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 dm³",
            commonErrors: ["Using °C instead of K."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-gas-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas has $p_1 = 120$ kPa, $V_1 = 4$ dm³, $T_1 = 300$ K. It is heated to $T_2 = 400$ K and compressed to $V_2 = 2$ dm³. Which gas law must be used?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Boyle's law only" },
              { id: "b", text: "Charles' law only" },
              { id: "c", text: "No law applies" },
              {
                id: "d",
                text: "The combined gas law $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Combined gas law",
                statement:
                  "$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ for fixed mass.",
              },
            ],
            steps: [
              {
                reasoning: "p, V and T all change → need combined law.",
                working: "\\frac{pV}{T}=\\text{const}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Boyle or Charles alone assume one variable constant.",
                working: "\\text{one varies}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer (c).",
                working: "(c)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** combined gas law",
            commonErrors: [
              "Applying Boyle's law when temperature also changes.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u2-gas-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas has $p_1 = 100$ kPa, $V_1 = 3$ dm³, $T_1 = 300$ K. It is heated to $T_2 = 450$ K and the pressure rises to $p_2 = 150$ kPa. Calculate $V_2$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4.5, unit: "dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Combined gas law",
                statement: "$V_2 = \\frac{p_1V_1T_2}{T_1p_2}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$V_2 = V_1 \\times \\frac{p_1}{p_2} \\times \\frac{T_2}{T_1}$.",
                working: "3\\times\\frac{100}{150}\\times\\frac{450}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$V_2 = 3 \\times 0.667 \\times 1.5$.",
                working: "3\\times0.667\\times1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$V_2 = 3.0$ dm³.",
                working: "3.0\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.0 dm³",
            commonErrors: [
              "Using °C; rearranging the combined law incorrectly.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u2-gas-q11",
          difficulty: "foundation",
          totalMarks: 6,
          stem: "Gas laws describe how pressure, volume and temperature of a fixed mass of gas are related.",
          parts: [
            { label: "a", prompt: "State Boyle's law in words.", marks: 1 },
            { label: "b", prompt: "State Charles' law in words.", marks: 1 },
            {
              label: "c",
              prompt: "State the condition under which Boyle's law applies.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "State the condition under which Charles' law applies.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Give one everyday example of Boyle's law in action.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$pV$ = constant at constant T.",
              },
              {
                kind: "formula",
                name: "Charles' law",
                statement: "$V/T$ = constant at constant p.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "At constant temperature, pressure is inversely proportional to volume.",
                working: "p \\propto 1/V",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "At constant pressure, volume is proportional to absolute temperature.",
                working: "V \\propto T",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Fixed mass of gas at constant temperature.",
                working: "m,T \\text{ const}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "Fixed mass of gas at constant pressure.",
                working: "m,p \\text{ const}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "e",
                reasoning:
                  "Any two: syringe, tyre pump, scuba tank, bubble rising (pressure drops, volume grows), hot air balloon.",
                working: "\\text{e.g. syringe}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) p ∝ 1/V at const T (b) V ∝ T at const p (c) const m,T (d) const m,p (e) syringe/tyre pump",
            commonErrors: ["Using Celsius in Charles' law statements."],
            examinerNote: "B1 each for (a)-(d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u2-gas-q12",
          difficulty: "core",
          totalMarks: 7,
          stem: "A student investigates Boyle's law using a syringe connected to a pressure sensor. She traps a fixed mass of air and slowly pushes the plunger in.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the independent, dependent and two controlled variables.",
              marks: 2,
            },
            { label: "b", prompt: "State a suitable hypothesis.", marks: 1 },
            {
              label: "c",
              prompt:
                "Explain why the experiment must be done quickly or the syringe kept at constant temperature.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "The pressure is 100 kPa at volume 30 cm³. Predict the pressure at 15 cm³.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Suggest one source of error and how to reduce it.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$pV$ = constant.",
              },
              {
                kind: "principle",
                name: "Fair test",
                statement: "Control temperature to isolate p–V relationship.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent = volume; dependent = pressure; controlled = mass of gas, temperature, syringe leaks/friction.",
                working: "V \\rightarrow p",
                marks: 2,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Hypothesis: pressure is inversely proportional to volume at constant temperature.",
                working: "p \\propto 1/V",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "Compressing gas heats it; if T rises, p rises for a second reason, invalidating the test.",
                working: "\\text{compression heats gas}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$p_2 = 100 \\times 30/15 = 200$ kPa.",
                working: "200\\ \\text{kPa}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "200\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Leakage at the seal → pressure falls; reduce by checking seal, using oil, or repeating. Or friction → push slowly.",
                working: "\\text{leak/friction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) V→p, control m,T (b) p ∝ 1/V (c) compression heats gas (d) 200 kPa (e) leak/friction",
            commonErrors: [
              "Not controlling temperature — biggest source of error.",
            ],
            examinerNote:
              "B2 for (a); B1 for (b); A1 for (c); M1 A1 for (d); B1 for (e).",
          },
        },
        {
          id: "mypp5-u2-gas-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to kinetic theory, what causes the pressure of a gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Particles stack at the bottom" },
              {
                id: "b",
                text: "Particles collide with the walls of the container",
              },
              { id: "c", text: "Particles attract each other" },
              { id: "d", text: "The container pushes on the particles" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Gas pressure results from particle collisions with container walls.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Many rapid collisions per second exert force on walls → pressure.",
                working: "\\text{wall collisions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** particle-wall collisions",
            commonErrors: ["Thinking pressure comes from particle weight."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u2-gas-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why must temperature be converted to kelvin before using Charles' law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Kelvin is more precise" },
              { id: "b", text: "It is just a convention with no reason" },
              { id: "c", text: "Celsius values are always negative" },
              {
                id: "d",
                text: "Gas laws require absolute temperature; volume is proportional to temperature measured from absolute zero",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Absolute temperature",
                statement:
                  "K measured from absolute zero; proportionality only valid in K.",
              },
            ],
            steps: [
              {
                reasoning: "V ∝ T only holds for absolute temperature.",
                working: "V \\propto T_{abs}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Celsius is a shifted scale; ratios like 200/100 are meaningless there.",
                working: "T(K)=t+273",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** absolute temperature required",
            commonErrors: ["Thinking it's merely a convention."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-gas-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A fixed mass of gas in a cylinder has initial conditions $p_1 = 150$ kPa, $V_1 = 2.0$ dm³, $T_1 = 20$ °C.",
          parts: [
            { label: "a", prompt: "Convert $T_1$ to kelvin.", marks: 1 },
            {
              label: "b",
              prompt:
                "The gas is compressed to 1.0 dm³ at the same temperature. Calculate $p_2$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The temperature is then raised to 77 °C while pressure is kept at $p_2$. Calculate the new volume.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Explain, using the kinetic theory, why heating the gas at constant pressure increases its volume.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "State one assumption of the ideal gas model that real gases violate at high pressure.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Combined gas law",
                statement: "$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$",
              },
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Hotter particles move faster and collide harder; at constant p they must spread out.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$T_1 = 20 + 273 = 293$ K.",
                working: "293\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$p_2 = 150 \\times 2.0/1.0 = 300$ kPa.",
                working: "300\\ \\text{kPa}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "300\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$T_2 = 77 + 273 = 350$ K.",
                working: "350\\ \\text{K}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$V_2 = p_2V_2T_1/(p_1T_2)$... use $\\frac{p_1V_1}{T_1} = \\frac{p_2V_3}{T_2}$ with $p_2 = 300$: $V_3 = \\frac{150 \\times 2.0 \\times 350}{300 \\times 293}$.",
                working: "\\frac{150\\times2\\times350}{300\\times293}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$V_3 \\approx 1.196 \\approx 1.20$ dm³.",
                working: "1.20\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Heating increases particle speeds → more force per collision; at constant pressure the gas must expand to reduce collision rate/area.",
                working: "\\text{faster particles} \\Rightarrow V\\uparrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Real gas particles have finite volume and intermolecular forces, significant at high pressure/low temperature.",
                working: "\\text{finite volume, forces}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 293 K (b) 300 kPa (c) 1.20 dm³ (d) faster particles need more space (e) finite particle volume",
            commonErrors: [
              "Using °C in (c); using p1 instead of p2 in the combined law.",
            ],
            examinerNote:
              "A1 for (a); M1 A1 for (b); M1 M1 A1 for (c); A1 for (d); B1 for (e).",
          },
        },
        {
          id: "mypp5-u2-gas-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A fixed mass of gas initially has $p_1 = 200$ kPa, $V_1 = 2.5$ dm³, $T_1 = 290$ K.",
          parts: [
            {
              label: "a",
              prompt:
                "Convert an initial temperature of 17 °C to kelvin and confirm it matches $T_1$.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "The volume doubles to 5.0 dm³ at constant temperature. Calculate the new pressure.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "The gas is then heated to 580 K and the pressure is restored to 200 kPa. Calculate the new volume.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "The volume is halved to 1.25 dm³ at the same temperature of 580 K. Calculate the final pressure.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 290, unit: "K" },
              { label: "b", answer: 100, unit: "kPa" },
              { label: "c", answer: 5, unit: "dm³" },
              { label: "d", answer: 800, unit: "kPa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$pV$ = const at const T.",
              },
              {
                kind: "formula",
                name: "Combined gas law",
                statement: "$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$17 + 273 = 290$ K — matches $T_1$.",
                working: "290\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$p_2 = 200 \\times 2.5/5.0 = 100$ kPa.",
                working: "100\\ \\text{kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$V = \\frac{200 \\times 2.5 \\times 580}{290 \\times 200} = 5.0$ dm³.",
                working: "5.0\\ \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "$p = \\frac{200 \\times 5.0 \\times 580}{1.25 \\times 580} = 800$ kPa.",
                working: "800\\ \\text{kPa}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 290 K (b) 100 kPa (c) 5.0 dm³ (d) 800 kPa",
            commonErrors: [
              "Forgetting kelvin conversion; using p1V1=p2V2 when T also changes.",
            ],
            examinerNote: "A1 for (a),(b); M1 A1 for (c),(d).",
          },
        },
      ],
    },
    {
      id: "mypp5-u2-lat",
      title: "Specific latent heat of fusion and vaporisation",
      skill:
        "Use $Q = mL$ to analyse heating curves, cooling applications and energy budgets.",
      lesson: {
        sections: [
          {
            heading: "Latent heat",
            body: "During a phase change temperature stays constant while energy is supplied or removed. **Specific latent heat** $L$ is the energy per kilogram: $Q = mL$. Fusion: solid→liquid ($L_f$); vaporisation: liquid→gas ($L_v$), which is much larger because bonds must be fully broken.",
          },
          {
            heading: "Heating and cooling curves",
            body: "A heating curve has flat sections at melting and boiling points where energy goes into latent heat rather than raising temperature. Sloping sections are temperature changes ($Q = mc\\Delta T$); flat sections are phase changes ($Q = mL$).",
          },
          {
            heading: "Applications",
            body: "Steam burns are worse than boiling-water burns because condensation releases huge $L_v$. Refrigerators and heat pumps use evaporation/condensation cycles. Ice in drinks, sweat cooling and industrial freezing all exploit latent heat.",
          },
        ],
        keyFormulas: [
          { name: "Latent heat", statement: "$Q = mL$ J" },
          { name: "Specific heat", statement: "$Q = mc\\Delta T$" },
          {
            name: "Cooling",
            statement: "$L_v \\approx 2.26 \\times 10^6$ J/kg for water",
          },
        ],
        workedExample: {
          problem:
            "How much energy is needed to melt 0.5 kg of ice at 0 °C? ($L_f = 3.34 \\times 10^5$ J/kg)",
          solution:
            "$Q = 0.5 \\times 3.34 \\times 10^5 = 1.67 \\times 10^5$ J.",
        },
      },
      questions: [
        {
          id: "mypp5-u2-lat-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to temperature during melting of a pure substance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It falls" },
              { id: "b", text: "It rises steadily" },
              { id: "c", text: "It doubles" },
              { id: "d", text: "It stays constant at the melting point" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phase change",
                statement:
                  "Energy goes into breaking bonds, not raising temperature.",
              },
            ],
            steps: [
              {
                reasoning: "During melting, all energy is latent heat.",
                working: "\\text{constant } T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** stays constant",
            commonErrors: ["Thinking temperature must rise when heating."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u2-lat-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "The specific latent heat of vaporisation of water is about $2.3 \\times 10^6$ J/kg. Why is steam burn more dangerous than boiling water at 100 °C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Steam conducts heat better" },
              {
                id: "b",
                text: "Steam releases extra energy when it condenses on skin",
              },
              { id: "c", text: "Steam is hotter than 100 °C" },
              { id: "d", text: "Steam is less dense" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vaporisation",
                statement:
                  "Condensing steam releases $L_v$ in addition to cooling to 100 °C.",
              },
            ],
            steps: [
              {
                reasoning: "Condensation releases latent heat of vaporisation.",
                working: "Q=mL_v",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Much more energy transferred to skin.",
                working: "\\text{more energy}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(b) condensation releases latent heat",
            commonErrors: ["Comparing only temperatures."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-lat-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How much energy is needed to melt 2 kg of ice at 0 °C and then raise the meltwater to 50 °C? ($L_f = 3.34 \\times 10^5$ J/kg, $c = 4200$ J/kg °C)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.08 \\times 10^5$ J" },
              { id: "b", text: "$1.09 \\times 10^7$ J" },
              { id: "c", text: "$6.68 \\times 10^5$ J" },
              { id: "d", text: "$1.09 \\times 10^6$ J" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Two stages",
                statement: "$Q = mL_f + mc\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Melting: $Q_1 = 2 \\times 3.34 \\times 10^5 = 6.68 \\times 10^5$ J.",
                working: "6.68\\times10^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Heating: $Q_2 = 2 \\times 4200 \\times 50 = 4.2 \\times 10^5$ J.",
                working: "4.2\\times10^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = $1.09 \\times 10^6$ J.",
                working: "1.09\\times10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.09 \\times 10^6$ J",
            commonErrors: [
              "Forgetting the second stage; using $L_v$ instead of $L_f$.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u2-lat-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student investigates how the time to melt ice cubes depends on their mass. She uses identical heaters and records melt time for 50 g, 100 g and 200 g cubes.",
          parts: [
            {
              label: "a",
              prompt:
                "State the independent, dependent and two controlled variables.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write a suitable hypothesis for this investigation.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Explain why the temperature of the water bath must be kept constant.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "The heater supplies energy at 500 W. Calculate the energy needed to melt a 100 g ice cube at 0 °C ($L_f = 3.34 \\times 10^5$ J/kg).",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Evaluate one limitation of this experiment and suggest an improvement.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Latent heat",
                statement: "$Q = mL_f$; time depends on energy supplied.",
              },
              {
                kind: "principle",
                name: "Fair test",
                statement: "Control variables to isolate the effect of mass.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent = mass of ice; dependent = time to melt; controlled = heater power, water bath temperature, ice temperature, cube shape.",
                working: "\\text{variables}",
                marks: 2,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Hypothesis: melt time is proportional to mass of ice (for constant power).",
                working: "t \\propto m",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "Variable bath temperature changes heat transfer rate → unfair comparison.",
                working: "\\text{constant } T_{bath}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$Q = 0.1 \\times 3.34 \\times 10^5$.",
                working: "0.1\\times3.34\\times10^5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$Q = 3.34 \\times 10^4$ J.",
                working: "3.34\\times10^4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Limitation: heat losses to surroundings / ice not perfectly at 0 °C; improvement: insulate bath, use data logger, pre-cool ice, repeat for reliability.",
                working: "\\text{limit+improve}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) mass→time, control heater/bath (b) t ∝ m (c) constant heat input rate (d) 33 400 J (e) insulation + repeats",
            commonErrors: [
              "Not identifying controlled variables; forgetting to convert g to kg.",
            ],
            examinerNote:
              "B2 for (a); B1 for (b); A1 for (c); M1 A1 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u2-lat-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for energy involved in a change of state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$Q = mc\\Delta T$" },
              { id: "b", text: "$Q = \\frac{1}{2}mv^2$" },
              { id: "c", text: "$Q = pV$" },
              { id: "d", text: "$Q = mL$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Latent heat",
                statement: "$Q = mL$ where $L$ is specific latent heat.",
              },
            ],
            steps: [
              {
                reasoning: "Phase changes use latent heat, not specific heat.",
                working: "Q=mL",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $Q = mL$",
            commonErrors: [
              "Using $mc\\Delta T$ — that applies to temperature change, not phase change.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u2-lat-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How much energy is needed to melt 0.2 kg of ice at 0 °C? ($L_f = 3.34 \\times 10^5$ J/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 66800, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Latent heat of fusion",
                statement: "$Q = mL_f = 0.2 \\times 3.34 \\times 10^5$",
              },
            ],
            steps: [
              {
                reasoning: "$Q = 0.2 \\times 334\\,000 = 66\\,800$ J.",
                working: "0.2\\times3.34\\times10^5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "66 800 J",
            commonErrors: [
              "Using $L_v$ instead of $L_f$; forgetting to convert units.",
            ],
            examinerNote: "A1 for 66800.",
          },
        },
        {
          id: "mypp5-u2-lat-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the specific latent heat of vaporisation of water much larger than its specific latent heat of fusion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Because steam is hotter" },
              { id: "b", text: "There is no reason" },
              {
                id: "c",
                text: "Vaporisation must completely separate molecules, breaking all intermolecular bonds, while melting only loosens the lattice",
              },
              { id: "d", text: "Because water expands when boiling" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Latent heat",
                statement:
                  "$L_v \\approx 2.26 \\times 10^6$ J/kg vs $L_f \\approx 3.34 \\times 10^5$ J/kg — more energy to fully separate molecules.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Boiling requires breaking all intermolecular bonds and doing work against atmosphere.",
                working: "\\text{full separation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Melting only weakens the structure — less energy needed.",
                working: "L_v \\gg L_f",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** more energy to fully separate molecules",
            commonErrors: ["Attributing the difference to temperature."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-lat-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the energy needed to completely vaporise 0.1 kg of water at 100 °C. ($L_v = 2.26 \\times 10^6$ J/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 226000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Latent heat of vaporisation",
                statement: "$Q = mL_v = 0.1 \\times 2.26 \\times 10^6$",
              },
            ],
            steps: [
              {
                reasoning: "$Q = 0.1 \\times 2.26 \\times 10^6$.",
                working: "0.1\\times2.26\\times10^6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$Q = 226\\,000$ J.",
                working: "226000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "226 000 J",
            commonErrors: ["Using $L_f$ instead of $L_v$."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-lat-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "On a heating curve for a pure substance, what does a horizontal (flat) section represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The specific heat capacity is zero" },
              { id: "b", text: "The substance is not being heated" },
              { id: "c", text: "The substance is a gas" },
              {
                id: "d",
                text: "Energy is being used for a change of state while temperature stays constant",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heating curve",
                statement:
                  "Flat sections = phase changes; energy goes into latent heat.",
              },
            ],
            steps: [
              {
                reasoning:
                  "During melting/boiling, energy breaks bonds, not raises T.",
                working: "\\text{phase change}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Flat section = constant temperature during state change.",
                working: "T=\\text{const}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer (b).",
                working: "(b)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** change of state at constant temperature",
            commonErrors: ["Thinking flat section means heating stopped."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u2-lat-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How much energy is needed to melt 0.5 kg of ice at 0 °C and then raise the water to 25 °C? ($L_f = 3.34 \\times 10^5$ J/kg, $c = 4200$ J/kg °C)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 219500, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Two stages",
                statement: "$Q = mL_f + mc\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Melting: $0.5 \\times 3.34 \\times 10^5 = 167\\,000$ J.",
                working: "167000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Heating: $0.5 \\times 4200 \\times 25 = 52\\,500$ J.",
                working: "52500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = $219\\,500$ J.",
                working: "219500\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "219 500 J",
            commonErrors: ["Forgetting the second stage; using wrong $L$."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u2-lat-q11",
          difficulty: "foundation",
          totalMarks: 6,
          stem: "Specific latent heat describes energy involved in changing state without temperature change.",
          parts: [
            {
              label: "a",
              prompt: "Define specific latent heat of fusion.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Define specific latent heat of vaporisation.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "State the unit of specific latent heat.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Explain why temperature does not change during melting even though energy is supplied.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Give one application of latent heat in everyday life.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Latent heat",
                statement:
                  "Energy per kg for state change at constant temperature.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Energy to change 1 kg of solid to liquid at melting point.",
                working: "L_f \\text{ def}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Energy to change 1 kg of liquid to vapour at boiling point.",
                working: "L_v \\text{ def}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "J/kg.",
                working: "\\text{J/kg}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Energy goes into breaking intermolecular bonds rather than increasing kinetic energy of particles.",
                working: "\\text{bond breaking}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "No temperature rise because particle KE unchanged.",
                working: "KE \\text{ const}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Any one: ice cooling drinks, steam burns, sweat cooling, refrigeration cycles.",
                working: "\\text{e.g. ice in drinks}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) fusion def (b) vaporisation def (c) J/kg (d) energy breaks bonds (e) ice/sweat/steam",
            commonErrors: [
              "Saying particles stop moving — they still vibrate/move.",
            ],
            examinerNote: "B1 each for (a),(b),(c); M1 A1 for (d); B1 for (e).",
          },
        },
        {
          id: "mypp5-u2-lat-q12",
          difficulty: "core",
          totalMarks: 7,
          stem: "A student wants to determine the specific latent heat of fusion of ice experimentally.",
          parts: [
            { label: "a", prompt: "Describe the apparatus needed.", marks: 1 },
            {
              label: "b",
              prompt:
                "State the independent, dependent and controlled variables.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how the mass of melted ice is measured.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "The heater supplies 500 J of energy and melts 0.01 kg of ice. Calculate $L_f$.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Suggest one improvement to the method.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Latent heat", statement: "$L = Q/m$" },
              {
                kind: "principle",
                name: "Fair test",
                statement: "Control heat losses and initial temperatures.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Heater/immersion heater, beaker of water, ice cubes, balance, thermometer, stopwatch/power supply.",
                working: "\\text{heater + balance}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Independent = mass of ice or energy supplied; dependent = mass melted or temperature change; controlled = initial temperatures, insulation, heater power.",
                working: "\\text{variables}",
                marks: 2,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "Weigh water before and after melting, or collect meltwater; difference = mass melted.",
                working: "\\Delta m",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "$L = Q/m = 500/0.01$.",
                working: "\\frac{500}{0.01}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$L = 50\\,000$ J/kg.",
                working: "50000\\ \\text{J/kg}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Insulate the beaker, use pre-cooled ice at 0 °C, repeat measurements, account for heat losses.",
                working: "\\text{insulate + repeat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) heater+balance (b) m→melted, control T/power (c) mass difference (d) 50 000 J/kg (e) insulate, repeat",
            commonErrors: [
              "Ignoring heat gained by the beaker/water — major error source.",
            ],
            examinerNote:
              "B1 for (a); B2 for (b); B1 for (c); M1 A1 for (d); B1 for (e).",
          },
        },
        {
          id: "mypp5-u2-lat-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process requires more energy per kilogram for water: melting at 0 °C or boiling at 100 °C?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are equal" },
              { id: "b", text: "Melting" },
              { id: "c", text: "Cannot be determined" },
              { id: "d", text: "Boiling" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Latent heats",
                statement:
                  "$L_v \\approx 2.26 \\times 10^6$ J/kg > $L_f \\approx 3.34 \\times 10^5$ J/kg.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vaporisation needs about 7× more energy than fusion.",
                working: "L_v > L_f",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Boiling",
            commonErrors: ["Assuming both state changes need similar energy."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u2-lat-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the difference between specific heat capacity and specific latent heat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Specific latent heat only applies to gases" },
              { id: "b", text: "They are the same thing" },
              { id: "c", text: "Specific latent heat is measured in J/kg °C" },
              {
                id: "d",
                text: "Specific heat capacity changes temperature; specific latent heat changes state at constant temperature",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "c vs L",
                statement:
                  "$Q = mc\\Delta T$ for temperature change; $Q = mL$ for phase change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "c relates to temperature change; L relates to state change.",
                working:
                  "c\\leftrightarrow\\Delta T,\\ L\\leftrightarrow\\text{phase}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer (b).",
                working: "(b)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** temperature change vs state change",
            commonErrors: ["Confusing the two quantities and their units."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u2-lat-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student heats 0.5 kg of ice at 0 °C to steam at 100 °C. Take $c_{ice} = 2100$, $c_{water} = 4200$ J/kg °C, $L_f = 3.34 \\times 10^5$ J/kg, $L_v = 2.26 \\times 10^6$ J/kg.",
          parts: [
            {
              label: "a",
              prompt: "List the five stages of energy transfer needed.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the energy to melt the ice.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Calculate the energy to heat the water from 0 °C to 100 °C.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Calculate the energy to vaporise the water.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Calculate the total energy required.",
              marks: 2,
            },
            {
              label: "f",
              prompt:
                "Explain why vaporisation is the most energy-demanding stage.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy stages",
                statement: "$Q = mL_f + mc\\Delta T + mL_v$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Melt ice, heat water 0→100, vaporise — three main stages (plus heating ice if below 0 °C).",
                working: "\\text{melt, heat, boil}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "$Q_1 = 0.5 \\times 3.34 \\times 10^5 = 167\\,000$ J.",
                working: "167000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$Q_2 = 0.5 \\times 4200 \\times 100 = 210\\,000$ J.",
                working: "210000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$Q_3 = 0.5 \\times 2.26 \\times 10^6 = 1\\,130\\,000$ J.",
                working: "1.13\\times10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Total = $167000 + 210000 + 1130000$.",
                working: "167000+210000+1130000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "= $1\\,507\\,000$ J ($1.51 \\times 10^6$ J).",
                working: "1.51\\times10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "f",
                reasoning:
                  "$L_v$ is much larger than $L_f$ and the temperature rise term — vaporisation must completely separate molecules and overcome atmospheric pressure.",
                working: "L_v \\gg L_f",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) melt/heat/boil (b) 167 kJ (c) 210 kJ (d) 1.13 MJ (e) 1.51 MJ (f) Lv largest, full separation",
            commonErrors: [
              "Missing a stage; using ice's specific heat for the water stage.",
            ],
            examinerNote:
              "B1 for (a); A1 each for (b),(c),(d); M1 A1 for (e); A2 for (f).",
          },
        },
        {
          id: "mypp5-u2-lat-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1.5 kg block of ice at 0 °C is heated until it becomes steam at 100 °C. Take $c_{water} = 4200$ J/kg °C, $L_f = 3.34 \\times 10^5$ J/kg, $L_v = 2.26 \\times 10^6$ J/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the energy to melt the ice.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Calculate the energy to heat the water from 0 °C to 100 °C.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Calculate the energy to vaporise the water.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Calculate the total energy required.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 501000, unit: "J" },
              { label: "b", answer: 630000, unit: "J" },
              { label: "c", answer: 3390000, unit: "J" },
              { label: "d", answer: 4521000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy stages",
                statement: "$Q = mL_f + mc\\Delta T + mL_v$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$Q_1 = 1.5 \\times 3.34 \\times 10^5 = 501\\,000$ J.",
                working: "501000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$Q_2 = 1.5 \\times 4200 \\times 100 = 630\\,000$ J.",
                working: "630000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$Q_3 = 1.5 \\times 2.26 \\times 10^6 = 3\\,390\\,000$ J.",
                working: "3.39\\times10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Total = $501000 + 630000 + 3390000 = 4\\,521\\,000$ J.",
                working: "4521000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 501 kJ (b) 630 kJ (c) 3.39 MJ (d) 4.52 MJ",
            commonErrors: [
              "Arithmetic slips in large numbers; forgetting one stage.",
            ],
            examinerNote: "A1 for (a),(b),(c); M1 A1 for (d).",
          },
        },
      ],
    },
  ],
};
