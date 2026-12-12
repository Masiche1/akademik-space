import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  calorimeterFigure,
  compareTables,
  processFigure,
  xyFigure,
} from "../figures.ts";

const HESS_CYCLE = xyFigure({
  view: { x: [-0.5, 10.5], y: [-1.2, 8.5] },
  curves: [
    {
      points: [
        [0.6, 1.6],
        [2.2, 1.8],
        [3.6, 6.4],
        [4.8, 7.2],
        [6.2, 5.8],
        [8.0, 5.1],
        [9.4, 5.0],
      ],
      smooth: true,
      label: "direct route",
    },
    {
      points: [
        [0.6, 1.6],
        [2.4, 1.8],
        [3.4, 5.4],
        [4.0, 6.0],
        [6.0, 6.0],
        [6.8, 5.6],
        [8.4, 5.1],
        [9.4, 5.0],
      ],
      smooth: true,
      dashed: true,
      label: "via intermediate steps",
    },
  ],
  elements: [
    { t: "segment", from: [0.3, 1.6], to: [1.8, 1.6], dashed: true },
    { t: "segment", from: [8.6, 5.0], to: [9.9, 5.0], dashed: true },
    { t: "label", at: [1.0, 1.6], text: "Reactants", offset: [0, -0.5] },
    { t: "label", at: [9.2, 5.0], text: "Products", offset: [0, -0.5] },
    {
      t: "label",
      at: [4.8, 7.2],
      text: "activated complex",
      offset: [0, 0.4],
    },
    { t: "label", at: [5.0, 6.6], text: "ΔH₁ + ΔH₂", offset: [0, 0.4] },
    { t: "label", at: [7.2, 6.0], text: "ΔH", offset: [0, 0.4] },
    { t: "label", at: [-0.3, 7.6], text: "energy", offset: [0, 0] },
    {
      t: "label",
      at: [9.8, -0.8],
      text: "reaction progress",
      offset: [0, -0.4],
    },
  ],
  caption:
    "Hess's law cycle: the direct enthalpy change equals the sum of the step enthalpies — the route does not matter.",
});

const HESS_DHF_TABLE = acctTable(
  ["Species", "ΔHf / kJ mol⁻¹"],
  [
    ["C(s)", "0"],
    ["H₂(g)", "0"],
    ["O₂(g)", "0"],
    ["CO₂(g)", "−394"],
    ["H₂O(l)", "−286"],
  ],
  {
    title: "Standard enthalpies of formation",
    caption: "Elements in their standard states have ΔHf = 0.",
  },
);

