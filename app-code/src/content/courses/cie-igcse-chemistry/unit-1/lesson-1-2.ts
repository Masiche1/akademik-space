import type { Lesson } from "../../../types.ts";
import {
  boyleFigure,
  charlesFigure,
  pressureTempFigure,
  xyFigure,
} from "../figures.ts";

export const lesson112: Lesson = {
  id: "ciecy-u1-lesson-1-2",
  code: "1-2",
  title: "Gases and Gas Laws",
  goal: "I CAN apply Boyle's, Charles's and pressure–temperature laws to gases using the particle model.",
  standards: ["0654 1.2"],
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
      id: "ciecy-u1-gas-laws",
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
          figure: boyleFigure({
            pMax: 8,
            vMax: 8,
            caption:
              "P against V at constant T — halving the pressure doubles the volume.",
          }),
          solution: "Boyle's law: P₁V₁ = P₂V₂ → V₂ = (100 × 200)/50 = 400 cm³.",
        },
      },
      questions: [
        {
          id: "ciecy-u1-gas-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State Boyle's law.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P ∝ T at constant V" },
              { id: "b", text: "P ∝ 1/V at constant T" },
              { id: "c", text: "P ∝ V at constant T" },
              { id: "d", text: "V ∝ T at constant P" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** P ∝ 1/V at constant temperature",
            commonErrors: ["Confusing Boyle's with Charles's law."],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q2",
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
          id: "ciecy-u1-gas-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas at 300 cm³ and 120 kPa is compressed to 150 cm³ at constant temperature. Calculate the new pressure.",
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
          id: "ciecy-u1-gas-laws-q4",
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
          id: "ciecy-u1-gas-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State the pressure–temperature law for a gas at constant volume.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P ∝ V" },
              { id: "b", text: "P ∝ 1/V" },
              { id: "c", text: "P ∝ 1/T" },
              { id: "d", text: "P ∝ T" },
            ],
            correctChoiceId: "d",
          },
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
                reasoning: "Recall.",
                working: "P \\propto T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** P ∝ T",
            commonErrors: [
              "Confusing with Boyle's law — this is at constant volume.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert −50 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 223, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Add 273 to the Celsius value.",
                working: "T = -50 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "T = 223 K.",
                working: "-50 + 273 = 223",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "223 K",
            commonErrors: [
              "Dropping the negative sign — −50 + 273 = 223, not 323.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas occupies 400 cm³ at a pressure of 60 kPa. At constant temperature, the gas is allowed to expand to a pressure of 150 kPa. State its new volume.",
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 160, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "P₁V₁ = P₂V₂ at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange and substitute.",
                working:
                  "V_2 = \\frac{P_1V_1}{P_2} = \\frac{60 \\times 400}{150}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V₂ = 160 cm³.",
                working: "24000 \\div 150 = 160",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "160 cm³",
            commonErrors: ["Using 150/60 instead of 60/150 for the ratio."],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which graph of pressure against volume for a gas at constant temperature would be a straight line through the origin?",
          figure: boyleFigure({ pMax: 10, vMax: 10 }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P against T" },
              { id: "b", text: "P against 1/V" },
              { id: "c", text: "P against V" },
              { id: "d", text: "V against T" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Boyle's law graph",
                statement:
                  "P vs 1/V is linear through origin; P vs V is a hyperbola.",
              },
            ],
            steps: [
              {
                reasoning: "P ∝ 1/V → linear in P vs 1/V.",
                working: "P \\propto \\frac{1}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** P against 1/V",
            commonErrors: [
              "Choosing P vs V — that curve is a hyperbola, not a straight line.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain Boyle's law using the particle model of a gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boyle's law explanation",
                statement:
                  "Smaller volume → more frequent wall collisions at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Same number of particles in smaller space.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collide with walls more often → higher pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "At constant temperature the particles have the same kinetic energy; when the volume is reduced they are closer together and collide with the container walls more frequently, so the pressure increases.",
            commonErrors: [
              "Saying particles move faster — temperature is constant so speed is unchanged.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas at constant volume has a pressure of 100 kPa at 300 K. Calculate its pressure at 450 K.",
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 150, unit: "kPa" }],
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
                reasoning: "Rearrange for P₂.",
                working: "P_2 = \\frac{P_1T_2}{T_1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute values.",
                working: "P_2 = \\frac{100 \\times 450}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "P₂ = 150 kPa.",
                working: "150",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "150 kPa",
            commonErrors: [
              "Adding 150 K directly to pressure — pressure is proportional, not additive.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In an experiment to verify Boyle's law, which variable must be kept constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Temperature" },
              { id: "b", text: "Volume" },
              { id: "c", text: "Mass of the container" },
              { id: "d", text: "Pressure" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law conditions",
                statement: "Constant temperature and fixed mass of gas.",
              },
            ],
            steps: [
              {
                reasoning: "Boyle's law is at constant T.",
                working: "\\text{const }T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Temperature",
            commonErrors: [
              "Volume and pressure are the variables being changed and measured.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain, using the particle model, why the pressure of a fixed mass of gas in a sealed container increases when it is heated.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure–temperature law",
                statement:
                  "Higher T → faster particles → more forceful and frequent collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Heating gives particles more kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particles move faster → collide more frequently.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Collisions are also more forceful → pressure rises.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heating increases the kinetic energy of the gas particles so they move faster; they collide with the container walls more often and with greater force, so the pressure increases.",
            commonErrors: [
              "Saying particles 'expand' — the container volume is fixed.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 400 K to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 127, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin conversion",
                statement: "°C = K − 273.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract 273 from kelvin value.",
                working: "\\theta = 400 - 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "θ = 127 °C.",
                working: "400 - 273 = 127",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "127 °C",
            commonErrors: ["Adding 273 instead of subtracting."],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fixed mass of gas is compressed to half its original volume at constant temperature. What happens to its pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It stays the same" },
              { id: "b", text: "It halves" },
              { id: "c", text: "It doubles" },
              { id: "d", text: "It quadruples" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "P ∝ 1/V — halving V doubles P.",
              },
            ],
            steps: [
              {
                reasoning: "Inverse proportion.",
                working: "P \\propto \\frac{1}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** It doubles",
            commonErrors: [
              "Thinking pressure halves with volume — it is inverse.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two ways experimental results could be plotted to show that Boyle's law is obeyed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Boyle's law graphs",
                statement: "P vs 1/V linear; P vs V hyperbolic; PV constant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "P against 1/V gives a straight line through origin.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Or P×V is constant for every measurement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Plot P against 1/V (straight line through the origin), or show that P × V is constant for each measurement.",
            commonErrors: [
              "Plotting P against V and expecting a straight line — it curves.",
            ],
          },
        },
        {
          id: "ciecy-u1-gas-laws-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A fixed mass of gas is sealed in a container connected to a pressure gauge. Explain how the pressure changes in each case: (a) the gas is cooled; (b) the volume of the container is doubled at constant temperature.",
          figure: pressureTempFigure({ pMax: 8, tMax: 500 }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas laws",
                statement: "P ∝ T at const V; P ∝ 1/V at const T.",
              },
            ],
            steps: [
              {
                reasoning: "Cooling reduces particle kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weaker, less frequent collisions → pressure falls.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Doubling volume at constant T halves collision frequency.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pressure halves (Boyle's law).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Cooling lowers particle energy so collisions are weaker/less frequent — pressure decreases. (b) Doubling the volume at constant temperature halves the frequency of wall collisions — pressure halves.",
            commonErrors: [
              "In (b) saying pressure doubles — larger volume means fewer collisions.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u1-charles",
      title: "Charles's law and temperature",
      skill: "Apply Charles's law and convert between °C and kelvin.",
      lesson: {
        sections: [
          {
            heading: "Charles's law",
            figure: charlesFigure({ tMax: 600, vMax: 10 }),
            body: "At constant pressure: **V ∝ T** (absolute temperature). If T doubles, V doubles.\n\nThe law only works in kelvin because volume is proportional to absolute temperature — at 0 K a gas would have zero volume in the ideal model.",
          },
          {
            heading: "Kelvin scale",
            figure: xyFigure({
              view: { x: [-300, 650], y: [-1.5, 8] },
              grid: true,
              curves: [
                {
                  points: [
                    [-273, 0],
                    [0, 0],
                    [300, 3],
                    [600, 6],
                  ],
                  label: "V ∝ T",
                },
              ],
              elements: [
                { t: "label", at: [200, -1.2], text: "temperature / K" },
                { t: "label", at: [-320, 7], text: "volume", offset: [0, 0] },
                {
                  t: "label",
                  at: [-273, 0.5],
                  text: "0 K = −273 °C",
                  offset: [-1.6, 0.4],
                },
              ],
              caption:
                "Volume is proportional to absolute temperature — extrapolating the line meets 0 volume at 0 K.",
            }),
            body: "Absolute zero = −273 °C = 0 K. The kelvin is the same size as the degree Celsius.\n\n**K = °C + 273** and **°C = K − 273**.",
          },
          {
            heading: "Worked pattern",
            figure: charlesFigure({ tMax: 500, vMax: 8 }),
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
          figure: charlesFigure({
            tMax: 450,
            vMax: 8,
            caption: "V against T(K): V₂ = V₁ × T₂/T₁ = 150 × 400/300.",
          }),
          solution: "T₁ = 300 K, T₂ = 400 K. V₂ = 150 × 400/300 = 200 cm³.",
        },
      },
      questions: [
        {
          id: "ciecy-u1-charles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At what temperature does a gas have minimum particle energy (absolute zero)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "−273 °C" },
              { id: "b", text: "0 °C" },
              { id: "c", text: "−100 °C" },
              { id: "d", text: "100 °C" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** −273 °C",
            commonErrors: ["0 °C is the ice point, not absolute zero."],
          },
        },
        {
          id: "ciecy-u1-charles-q2",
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
          id: "ciecy-u1-charles-q3",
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
          id: "ciecy-u1-charles-q4",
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
          id: "ciecy-u1-charles-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At constant pressure, the absolute temperature of a gas is doubled. What happens to its volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It quadruples" },
              { id: "b", text: "It doubles" },
              { id: "c", text: "It halves" },
              { id: "d", text: "It stays the same" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V ∝ T at constant P.",
              },
            ],
            steps: [
              {
                reasoning: "Direct proportion.",
                working: "V \\propto T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It doubles",
            commonErrors: ["Forgetting temperature must be in kelvin."],
          },
        },
        {
          id: "ciecy-u1-charles-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 127 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 400, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Add 273.",
                working: "T = 127 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "T = 400 K.",
                working: "127 + 273 = 400",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "400 K",
            commonErrors: ["Writing 127 K — must convert to absolute scale."],
          },
        },
        {
          id: "ciecy-u1-charles-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas occupies 200 cm³ at 300 K. At constant pressure it is heated to 450 K. State its new volume.",
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 300, unit: "cm³" }],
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
                reasoning: "Apply Charles's law.",
                working:
                  "V_2 = \\frac{V_1T_2}{T_1} = \\frac{200 \\times 450}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V₂ = 300 cm³.",
                working: "200 \\times 1.5 = 300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "300 cm³",
            commonErrors: [
              "Halving the volume — heating increases volume at constant P.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why must kelvin (not °C) be used in Charles's law calculations?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "°C cannot measure gas temperature" },
              { id: "b", text: "°C can be negative, so ratios give nonsense" },
              { id: "c", text: "It makes the arithmetic easier" },
              { id: "d", text: "Kelvin is a larger unit" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Absolute temperature",
                statement:
                  "Gas laws are proportional to absolute temperature; 0 °C is not zero particle energy.",
              },
            ],
            steps: [
              {
                reasoning: "Volume ∝ absolute T; °C is relative.",
                working: "\\text{absolute scale}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** °C can be negative, so ratios give nonsense",
            commonErrors: [
              "Kelvin is the same size as °C — only the zero point differs.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas occupies 120 cm³ at 27 °C. At constant pressure it is heated to 77 °C. State its new volume.",
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 140, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V₁/T₁ = V₂/T₂; convert °C to K first.",
              },
            ],
            steps: [
              {
                reasoning: "T₁ = 300 K, T₂ = 350 K; V₂ = 120 × 350/300.",
                working: "V_2 = \\frac{120 \\times 350}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V₂ = 140 cm³.",
                working: "120 \\times \\frac{7}{6} = 140",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "140 cm³",
            commonErrors: [
              "Using 27 and 77 directly — must convert to kelvin first.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why a gas in a cylinder with a free piston expands when it is heated.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Charles's law explanation",
                statement:
                  "Faster particles exert greater force, pushing the piston out at constant pressure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heating increases particle kinetic energy and speed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Particles push the piston out until pressure balances again — volume increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heating makes gas particles move faster so they collide with the piston more forcefully; the piston moves out, increasing the volume until the pressure returns to its original value.",
            commonErrors: [
              "Saying pressure increases — at constant pressure the volume increases instead.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the value of absolute zero on the kelvin scale?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "−273 K" },
              { id: "b", text: "273 K" },
              { id: "c", text: "0 K" },
              { id: "d", text: "100 K" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Absolute zero",
                statement: "0 K = −273 °C — minimum particle energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "0\\text{ K}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 0 K",
            commonErrors: [
              "Confusing −273 °C with −273 K — kelvin has no negatives in this context.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain Charles's law using the particle model of a gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Charles's law explanation",
                statement:
                  "Higher T → faster particles → greater force on walls → expansion at constant P.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heating increases particle kinetic energy and speed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Particles exert greater force on the container walls.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Container expands until pressure returns to original — V ∝ T.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "When heated, gas particles move faster and collide with the walls more forcefully, which would raise the pressure; the gas expands, increasing the volume until the pressure returns to its original value, so volume is proportional to absolute temperature.",
            commonErrors: [
              "Ignoring that pressure is held constant — expansion is the result.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 200 K to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: -73, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin conversion",
                statement: "°C = K − 273.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract 273.",
                working: "\\theta = 200 - 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "θ = −73 °C.",
                working: "200 - 273 = -73",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "−73 °C",
            commonErrors: [
              "Answering +73 °C — subtraction gives a negative here.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At constant pressure, the absolute temperature of a gas falls to half its original value. What happens to its volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It becomes zero" },
              { id: "b", text: "It halves" },
              { id: "c", text: "It stays the same" },
              { id: "d", text: "It doubles" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement: "V ∝ T — halving T halves V.",
              },
            ],
            steps: [
              {
                reasoning: "Direct proportion.",
                working: "V \\propto T",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It halves",
            commonErrors: ["Choosing zero — halving T does not mean T = 0 K."],
          },
        },
        {
          id: "ciecy-u1-charles-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe how a student could use a graph to check that Charles's law is obeyed.",
          figure: charlesFigure({ tMax: 600, vMax: 12 }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Charles's law graph",
                statement:
                  "V vs T (kelvin) is a straight line through the origin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plot volume against absolute temperature in kelvin.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A straight line through the origin confirms V ∝ T.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Plot volume against temperature in kelvin at constant pressure; if the points form a straight line through the origin, Charles's law is obeyed.",
            commonErrors: [
              "Plotting against °C — the line will not pass through the origin.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas occupies 300 cm³ at 27 °C and constant pressure. It is cooled to 0 °C. (a) Calculate its new volume. (b) Explain the change using the particle model.",
          parts: [
            { label: "a", prompt: "Calculate the new volume.", marks: 2 },
            {
              label: "b",
              prompt: "Explain the change using the particle model.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charles's law",
                statement: "V₁/T₁ = V₂/T₂; T₁ = 300 K, T₂ = 273 K.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Convert temperatures: 300 K and 273 K.",
                working: "T_1 = 300\\text{ K},\\ T_2 = 273\\text{ K}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "V₂ = 300 × 273/300 = 273 cm³.",
                working: "V_2 = \\frac{300 \\times 273}{300} = 273",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Cooling reduces particle kinetic energy and speed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Weaker collisions → gas contracts until pressure balances.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 273 cm³ (b) cooling slows particles → weaker wall collisions → gas contracts at constant pressure",
            commonErrors: [
              "In (a) using 27 and 0 °C directly — must convert to kelvin.",
            ],
          },
        },
        {
          id: "ciecy-u1-charles-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The graph shows the volume of a fixed mass of gas plotted against its absolute temperature at constant pressure. Use the graph to answer the questions.",
          figure: xyFigure({
            view: { x: [-20, 520], y: [-2, 8] },
            curves: [
              {
                points: [
                  [0, 0],
                  [200, 2],
                  [400, 4],
                ],
                label: "V / cm³ vs T / K",
              },
            ],
            elements: [
              { t: "label", at: [250, -1.5], text: "temperature / K" },
              {
                t: "label",
                at: [-30, 7.5],
                text: "volume / cm³",
                offset: [0, 0],
              },
              {
                t: "point",
                at: [400, 4],
                label: "(400 K, 4 cm³)",
                labelOffset: [0.4, 0.5],
              },
            ],
            caption:
              "Volume against absolute temperature for a fixed mass of gas at constant pressure.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Charles's law",
                statement:
                  "At constant pressure, V ∝ T (absolute temperature in kelvin).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Graph is a straight line through the origin → V is directly proportional to T.",
                working: "\\frac{V}{T} = \\text{constant}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "From the point (400 K, 4 cm³), at 500 K the volume is 4 × 500/400 = 5 cm³.",
                working: "V_2 = 4 \\times \\frac{500}{400} = 5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Particles move faster at higher T and push the piston out, so volume increases in proportion.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "V is directly proportional to T; volume at 500 K = 5 cm³.",
            commonErrors: [
              "Reading the graph in °C — the axis is absolute temperature in kelvin.",
              "Assuming the line is curved — a straight line through the origin means direct proportion.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u1-gas-laws-notes",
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
