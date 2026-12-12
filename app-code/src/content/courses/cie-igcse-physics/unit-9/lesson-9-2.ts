import type { Lesson } from "../../../types.ts";
import {
  diffusionFigure,
  gasLawGraph,
  gasPressureFigure,
  graphFigure,
} from "../figures.ts";

export const lessonp92: Lesson = {
  id: "ciep-u9-lesson-9-2",
  code: "9-2",
  title: "Gas Laws and Kinetic Theory",
  goal: "I CAN apply gas laws and explain gas behaviour using kinetic theory.",
  standards: ["0655 9.2"],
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
      id: "ciep-u9-gas-laws",
      title: "Gas laws",
      skill: "Apply Boyle's, Charles's and pressure laws to gas problems.",
      lesson: {
        sections: [
          {
            heading: "Boyle's law",
            figure: gasLawGraph({
              law: "boyle",
              caption:
                "At constant temperature, $P \\propto \\frac{1}{V}$ — compressing the gas moves along the curve to higher pressure.",
            }),
            body: "At constant temperature: **P₁V₁ = P₂V₂**\n\n- Compress gas (V↓) → pressure↑\n- Example: syringe, bicycle pump",
          },
          {
            heading: "Charles's law",
            figure: gasLawGraph({
              law: "charles",
              caption:
                "At constant pressure, $V \\propto T$ — heating the gas makes it expand along a straight line through the origin.",
            }),
            body: "At constant pressure: **V₁/T₁ = V₂/T₂**\n\n- Heat gas → expands\n- T in kelvin (K = °C + 273)",
          },
          {
            heading: "Pressure law",
            figure: gasLawGraph({
              law: "pressure",
              caption:
                "At constant volume, $P \\propto T$ — heating a sealed container raises the pressure.",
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
          figure: gasLawGraph({
            law: "boyle",
            caption:
              "Compressing from 0.5 m³ to 0.2 m³ at constant temperature raises the pressure along the $P \\propto 1/V$ curve.",
          }),
          solution: "P₂ = P₁V₁/V₂ = 200×0.5/0.2 = 500 kPa.",
        },
      },
      questions: [
        {
          id: "ciep-u9-gas-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Boyle's law state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P ∝ 1/V at constant T" },
              { id: "b", text: "V ∝ T" },
              { id: "c", text: "P ∝ T" },
              { id: "d", text: "P ∝ V" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** P ∝ 1/V at constant T",
            commonErrors: ["Direct not inverse relationship."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q2",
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
          id: "ciep-u9-gas-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Gas at 100 kPa occupies 2 m³. Compressed to 1 m³ at same T. Find new pressure.",
          figure: gasLawGraph({
            law: "boyle",
            caption:
              "Halving the volume at constant temperature doubles the pressure.",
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
          id: "ciep-u9-gas-laws-q4",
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
          id: "ciep-u9-gas-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Charles's law states that at constant pressure...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P \\propto \\frac{1}{V}$" },
              { id: "b", text: "$P \\propto V$" },
              { id: "c", text: "$V \\propto \\frac{1}{T}$" },
              { id: "d", text: "$V \\propto T$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "$V \\propto T$ at constant P.",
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
            finalAnswer: "**(d)** $V \\propto T$",
            commonErrors: ["Confusing with Boyle's law."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 47 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 320, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$K = \\text{°C} + 273$",
              },
            ],
            steps: [
              {
                reasoning: "47 + 273.",
                working: "47 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 320 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "320 K",
            commonErrors: ["Using °C directly in gas laws."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the pressure law for a fixed mass of gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$ at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "P ∝ T at constant volume.",
                working: "\\frac{P_1}{T_1} = \\frac{P_2}{T_2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "T in kelvin.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Pressure is proportional to absolute temperature at constant volume: $P_1/T_1 = P_2/T_2$.",
            commonErrors: ["Omitting constant volume condition."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A sealed gas syringe is heated. What happens to the pressure?",
          figure: gasLawGraph({
            law: "pressure",
            caption:
              "The volume is fixed, so heating raises the pressure along the $P \\propto T$ line.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It increases" },
              { id: "b", text: "It decreases" },
              { id: "c", text: "It becomes zero" },
              { id: "d", text: "It stays the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "$P \\propto T$ at constant V.",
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
            finalAnswer: "**(a)** It increases",
            commonErrors: ["Volume constant → pressure rises with T."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "A gas at 80 kPa occupies 4.0 m³. It is compressed to 2.0 m³ at constant temperature. Find the new pressure.",
          figure: gasLawGraph({
            law: "boyle",
            caption: "At constant temperature, $P_1V_1 = P_2V_2$.",
          }),
          response: { type: "open" },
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
                reasoning: "$P_2 = \\frac{80 \\times 4.0}{2.0}$.",
                working: "P_2 = \\frac{80 \\times 4.0}{2.0}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 160.", marks: 1, markCode: "M" },
              { reasoning: "160 kPa.", marks: 1, markCode: "A" },
              { reasoning: "Unit kPa.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "160 kPa",
            commonErrors: ["Halving pressure instead of doubling."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why temperatures must be converted to kelvin before using the gas laws.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Absolute temperature",
                statement:
                  "Gas laws are proportional — need absolute zero reference.",
              },
            ],
            steps: [
              {
                reasoning: "Gas laws use ratios of T.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "°C has arbitrary zero (ice point).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Kelvin starts at absolute zero.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude conversion required.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas laws relate quantities by ratios/proportions, which only work with an absolute temperature scale; kelvin starts at absolute zero (−273 °C), so °C values must be converted by adding 273.",
            commonErrors: ["Saying 'because it's easier'."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For Boyle's law to apply, which variable must be kept constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Temperature" },
              { id: "b", text: "Mass of gas" },
              { id: "c", text: "Volume" },
              { id: "d", text: "Pressure" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$P \\propto \\frac{1}{V}$ at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{constant T}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Temperature",
            commonErrors: [
              "Mass of gas must also be fixed but the stated condition is constant T.",
            ],
          },
        },
        {
          id: "ciep-u9-gas-laws-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas at constant pressure has volume 0.60 m³ at 200 K. It expands to 0.90 m³. Find the final temperature.",
          figure: gasLawGraph({
            law: "charles",
            caption:
              "At constant pressure, $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ with temperatures in kelvin.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 300, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement:
                  "$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ at constant P.",
              },
            ],
            steps: [
              {
                reasoning: "$T_2 = T_1 \\times \\frac{V_2}{V_1}$.",
                working: "T_2 = 200 \\times \\frac{0.90}{0.60}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 300.", marks: 1, markCode: "M" },
              { reasoning: "Unit K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "300 K",
            commonErrors: ["Using inverse ratio gives 133 K."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "The equation $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ is used when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Temperature is constant" },
              { id: "b", text: "All of P, V and T may change" },
              { id: "c", text: "Only pressure changes" },
              { id: "d", text: "Only volume changes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\frac{P_1V_1}{T_1}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** All of P, V and T may change",
            commonErrors: [
              "Thinking it needs constant temperature — that's Boyle's law.",
            ],
          },
        },
        {
          id: "ciep-u9-gas-laws-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas is at $P_1 = 100\\ \\text{kPa}$, $V_1 = 0.50\\ \\text{m}^3$, $T_1 = 300\\ \\text{K}$. It changes to $P_2 = 150\\ \\text{kPa}$, $V_2 = 0.40\\ \\text{m}^3$. Find $T_2$.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 360, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Combined gas law",
                statement: "$T_2 = \\frac{P_2V_2T_1}{P_1V_1}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$T_2 = \\frac{150 \\times 0.40 \\times 300}{100 \\times 0.50}$.",
                working:
                  "T_2 = \\frac{150 \\times 0.40 \\times 300}{100 \\times 0.50}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 360.", marks: 1, markCode: "M" },
              { reasoning: "Unit K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "360 K",
            commonErrors: ["Forgetting to multiply by T₁."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "At constant temperature, if the volume of a gas is reduced to one third, the pressure becomes...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Three times" },
              { id: "b", text: "One third" },
              { id: "c", text: "Nine times" },
              { id: "d", text: "Unchanged" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$P \\propto \\frac{1}{V}$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P \\times 3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Three times",
            commonErrors: ["Confusing inverse relationship."],
          },
        },
        {
          id: "ciep-u9-gas-laws-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "State and apply the gas laws.",
          parts: [
            {
              label: "a",
              prompt: "State Boyle's law and its condition.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State Charles's law and the pressure law.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Write the combined gas law equation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas laws",
                statement:
                  "Boyle P∝1/V; Charles V∝T; pressure P∝T; combined PV/T const.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$P_1V_1 = P_2V_2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Constant temperature.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Fixed mass.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "$V_1/T_1 = V_2/T_2$ const P.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$P_1/T_1 = P_2/T_2$ const V.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Kelvin used.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "All quantities change.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) P₁V₁=P₂V₂ const T (b) V∝T const P; P∝T const V (c) PV/T constant",
            commonErrors: ["In (b) swapping the two laws."],
          },
        },
      ],
    },
    {
      id: "ciep-u9-kinetic-theory",
      title: "Kinetic theory of gases",
      skill: "Explain gas behaviour using particle theory.",
      lesson: {
        sections: [
          {
            heading: "Particle model",
            figure: gasPressureFigure({
              caption:
                "Gas particles are tiny, far apart and move randomly, colliding elastically with the walls and each other.",
            }),
            body: "Gas particles: tiny, far apart, random motion, collide elastically.\n\n- Temperature = average kinetic energy\n- Pressure = force of collisions on walls\n- More particles/faster → higher pressure",
          },
          {
            heading: "Explaining gas laws",
            figure: gasPressureFigure({
              caption:
                "Every gas law can be explained by how particle speed and collision frequency change.",
            }),
            body: "- Boyle: compress → more collisions per area → higher P\n- Charles: heat → faster → more force per collision → expands\n- Pressure law: heat sealed → faster collisions → higher P",
          },
          {
            heading: "Absolute zero",
            figure: gasLawGraph({
              law: "charles",
              caption:
                "Extrapolating the $V$–$T$ line back shows volume reaching zero at absolute zero, $0$ K ($-273$ °C).",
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
          figure: gasLawGraph({
            law: "pressure",
            caption:
              "At constant volume, faster particles collide more forcefully with the walls, raising the pressure.",
          }),
          solution:
            "Particles move faster → collide harder/more often with walls → higher pressure.",
        },
      },
      questions: [
        {
          id: "ciep-u9-kinetic-theory-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What causes gas pressure?",
          figure: gasPressureFigure({
            caption:
              "Pressure comes from the force of particle collisions on the container walls.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Static charge" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "Particle collisions with walls" },
              { id: "d", text: "Weight of gas" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Particle collisions with walls",
            commonErrors: ["Not particle motion."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q2",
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
          id: "ciep-u9-kinetic-theory-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gas pressure increases when heated at constant volume.",
          figure: gasLawGraph({
            law: "pressure",
            caption:
              "At constant volume, pressure rises in proportion to absolute temperature.",
          }),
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
          id: "ciep-u9-kinetic-theory-q4",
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
          id: "ciep-u9-kinetic-theory-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to kinetic theory, temperature of a gas measures...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Average kinetic energy of particles" },
              { id: "b", text: "Potential energy of particles" },
              { id: "c", text: "Number of particles" },
              { id: "d", text: "Total kinetic energy of all particles" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement: "T = average KE of particles.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{average KE}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Average kinetic energy of particles",
            commonErrors: [
              "Confusing with total KE — total depends on particle number too.",
            ],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 200 K to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: -73, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$\\text{°C} = K - 273$",
              },
            ],
            steps: [
              {
                reasoning: "200 − 273.",
                working: "200 - 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= −73 °C.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "−73 °C",
            commonErrors: ["Adding 273 instead of subtracting."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the kinetic energy of gas particles at absolute zero?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Absolute zero",
                statement: "0 K / −273 °C — minimum possible KE.",
              },
            ],
            steps: [
              { reasoning: "Minimum possible value.", marks: 1, markCode: "M" },
              {
                reasoning: "Particles still have some KE.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "At absolute zero (0 K / −273 °C) gas particles have their minimum possible kinetic energy.",
            commonErrors: [
              "Saying KE is exactly zero — it is the minimum possible.",
            ],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the kinetic theory, collisions between gas particles and the walls are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Inelastic — energy is lost" },
              { id: "b", text: "Slow and sticky" },
              { id: "c", text: "Elastic — kinetic energy is conserved" },
              { id: "d", text: "Non-existent" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement: "Collisions are elastic.",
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
            finalAnswer: "**(c)** Elastic — kinetic energy is conserved",
            commonErrors: ["Thinking collisions lose energy."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert −50 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 223, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$K = \\text{°C} + 273$",
              },
            ],
            steps: [
              {
                reasoning: "−50 + 273.",
                working: "-50 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 223 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "223 K",
            commonErrors: ["Sign error giving −323 K."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain Charles's law ($V \\propto T$ at constant pressure) using kinetic theory.",
          figure: gasLawGraph({
            law: "charles",
            caption:
              "Faster particles at higher temperature push the piston out further — volume grows in proportion to temperature.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Charles's law",
                statement:
                  "Heating → faster particles → greater force per collision → expansion.",
              },
            ],
            steps: [
              {
                reasoning: "Higher T → higher average KE.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Particles move faster.", marks: 1, markCode: "M" },
              {
                reasoning: "More forceful wall collisions → piston moves out.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Volume increases ∝ T.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Heating gives particles more kinetic energy so they move faster and collide more forcefully with the walls; at constant external pressure the gas expands, so volume is proportional to absolute temperature.",
            commonErrors: ["Not mentioning constant pressure condition."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The pressure of a gas increases when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Temperature falls" },
              {
                id: "b",
                text: "Particles move faster or there are more of them",
              },
              { id: "c", text: "The container gets bigger" },
              { id: "d", text: "Particles move more slowly" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement:
                  "More/faster particles → more collisions → higher P.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{faster/more}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Particles move faster or there are more of them",
            commonErrors: ["Bigger container decreases pressure."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas at constant volume is heated from 20 °C to 120 °C. The initial pressure is 100 kPa. Find the ratio $P_2/P_1$.",
          figure: gasLawGraph({
            law: "pressure",
            caption:
              "At constant volume, $P \\propto T$ — the ratio $P_2/P_1$ equals the ratio of kelvin temperatures.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Ratio", answer: 1.34, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "$\\frac{P_2}{P_1} = \\frac{T_2}{T_1}$ with T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Convert: 293 K and 393 K.",
                working: "T_1 = 293,\\ T_2 = 393",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{393}{293} = 1.34$.",
                working: "\\frac{393}{293} = 1.34",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Ratio dimensionless.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1.34",
            commonErrors: ["Using °C ratio 120/20 = 6 — must use kelvin."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to kinetic theory, gas particles...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Are stationary" },
              { id: "b", text: "Attract each other strongly" },
              { id: "c", text: "Move in ordered rows" },
              { id: "d", text: "Are far apart and move randomly" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement: "Particles far apart, random motion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{random}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Are far apart and move randomly",
            commonErrors: ["Ordering — gas motion is random."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 500 K to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 227, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$\\text{°C} = K - 273$",
              },
            ],
            steps: [
              {
                reasoning: "500 − 273.",
                working: "500 - 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 227 °C.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "227 °C",
            commonErrors: ["Adding 273 instead of subtracting."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Diffusion occurs because gas particles...",
          figure: diffusionFigure({
            caption:
              "Random motion carries particles from regions of high concentration to low concentration.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Move randomly from regions of high to low concentration",
              },
              { id: "b", text: "Are pulled by gravity" },
              { id: "c", text: "Are attracted to each other" },
              { id: "d", text: "Stop moving at equilibrium" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion",
                statement: "Net movement high → low concentration.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{high to low}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Move randomly from regions of high to low concentration",
            commonErrors: ["Describing it as attraction — it's random motion."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain gas behaviour using kinetic theory.",
          parts: [
            {
              label: "a",
              prompt: "Describe the particle model of a gas.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how particle collisions produce pressure.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the meaning of absolute zero.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Random motion; elastic collisions; absolute zero = min KE.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Tiny, far apart, fast random motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Collide elastically with walls/each other.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Collisions exert force on walls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Force per unit area = pressure.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "0 K / −273 °C.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Minimum possible KE.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) random motion (b) collisions→pressure (c) min KE at 0 K",
            commonErrors: ["In (c) saying particles stop completely."],
          },
        },
        {
          id: "ciep-u9-kinetic-theory-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the pressure of a fixed mass of gas against absolute temperature at constant volume. (a) State the relationship between pressure and temperature shown. (b) Use the graph to find the pressure at 500 K.",
          figure: graphFigure({
            x: [0, 550],
            y: [0, 220],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [200, 80],
                  [300, 120],
                  [400, 160],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [200, 80], label: "80 kPa at 200 K" },
              { at: [400, 160], label: "160 kPa at 400 K" },
            ],
            caption:
              "Pressure against absolute temperature for a fixed mass of gas at constant volume.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Pressure at 500 K", answer: 200, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "At constant volume $P \\propto T$ with $T$ in kelvin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The points lie on a straight line through the origin, so pressure is proportional to absolute temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "From the graph, $P/T$ is constant: $80/200 = 160/400 = 0.4$ kPa/K.",
                working: "\\frac{P}{T} = 0.4\\ \\text{kPa/K}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At 500 K: $P = 0.4 \\times 500$.",
                working: "P = 0.4 \\times 500 = 200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the pressure in kilopascals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $P \\propto T$ (b) 200 kPa",
            commonErrors: [
              "Reading only up to 400 K and stopping instead of extrapolating.",
              "Using a °C temperature in the ratio.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u9-gas-notes",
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
