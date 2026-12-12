import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  gasLawGraph,
  gasPressureFigure,
  graphFigure,
} from "../figures.ts";

export const lessonp92: Lesson = {
  id: "olphys-u9-lesson-9-2",
  code: "9-2",
  title: "Gas Laws and Kinetic Theory",
  goal: "I CAN apply gas laws and explain gas behaviour using kinetic theory.",
  standards: ["5054 9.2"],
  vocabulary: [
    { term: "Pressure", definition: "Force per unit area (Pa = N/m²)." },
    { term: "Boyle's law", definition: "P ∝ 1/V at constant temperature." },
    { term: "Charles's law", definition: "V ∝ T at constant pressure." },
    { term: "Pressure law", definition: "P ∝ T at constant volume." },
    {
      term: "Kinetic theory",
      definition: "Gas particles in random motion, collisions cause pressure.",
    },
    {
      term: "Absolute zero",
      definition: "-273°C (0 K) — particles have minimum energy.",
    },
    {
      term: "Ideal gas",
      definition: "Perfect gas obeying all gas laws exactly.",
    },
    {
      term: "Diffusion",
      definition: "Particles spreading from high to low concentration.",
    },
  ],
  concepts: [
    {
      id: "olphys-u9-gas-laws",
      title: "Gas laws",
      skill: "Apply Boyle's, Charles's and pressure laws to gas problems.",
      lesson: {
        sections: [
          {
            heading: "Boyle's law",
            figure: gasLawGraph({
              law: "boyle",
              caption:
                "Boyle's law at constant $T$: $P_1V_1 = P_2V_2$ — a rectangular hyperbola.",
            }),
            body: "At constant temperature: **P₁V₁ = P₂V₂**\n\n- Compress gas (V↓) → pressure↑\n- Example: syringe, bicycle pump",
          },
          {
            heading: "Charles's law",
            figure: gasLawGraph({
              law: "charles",
              caption:
                "Charles's law at constant $P$: $V \\propto T$ — the line meets zero volume at absolute zero.",
            }),
            body: "At constant pressure: **V₁/T₁ = V₂/T₂**\n\n- Heat gas → expands\n- T in kelvin (K = °C + 273)",
          },
          {
            heading: "Pressure law",
            figure: gasLawGraph({
              law: "pressure",
              caption:
                "Pressure law at constant $V$: $P \\propto T$ — sealed containers build pressure when heated.",
            }),
            body: "At constant volume: **P₁/T₁ = P₂/T₂**\n\n- Heat sealed container → pressure↑\n- Combined with Boyle → P₁V₁/T₁ = P₂V₂/T₂",
          },
        ],
        keyFormulas: [
          { name: "Boyle", statement: "$P_1V_1 = P_2V_2$" },
          {
            name: "Charles",
            statement: "$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$",
          },
          {
            name: "Combined",
            statement: "$\\dfrac{P_1V_1}{T_1} = \\dfrac{P_2V_2}{T_2}$",
          },
        ],
        workedExample: {
          problem:
            "Gas at 200 kPa, 0.5 m³ compressed to 0.2 m³ (constant T). New pressure?",
          figure: graphFigure({
            x: [0, 0.6],
            y: [0, 550],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0.1, 1000],
                  [0.2, 500],
                  [0.5, 200],
                ],
                color: "#dc2626",
                label: "P = 100/V",
              },
            ],
            points: [
              { at: [0.5, 200], label: "start" },
              { at: [0.2, 500], label: "end" },
            ],
            caption: "$P_1V_1 = 200 \\times 0.5 = 100$ kPa·m³ at constant $T$.",
          }),
          solution: "P₂ = P₁V₁/V₂ = 200×0.5/0.2 = 500 kPa.",
        },
      },
      questions: [
        {
          id: "olphys-u9-gas-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Boyle's law state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P ∝ V" },
              { id: "b", text: "P ∝ 1/V at constant T" },
              { id: "c", text: "P ∝ T" },
              { id: "d", text: "V ∝ T" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Boyle", statement: "P∝1/V constant T." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P \\propto \\frac{1}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** P ∝ 1/V at constant T",
            commonErrors: ["Direct not inverse relationship."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 27°C to kelvin.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "27 + 273 = 300 K.",
                working: "27 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "300 K",
            commonErrors: ["Using °C in gas laws."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Gas at 100 kPa occupies 2 m³. Compressed to 1 m³ at same T. Find new pressure.",
          figure: graphFigure({
            x: [0, 2.4],
            y: [0, 260],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0.5, 400],
                  [1, 200],
                  [2, 100],
                ],
                color: "#dc2626",
                label: "P = 200/V",
              },
            ],
            points: [
              { at: [2, 100], label: "start" },
              { at: [1, 200], label: "end" },
            ],
            caption: "$P_1V_1 = 100 \\times 2 = 200$ kPa·m³.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Boyle", statement: "P₁V₁ = P₂V₂." },
            ],
            steps: [
              { reasoning: "P₂ = 100 × 2/1.", marks: 1, markCode: "M" },
              { reasoning: "= 200 kPa.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
              { reasoning: "Unit kPa.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "200 kPa",
            commonErrors: ["Halving instead of doubling."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Apply gas laws to a compression problem.",
          parts: [
            { label: "a", prompt: "State Boyle's law.", marks: 2 },
            { label: "b", prompt: "State Charles's law.", marks: 3 },
            { label: "c", prompt: "Calculate combined change.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas laws",
                statement: "Boyle P∝1/V; Charles V∝T; combined PV/T const.",
              },
            ],
            steps: [
              { part: "a", reasoning: "P₁V₁=P₂V₂.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Constant T.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "V₁/T₁=V₂/T₂.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Constant P.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Use combined formula.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Convert to kelvin.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct answer.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Units.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "(a) P₁V₁=P₂V₂ (b) V₁/T₁=V₂/T₂ (c) calc",
            commonErrors: ["Using °C not K."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Boyle's law states that at constant temperature...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "V is proportional to T" },
              { id: "b", text: "P is proportional to V" },
              { id: "c", text: "P is proportional to 1/V" },
              { id: "d", text: "P is proportional to T" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle",
                statement: "P1V1 = P2V2 at constant T.",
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
            finalAnswer: "**(c)** P is proportional to 1/V",
            commonErrors: ["Direct instead of inverse proportion."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Charles's law states that at constant pressure...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P is proportional to T" },
              { id: "b", text: "P is proportional to V" },
              { id: "c", text: "V is proportional to 1/T" },
              { id: "d", text: "V is proportional to T" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles",
                statement: "V1/T1 = V2/T2 at constant P, T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "V \\propto T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** V is proportional to T",
            commonErrors: ["Forgetting temperature must be in kelvin."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas is heated in a rigid sealed container. Which gas law applies?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Charles's law" },
              { id: "b", text: "Boyle's law" },
              { id: "c", text: "Pressure law" },
              { id: "d", text: "Combined gas law" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P proportional to T at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P \\propto T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Pressure law",
            commonErrors: ["Boyle needs constant T; Charles needs constant P."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A gas at constant temperature has its volume halved. What happens to its pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It doubles" },
              { id: "b", text: "It quadruples" },
              { id: "c", text: "It halves" },
              { id: "d", text: "It stays the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle",
                statement:
                  "P proportional to 1/V — half volume doubles pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P_2 = \\frac{P_1 V_1}{V_2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It doubles",
            commonErrors: ["Thinking pressure halves with volume."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why must temperature be in kelvin when using the gas laws?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Gas laws involve absolute temperature; Celsius has an arbitrary zero",
              },
              { id: "b", text: "It makes the numbers bigger" },
              { id: "c", text: "Kelvin is the SI unit" },
              { id: "d", text: "Kelvin is required only for pressure" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Absolute temperature",
                statement: "Gas laws extrapolate to absolute zero (0 K).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "K = {}^\\circ\\text{C} + 273",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Gas laws involve absolute temperature; Celsius has an arbitrary zero",
            commonErrors: [
              "Kelvin is needed because gas laws reference absolute zero.",
            ],
          },
        },
        {
          id: "olphys-u9-gas-laws-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas at 120 kPa occupies 2.5 m³. It is compressed to 1.0 m³ at constant temperature. Calculate the new pressure.",
          figure: graphFigure({
            x: [0, 3],
            y: [0, 360],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0.83, 360],
                  [1, 300],
                  [2.5, 120],
                ],
                color: "#dc2626",
                label: "P = 300/V",
              },
            ],
            points: [
              { at: [2.5, 120], label: "start" },
              { at: [1, 300], label: "end" },
            ],
            caption: "$P_1V_1 = 120 \\times 2.5 = 300$ kPa·m³.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 300, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Boyle", statement: "P1V1 = P2V2." },
            ],
            steps: [
              {
                reasoning: "Apply Boyle: P2 = P1V1/V2.",
                working: "P_2 = \\frac{120 \\times 2.5}{1.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "300 kPa",
            commonErrors: ["Dividing by the wrong volume."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas occupies 2.0 m³ at 300 K and constant pressure. It is heated to 600 K. Calculate the new volume.",
          figure: graphFigure({
            x: [0, 700],
            y: [0, 5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [300, 2],
                  [600, 4],
                ],
                color: "#2563eb",
                label: "V = T/150",
              },
            ],
            points: [
              { at: [300, 2], label: "start" },
              { at: [600, 4], label: "end" },
            ],
            caption:
              "$V \\propto T$ at constant pressure: $V = 2.0 \\times T/300$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 4.0, unit: "m³" }],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Charles", statement: "V1/T1 = V2/T2." },
            ],
            steps: [
              {
                reasoning: "Apply Charles: V2 = V1T2/T1.",
                working: "V_2 = \\frac{2.0 \\times 600}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 4.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.0 m³",
            commonErrors: ["Using Celsius instead of kelvin."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A gas in a rigid container has pressure 200 kPa at 400 K. It is cooled to 300 K. Calculate the new pressure.",
          figure: graphFigure({
            x: [0, 450],
            y: [0, 260],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [300, 150],
                  [400, 200],
                ],
                color: "#dc2626",
                label: "P = T/2",
              },
            ],
            points: [
              { at: [400, 200], label: "start" },
              { at: [300, 150], label: "end" },
            ],
            caption: "$P \\propto T$ at constant volume: $P = T/2$ kPa.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 150, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P1/T1 = P2/T2.",
              },
            ],
            steps: [
              {
                reasoning: "Apply pressure law: P2 = P1T2/T1.",
                working: "P_2 = \\frac{200 \\times 300}{400}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 150",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "150 kPa",
            commonErrors: ["Inverting the temperature ratio."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A gas has P₁ = 150 kPa, V₁ = 0.8 m³, T₁ = 300 K. It changes to V₂ = 0.4 m³, T₂ = 450 K. Calculate P₂.",
          figure: acctTable(
            ["State", "P (kPa)", "V (m³)", "T (K)"],
            [
              ["1", "150", "0.8", "300"],
              ["2", "?", "0.4", "450"],
            ],
            {
              title: "Combined gas law data",
              caption:
                "$\\dfrac{P_1V_1}{T_1} = \\dfrac{P_2V_2}{T_2}$ — solve for $P_2$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 450, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "P1V1/T1 = P2V2/T2.",
              },
            ],
            steps: [
              {
                reasoning: "Apply combined law.",
                working:
                  "P_2 = \\frac{P_1V_1T_2}{V_2T_1} = \\frac{150 \\times 0.8 \\times 450}{0.4 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 450",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "450 kPa",
            commonErrors: ["Using °C instead of K for temperatures."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Boyle's law and the condition under which it applies.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle",
                statement: "P1V1 = P2V2 at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "P is inversely proportional to V (P1V1 = P2V2).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Condition: temperature must remain constant.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "P₁V₁ = P₂V₂ — pressure is inversely proportional to volume at constant temperature.",
            commonErrors: ["Omitting the constant-temperature condition."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why Charles's law predicts zero volume at 0 K.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Charles extrapolation",
                statement: "V → 0 as T → 0 K.",
              },
            ],
            steps: [
              {
                reasoning: "Charles's law: V proportional to T (in kelvin).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "As T approaches 0 K, V approaches zero by extrapolation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "0 K is absolute zero — particles would have minimum energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This supports the existence of absolute zero.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Charles's law gives V proportional to absolute temperature, so extrapolating to 0 K predicts zero volume — evidence for absolute zero.",
            commonErrors: ["Using Celsius in the extrapolation argument."],
          },
        },
        {
          id: "olphys-u9-gas-laws-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A gas has P₁ = 80 kPa, V₁ = 3.0 m³, T₁ = 300 K. Find P₂ when V₂ = 1.5 m³ and T₂ = 600 K.",
          parts: [
            { label: "a", prompt: "State the gas law you will use.", marks: 2 },
            { label: "b", prompt: "Rearrange the formula for P₂.", marks: 2 },
            { label: "c", prompt: "Calculate P₂ and state units.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "P1V1/T1 = P2V2/T2, T in kelvin.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply combined gas law P1V1/T1 = P2V2/T2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Temperatures must be in kelvin.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Rearrange for P2.",
                working: "P_2 = \\frac{P_1V_1T_2}{V_2T_1}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct rearrangement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute values.",
                working:
                  "P_2 = \\frac{80 \\times 3.0 \\times 600}{1.5 \\times 300}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "= 320",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "State units.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Answer with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "P₂ = 320 kPa",
            commonErrors: [
              "Forgetting kelvin conversion or wrong rearrangement.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u9-kinetic-theory",
      title: "Kinetic theory of gases",
      skill: "Explain gas behaviour using particle theory.",
      lesson: {
        sections: [
          {
            heading: "Particle model",
            figure: gasPressureFigure({
              caption:
                "Gas particles move randomly at high speed and collide elastically with the walls — the source of pressure.",
            }),
            body: "Gas particles: tiny, far apart, random motion, collide elastically.\n\n- Temperature = average kinetic energy\n- Pressure = force of collisions on walls\n- More particles/faster → higher pressure",
          },
          {
            heading: "Explaining gas laws",
            figure: acctTable(
              ["Law", "Particle explanation"],
              [
                [
                  "Boyle (P∝1/V, const T)",
                  "Compress → same particles in less space → more collisions per unit area → higher P",
                ],
                [
                  "Charles (V∝T, const P)",
                  "Heat → faster particles → each collision exerts more force → gas expands to keep P constant",
                ],
                [
                  "Pressure law (P∝T, const V)",
                  "Heat sealed gas → faster particles → harder, more frequent collisions → higher P",
                ],
              ],
              {
                title: "Kinetic theory explains the gas laws",
                caption:
                  "Every gas law follows from random particle motion and elastic wall collisions.",
              },
            ),
            body: "- Boyle: compress → more collisions per area → higher P\n- Charles: heat → faster → more force per collision → expands\n- Pressure law: heat sealed → faster collisions → higher P",
          },
          {
            heading: "Absolute zero",
            figure: graphFigure({
              x: [-273, 300],
              y: [0, 200],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [-273, 0],
                    [0, 90],
                    [273, 180],
                  ],
                  color: "#dc2626",
                  label: "P ∝ T",
                },
              ],
              points: [{ at: [-273, 0], label: "0 K" }],
              caption:
                "Extrapolating $P \\propto T$ to zero pressure gives absolute zero: $-273$°C.",
            }),
            body: "-273°C (0 K): particles have minimum possible kinetic energy.\n\nExtrapolation of Charles's law — V→0 at 0 K.",
          },
        ],
        keyFormulas: [
          { name: "Kelvin", statement: "$T(K) = T(^\\circ C) + 273$" },
        ],
        workedExample: {
          problem:
            "Why does pressure increase when gas is heated at constant volume?",
          figure: graphFigure({
            x: [0, 600],
            y: [0, 200],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [300, 100],
                  [600, 200],
                ],
                color: "#dc2626",
                label: "P ∝ T (const V)",
              },
            ],
            points: [{ at: [600, 200], label: "hotter → higher P" }],
            caption:
              "Faster particles at higher $T$ hit walls harder and more often — $P \\propto T$.",
          }),
          solution:
            "Particles move faster → collide harder/more often with walls → higher pressure.",
        },
      },
      questions: [
        {
          id: "olphys-u9-kinetic-theory-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What causes gas pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity" },
              { id: "b", text: "Particle collisions with walls" },
              { id: "c", text: "Weight of gas" },
              { id: "d", text: "Static charge" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "Collisions cause pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{collisions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Particle collisions with walls",
            commonErrors: ["Not particle motion."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is absolute zero in Celsius?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Absolute zero",
                statement: "-273°C.",
              },
            ],
            steps: [
              { reasoning: "-273°C.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-273°C (0 K) — minimum possible temperature.",
            commonErrors: ["-273.15 vs -273 acceptable."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gas pressure increases when heated at constant volume.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic",
                statement: "Faster particles → more collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Heat → faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More frequent/harder collisions.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Higher pressure.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Heating increases particle speed — more frequent and harder collisions with container walls produce higher pressure.",
            commonErrors: ["Not mentioning collision rate."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain gas behaviour using kinetic theory.",
          parts: [
            { label: "a", prompt: "Particle model.", marks: 3 },
            { label: "b", prompt: "Explain pressure.", marks: 3 },
            { label: "c", prompt: "Explain one gas law.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic",
                statement: "Random motion; collisions; explains laws.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Tiny far apart random.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Elastic collisions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Collisions with walls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Force per area.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any law explained.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Particle reasoning.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) random motion (b) collisions→pressure (c) law explanation",
            commonErrors: ["In (b) saying weight causes pressure."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gas particles are best described as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "large molecules vibrating slowly" },
              { id: "b", text: "large, closely packed and still" },
              {
                id: "c",
                text: "tiny, far apart and moving randomly at high speed",
              },
              { id: "d", text: "stationary points in a lattice" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Kinetic model",
                statement:
                  "Gas particles: tiny, far apart, fast random motion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{tiny, far apart, fast}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** tiny, far apart and moving randomly at high speed",
            commonErrors: ["Confusing gas with solid particle arrangement."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The temperature of a gas is a measure of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the total number of particles" },
              { id: "b", text: "the pressure of the gas" },
              { id: "c", text: "the average kinetic energy of the particles" },
              { id: "d", text: "the volume of the gas" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature",
                statement: "Temperature measures average kinetic energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T \\propto \\overline{KE}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** the average kinetic energy of the particles",
            commonErrors: ["Temperature is not total energy."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Collisions between gas particles and the container walls are assumed to be...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "perfectly inelastic" },
              { id: "b", text: "elastic" },
              { id: "c", text: "non-existent" },
              { id: "d", text: "slow and sticky" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Kinetic theory",
                statement: "Gas collisions are elastic — no energy lost.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{elastic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** elastic",
            commonErrors: ["Inelastic collisions would lose energy."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Heating a gas at constant volume raises its pressure because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "particles expand and push walls apart" },
              { id: "b", text: "the container shrinks" },
              {
                id: "c",
                text: "particles move faster, colliding more frequently and forcefully",
              },
              { id: "d", text: "more particles are created" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Faster particles → more frequent, harder wall collisions → higher P.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{faster} \\to \\text{more collisions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** particles move faster, colliding more frequently and forcefully",
            commonErrors: ["Particles do not expand."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At absolute zero, gas particles have...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "minimum possible kinetic energy" },
              { id: "b", text: "infinite speed" },
              { id: "c", text: "zero kinetic energy" },
              { id: "d", text: "maximum kinetic energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Absolute zero",
                statement: "Minimum possible kinetic energy at 0 K.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "0\\ \\text{K}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** minimum possible kinetic energy",
            commonErrors: [
              "Absolute zero is minimum, not zero KE for real gases.",
            ],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas has pressure 60 kPa at 250 K. At constant volume it is heated to 500 K. Calculate the new pressure.",
          figure: graphFigure({
            x: [0, 550],
            y: [0, 150],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [250, 60],
                  [500, 120],
                ],
                color: "#dc2626",
                label: "P = 0.24T",
              },
            ],
            points: [
              { at: [250, 60], label: "start" },
              { at: [500, 120], label: "end" },
            ],
            caption: "$P \\propto T$ at constant volume.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 120, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P proportional to T at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "P proportional to T at constant V.",
                working: "\\frac{P_2}{60} = \\frac{500}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "P_2 = 120",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "120 kPa",
            commonErrors: ["Using Celsius temperatures."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Gas at 27 °C and constant volume has pressure 90 kPa. Calculate the pressure at 327 °C.",
          figure: acctTable(
            ["Stage", "°C", "K"],
            [
              ["start", "27", "300"],
              ["end", "327", "600"],
            ],
            {
              title: "Convert to kelvin first",
              caption:
                "$P \\propto T$ — the Kelvin temperatures double, so pressure doubles.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 180, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P proportional to T, T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Convert to kelvin: 300 K and 600 K.",
                working: "T_1 = 300,\\ T_2 = 600",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply P proportional to T.",
                working: "P_2 = \\frac{90 \\times 600}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 180",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "180 kPa",
            commonErrors: ["Using °C directly gives the wrong ratio."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas cylinder has pressure 50 kPa at 300 K. At constant volume it cools to 150 K. Find the new pressure.",
          figure: graphFigure({
            x: [0, 350],
            y: [0, 70],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [150, 25],
                  [300, 50],
                ],
                color: "#dc2626",
                label: "P = T/6",
              },
            ],
            points: [
              { at: [300, 50], label: "start" },
              { at: [150, 25], label: "end" },
            ],
            caption: "$P \\propto T$ at constant volume — halving T halves P.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 25, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P proportional to T at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "P2 = P1T2/T1.",
                working: "P_2 = \\frac{50 \\times 150}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25 kPa",
            commonErrors: ["Halving instead of quartering."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is 0 K in degrees Celsius?",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: -273, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Absolute zero",
                statement: "0 K = -273 °C.",
              },
            ],
            steps: [
              {
                reasoning: "°C = K - 273.",
                working: "0 - 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= -273",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-273 °C",
            commonErrors: ["Sign error."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what is meant by elastic collisions between gas particles.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Kinetic theory",
                statement: "Elastic = no KE lost in collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Collisions are assumed to lose no kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Total kinetic energy is conserved in each collision.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This keeps the gas temperature steady without energy loss.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Elastic collisions are collisions in which no kinetic energy is lost, so the total kinetic energy of the gas particles is conserved.",
            commonErrors: [
              "Saying collisions are 'perfect' without energy meaning.",
            ],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the pressure is the same on all walls of a gas container.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Random isotropic motion → equal pressure on all walls.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Particles move randomly in all directions with equal probability.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each wall receives the same number of collisions on average.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Same collision rate and force → same pressure on every wall.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude pressure is uniform.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas particles move randomly in all directions, so every wall experiences the same average collision rate and force, giving equal pressure everywhere.",
            commonErrors: ["Not linking random motion to equal collisions."],
          },
        },
        {
          id: "olphys-u9-kinetic-theory-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Explain gas behaviour using the kinetic theory of gases.",
          parts: [
            {
              label: "a",
              prompt: "Describe the particle model of a gas.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the origin of gas pressure.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the temperature-pressure relationship.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement: "Random motion explains pressure and temperature.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Particles are tiny, far apart and in constant random motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "They collide elastically with walls and each other.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Pressure comes from the force of wall collisions per unit area.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "More/faster particles → more collisions → higher pressure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Temperature measures average kinetic energy of particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Heating → faster particles → higher pressure at constant volume.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) tiny, far apart, random elastic collisions (b) wall collisions → force per area = pressure (c) T = average KE; heating raises P",
            commonErrors: [
              "In (c) not connecting temperature to particle speed.",
            ],
          },
        },
        {
          id: "cieolp-u9-kinetic-theory-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas in a rigid container has pressure 240 kPa at 320 K. (a) Calculate the pressure at 480 K. (b) Calculate the temperature, in degrees Celsius, at which the pressure falls to 120 kPa.",
          figure: graphFigure({
            x: [0, 550],
            y: [0, 420],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [160, 120],
                  [320, 240],
                  [480, 360],
                ],
                color: "#dc2626",
                label: "P = 0.75T",
              },
            ],
            points: [
              { at: [320, 240], label: "start" },
              { at: [480, 360], label: "(a)" },
              { at: [160, 120], label: "(b)" },
            ],
            caption: "$P \\propto T$ at constant volume: $P = 0.75T$ kPa.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "pressure at 480 K", answer: 360, unit: "kPa" },
              { label: "temperature at 120 kPa", answer: -113, unit: "°C" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P ∝ T at constant volume.",
              },
              { kind: "formula", name: "Kelvin", statement: "°C = K − 273." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "P₂ = 240 × 480/320 = 360 kPa.",
                working: "P_2 = 240 \\times \\frac{480}{320}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "120/240 = T₂/320 → T₂ = 160 K → °C = 160 − 273 = −113°C.",
                working:
                  "T_2 = \\frac{120}{240} \\times 320 = 160 \\text{ K};\\ \\text{°C} = -113",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "360 kPa; −113 °C",
            commonErrors: [
              "Using Celsius instead of kelvin.",
              "Forgetting to convert the kelvin answer back to °C in part (b).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u9-gas-notes",
      title: "Gas laws and kinetic theory — revision notes",
      summary: "Boyle/Charles/pressure laws, kinetic theory, absolute zero.",
      sections: [
        {
          heading: "Key facts",
          body: "Boyle: P∝1/V const T. Charles: V∝T const P. Pressure: P∝T const V. K=°C+273. Pressure=collisions.",
        },
        {
          heading: "Exam technique",
          body: "- Always convert to kelvin.\n- Kinetic theory explains laws.\n- Absolute zero=-273°C.",
        },
      ],
    },
  ],
};
