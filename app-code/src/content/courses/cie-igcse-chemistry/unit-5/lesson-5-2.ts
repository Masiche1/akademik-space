import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  calorimeterFigure,
  energyProfileFigure,
} from "../figures.ts";

export const lesson152: Lesson = {
  id: "ciecy-u5-lesson-5-2",
  code: "5-2",
  title: "Calorimetry and Enthalpy Changes",
  goal: "I CAN measure and calculate enthalpy changes using calorimetry.",
  standards: ["0654 5.2"],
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
      id: "ciecy-u5-calorimetry",
      title: "Calorimetry experiments",
      skill: "Calculate enthalpy changes from temperature measurements.",
      lesson: {
        sections: [
          {
            heading: "The method",
            figure: calorimeterFigure(),
            body: "Measure temperature change of known mass of water: **q = mcΔT**.\n- Exothermic: temperature rises → ΔH negative\n- Endothermic: temperature falls → ΔH positive",
          },
          {
            heading: "Enthalpy of neutralisation",
            figure: calorimeterFigure({
              caption:
                "Measure the temperature rise of the mixed solutions → q = mcΔT.",
            }),
            body: "HCl + NaOH → NaCl + H₂O. Measure temp rise of mixed solutions.\nΔHn = −(mcΔT)/moles of water formed. Always ≈ −57 kJ/mol for strong acid + strong base.",
          },
          {
            heading: "Enthalpy of combustion",
            figure: calorimeterFigure({
              caption:
                "Burn the fuel under the calorimeter; the water temperature rise gives the heat released.",
            }),
            body: "Burn fuel to heat known mass of water. ΔHc = −(mcΔT)/moles of fuel. Compare fuels: higher magnitude = more energy per mole.",
          },
        ],
        keyFormulas: [
          { name: "Heat energy", statement: "$q = mc\\Delta T$" },
          { name: "Enthalpy", statement: "$\\Delta H = -\\dfrac{q}{n}$" },
        ],
        workedExample: {
          problem:
            "50 cm³ of 1 mol/dm³ HCl + 50 cm³ of 1 mol/dm³ NaOH raises temp by 6.8°C. Calculate ΔHn. (c=4.2 J/g°C, assume density 1 g/cm³)",
          figure: calorimeterFigure({
            caption: "100 cm³ of solution, m = 100 g, ΔT = 6.8 °C.",
          }),
          solution:
            "m = 100 g. q = 100 × 4.2 × 6.8 = 2856 J. n(H₂O) = 0.05 mol. ΔHn = −2856/0.05 = −57,120 J/mol ≈ −57 kJ/mol.",
        },
      },
      questions: [
        {
          id: "ciecy-u5-calorimetry-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to temperature in an exothermic reaction measured by calorimetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It doubles" },
              { id: "b", text: "It stays constant" },
              { id: "c", text: "It falls" },
              { id: "d", text: "It rises" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** It rises",
            commonErrors: [
              "Confusing exo (heat out) with temperature falling.",
            ],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q2",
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
          id: "ciecy-u5-calorimetry-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "100 g of water warms from 20°C to 27°C. Calculate heat absorbed. (c=4.2 J/g°C)",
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
          id: "ciecy-u5-calorimetry-q4",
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
          id: "ciecy-u5-calorimetry-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an exothermic calorimetry experiment, what happens to the temperature of the water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It rises" },
              { id: "b", text: "It becomes negative" },
              { id: "c", text: "It stays the same" },
              { id: "d", text: "It falls" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Calorimetry",
                statement: "Exothermic releases heat to water.",
              },
            ],
            steps: [
              {
                reasoning: "Heat released warms the water.",
                working: "\\Delta T > 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It rises",
            commonErrors: ["Thinking exothermic cools the water."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the heat absorbed by $100\\ \\text{g}$ of water when its temperature rises by $5\\ \\text{°C}$. $(c = 4.2\\ \\text{J/g°C})$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2100, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "q=mcΔT",
                statement: "$q = mc\\Delta T$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute values.",
                working: "q = 100 \\times 4.2 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$q = 2100\\ \\text{J}$.",
                working: "q = 2100\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2100\\ \\text{J}$",
            commonErrors: ["Using $4200$ instead of $4.2$ with grams."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the heat energy released when $50\\ \\text{g}$ of water warms from $20\\ \\text{°C}$ to $25\\ \\text{°C}$. $(c=4.2\\ \\text{J/g°C})$",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "q=mcΔT",
                statement: "$q = mc\\Delta T$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta T = 25 - 20 = 5\\ \\text{°C}$.",
                working: "\\Delta T = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into formula.",
                working: "q = 50 \\times 4.2 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$q = 1050\\ \\text{J}$.",
                working: "q = 1050\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1050\\ \\text{J}$",
            commonErrors: [
              "Using initial temperature instead of temperature change.",
            ],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the specific heat capacity of water used in IGCSE calorimetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1\\ \\text{J/g°C}$" },
              { id: "b", text: "$4.2\\ \\text{J/g°C}$" },
              { id: "c", text: "$42\\ \\text{J/g°C}$" },
              { id: "d", text: "$4200\\ \\text{J/g°C}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Specific heat capacity",
                statement:
                  "Water $c = 4.2\\ \\text{J/g°C}$ in these calculations.",
              },
            ],
            steps: [
              {
                reasoning: "Recall value.",
                working: "c = 4.2\\ \\text{J g}^{-1}\\text{°C}^{-1}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $4.2\\ \\text{J/g°C}$",
            commonErrors: ["Using $4200\\ \\text{J/kg°C}$ with grams."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A reaction causes the temperature of $100\\ \\text{g}$ of water to change from $22\\ \\text{°C}$ to $30\\ \\text{°C}$. Calculate $\\Delta T$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 8, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Temperature change",
                statement: "$\\Delta T = T_{final} - T_{initial}$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract initial from final.",
                working: "\\Delta T = 30 - 22",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta T = 8\\ \\text{°C}$.",
                working: "\\Delta T = 8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8\\ \\text{°C}$",
            commonErrors: ["Reversing the subtraction."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to calculate the enthalpy of neutralisation from calorimetry data.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Enthalpy of neutralisation",
                statement: "$\\Delta H_n = -mc\\Delta T/n_{H_2O}$.",
              },
            ],
            steps: [
              {
                reasoning: "Measure temperature rise when acid and alkali mix.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate heat $q = mc\\Delta T$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Find moles of water formed from concentration and volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide $-q$ by moles to get $\\Delta H_n$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Measure $\\Delta T$, calculate $q=mc\\Delta T$, find moles of water, then $\\Delta H_n = -q/n$.",
            commonErrors: ["Forgetting the negative sign for exothermic."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Heat loss to the surroundings during calorimetry makes the measured $\\Delta H$ value:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exactly zero" },
              { id: "b", text: "Larger in magnitude" },
              { id: "c", text: "Positive always" },
              { id: "d", text: "Smaller in magnitude" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Heat loss",
                statement:
                  "Lost heat is not measured, so calculated $\\Delta H$ is smaller.",
              },
            ],
            steps: [
              {
                reasoning: "Less heat detected means smaller magnitude.",
                working: "\\Delta H_{measured} < \\Delta H_{true}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Smaller in magnitude",
            commonErrors: ["Thinking heat loss increases measured heat."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the heat absorbed by $200\\ \\text{g}$ of water warming by $4\\ \\text{°C}$. $(c=4.2\\ \\text{J/g°C})$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3360, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "q=mcΔT",
                statement: "$q = mc\\Delta T$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute values.",
                working: "q = 200 \\times 4.2 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$q = 3360\\ \\text{J}$.",
                working: "q = 3360\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3360\\ \\text{J}$",
            commonErrors: ["Forgetting to square the temperature change."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the enthalpy of neutralisation of a strong acid with a strong alkali is about $-57\\ \\text{kJ/mol}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Enthalpy of neutralisation",
                statement:
                  "H⁺ + OH⁻ → H₂O releases about $57\\ \\text{kJ/mol}$.",
              },
            ],
            steps: [
              {
                reasoning: "Neutralisation forms water from H⁺ and OH⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This reaction is exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The energy released is approximately constant for strong acid–strong base.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Per mole of water formed, $\\Delta H_n \\approx -57\\ \\text{kJ/mol}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The H⁺ + OH⁻ → H₂O reaction releases about $57\\ \\text{kJ}$ per mole of water, so $\\Delta H_n \\approx -57\\ \\text{kJ/mol}$.",
            commonErrors: [
              "Using a positive sign for exothermic neutralisation.",
            ],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "In calorimetry, how is the mass of water obtained from its volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Measure with a ruler" },
              { id: "b", text: "Use molar mass only" },
              { id: "c", text: "Multiply by density $1\\ \\text{g/cm}^3$" },
              { id: "d", text: "Divide by density $1\\ \\text{g/cm}^3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Mass from volume",
                statement:
                  "Water density ≈ $1\\ \\text{g/cm}^3$, so mass in g equals volume in cm³.",
              },
            ],
            steps: [
              {
                reasoning: "Use density $1\\ \\text{g/cm}^3$.",
                working: "m = V \\times 1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Multiply by density $1\\ \\text{g/cm}^3$",
            commonErrors: ["Forgetting density conversion."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the moles of water in $50\\ \\text{cm}^3$ of $1\\ \\text{mol/dm}^3$ HCl reacting with excess NaOH. $(1\\ \\text{mol/dm}^3 = 1\\ \\text{mol/1000 cm}^3)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.05, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles from concentration",
                statement: "$n = cV$ with $V$ in dm³.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert $50\\ \\text{cm}^3$ to $0.05\\ \\text{dm}^3$.",
                working: "V = 0.05\\ \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$n = 1 \\times 0.05 = 0.05\\ \\text{mol}$.",
                working: "n = 0.05\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.05\\ \\text{mol}$",
            commonErrors: ["Using $50\\ \\text{cm}^3$ as dm³."],
          },
        },
        {
          id: "ciecy-u5-calorimetry-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to measure the enthalpy of combustion of a fuel using calorimetry.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Enthalpy of combustion",
                statement:
                  "Burn fuel to heat known mass of water; $\\Delta H_c = -mc\\Delta T/n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Burn a known mass of fuel under a container of water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Record initial and final temperatures of water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Calculate heat $q = mc\\Delta T$ and moles of fuel burned.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\Delta H_c = -q/n_{fuel}$; more negative means more energy per mole.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Burn fuel, measure water temperature rise, calculate $q=mc\\Delta T$, divide by moles of fuel to get $\\Delta H_c$.",
            commonErrors: ["Using mass of fuel instead of moles."],
          },
        },
      ],
    },
    {
      id: "ciecy-u5-hess-law",
      title: "Hess's law",
      skill: "Use Hess's law to calculate enthalpy changes indirectly.",
      lesson: {
        sections: [
          {
            heading: "Hess's law",
            figure: acctTable(
              ["Route", "Enthalpy"],
              [
                ["Direct: A → C", "ΔH₁"],
                ["Via B: A → B → C", "ΔH₂ + ΔH₃"],
                ["Hess's law", "$\\Delta H_1 = \\Delta H_2 + \\Delta H_3$"],
              ],
              {
                caption:
                  "The enthalpy change is the same whichever route you take.",
              },
            ),
            body: "The enthalpy change of a reaction is the same whether it occurs in one step or several steps.\n\n**ΔH(reaction) = ΣΔH(products path) − ΣΔH(reactants path)**\n\nUse formation enthalpies or combustion enthalpies to find unknown ΔH.",
          },
          {
            heading: "Formation enthalpies",
            figure: acctTable(
              ["Substance", "ΔHf (kJ/mol)"],
              [
                ["Elements in standard state", "0"],
                ["CO₂", "−394"],
                ["H₂O(l)", "−286"],
                ["Negative value", "Formation is exothermic"],
              ],
              {
                caption:
                  "ΔHf = enthalpy change forming 1 mol from its elements.",
              },
            ),
            body: "ΔHf = enthalpy change forming 1 mol compound from elements.\n\nΔH(reaction) = ΣΔHf(products) − ΣΔHf(reactants).\n\nExample: ΔHf(CO₂) = −394, ΔHf(H₂O) = −286, ΔHf(C) = 0, ΔHf(H₂) = 0.",
          },
          {
            heading: "Cycle method",
            figure: acctTable(
              ["Step", "Calculation"],
              [
                ["1", "Write target equation"],
                ["2", "Write equations forming each compound from elements"],
                ["3", "ΔH = ΣΔHf(products) − ΣΔHf(reactants)"],
              ],
              { caption: "Elements have ΔHf = 0, so only compounds count." },
            ),
            body: "Draw energy cycle: reactants → products directly (ΔH = ?) and via alternative route (sum of steps). Set equal and solve.",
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
          figure: energyProfileFigure({
            exo: true,
            reactantsLabel: "C + O₂",
            productsLabel: "CO₂",
            caption:
              "Combustion of carbon: ΔH = ΔHf(CO₂) − ΔHf(C) − ΔHf(O₂) = −394 kJ/mol.",
          }),
          solution:
            "ΔH = ΔHf(CO₂) − ΔHf(C) − ΔHf(O₂) = −394 − 0 − 0 = −394 kJ/mol.",
        },
      },
      questions: [
        {
          id: "ciecy-u5-hess-law-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Hess's law state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy cannot be created" },
              { id: "b", text: "Catalysts change ΔH" },
              { id: "c", text: "Enthalpy change is same regardless of route" },
              { id: "d", text: "Enthalpy depends on path taken" },
            ],
            correctChoiceId: "c",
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
              "**(c)** Enthalpy change is the same regardless of the route taken",
            commonErrors: [
              "Thinking ΔH depends on steps — it's path-independent.",
            ],
          },
        },
        {
          id: "ciecy-u5-hess-law-q2",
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
          id: "ciecy-u5-hess-law-q3",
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
          id: "ciecy-u5-hess-law-q4",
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
          id: "ciecy-u5-hess-law-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Hess's law state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Catalysts change $\\Delta H$" },
              { id: "b", text: "$\\Delta H$ depends on the route" },
              { id: "c", text: "$\\Delta H$ is the same for any route" },
              { id: "d", text: "Energy cannot be measured" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hess's law",
                statement: "Enthalpy change is path-independent.",
              },
            ],
            steps: [
              {
                reasoning: "Recall law.",
                working: "\\Delta H_{route1}=\\Delta H_{route2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $\\Delta H$ is the same for any route",
            commonErrors: ["Thinking route affects ΔH."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the standard enthalpy of formation of an element in its standard state?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "ΔHf",
                statement: "Elements in standard state have $\\Delta H_f = 0$.",
              },
            ],
            steps: [
              {
                reasoning: "Formation from itself requires no change.",
                working: "\\Delta H_f = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State value.",
                working: "0\\ \\text{kJ/mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0\\ \\text{kJ/mol}$",
            commonErrors: ["Giving a nonzero value."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the formula for calculating $\\Delta H$ of a reaction using formation enthalpies.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess's law",
                statement:
                  "$\\Delta H = \\sum \\Delta H_f(products) - \\sum \\Delta H_f(reactants)$.",
              },
            ],
            steps: [
              {
                reasoning: "Sum formation enthalpies of products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum formation enthalpies of reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract reactants sum from products sum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$\\Delta H = \\sum \\Delta H_f(\\text{products}) - \\sum \\Delta H_f(\\text{reactants})$",
            commonErrors: ["Reversing products and reactants."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In Hess's law calculations, $\\Delta H$ equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Products minus reactants" },
              { id: "b", text: "Reactants minus products" },
              { id: "c", text: "Products plus reactants" },
              { id: "d", text: "Reactants only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess's law",
                statement: "Products − reactants.",
              },
            ],
            steps: [
              {
                reasoning: "Correct order is products minus reactants.",
                working: "\\Delta H = P - R",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Products minus reactants",
            commonErrors: ["Reversing the subtraction."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Given $\\Delta H_f(\\text{H}_2\\text{O}) = -286\\ \\text{kJ/mol}$, calculate $\\Delta H$ for $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -572, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess's law",
                statement: "Elements have $\\Delta H_f=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Products sum = $2 \\times (-286) = -572$.",
                working: "2 \\times -286",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Reactants sum = 0, so $\\Delta H = -572\\ \\text{kJ}$.",
                working: "\\Delta H = -572",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -572\\ \\text{kJ}$",
            commonErrors: ["Forgetting to multiply by 2."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Given $\\Delta H_f$: $\\text{C}_2\\text{H}_4=52$, $\\text{CO}_2=-394$, $\\text{H}_2\\text{O}=-286\\ \\text{kJ/mol}$. Calculate $\\Delta H$ for $\\text{C}_2\\text{H}_4 + 3\\text{O}_2 \\rightarrow 2\\text{CO}_2 + 2\\text{H}_2\\text{O}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess's law",
                statement: "Products − reactants.",
              },
            ],
            steps: [
              {
                reasoning: "Products sum = $2(-394)+2(-286) = -1360$.",
                working: "2(-394)+2(-286)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reactants sum = $52 + 0 = 52$.",
                working: "52",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta H = -1360 - 52 = -1412\\ \\text{kJ/mol}$.",
                working: "-1360 - 52",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State negative exothermic value.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -1412\\ \\text{kJ/mol}$",
            commonErrors: ["Subtracting in wrong direction gives $+1412$."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a Hess's law cycle, the direct route and the indirect route must have:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The same $\\Delta H$ value" },
              { id: "b", text: "Different $\\Delta H$ values" },
              { id: "c", text: "No relation" },
              { id: "d", text: "The same temperature only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hess's law",
                statement: "Same overall enthalpy change for any path.",
              },
            ],
            steps: [
              {
                reasoning: "Paths between same states have equal $\\Delta H$.",
                working: "\\Delta H_{direct}=\\Delta H_{indirect}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The same $\\Delta H$ value",
            commonErrors: ["Thinking different paths give different ΔH."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Given $\\Delta H_f(\\text{CO})=-110$ and $\\Delta H_f(\\text{CO}_2)=-394\\ \\text{kJ/mol}$, calculate $\\Delta H$ for $\\text{CO} + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{CO}_2$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -284, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess's law",
                statement: "Products − reactants; $\\text{O}_2$ is element.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta H = -394 - (-110) - 0$.",
                working: "-394 + 110",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta H = -284\\ \\text{kJ/mol}$.",
                working: "\\Delta H = -284",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -284\\ \\text{kJ/mol}$",
            commonErrors: ["Subtracting CO incorrectly."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how combustion enthalpies can be used in a Hess's law cycle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Combustion cycle",
                statement:
                  "Burn reactants and products to common products; compare enthalpies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Choose a common set of products, often $\\text{CO}_2$ and $\\text{H}_2\\text{O}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Measure/ use combustion enthalpies for reactants and target compound.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Apply Hess's law: difference in combustion enthalpies gives target $\\Delta H$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Useful when direct reaction enthalpy cannot be measured.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Use combustion enthalpies to a common product set; Hess's law relates them to find the unknown $\\Delta H$.",
            commonErrors: [
              "Comparing enthalpies without a common product state.",
            ],
          },
        },
        {
          id: "ciecy-u5-hess-law-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "If an equation is reversed, what happens to $\\Delta H$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It changes sign" },
              { id: "b", text: "It doubles" },
              { id: "c", text: "It becomes zero" },
              { id: "d", text: "It stays the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reversing reactions",
                statement:
                  "Reversing a reaction reverses the sign of $\\Delta H$.",
              },
            ],
            steps: [
              {
                reasoning: "Products and reactants swap, so sign reverses.",
                working: "\\Delta H_{reverse} = -\\Delta H",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It changes sign",
            commonErrors: ["Keeping the same sign."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Given $\\Delta H_f(\\text{H}_2\\text{O})=-286\\ \\text{kJ/mol}$, calculate $\\Delta H$ for $\\text{H}_2 + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{H}_2\\text{O}$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -286, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hess's law",
                statement: "Elements have $\\Delta H_f=0$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta H = -286 - 0 - 0$.",
                working: "\\Delta H = -286",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State value.",
                working: "\\Delta H = -286\\ \\text{kJ/mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -286\\ \\text{kJ/mol}$",
            commonErrors: ["Forgetting elements contribute zero."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how an energy cycle can be used to find an enthalpy change that cannot be measured directly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Energy cycle",
                statement:
                  "Direct and indirect routes between same states have equal $\\Delta H$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Draw reactants and products as start and end points.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One path is the unknown direct $\\Delta H$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other path is a sum of measurable steps/enthalpies.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set the two paths equal and solve for the unknown.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Construct a cycle with the direct unknown route and an indirect route of known steps; equate their enthalpy changes and solve.",
            commonErrors: ["Using different states for start/end."],
          },
        },
        {
          id: "ciecy-u5-hess-law-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives standard enthalpies of formation. Use Hess's law to calculate the enthalpy change for $C(s) + 2H_2(g) \\rightarrow CH_4(g)$.",
          figure: acctTable(
            ["Substance", "ΔHf (kJ/mol)"],
            [
              ["C(s)", "0"],
              ["H₂(g)", "0"],
              ["CH₄(g)", "−75"],
              ["CO₂(g)", "−394"],
              ["H₂O(l)", "−286"],
            ],
            { caption: "ΔH = ΣΔHf(products) − ΣΔHf(reactants); elements = 0." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hess's law",
                statement:
                  "ΔH depends only on the states of reactants and products, not the route — use formation enthalpies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Products formed from elements: only CH₄ contributes.",
                working:
                  "\\Sigma \\Delta H_f(\\text{products}) = -75\\ \\text{kJ/mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Reactants are elements in standard state → ΔHf = 0.",
                working: "\\Sigma \\Delta H_f(\\text{reactants}) = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply Hess's law.",
                working: "\\Delta H = -75 - 0 = -75\\ \\text{kJ/mol}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Negative → formation of methane is exothermic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -75\\ \\text{kJ/mol}$.",
            commonErrors: [
              "Forgetting that elemental reactants have ΔHf = 0.",
              "Subtracting in the wrong order — products minus reactants.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u5-calorimetry-hess-notes",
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
