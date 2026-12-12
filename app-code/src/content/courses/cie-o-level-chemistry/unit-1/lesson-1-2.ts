import type { Lesson } from "../../../types.ts";
import {
  boyleFigure,
  charlesFigure,
  pressureTempFigure,
  xyFigure,
  particleFigure,
} from "../figures.ts";

export const lesson112: Lesson = {
  id: "olchem-u1-lesson-1-2",
  code: "1-2",
  title: "Gases and Gas Laws",
  goal: "I CAN apply Boyle's, Charles's and pressure–temperature laws to gases using the particle model.",
  standards: ["5070 1.2"],
  vocabulary: [
    {
      term: "Boyle's law",
      definition:
        "At constant temperature, pressure × volume = constant (P ∝ 1/V).",
    },
    {
      term: "Charles's law",
      definition:
        "At constant pressure, volume/T = constant (V ∝ T in kelvin).",
    },
    {
      term: "Pressure law",
      definition:
        "At constant volume, pressure/T = constant (P ∝ T in kelvin).",
    },
    {
      term: "Absolute zero",
      definition:
        "−273 °C / 0 K — temperature at which gas particles have minimum kinetic energy.",
    },
    { term: "Kelvin", definition: "SI temperature scale: K = °C + 273." },
    {
      term: "Kinetic theory",
      definition:
        "Gas pressure results from particle collisions with container walls.",
    },
    {
      term: "Manometer",
      definition: "Device measuring gas pressure using a liquid column.",
    },
    {
      term: "Syringe experiment",
      definition:
        "Standard practical for testing gas laws by varying volume/pressure.",
    },
  ],
  concepts: [
    {
      id: "olchem-u1-gas-laws",
      title: "Boyle's and Charles's laws",
      skill:
        "State and apply Boyle's and Charles's laws with the particle model.",
      lesson: {
        sections: [
          {
            heading: "Boyle's law",
            figure: boyleFigure(),
            body: "At constant temperature: **P₁V₁ = P₂V₂** — pressure is inversely proportional to volume. Halve the volume → double the pressure.\n\nParticle explanation: same number of particles in half the space collide with walls twice as often → twice the pressure.",
          },
          {
            heading: "Charles's law",
            figure: charlesFigure(),
            body: "At constant pressure: **V₁/T₁ = V₂/T₂** with temperature in **kelvin**. Heat a gas → particles move faster → volume increases to keep pressure constant.\n\nConvert first: K = °C + 273. Never use °C in Charles's law.",
          },
          {
            heading: "Pressure–temperature law",
            figure: pressureTempFigure(),
            body: "At constant volume: **P₁/T₁ = P₂/T₂** — heating a gas in a fixed container raises pressure because particles collide more forcefully and frequently.",
          },
        ],
        keyFormulas: [
          {
            name: "Boyle's law",
            statement: "$P_1V_1 = P_2V_2$ (constant $T$)",
          },
          {
            name: "Charles's law",
            statement:
              "$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$ (constant $P$, $T$ in K)",
          },
          { name: "Kelvin", statement: "$K = \\text{°C} + 273$" },
        ],
        workedExample: {
          problem:
            "A gas occupies 200 cm³ at 100 kPa. What is its volume at 50 kPa (constant temperature)?",
          figure: xyFigure({
            view: { x: [-20, 460], y: [-20, 440] },
            curves: [
              {
                points: [
                  [50, 400],
                  [100, 200],
                  [200, 100],
                  [400, 50],
                ],
                smooth: true,
                label: "P × V = 20000",
              },
            ],
            elements: [
              { t: "label", at: [200, -60], text: "volume / cm³" },
              { t: "label", at: [-70, 220], text: "pressure / kPa" },
            ],
            caption:
              "Boyle's law curve (P × V = 20000): halving the pressure doubles the volume.",
          }),
          solution: "Boyle's law: P₁V₁ = P₂V₂ → V₂ = (100 × 200)/50 = 400 cm³.",
        },
      },
      questions: [
        {
          id: "olchem-u1-gas-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State Boyle's law.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P ∝ 1/V at constant T" },
              { id: "b", text: "P ∝ V at constant T" },
              { id: "c", text: "V ∝ T at constant P" },
              { id: "d", text: "P ∝ T at constant V" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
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
            finalAnswer: "**(a)** P ∝ 1/V at constant temperature",
            commonErrors: ["Confusing Boyle's with Charles's law."],
          },
        },
        {
          id: "olchem-u1-gas-laws-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 27 °C to kelvin.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Apply conversion.",
                working: "27 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "300 K",
            commonErrors: ["Writing 27 K or forgetting +273."],
          },
        },
        {
          id: "olchem-u1-gas-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas at 300 cm³ and 120 kPa is compressed to 150 cm³ at constant temperature. Calculate the new pressure.",
          figure: boyleFigure({
            pMax: 300,
            vMax: 400,
            caption:
              "Boyle's law: P × V = constant at fixed temperature — compressing the gas raises its pressure.",
          }),
          response: { type: "open" },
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
                reasoning: "Rearrange for P₂.",
                working: "P_2 = \\frac{P_1V_1}{V_2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute values.",
                working: "P_2 = \\frac{120 \\times 300}{150}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate.",
                working: "P_2 = 240",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "State with unit.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "240 kPa",
            commonErrors: [
              "Halving pressure instead of doubling — volume halved so pressure doubles.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe an experiment to verify Boyle's law and explain the result using the particle model.",
          parts: [
            {
              label: "a",
              prompt: "Describe the apparatus and method.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "State what is measured and how results are checked.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain Boyle's law using particles.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement:
                  "P₁V₁ = P₂V₂; smaller volume → more frequent wall collisions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gas in syringe/sealed container with pressure sensor or manometer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Vary volume slowly.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Record P at each V.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Keep temperature constant (slow changes/thermostat).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Plot P vs 1/V — straight line through origin, or check P×V constant.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Repeat for reliability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Same particles in smaller space.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Collide with walls more often.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Higher pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) syringe+manometer, vary V, record P (b) P vs 1/V linear / PV constant (c) less space→more collisions→higher P",
            commonErrors: ["In (a) not stating constant temperature."],
          },
        },
        {
          id: "olchem-u1-gas-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which equation represents Boyle's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P₁V₁ = P₂V₂" },
              { id: "b", text: "V₁P₁ = V₂T₂" },
              { id: "c", text: "P₁/T₁ = P₂/T₂" },
              { id: "d", text: "V₁/T₁ = V₂/T₂" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "P₁V₁ = P₂V₂ at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P_1V_1 = P_2V_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** P₁V₁ = P₂V₂",
            commonErrors: ["Confusing with Charles's law (V/T)."],
          },
        },
        {
          id: "olchem-u1-gas-laws-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Boyle's law requires which variable to be kept constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pressure" },
              { id: "b", text: "Amount of gas" },
              { id: "c", text: "Volume" },
              { id: "d", text: "Temperature" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "Applies at constant temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Recall condition.",
                working: "\\text{constant } T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Temperature",
            commonErrors: [
              "Thinking pressure is constant — pressure changes in Boyle's law.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Convert 47 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 320, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Add 273.",
                working: "47 + 273 = 320",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "320 K",
            commonErrors: ["Writing 47 K or subtracting 273."],
          },
        },
        {
          id: "olchem-u1-gas-laws-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas occupies 500 cm³ at 100 kPa. At constant temperature it is compressed to 200 cm³. Calculate the new pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 250, unit: "kPa" }],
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
                reasoning: "P₂ = P₁V₁/V₂ = (100 × 500)/200 = 250.",
                working: "P_2 = \\frac{100 \\times 500}{200} = 250",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "250 kPa",
            commonErrors: [
              "Halving pressure instead of multiplying — volume is less than half, so pressure more than doubles.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas at 60 kPa occupies 80 cm³. At constant temperature its volume increases to 160 cm³. Calculate the new pressure.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 30, unit: "kPa" }],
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
                reasoning: "P₂ = (60 × 80)/160 = 30.",
                working: "P_2 = \\frac{60 \\times 80}{160} = 30",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "30 kPa",
            commonErrors: [
              "Doubling the pressure — volume doubled so pressure halves.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Boyle's law is explained by the particle model because compressing a gas:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Destroys some of the particles" },
              {
                id: "b",
                text: "Forces particles closer together so they collide with walls more often",
              },
              { id: "c", text: "Makes the particles smaller" },
              { id: "d", text: "Stops the particles moving" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boyle's law explanation",
                statement:
                  "Less space → more frequent wall collisions → higher pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall particle explanation.",
                working: "\\text{more collisions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Forces particles closer together so they collide with walls more often",
            commonErrors: [
              "Saying particles are compressed — only the space between them changes.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A gas in a rigid container has a pressure of 120 kPa at 300 K. The temperature rises to 450 K. Calculate the new pressure.",
          figure: pressureTempFigure({
            pMax: 200,
            tMax: 500,
            caption:
              "Pressure–temperature law: at constant volume P/T is constant, so P rises in proportion to absolute temperature.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 180, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure–temperature law",
                statement: "P₁/T₁ = P₂/T₂ at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "P₂ = P₁T₂/T₁ = (120 × 450)/300 = 180.",
                working: "P_2 = \\frac{120 \\times 450}{300} = 180",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "180 kPa",
            commonErrors: ["Using °C or forgetting the volume is constant."],
          },
        },
        {
          id: "olchem-u1-gas-laws-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain Boyle's law using the particle model.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boyle's law",
                statement:
                  "Same particles in smaller volume → more frequent wall collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Same number of particles in smaller space.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They collide with the walls more frequently.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Greater force on walls per unit time → higher pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "At constant temperature the same number of gas particles occupies a smaller volume, so they collide with the container walls more often, producing a higher pressure.",
            commonErrors: [
              "Saying particles move faster — temperature is constant, so speed is unchanged.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas occupies 240 cm³ at 27 °C. At constant pressure it is heated to 227 °C. Calculate its new volume.",
          figure: charlesFigure({
            vMax: 16,
            tMax: 550,
            caption:
              "Charles's law: V/T is constant at constant pressure — heating the gas makes it expand.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 400, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V₁/T₁ = V₂/T₂ with T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "T₁ = 300 K, T₂ = 500 K; V₂ = 240 × 500/300 = 400.",
                working: "V_2 = \\frac{240 \\times 500}{300} = 400",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "400 cm³",
            commonErrors: ["Using °C directly — must convert to kelvin first."],
          },
        },
        {
          id: "olchem-u1-gas-laws-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Charles's law must use kelvin rather than °C because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Kelvin is a larger unit" },
              {
                id: "b",
                text: "Volume is proportional to absolute temperature, and 0 °C is not zero particle energy",
              },
              { id: "c", text: "Kelvin gives negative values" },
              { id: "d", text: "°C cannot be measured" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Absolute temperature",
                statement: "Gas laws need absolute (kelvin) temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Recall reason.",
                working: "\\text{absolute } T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Volume is proportional to absolute temperature, and 0 °C is not zero particle energy",
            commonErrors: [
              "Saying 'because °C has negative numbers' only — the key is the zero point.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe an experiment to verify the pressure–temperature relationship for a fixed mass of gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure–temperature law",
                statement: "P ∝ T at constant V (T in kelvin).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Seal a fixed mass of gas in a rigid container with a pressure sensor/manometer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Heat the container gradually and record pressure at intervals.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert temperatures to kelvin.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check P/T is constant, or plot P vs T giving a straight line through the origin.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fix a mass of gas in a rigid container connected to a pressure gauge; heat gradually recording pressure and temperature (in kelvin); P/T stays constant / P vs T is linear through the origin.",
            commonErrors: [
              "Not stating the volume is fixed — heating an expandable gas would not show the law.",
            ],
          },
        },
        {
          id: "olchem-u1-gas-laws-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A gas is trapped in a syringe.",
          figure: particleFigure({
            container: { x: 40, y: 50, w: 260, h: 120 },
            particles: [
              { x: 80, y: 90 },
              { x: 120, y: 75 },
              { x: 160, y: 95 },
              { x: 200, y: 80 },
              { x: 240, y: 100 },
              { x: 100, y: 130 },
              { x: 140, y: 135 },
              { x: 180, y: 120 },
              { x: 220, y: 140 },
              { x: 70, y: 150 },
              { x: 260, y: 80 },
              { x: 60, y: 110 },
            ],
            caption:
              "Gas particles in a syringe — far apart and in rapid random motion.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Describe the arrangement and movement of the gas particles.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The syringe is heated while the plunger is fixed. Explain what happens to the pressure.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The plunger is then released. Explain what happens to the volume and why.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas laws combined",
                statement:
                  "Heating raises pressure at constant V; releasing plunger lets gas expand at constant P.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Particles far apart, random arrangement.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Move fast in all directions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Temperature rises → particles gain kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They collide with walls more forcefully and frequently.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Volume fixed → pressure increases (P ∝ T).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Higher pressure pushes plunger out.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Volume increases until pressure equals atmospheric.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Particles spread farther apart.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude expansion at constant pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) far apart, fast random (b) faster→more forceful collisions→P rises (c) expands until P balances atmosphere",
            commonErrors: [
              "In (c) saying particles are created — the gas expands into more space.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u1-charles",
      title: "Charles's law and temperature",
      skill: "Apply Charles's law and convert between °C and kelvin.",
      lesson: {
        sections: [
          {
            heading: "Charles's law",
            figure: charlesFigure({
              caption:
                "Charles's law: V is directly proportional to absolute temperature — the line extrapolates to zero volume at 0 K (−273 °C).",
            }),
            body: "At constant pressure: **V ∝ T** (absolute temperature). If T doubles, V doubles.\n\nThe law only works in kelvin because volume is proportional to absolute temperature — at 0 K a gas would have zero volume in the ideal model.",
          },
          {
            heading: "Kelvin scale",
            figure: xyFigure({
              view: { x: [-300, 150], y: [-20, 420] },
              grid: false,
              curves: [
                {
                  points: [
                    [-273, 0],
                    [0, 273],
                    [100, 373],
                  ],
                  label: "K = °C + 273",
                },
              ],
              elements: [
                { t: "label", at: [0, -60], text: "temperature / °C" },
                { t: "label", at: [-330, 200], text: "temperature / K" },
              ],
              caption:
                "Kelvin is the same size as °C but shifted: 0 K = −273 °C, so K = °C + 273.",
            }),
            body: "Absolute zero = −273 °C = 0 K. The kelvin is the same size as the degree Celsius.\n\n**K = °C + 273** and **°C = K − 273**.",
          },
          {
            heading: "Worked pattern",
            figure: xyFigure({
              view: { x: [200, 500], y: [-10, 160] },
              curves: [
                {
                  points: [
                    [250, 83],
                    [300, 100],
                    [350, 117],
                    [400, 133],
                    [450, 150],
                  ],
                  label: "V/T = 0.333 cm³ K⁻¹",
                },
              ],
              elements: [
                { t: "label", at: [350, -30], text: "T / K" },
                { t: "label", at: [170, 75], text: "V / cm³" },
              ],
              caption:
                "Example: V/T constant — 300 K gives 100 cm³, 400 K gives 133 cm³.",
            }),
            body: "Gas at 27 °C (300 K), 100 cm³, heated to 127 °C (400 K):\nV₂ = V₁ × T₂/T₁ = 100 × 400/300 = 133 cm³.",
          },
        ],
        keyFormulas: [
          {
            name: "Charles's law",
            statement: "$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$",
          },
          { name: "Kelvin conversion", statement: "$K = \\text{°C} + 273$" },
        ],
        workedExample: {
          problem:
            "A gas at 27 °C occupies 150 cm³. Find its volume at 127 °C (constant pressure).",
          figure: xyFigure({
            view: { x: [250, 450], y: [100, 250] },
            curves: [
              {
                points: [
                  [300, 150],
                  [400, 200],
                ],
                label: "V/T = 0.5 cm³ K⁻¹",
              },
            ],
            elements: [
              { t: "label", at: [350, 90], text: "T / K" },
              { t: "label", at: [215, 175], text: "V / cm³" },
            ],
            caption:
              "Charles's law: V/T = 150/300 = 0.5 cm³ K⁻¹, so V₂ = 0.5 × 400 = 200 cm³.",
          }),
          solution: "T₁ = 300 K, T₂ = 400 K. V₂ = 150 × 400/300 = 200 cm³.",
        },
      },
      questions: [
        {
          id: "olchem-u1-charles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At what temperature does a gas have minimum particle energy (absolute zero)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "−100 °C" },
              { id: "b", text: "−273 °C" },
              { id: "c", text: "100 °C" },
              { id: "d", text: "0 °C" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Absolute zero",
                statement: "−273 °C / 0 K.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "-273^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** −273 °C",
            commonErrors: ["0 °C is the ice point, not absolute zero."],
          },
        },
        {
          id: "olchem-u1-charles-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Charles's law.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V ∝ T at constant P (T in kelvin).",
              },
            ],
            steps: [
              { reasoning: "State the law.", marks: 1, markCode: "M" },
              { reasoning: "Mention kelvin.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "At constant pressure, volume is proportional to absolute temperature (V ∝ T); temperature must be in kelvin.",
            commonErrors: ["Omitting that T must be in kelvin."],
          },
        },
        {
          id: "olchem-u1-charles-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas occupies 250 cm³ at 27 °C. Calculate its volume at 127 °C at constant pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V₁/T₁ = V₂/T₂ with T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Convert temperatures.",
                working: "T_1=300\\text{ K},\\ T_2=400\\text{ K}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply Charles's law.",
                working: "V_2 = \\frac{V_1T_2}{T_1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate.",
                working: "V_2 = \\frac{250 \\times 400}{300} = 333",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "State with unit.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "333 cm³ (accept 333.3 cm³)",
            commonErrors: ["Using °C directly — 27/127 gives nonsense."],
          },
        },
        {
          id: "olchem-u1-charles-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain why gas laws must be expressed in kelvin and describe the pressure–temperature relationship.",
          parts: [
            {
              label: "a",
              prompt: "Explain why °C cannot be used in Charles's law.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "State the pressure–temperature law.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain it with the particle model.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Absolute temperature",
                statement:
                  "Gas laws proportional to absolute (kelvin) temperature.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Volume proportional to absolute T.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "°C is relative scale — 0 °C ≠ zero particle energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "At 0 K particles have minimum energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Using °C gives wrong proportionality.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "P ∝ T at constant V.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Higher T → faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More forceful + frequent collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Pressure increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) °C is relative; laws need absolute T (b) P∝T at const V (c) faster→more forceful collisions→higher P",
            commonErrors: [
              "In (a) saying '°C has negatives' only — the real reason is zero point.",
            ],
          },
        },
        {
          id: "olchem-u1-charles-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State Charles's law.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P × V is constant at constant temperature" },
              { id: "b", text: "V/T is constant at constant pressure" },
              { id: "c", text: "P/T is constant at constant volume" },
              { id: "d", text: "V × T is constant at constant pressure" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V ∝ T at constant P, T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\frac{V}{T} = \\text{constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** V/T is constant at constant pressure",
            commonErrors: ["Confusing with Boyle's law (P×V constant)."],
          },
        },
        {
          id: "olchem-u1-charles-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which temperature scale must be used in Charles's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Kelvin" },
              { id: "b", text: "Degrees Celsius" },
              { id: "c", text: "Fahrenheit" },
              { id: "d", text: "Any scale" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "Requires absolute (kelvin) temperature.",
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
            commonErrors: ["Using °C directly gives wrong results."],
          },
        },
        {
          id: "olchem-u1-charles-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Convert −10 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 263, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Add 273.",
                working: "-10 + 273 = 263",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "263 K",
            commonErrors: ["Dropping the minus sign or subtracting 273."],
          },
        },
        {
          id: "olchem-u1-charles-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas occupies 240 cm³ at 27 °C. At constant pressure it is heated to 227 °C. Calculate the new volume.",
          figure: charlesFigure({
            vMax: 16,
            tMax: 550,
            caption:
              "Charles's law: V/T constant at constant pressure — the gas expands on heating.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 400, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V₁/T₁ = V₂/T₂, T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "T₁ = 300 K, T₂ = 500 K; V₂ = 240 × 500/300 = 400.",
                working: "V_2 = \\frac{240 \\times 500}{300} = 400",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "400 cm³",
            commonErrors: ["Using °C values directly."],
          },
        },
        {
          id: "olchem-u1-charles-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A gas occupies 200 cm³ at 27 °C (300 K). At constant pressure its volume increases to 300 cm³. Calculate the final temperature in kelvin.",
          figure: charlesFigure({
            vMax: 14,
            tMax: 550,
            caption:
              "Charles's law: doubling V/T ratio means the gas must be heated further to reach 300 cm³.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 450, unit: "K" }],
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
                reasoning: "T₂ = T₁V₂/V₁ = 300 × 300/200 = 450.",
                working: "T_2 = \\frac{300 \\times 300}{200} = 450",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "450 K",
            commonErrors: ["Rearranging incorrectly — T₂ = V₂T₁/V₁."],
          },
        },
        {
          id: "olchem-u1-charles-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A graph of volume against absolute temperature for a gas at constant pressure is:",
          figure: charlesFigure({
            caption:
              "Charles's law graph: volume is directly proportional to absolute temperature — a straight line through the origin.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A horizontal line" },
              { id: "b", text: "A curve flattening off" },
              { id: "c", text: "A vertical line" },
              { id: "d", text: "A straight line through the origin" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V ∝ T → linear through origin.",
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
            finalAnswer: "**(d)** A straight line through the origin",
            commonErrors: ["A curve would imply V ∝ T² or similar."],
          },
        },
        {
          id: "olchem-u1-charles-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A gas occupies 100 cm³ at 0 °C. At constant pressure it is heated to 273 °C. Calculate the new volume.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 200, unit: "cm³" }],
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
                reasoning: "T₁ = 273 K, T₂ = 546 K; V₂ = 100 × 546/273 = 200.",
                working: "V_2 = \\frac{100 \\times 546}{273} = 200",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "200 cm³",
            commonErrors: [
              "Doubling °C (0→273) is not doubling kelvin (273→546 is).",
            ],
          },
        },
        {
          id: "olchem-u1-charles-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Charles's law, including the temperature scale required.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V ∝ T at constant P; T in kelvin.",
              },
            ],
            steps: [
              {
                reasoning: "State the proportionality.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mention constant pressure and kelvin.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "At constant pressure, the volume of a fixed mass of gas is proportional to its absolute temperature (V ∝ T); temperature must be in kelvin.",
            commonErrors: ["Omitting the kelvin requirement."],
          },
        },
        {
          id: "olchem-u1-charles-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does using °C give incorrect results in Charles's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Because °C is only for liquids" },
              {
                id: "b",
                text: "Because volume is proportional to absolute temperature and 0 °C does not mean zero particle energy",
              },
              { id: "c", text: "Because °C cannot be converted" },
              { id: "d", text: "Because °C values are always larger" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Absolute temperature",
                statement: "Charles's law needs absolute T; 0 °C = 273 K.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{0 °C} = 273\\text{ K}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Because volume is proportional to absolute temperature and 0 °C does not mean zero particle energy",
            commonErrors: ["Thinking the issue is just negative values."],
          },
        },
        {
          id: "olchem-u1-charles-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain, using the particle model, why a gas expands when heated at constant pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Charles's law explanation",
                statement:
                  "Hotter particles move faster → push walls out → volume increases at constant P.",
              },
            ],
            steps: [
              {
                reasoning: "Heating gives particles more kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particles collide with walls more forcefully.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gas expands so pressure stays constant → larger volume.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heating makes gas particles move faster and collide with the walls more forcefully; the gas expands until the pressure returns to its original value, so volume increases.",
            commonErrors: [
              "Saying pressure increases — at constant pressure the gas expands instead.",
            ],
          },
        },
        {
          id: "olchem-u1-charles-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the pressure–temperature relationship for a gas held at constant volume.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure–temperature law",
                statement: "P ∝ T at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "State law: P/T constant at constant volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heating → particles gain kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Collisions with walls become more frequent and forceful.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pressure increases proportionally with absolute temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "At constant volume, pressure is proportional to absolute temperature: heating makes particles collide with the walls more forcefully and frequently, raising the pressure.",
            commonErrors: [
              "Saying volume increases — the container is rigid, so pressure rises instead.",
            ],
          },
        },
        {
          id: "olchem-u1-charles-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe an experiment to verify Charles's law.",
          parts: [
            {
              label: "a",
              prompt: "Describe the apparatus and method.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "State what is measured and how results are checked.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain Charles's law using the particle model.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V ∝ T at constant P; hotter particles expand gas.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gas trapped in syringe/tube connected to volume scale.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Allow gas to expand against constant (atmospheric) pressure.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Heat gently and record volume at temperatures.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Convert temperatures to kelvin.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Plot V vs T (kelvin) — straight line through origin, or check V/T constant.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Repeat for reliability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Higher T → faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "They push walls out harder.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Gas expands to keep pressure constant.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) gas in expandable tube at const P, heat+record V (b) V vs T linear through origin (c) faster→expand→const P",
            commonErrors: ["In (a) not stating pressure is kept constant."],
          },
        },
        {
          id: "olchem-u1-charles-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows how the volume of a fixed mass of gas varies with absolute temperature at constant pressure. Read the graph to answer the questions.",
          figure: xyFigure({
            view: { x: [200, 520], y: [-10, 190] },
            curves: [
              {
                points: [
                  [250, 60],
                  [300, 72],
                  [350, 84],
                  [400, 96],
                  [450, 108],
                  [500, 120],
                ],
                smooth: true,
                label: "V / T = 0.24 cm³ K⁻¹",
              },
            ],
            elements: [
              { t: "label", at: [360, -35], text: "T / K" },
              { t: "label", at: [165, 90], text: "V / cm³" },
            ],
            caption:
              "V–T graph for a fixed mass of gas at constant pressure: straight line through the origin, V/T = 0.24 cm³ K⁻¹.",
          }),
          parts: [
            {
              label: "a",
              prompt: "State the volume of the gas at 300 K.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Calculate the volume of the gas at 500 K, showing your working.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the graph must be plotted against kelvin, not °C.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V/T constant at constant P; T must be absolute.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Read V at T = 300 K from the graph: 72 cm³.",
                working: "V(300\\text{ K}) = 72\\text{ cm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use V/T = 0.24 cm³ K⁻¹.",
                working: "V_2 = 0.24 \\times 500",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "V₂ = 120 cm³.",
                working: "V_2 = 120\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "0 °C is not zero particle energy — only kelvin gives absolute temperature for the proportionality.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 72 cm³ (b) V = 0.24 × 500 = 120 cm³ (c) volume is proportional to absolute temperature; 0 °C ≠ zero energy",
            commonErrors: [
              "In (b) reading the graph imprecisely — the gradient V/T = 0.24 cm³ K⁻¹ is exact.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u1-gas-laws-notes",
      title: "Gases and gas laws — revision notes",
      summary:
        "Boyle's, Charles's and pressure–temperature laws; kelvin conversions.",
      sections: [
        {
          heading: "Key facts",
          body: "Boyle: P₁V₁=P₂V₂ (const T). Charles: V₁/T₁=V₂/T₂ (const P, T in K). Pressure law: P₁/T₁=P₂/T₂ (const V). K = °C + 273. Absolute zero = −273 °C.",
        },
        {
          heading: "Exam technique",
          body: "- Always convert to kelvin before Charles's law.\n- Boyle's law problems: check temperature is stated constant.\n- Explain with particles: less space → more collisions; more heat → faster particles.",
        },
      ],
    },
  ],
};