export const lesson152: Lesson = {
  id: "olchem-u5-lesson-5-2",
  code: "5-2",
  title: "Calorimetry and Enthalpy Changes",
  goal: "I CAN measure and calculate enthalpy changes using calorimetry.",
  standards: ["5070 5.2"],
  vocabulary: [
    {
      term: "Enthalpy change (ΔH)",
      definition: "Heat energy change at constant pressure.",
    },
    {
      term: "Exothermic",
      definition: "ΔH negative — releases heat to surroundings.",
    },
    {
      term: "Endothermic",
      definition: "ΔH positive — absorbs heat from surroundings.",
    },
    {
      term: "Calorimetry",
      definition: "Measuring heat changes using temperature rise/fall.",
    },
    {
      term: "Specific heat capacity",
      definition: "Energy to raise 1 kg by 1°C — water = 4200 J/kg°C.",
    },
    {
      term: "Heat loss",
      definition:
        "Energy escaping to surroundings — makes measured ΔH smaller.",
    },
    {
      term: "ΔHc",
      definition: "Enthalpy of combustion — per mole of fuel burned.",
    },
    {
      term: "ΔHn",
      definition: "Enthalpy of neutralisation — per mole of water formed.",
    },
  ],
  concepts: [
    {
      id: "olchem-u5-calorimetry",
      title: "Calorimetry experiments",
      skill: "Calculate enthalpy changes from temperature measurements.",
      lesson: {
        sections: [
          {
            heading: "The method",
            body: "Measure temperature change of known mass of water: **q = mcΔT**.\n- Exothermic: temperature rises → ΔH negative\n- Endothermic: temperature falls → ΔH positive",
            figure: calorimeterFigure({
              caption:
                "Calorimetry: react in an insulated vessel, record the temperature rise of a known mass of water, then q = mcΔT.",
            }),
          },
          {
            heading: "Enthalpy of neutralisation",
            body: "HCl + NaOH → NaCl + H₂O. Measure temp rise of mixed solutions.\nΔHn = −(mcΔT)/moles of water formed. Always ≈ −57 kJ/mol for strong acid + strong base.",
            figure: compareTables(
              {
                title: "Strong acid + strong base",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Example", "HCl + NaOH → NaCl + H₂O"],
                  ["ΔHn", "≈ −57 kJ/mol"],
                  ["Reason", "H⁺ + OH⁻ → H₂O releases energy"],
                ],
              },
              {
                title: "Weak acid or weak base",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Example", "CH₃COOH + NaOH"],
                  ["ΔHn", "less negative than −57"],
                  ["Reason", "extra energy ionises the weak electrolyte"],
                ],
              },
              {
                caption:
                  "ΔHn = −mcΔT ÷ moles of water formed — always exothermic.",
              },
            ),
          },
          {
            heading: "Enthalpy of combustion",
            body: "Burn fuel to heat known mass of water. ΔHc = −(mcΔT)/moles of fuel. Compare fuels: higher magnitude = more energy per mole.",
            figure: processFigure(
              [
                {
                  title: "Measure water",
                  subtitle: "known mass m, initial temp",
                  icon: "thermometer",
                },
                {
                  title: "Burn fuel",
                  subtitle: "fuel heats the water",
                  icon: "flask-conical",
                },
                {
                  title: "Record ΔT",
                  subtitle: "maximum temperature rise",
                  icon: "zap",
                },
                {
                  title: "Calculate ΔHc",
                  subtitle: "−mcΔT ÷ n(fuel)",
                  icon: "calculator",
                },
              ],
              {
                layout: "row",
                caption:
                  "Measuring enthalpy of combustion: burn a measured mass of fuel under a known mass of water.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Heat energy", statement: "$q = mc\\Delta T$" },
          { name: "Enthalpy", statement: "$\\Delta H = -\\dfrac{q}{n}$" },
        ],
        workedExample: {
          problem:
            "50 cm³ of 1 mol/dm³ HCl + 50 cm³ of 1 mol/dm³ NaOH raises temp by 6.8°C. Calculate ΔHn. (c=4.2 J/g°C, assume density 1 g/cm³)",
          solution:
            "m = 100 g. q = 100 × 4.2 × 6.8 = 2856 J. n(H₂O) = 0.05 mol. ΔHn = −2856/0.05 = −57,120 J/mol ≈ −57 kJ/mol.",
          figure: calorimeterFigure({
            caption:
              "50 cm³ HCl + 50 cm³ NaOH → 100 g solution, ΔT = 6.8 °C; n(H₂O) = 0.05 mol.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u5-calorimetry-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to temperature in an exothermic reaction measured by calorimetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It falls" },
              { id: "b", text: "It rises" },
              { id: "c", text: "It doubles" },
              { id: "d", text: "It stays constant" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exothermic",
                statement: "Releases heat → temperature rises.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta T > 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It rises",
            commonErrors: [
              "Confusing exo (heat out) with temperature falling.",
            ],
          },
        },
        {
          id: "olchem-u5-calorimetry-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the formula for heat energy absorbed by water in calorimetry.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "q=mcΔT", statement: "q = mcΔT." },
            ],
            steps: [
              { reasoning: "State formula.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "q = mcΔT",
            commonErrors: ["Using c=4200 for mass in grams — need 4.2 J/g°C."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "100 g of water warms from 20°C to 27°C. Calculate heat absorbed. (c=4.2 J/g°C)",
          figure: calorimeterFigure({
            caption:
              "m = 100 g, ΔT = 27 − 20 = 7 °C; q = mcΔT = 100 × 4.2 × 7.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "q=mcΔT", statement: "q = mcΔT." },
            ],
            steps: [
              {
                reasoning: "q = 100 × 4.2 × (27−20).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 100 × 4.2 × 7.", marks: 1, markCode: "M" },
              { reasoning: "= 2940 J.", marks: 1, markCode: "A" },
              { reasoning: "Unit J.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "2940 J",
            commonErrors: ["Using 4200 instead of 4.2 with grams."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to measure the enthalpy of neutralisation of HCl and NaOH.",
          parts: [
            { label: "a", prompt: "Describe the procedure.", marks: 4 },
            { label: "b", prompt: "State the calculation.", marks: 3 },
            { label: "c", prompt: "State two sources of error.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Calorimetry",
                statement: "Mix equal volumes, measure ΔT, calculate per mole.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Measure equal volumes of acid and alkali.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Record initial temperatures.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Mix, record max temp.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Calculate ΔT.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "q = mcΔT.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "ΔHn = −q/n(H₂O).",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "n = c×V.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Heat loss to surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Incomplete mixing / temp reading timing.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) mix+measure ΔT (b) ΔHn=−mcΔT/n (c) heat loss/mixing",
            commonErrors: ["In (c) only one error given."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the specific heat capacity of water used in these calculations?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "42 J/g°C" },
              { id: "b", text: "4.2 J/g°C" },
              { id: "c", text: "4200 J/g°C" },
              { id: "d", text: "1 J/g°C" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Specific heat capacity",
                statement: "Water: 4.2 J/g°C (4200 J/kg°C).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "c = 4.2\\ \\text{J g}^{-1}\\text{°C}^{-1}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 4.2 J/g°C",
            commonErrors: ["Using 4200 with mass in grams."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Calculate the heat absorbed when 200 g of water warms by 4°C. (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption: "q = mcΔT = 200 × 4.2 × 4 = 3360 J.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3360, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "q=mcΔT", statement: "q = mcΔT." },
            ],
            steps: [
              {
                reasoning: "q = 200 × 4.2 × 4.",
                working: "q = 200 \\times 4.2 \\times 4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3360 J",
            commonErrors: ["Using 4200 instead of 4.2 with grams."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In calorimetry of an endothermic reaction, the temperature of the water:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rises" },
              { id: "b", text: "Stays the same" },
              { id: "c", text: "Doubles" },
              { id: "d", text: "Falls" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Endothermic",
                statement: "Absorbs heat → temperature falls.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta T < 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Falls",
            commonErrors: ["Reversing exo/endo temperature changes."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the mass of the solution assumed to be equal to the volume in cm³ during calorimetry?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Calorimetry",
                statement:
                  "Density of dilute solution ≈ 1 g/cm³ → mass = volume.",
              },
            ],
            steps: [
              {
                reasoning: "Density ≈ 1 g/cm³ for dilute aqueous solutions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So mass (g) = volume (cm³).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Dilute aqueous solutions have density ≈ 1 g/cm³, so volume in cm³ equals mass in grams.",
            commonErrors: [
              "Saying density is exactly 1 — it is approximately 1.",
            ],
          },
        },
        {
          id: "olchem-u5-calorimetry-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "50 cm³ of 1 mol/dm³ HCl is mixed with 50 cm³ of 1 mol/dm³ NaOH. The temperature rises by 5.7°C. Calculate ΔHn. (c = 4.2 J/g°C, density = 1 g/cm³)",
          figure: calorimeterFigure({
            caption:
              "100 g solution, ΔT = 5.7 °C; n(H₂O) = 0.050 mol; ΔHn = −mcΔT ÷ n.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calorimetry",
                statement: "ΔHn = −mcΔT ÷ n(H₂O).",
              },
            ],
            steps: [
              {
                reasoning: "m = 100 g; q = 100 × 4.2 × 5.7 = 2394 J.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "n(H₂O) = 0.05 mol.", marks: 1, markCode: "M" },
              {
                reasoning: "ΔHn = −2394 ÷ 0.05 = −47,880 J/mol ≈ −47.9 kJ/mol.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Negative sign for exothermic; kJ/mol unit.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "−47.9 kJ/mol",
            commonErrors: [
              "Forgetting to divide by moles — gives J not per mole.",
            ],
          },
        },
        {
          id: "olchem-u5-calorimetry-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What heat energy is released when 80 g of water warms by 2.5°C? (c = 4.2 J/g°C)",
          figure: calorimeterFigure({
            caption: "q = mcΔT = 80 × 4.2 × 2.5 = 840 J.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 840, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "q=mcΔT", statement: "q = mcΔT." },
            ],
            steps: [
              {
                reasoning: "q = 80 × 4.2 × 2.5.",
                working: "q = 80 \\times 4.2 \\times 2.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "840 J",
            commonErrors: ["Using ΔT = 2.5 incorrectly or wrong c value."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the main source of error in a school calorimetry experiment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Measuring volume accurately" },
              { id: "b", text: "The reaction being too fast" },
              { id: "c", text: "Heat loss to the surroundings" },
              { id: "d", text: "Using a thermometer" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Calorimetry errors",
                statement: "Heat escapes → measured ΔH smaller than true.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{heat loss}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Heat loss to the surroundings",
            commonErrors: [
              "Choosing measurement accuracy — heat loss is dominant.",
            ],
          },
        },
        {
          id: "olchem-u5-calorimetry-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The enthalpy of neutralisation of a strong acid by a strong base is approximately:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "+57 kJ/mol" },
              { id: "b", text: "−57 kJ/mol" },
              { id: "c", text: "−570 kJ/mol" },
              { id: "d", text: "0 kJ/mol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "ΔHn",
                statement: "≈ −57 kJ/mol for strong acid + strong base.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H_n \\approx -57",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** −57 kJ/mol",
            commonErrors: ["Wrong sign — neutralisation is exothermic."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to measure the enthalpy of combustion of a fuel such as ethanol.",
          figure: calorimeterFigure({
            caption:
              "Burn a measured mass of fuel under a known mass of water; ΔHc = −mcΔT ÷ n(fuel).",
          }),
          parts: [
            {
              label: "a",
              prompt: "Describe the apparatus and procedure.",
              marks: 4,
            },
            { label: "b", prompt: "State the calculation for ΔHc.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why fuels are compared per mole.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Calorimetry",
                statement: "Burn fuel heating water; ΔHc = −mcΔT ÷ n(fuel).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Known mass of water in insulated container.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Burn measured mass of fuel below.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Record max temperature rise.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Calculate ΔT.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "q = mcΔT.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "ΔHc = −q ÷ n(fuel).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "n = mass ÷ Mr.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Different fuels have different molar masses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Per mole gives fair comparison.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) burn fuel under water bath, measure ΔT (b) ΔHc=−mcΔT/n (c) fair comparison per mole",
            commonErrors: ["In (b) forgetting to divide by moles of fuel."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many moles are in 0.92 g of ethanol, C₂H₅OH? (Mr = 46)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.02, unit: "mol" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = mass ÷ Mr." },
            ],
            steps: [
              {
                reasoning: "n = 0.92 ÷ 46.",
                working: "n = \\frac{0.92}{46}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.02 mol",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why ΔHn for neutralisation is always negative.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Neutralisation",
                statement: "Exothermic — heat released to surroundings.",
              },
            ],
            steps: [
              {
                reasoning: "H⁺ + OH⁻ → H₂O releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature of mixture rises.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heat released → ΔH negative.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Neutralisation is exothermic — energy is released when H⁺ and OH⁻ form water, so ΔH is negative (≈ −57 kJ/mol).",
            commonErrors: ["Giving positive sign — that would be endothermic."],
          },
        },
        {
          id: "olchem-u5-calorimetry-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which instrument is used to measure the temperature change in calorimetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Balance" },
              { id: "b", text: "Filter funnel" },
              { id: "c", text: "Burette" },
              { id: "d", text: "Thermometer" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Calorimetry",
                statement: "Measure ΔT with thermometer.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{thermometer}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Thermometer",
            commonErrors: ["Balance measures mass, not temperature."],
          },
        },
      ],
    },
    {
      id: "olchem-u5-hess-law",
      title: "Hess's law",
      skill: "Use Hess's law to calculate enthalpy changes indirectly.",
      lesson: {
        sections: [
          {
            heading: "Hess's law",
            body: "The enthalpy change of a reaction is the same whether it occurs in one step or several steps.\n\n**ΔH(reaction) = ΣΔH(products path) − ΣΔH(reactants path)**\n\nUse formation enthalpies or combustion enthalpies to find unknown ΔH.",
            figure: HESS_CYCLE,
          },
          {
            heading: "Formation enthalpies",
            body: "ΔHf = enthalpy change forming 1 mol compound from elements.\n\nΔH(reaction) = ΣΔHf(products) − ΣΔHf(reactants).\n\nExample: ΔHf(CO₂) = −394, ΔHf(H₂O) = −286, ΔHf(C) = 0, ΔHf(H₂) = 0.",
            figure: HESS_DHF_TABLE,
          },
          {
            heading: "Cycle method",
            body: "Draw energy cycle: reactants → products directly (ΔH = ?) and via alternative route (sum of steps). Set equal and solve.",
            figure: compareTables(
              {
                title: "Direct route",
                columns: ["Step", "Enthalpy"],
                rows: [["Reactants → Products", "ΔH = ? (target)"]],
              },
              {
                title: "Indirect route (Hess cycle)",
                columns: ["Step", "Enthalpy"],
                rows: [
                  ["Reactants → intermediate", "ΔH₁"],
                  ["Intermediate → products", "ΔH₂"],
                  ["Total", "ΔH₁ + ΔH₂ = ΔH"],
                ],
              },
              {
                caption:
                  "Set the direct and indirect routes equal and solve for the unknown ΔH.",
              },
            ),
          },
        ],
        keyFormulas: [
          {
            name: "Hess's law",
            statement:
              "$\\Delta H_{rxn} = \\sum \\Delta H_f(\\text{products}) - \\sum \\Delta H_f(\\text{reactants})$",
          },
        ],
        workedExample: {
          problem:
            "Given ΔHf: C=0, H₂=0, CO₂=−394, H₂O=−286 kJ/mol. Find ΔH for C + O₂ → CO₂.",
          solution:
            "ΔH = ΔHf(CO₂) − ΔHf(C) − ΔHf(O₂) = −394 − 0 − 0 = −394 kJ/mol.",
          figure: HESS_DHF_TABLE,
        },
      },
      questions: [
        {
          id: "olchem-u5-hess-law-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Hess's law state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy cannot be created" },
              { id: "b", text: "Catalysts change ΔH" },
              { id: "c", text: "Enthalpy depends on path taken" },
              { id: "d", text: "Enthalpy change is same regardless of route" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hess's law",
                statement: "ΔH same for any route.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H \\text{ path-independent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Enthalpy change is the same regardless of the route taken",
            commonErrors: [
              "Thinking ΔH depends on steps — it's path-independent.",
            ],
          },
        },
        {
          id: "olchem-u5-hess-law-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the formula for ΔH using formation enthalpies.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess",
                statement: "ΔH = ΣΔHf(products) − ΣΔHf(reactants).",
              },
            ],
            steps: [
              { reasoning: "State formula.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "ΔH = ΣΔHf(products) − ΣΔHf(reactants)",
            commonErrors: ["Reversing products/reactants."],
          },
        },
        {
          id: "olchem-u5-hess-law-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Given ΔHf: CH₄=−75, CO₂=−394, H₂O=−286 kJ/mol. Calculate ΔH for CH₄ + 2O₂ → CO₂ + 2H₂O.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess",
                statement: "ΔH = products − reactants.",
              },
            ],
            steps: [
              {
                reasoning: "Products: −394 + 2(−286) = −966.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reactants: −75 + 0 = −75.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH = −966 − (−75) = −891.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "kJ/mol.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "−891 kJ/mol",
            commonErrors: [
              "Subtracting wrong direction: −75 − (−966) = +891 error.",
            ],
          },
        },
        {
          id: "olchem-u5-hess-law-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain how Hess's law allows calculation of enthalpy changes that cannot be measured directly.",
          parts: [
            { label: "a", prompt: "State Hess's law.", marks: 3 },
            { label: "b", prompt: "Describe the cycle method.", marks: 3 },
            { label: "c", prompt: "Give an example use.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hess's law",
                statement: "ΔH path-independent → indirect calculation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "ΔH same for any route.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Draw reactants→products two ways.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "One direct ΔH=?; other sum of steps.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Set equal, solve.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "E.g. ΔHf of compounds not directly measurable.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Use combustion data.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) ΔH path-independent (b) cycle: direct=indirect (c) unmeasurable ΔH via combustion",
            commonErrors: [
              "In (c) example must be something not directly measurable.",
            ],
          },
        },
        {
          id: "olchem-u5-hess-law-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the standard enthalpy of formation of an element in its standard state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Negative" },
              { id: "b", text: "Positive" },
              { id: "c", text: "Depends on the element" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "ΔHf",
                statement: "Elements in standard state have ΔHf = 0.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H_f(\\text{element}) = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Zero",
            commonErrors: [
              "Assigning non-zero values to elements like O₂ or C.",
            ],
          },
        },
        {
          id: "olchem-u5-hess-law-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Given ΔHf(CO₂) = −394 kJ/mol and elements = 0, what is ΔH for C + O₂ → CO₂?",
          figure: HESS_DHF_TABLE,
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -394, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess",
                statement: "ΔH = ΣΔHf(products) − ΣΔHf(reactants).",
              },
            ],
            steps: [
              {
                reasoning: "ΔH = −394 − 0 − 0.",
                working: "\\Delta H = -394",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "−394 kJ/mol",
            commonErrors: ["Reversing sign → +394."],
          },
        },
        {
          id: "olchem-u5-hess-law-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a Hess cycle, the direct enthalpy change equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The sum of the alternative step enthalpies" },
              { id: "b", text: "The difference between step enthalpies" },
              { id: "c", text: "The largest step enthalpy" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hess's law",
                statement: "Direct ΔH = sum of steps ΔH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H_{direct} = \\sum \\Delta H_{steps}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The sum of the alternative step enthalpies",
            commonErrors: ["Subtracting instead of adding steps."],
          },
        },
        {
          id: "olchem-u5-hess-law-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define standard enthalpy of formation (ΔHf).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "ΔHf",
                statement:
                  "Enthalpy change forming 1 mol compound from elements in standard state.",
              },
            ],
            steps: [
              {
                reasoning: "Forming 1 mol from elements.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Under standard conditions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The enthalpy change when 1 mole of a compound is formed from its elements in their standard states.",
            commonErrors: ["Omitting '1 mole' or 'standard state'."],
          },
        },
        {
          id: "olchem-u5-hess-law-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Given ΔHf(CO) = −110 and ΔHf(CO₂) = −394 kJ/mol, find ΔH for CO + ½O₂ → CO₂.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -284, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess",
                statement: "ΔH = ΔHf(CO₂) − ΔHf(CO).",
              },
            ],
            steps: [
              {
                reasoning: "ΔH = −394 − (−110) = −284.",
                working: "\\Delta H = -394 - (-110)",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "−284 kJ/mol",
            commonErrors: ["Subtracting in wrong direction → +284."],
          },
        },
        {
          id: "olchem-u5-hess-law-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "If a reaction has ΔH = −100 kJ/mol, what is ΔH for the reverse reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "+100 kJ/mol" },
              { id: "b", text: "−200 kJ/mol" },
              { id: "c", text: "0 kJ/mol" },
              { id: "d", text: "−100 kJ/mol" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hess",
                statement: "Reversing a reaction reverses the sign of ΔH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta H_{rev} = -\\Delta H",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** +100 kJ/mol",
            commonErrors: ["Keeping the same sign — direction matters."],
          },
        },
        {
          id: "olchem-u5-hess-law-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Given ΔHf(H₂O) = −286 kJ/mol and elements = 0, calculate ΔH for 2H₂ + O₂ → 2H₂O.",
          figure: HESS_DHF_TABLE,
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess",
                statement: "ΔH = ΣΔHf(products) − ΣΔHf(reactants).",
              },
            ],
            steps: [
              {
                reasoning: "Products: 2 × (−286) = −572.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Reactants: 0.", marks: 1, markCode: "M" },
              {
                reasoning: "ΔH = −572 − 0 = −572 kJ/mol.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Unit kJ/mol.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "−572 kJ/mol",
            commonErrors: ["Forgetting the coefficient 2 on H₂O."],
          },
        },
        {
          id: "olchem-u5-hess-law-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Given ΔHf: C₂H₄ = +52, CO₂ = −394, H₂O = −286 kJ/mol, find ΔH for C₂H₄ + 3O₂ → 2CO₂ + 2H₂O.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -1412, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess",
                statement: "ΔH = Σproducts − Σreactants.",
              },
            ],
            steps: [
              {
                reasoning:
                  "ΔH = [2(−394) + 2(−286)] − [52 + 0] = −1360 − 52 = −1412.",
                working: "\\Delta H = (-788 - 572) - 52",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "−1412 kJ/mol",
            commonErrors: ["Dropping the positive +52 reactant term."],
          },
        },
        {
          id: "olchem-u5-hess-law-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Use Hess's law to find ΔH for the combustion of methane via a cycle.",
          parts: [
            { label: "a", prompt: "State Hess's law.", marks: 3 },
            {
              label: "b",
              prompt: "Describe how to set up the cycle using combustion data.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why this is useful when ΔH cannot be measured directly.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hess's law",
                statement: "ΔH path-independent → indirect routes allowed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "ΔH same regardless of route.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Reactants → elements → products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Sum step enthalpies.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Set equal to target ΔH.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Some reactions too slow/dangerous to measure.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Use known combustion/formation data instead.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) ΔH path-independent (b) cycle via elements, sum steps (c) indirect measurement possible",
            commonErrors: ["In (b) not reversing steps correctly."],
          },
        },
        {
          id: "olchem-u5-hess-law-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "The standard enthalpy of formation of water, H₂O(l), is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Negative" },
              { id: "b", text: "Cannot be negative" },
              { id: "c", text: "Positive" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "ΔHf",
                statement: "Formation of water is exothermic → ΔHf negative.",
              },
            ],
            steps: [
              {
                reasoning: "Recall value ≈ −286 kJ/mol.",
                working: "\\Delta H_f = -286",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Negative",
            commonErrors: ["Thinking all ΔHf are positive."],
          },
        },
        {
          id: "olchem-u5-hess-law-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Give one example of an enthalpy change that cannot be measured directly and explain how Hess's law helps.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hess's law",
                statement: "Indirect calculation via measurable steps.",
              },
            ],
            steps: [
              {
                reasoning:
                  "E.g. ΔHf of a compound from elements, or combustion of carbon to CO (incomplete).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Direct measurement impractical/dangerous.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use Hess cycle with known ΔH values.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Solve for unknown.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "E.g. ΔHf of CO — cannot measure directly, but Hess's law using combustion data of C, CO and CO₂ gives the value indirectly.",
            commonErrors: ["Giving an example that IS directly measurable."],
          },
        },
        {
          id: "olchem-u5-hess-law-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For which reaction would ΔH be most negative (most exothermic) using ΣΔHf(products) − ΣΔHf(reactants)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reactants are elements" },
              { id: "b", text: "Products have higher ΔHf sum than reactants" },
              { id: "c", text: "Products have lower ΔHf sum than reactants" },
              { id: "d", text: "All ΔHf values are equal" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hess",
                statement:
                  "Exothermic when products' ΔHf sum < reactants' sum.",
              },
            ],
            steps: [
              {
                reasoning: "Negative ΔH = products lower.",
                working:
                  "\\sum \\Delta H_f(\\text{prod}) < \\sum \\Delta H_f(\\text{react})",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** Products have lower ΔHf sum than reactants",
            commonErrors: ["Reversing — lower products sum gives negative ΔH."],
          },
        },
        {
          id: "cieolc-u5-hess-law-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table lists standard enthalpies of formation. For the complete combustion of ethane, C₂H₆ + 7/2 O₂ → 2CO₂ + 3H₂O, calculate: (a) the sum of the standard enthalpies of formation of the products; (b) the enthalpy change ΔH of the reaction.",
          figure: acctTable(
            ["Species", "ΔHf / kJ mol⁻¹"],
            [
              ["C₂H₆(g)", "−84"],
              ["CO₂(g)", "−394"],
              ["H₂O(l)", "−286"],
              ["O₂(g)", "0"],
            ],
            {
              title: "Standard enthalpies of formation",
              caption:
                "ΔH = ΣΔHf(products) − ΣΔHf(reactants); elements in standard states have ΔHf = 0.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: -1646, unit: "kJ/mol" },
              { label: "b", answer: -1562, unit: "kJ/mol" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess's law",
                statement: "ΔH = ΣΔHf(products) − ΣΔHf(reactants).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Products: 2(−394) + 3(−286) = −788 − 858 = −1646 kJ/mol.",
                working: "2(-394) + 3(-286) = -1646",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reactants: −84 + 0 = −84 kJ/mol.",
                working: "-84 + 0 = -84",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH = −1646 − (−84).",
                working: "\\Delta H = -1646 - (-84)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH = −1562 kJ/mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) −1646 kJ/mol (b) ΔH = −1562 kJ/mol",
            commonErrors: [
              "Forgetting the coefficients 2 and 3 on the products.",
              "Dropping the minus sign when subtracting a negative reactant sum.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u5-calorimetry-hess-notes",
      title: "Calorimetry and Hess's law — revision notes",
      summary:
        "q=mcΔT, enthalpy of neutralisation/combustion, Hess's law cycles.",
      sections: [
        {
          heading: "Key facts",
          body: "q=mcΔT (c=4.2 J/g°C for water). Exothermic: ΔT rises, ΔH<0. ΔHn≈−57 kJ/mol. Hess: ΔH = ΣΔHf(products) − ΣΔHf(reactants).",
        },
        {
          heading: "Exam technique",
          body: "- Convert cm³→g using density 1 g/cm³.\n- Watch units: J vs kJ.\n- Hess: products minus reactants, elements = 0.",
        },
      ],
    },
  ],
};
