import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  limitingReactantFigure,
  moleConceptFigure,
  titrationApparatusFigure,
  titrationCurveFigure,
} from "../figures.ts";

export const lesson131: Lesson = {
  id: "ciecy-u3-lesson-3-1",
  code: "3-1",
  title: "Moles, Equations and Titrations",
  goal: "I CAN use the mole concept, balance equations, calculate reacting masses and perform titration calculations.",
  standards: ["0654 3.1", "0654 3.2", "0654 3.3"],
  vocabulary: [
    {
      term: "Mole",
      definition:
        "Amount of substance containing 6.02 × 10²³ particles (Avogadro constant).",
    },
    {
      term: "Relative formula mass (Mr)",
      definition: "Sum of Ar values in a formula.",
    },
    {
      term: "Limiting reactant",
      definition:
        "Reactant completely used up first; determines product amount.",
    },
    {
      term: "Titration",
      definition: "Accurate volume measurement to find unknown concentration.",
    },
    {
      term: "Endpoint",
      definition:
        "Point where indicator changes colour — end of neutralisation.",
    },
    {
      term: "Empirical formula",
      definition: "Simplest whole-number ratio of atoms in a compound.",
    },
    {
      term: "Percentage yield",
      definition: "Actual yield ÷ theoretical yield × 100%.",
    },
    {
      term: "Atom economy",
      definition: "Useful product mass ÷ total reactant mass × 100%.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u3-moles",
      title: "The mole concept and equations",
      skill:
        "Calculate moles, masses and use balanced equations for reacting mass calculations.",
      lesson: {
        sections: [
          {
            heading: "The mole",
            figure: moleConceptFigure(),
            body: "1 mole = 6.02 × 10²³ particles. **n = m ÷ Mr** (moles = mass / Mr). For gases at RTP: 1 mole = 24 dm³.",
          },
          {
            heading: "Balanced equations",
            figure: acctTable(
              ["Substance", "Moles", "Mass (g)"],
              [
                ["H₂", "2", "4"],
                ["O₂", "1", "32"],
                ["H₂O", "2", "36"],
              ],
              {
                caption:
                  "2H₂ + O₂ → 2H₂O: mole ratio 2 : 1 : 2 fixes every calculation.",
              },
            ),
            body: "Coefficients give mole ratios: 2H₂ + O₂ → 2H₂O means 2 mol H₂ : 1 mol O₂ : 2 mol H₂O. Use ratios to convert between substances.",
          },
          {
            heading: "Limiting reactant",
            figure: limitingReactantFigure(),
            body: "Calculate moles of each reactant → compare ratio needed → the one that runs out first is limiting; it sets the maximum product.",
          },
        ],
        keyFormulas: [
          { name: "Moles from mass", statement: "$n = \\dfrac{m}{M_r}$" },
          {
            name: "Moles of gas at RTP",
            statement: "$V = n \\times 24\\ \\text{dm}^3$",
          },
        ],
        workedExample: {
          problem: "How many moles are in 4.0 g of NaOH (Mr = 40)?",
          figure: moleConceptFigure({
            caption:
              "n = mass ÷ molar mass — the bridge between grams and moles.",
          }),
          solution: "n = 4.0 / 40 = 0.1 mol.",
        },
      },
      questions: [
        {
          id: "ciecy-u3-moles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is one mole of a substance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 mole of electrons" },
              { id: "b", text: "1 dm³ of gas" },
              { id: "c", text: "1 gram of substance" },
              { id: "d", text: "6.02 × 10²³ particles" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mole",
                statement: "6.02×10²³ particles (Avogadro).",
              },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "N_A = 6.02 \\times 10^{23}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 6.02 × 10²³ particles",
            commonErrors: ["Confusing mole with gram."],
          },
        },
        {
          id: "ciecy-u3-moles-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the moles in 8.0 g of NaOH (Mr = 40).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = m/Mr",
                statement: "n = 8/40 = 0.2 mol.",
              },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "n = \\frac{8}{40}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "n = 0.2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.2 mol",
            commonErrors: ["Using Mr=23 (Na only) instead of 40 (NaOH)."],
          },
        },
        {
          id: "ciecy-u3-moles-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In 2H₂ + O₂ → 2H₂O, how many moles of O₂ are needed to react with 4 mol of H₂?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Equation ratios",
                statement: "2H₂ : 1O₂ ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Read ratio 2:1.",
                working: "2:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "4 mol H₂ → half as much O₂.",
                working: "4 \\times \\frac{1}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 mol.", marks: 1, markCode: "A" },
              { reasoning: "State answer.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "2 mol O₂",
            commonErrors: ["Using 2:2 ratio — coefficient of O₂ is 1."],
          },
        },
        {
          id: "ciecy-u3-moles-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Calculate the mass of water produced when 2 mol of H₂ burns in excess O₂.",
          parts: [
            { label: "a", prompt: "Write the balanced equation.", marks: 1 },
            { label: "b", prompt: "Find the mole ratio H₂ : H₂O.", marks: 2 },
            {
              label: "c",
              prompt: "Calculate moles of H₂O produced.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the mass of H₂O (Mr = 18).",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "Equation ratios → moles → mass via Mr.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "2H₂ + O₂ → 2H₂O.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "2:2 simplifies to 1:1.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "State ratio.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "2 mol H₂ → 2 mol H₂O.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Answer.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning: "m = n × Mr.",
                working: "m = 2 \\times 18",
                marks: 1,
                markCode: "M",
              },
              { part: "d", reasoning: "= 36 g.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning: "Complete with units.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Final answer.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) 2H₂+O₂→2H₂O (b) 1:1 (c) 2 mol (d) 36 g",
            commonErrors: ["In (d) forgetting units or using Mr=16 (O only)."],
          },
        },
        {
          id: "ciecy-u3-moles-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many moles are in 18 g of water? (H₂O = 18 g/mol)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "18 mol" },
              { id: "b", text: "1 mol" },
              { id: "c", text: "0.5 mol" },
              { id: "d", text: "2 mol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = m/Mr",
                statement: "n = 18/18 = 1 mol.",
              },
            ],
            steps: [
              {
                reasoning: "Divide mass by Mr.",
                working: "n = \\frac{18}{18} = 1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 1 mol",
            commonErrors: ["Using Mr=16 (O only) instead of 18."],
          },
        },
        {
          id: "ciecy-u3-moles-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the number of moles in 7.3 g of HCl. (Mr = 36.5)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = m/Mr",
                statement: "n = 7.3/36.5 = 0.2 mol.",
              },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "n = \\frac{7.3}{36.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer with unit.",
                working: "n = 0.2\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.2 mol",
            commonErrors: [
              "Rounding too early or forgetting the decimal point.",
            ],
          },
        },
        {
          id: "ciecy-u3-moles-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Balance the equation: CH₄ + O₂ → CO₂ + H₂O",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Balancing",
                statement: "Same number of each atom on both sides.",
              },
            ],
            steps: [
              {
                reasoning: "Balance C and H first, then O.",
                working: "CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State balanced equation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CH₄ + 2O₂ → CO₂ + 2H₂O",
            commonErrors: [
              "Writing CH₄ + O₂ → CO₂ + 2H₂O — oxygen not balanced.",
            ],
          },
        },
        {
          id: "ciecy-u3-moles-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For 2Mg + O₂ → 2MgO, what is the mole ratio of Mg to O₂?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 : 2" },
              { id: "b", text: "2 : 2" },
              { id: "c", text: "1 : 1" },
              { id: "d", text: "2 : 1" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Equation ratios",
                statement: "Coefficients give mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Read coefficients 2 and 1.",
                working: "2:1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 2 : 1",
            commonErrors: ["Including the coefficient of MgO instead of O₂."],
          },
        },
        {
          id: "ciecy-u3-moles-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For CaCO₃ → CaO + CO₂, calculate the volume of CO₂ produced at RTP when 0.5 mol of CaCO₃ decomposes completely.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.5, unit: "mol" },
              { label: "b", answer: 12, unit: "dm³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas volumes",
                statement: "1:1 mole ratio; 1 mol gas = 24 dm³ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "Mole ratio CaCO₃ : CO₂ is 1 : 1.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(CO₂) = 0.5 mol.",
                working: "n = 0.5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "V = n × 24.",
                working: "V = 0.5 \\times 24",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "V = 12 dm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 0.5 mol (b) 12 dm³",
            commonErrors: ["Using 22.4 dm³ (STP) instead of 24 dm³ (RTP)."],
          },
        },
        {
          id: "ciecy-u3-moles-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the mass of NaCl produced when 4.6 g of sodium reacts with excess chlorine. (Na = 23, Cl = 35.5; 2Na + Cl₂ → 2NaCl)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "n = m/Mr; mole ratio 2:2 = 1:1.",
              },
            ],
            steps: [
              {
                reasoning: "n(Na) = 4.6/23.",
                working: "n = \\frac{4.6}{23} = 0.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio 2Na : 2NaCl → n(NaCl) = 0.2 mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = n × Mr = 0.2 × 58.5.",
                working: "m = 0.2 \\times 58.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 11.7 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "11.7 g",
            commonErrors: ["Using Mr = 23 for NaCl instead of 58.5."],
          },
        },
        {
          id: "ciecy-u3-moles-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which quantity is the same for 1 mole of any gas at RTP?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mr" },
              { id: "b", text: "Mass" },
              { id: "c", text: "Volume" },
              { id: "d", text: "Density" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement:
                  "Equal moles of gas occupy equal volumes at same T and P.",
              },
            ],
            steps: [
              {
                reasoning: "Recall molar volume.",
                working: "V_m = 24\\ \\text{dm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Volume",
            commonErrors: ["Confusing mass (varies) with volume (fixed)."],
          },
        },
        {
          id: "ciecy-u3-moles-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the mass of 0.25 mol of calcium carbonate. (Mr = 100)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 25, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "m = n × Mr",
                statement: "m = 0.25 × 100 = 25 g.",
              },
            ],
            steps: [
              {
                reasoning: "Apply m = n × Mr.",
                working: "m = 0.25 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 25 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "25 g",
            commonErrors: ["Dividing by Mr instead of multiplying."],
          },
        },
        {
          id: "ciecy-u3-moles-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the formula n = m/Mr, what does Mr represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Relative molecular mass" },
              { id: "b", text: "Concentration" },
              { id: "c", text: "Number of moles" },
              { id: "d", text: "Mass in grams" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mr",
                statement: "Sum of Ar values in the formula.",
              },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "M_r = \\sum A_r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Relative molecular mass",
            commonErrors: ["Confusing Mr with actual mass m."],
          },
        },
        {
          id: "ciecy-u3-moles-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "One mole of any substance contains how many particles?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1.20 × 10²⁴" },
              { id: "b", text: "6.02 × 10²²" },
              { id: "c", text: "3.01 × 10²³" },
              { id: "d", text: "6.02 × 10²³" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Avogadro constant",
                statement: "6.02 × 10²³ mol⁻¹.",
              },
            ],
            steps: [
              {
                reasoning: "Recall value.",
                working: "N_A = 6.02 \\times 10^{23}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 6.02 × 10²³",
            commonErrors: ["Mixing up powers of ten."],
          },
        },
        {
          id: "ciecy-u3-moles-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O: (a) calculate the moles of O₂ needed to react with 6 mol of H₂; (b) calculate the mass of water formed. (Mr H₂O = 18)",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3, unit: "mol" },
              { label: "b", answer: 108, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equation ratios",
                statement: "2H₂ : 1O₂ : 2H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio 2:1 → half as much O₂.",
                working: "6 \\times \\frac{1}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "n(O₂) = 3 mol.", marks: 1, markCode: "A" },
              {
                reasoning: "Ratio 2:2 → n(H₂O) = 6 mol; m = 6 × 18.",
                working: "m = 6 \\times 18",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "m = 108 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 3 mol (b) 108 g",
            commonErrors: ["In (b) using 3 mol instead of 6 mol of water."],
          },
        },
        {
          id: "ciecy-u3-moles-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "10 g of calcium carbonate decomposes completely: CaCO₃ → CaO + CO₂. Calculate the mass of CO₂ produced. (CaCO₃ = 100, CO₂ = 44)",
          parts: [
            { label: "a", prompt: "Write the balanced equation.", marks: 1 },
            { label: "b", prompt: "Calculate moles of CaCO₃.", marks: 2 },
            { label: "c", prompt: "Calculate moles of CO₂ formed.", marks: 2 },
            { label: "d", prompt: "Calculate mass of CO₂.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1:1 ratio; m = n × Mr.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CaCO₃ → CaO + CO₂ already balanced.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "n = 10/100.",
                working: "n = \\frac{10}{100}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 0.1 mol.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Ratio 1:1 → 0.1 mol CO₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning: "m = n × Mr.",
                working: "m = 0.1 \\times 44",
                marks: 1,
                markCode: "M",
              },
              { part: "d", reasoning: "= 4.4 g.", marks: 1, markCode: "A" },
              { part: "d", reasoning: "Units g.", marks: 1, markCode: "B" },
              {
                part: "d",
                reasoning: "Final answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) CaCO₃ → CaO + CO₂ (b) 0.1 mol (c) 0.1 mol (d) 4.4 g",
            commonErrors: ["Using Mr of CaO (56) instead of CO₂ (44) in (d)."],
          },
        },
      ],
    },
    {
      id: "ciecy-u3-titration",
      title: "Titrations and percentage yield",
      skill: "Perform titration calculations and calculate percentage yield.",
      lesson: {
        sections: [
          {
            heading: "Titration calculation",
            figure: titrationApparatusFigure(),
            body: "1. Balanced equation → mole ratio.\n2. n = c × V (c in mol/dm³, V in dm³).\n3. Find unknown concentration or volume.\n\nIndicator (phenolphthalein/methyl orange) shows endpoint.",
          },
          {
            heading: "Percentage yield",
            figure: acctTable(
              ["Quantity", "Value"],
              [
                ["Theoretical yield", "Mass predicted from the equation"],
                ["Actual yield", "Mass actually obtained"],
                [
                  "% yield",
                  "$\\dfrac{\\text{actual}}{\\text{theoretical}} \\times 100$",
                ],
              ],
              { caption: "Yield is always below 100% — some product is lost." },
            ),
            body: "**% yield = (actual yield ÷ theoretical yield) × 100**. Always < 100% due to losses, side reactions, incomplete reaction.",
          },
          {
            heading: "Limiting reactant example",
            figure: limitingReactantFigure({
              caption:
                "The reactant used up first stops the reaction — it is limiting.",
            }),
            body: "5 mol H₂ + 2 mol O₂ → need 2.5 O₂ per 5 H₂ but only 2 available → **O₂ limiting** → produces 4 mol H₂O, leaves 1 mol H₂ unused.",
          },
        ],
        keyFormulas: [
          {
            name: "Moles from concentration",
            statement: "$n = c \\times V$ ($V$ in dm³)",
          },
          {
            name: "Percentage yield",
            statement:
              "$\\%\\text{yield} = \\dfrac{\\text{actual}}{\\text{theoretical}} \\times 100$",
          },
        ],
        workedExample: {
          problem:
            "25 cm³ of 0.1 mol/dm³ NaOH neutralises 20 cm³ HCl. Find HCl concentration (1:1 ratio).",
          figure: titrationApparatusFigure({
            caption:
              "Burette delivers acid; the flask holds alkali + indicator until the endpoint.",
          }),
          solution:
            "n(NaOH) = 0.1 × 0.025 = 0.0025 mol = n(HCl). c(HCl) = 0.0025/0.020 = 0.125 mol/dm³.",
        },
      },
      questions: [
        {
          id: "ciecy-u3-titration-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the indicator show in a titration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The endpoint of neutralisation" },
              { id: "b", text: "The concentration of acid" },
              { id: "c", text: "The temperature" },
              { id: "d", text: "The start of the reaction" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Indicator",
                statement: "Colour change = endpoint.",
              },
            ],
            steps: [
              {
                reasoning: "Recall purpose.",
                working: "\\text{endpoint}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The endpoint of neutralisation",
            commonErrors: ["Saying 'start' — it marks completion."],
          },
        },
        {
          id: "ciecy-u3-titration-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate moles in 50 cm³ of 0.2 mol/dm³ solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = cV",
                statement: "n = 0.2 × 0.050 = 0.01 mol.",
              },
            ],
            steps: [
              {
                reasoning: "Convert cm³ to dm³.",
                working: "50 \\text{cm}^3 = 0.050 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate.",
                working: "n = 0.2 \\times 0.050 = 0.01",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.01 mol",
            commonErrors: [
              "Using 50 instead of 0.050 — cm³ must convert to dm³.",
            ],
          },
        },
        {
          id: "ciecy-u3-titration-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A reaction has theoretical yield 20 g but actual yield 15 g. Calculate percentage yield.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "% yield",
                statement: "(actual/theoretical) × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "\\frac{15}{20} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 75%.", marks: 1, markCode: "A" },
              { reasoning: "State with %.", marks: 1, markCode: "B" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "75%",
            commonErrors: ["Inverting the ratio → 133%."],
          },
        },
        {
          id: "ciecy-u3-titration-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "20 cm³ of 0.5 mol/dm³ NaOH is neutralised by HCl. Calculate the HCl concentration if 25 cm³ is needed (1:1 ratio).",
          parts: [
            { label: "a", prompt: "Calculate moles of NaOH.", marks: 3 },
            {
              label: "b",
              prompt: "State the mole ratio NaOH : HCl.",
              marks: 1,
            },
            { label: "c", prompt: "Calculate moles of HCl.", marks: 2 },
            { label: "d", prompt: "Calculate HCl concentration.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n = cV; 1:1 ratio; c = n/V.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Convert volume.",
                working: "20 \\text{cm}^3 = 0.020 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "n = 0.5 × 0.020.",
                working: "n = 0.01",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Answer.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "1:1 ratio.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "n(HCl) = 0.01 mol.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning: "Convert HCl volume.",
                working: "25 \\text{cm}^3 = 0.025 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "c = n/V = 0.01/0.025.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "= 0.4 mol/dm³.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.01 mol (b) 1:1 (c) 0.01 mol (d) 0.4 mol/dm³",
            commonErrors: ["In (d) forgetting to convert cm³ to dm³."],
          },
        },
        {
          id: "ciecy-u3-titration-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the formula n = c × V, which unit must the volume V be in?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "m³" },
              { id: "b", text: "cm³" },
              { id: "c", text: "dm³" },
              { id: "d", text: "mol/dm³" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "n = cV",
                statement: "c in mol/dm³ so V must be in dm³.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Concentration is per dm³, so volume must be in dm³.",
                working: "V \\text{ in dm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** dm³",
            commonErrors: ["Using cm³ without converting to dm³."],
          },
        },
        {
          id: "ciecy-u3-titration-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the moles of NaOH in 25.0 cm³ of 0.40 mol/dm³ solution.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.01, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = cV",
                statement: "n = 0.40 × 0.0250 = 0.010 mol.",
              },
            ],
            steps: [
              {
                reasoning: "Convert volume to dm³.",
                working: "25.0 \\text{cm}^3 = 0.0250 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n = c × V.",
                working: "n = 0.40 \\times 0.0250 = 0.010",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.010 mol",
            commonErrors: ["Using 25.0 instead of 0.0250 for the volume."],
          },
        },
        {
          id: "ciecy-u3-titration-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is the percentage yield of a reaction always less than 100%?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All the reactants are always used up" },
              {
                id: "b",
                text: "The indicator changes colour during the reaction",
              },
              { id: "c", text: "Some product is lost or side reactions occur" },
              {
                id: "d",
                text: "The theoretical yield is always calculated incorrectly",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage yield",
                statement:
                  "Actual < theoretical due to losses, incomplete reaction or side reactions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Product can be lost in transfer and side reactions reduce yield.",
                working: "\\text{losses} \\rightarrow \\%\\text{yield} < 100",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Some product is lost or side reactions occur",
            commonErrors: ["Saying yield can exceed 100% — it cannot."],
          },
        },
        {
          id: "ciecy-u3-titration-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A reaction has a theoretical yield of 30 g. The actual yield is 24 g. Calculate the percentage yield.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 80, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "% yield",
                statement: "% yield = (actual ÷ theoretical) × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{24}{30} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 80%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "80%",
            commonErrors: ["Inverting the ratio to give 125%."],
          },
        },
        {
          id: "ciecy-u3-titration-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a chemical reaction, the limiting reactant is the one that…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "is completely used up first" },
              { id: "b", text: "has the highest Mr" },
              { id: "c", text: "produces the most product" },
              { id: "d", text: "is present in the largest mass" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Limiting reactant",
                statement: "Reactant used up first; sets maximum product.",
              },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "\\text{used up first}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** is completely used up first",
            commonErrors: [
              "Confusing limiting reactant with the excess reactant.",
            ],
          },
        },
        {
          id: "ciecy-u3-titration-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why the actual yield of a reaction is usually less than the theoretical yield.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage yield",
                statement:
                  "Losses and side reactions mean actual < theoretical.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Product can be lost during transfer or remain in the apparatus.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The reaction may be incomplete or side reactions may occur.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Product is lost during handling, the reaction may not go to completion, and side reactions can reduce the amount of desired product.",
            commonErrors: [
              "Saying the theoretical yield is wrong — it assumes 100% efficient reaction.",
            ],
          },
        },
        {
          id: "ciecy-u3-titration-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. 25.0 cm³ of 0.20 mol/dm³ NaOH is neutralised by H₂SO₄. 20.0 cm³ of the acid is needed. (a) Calculate the moles of NaOH. (b) Calculate the moles of H₂SO₄. (c) Calculate the concentration of the H₂SO₄ in mol/dm³.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.005, unit: "mol" },
              { label: "b", answer: 0.0025, unit: "mol" },
              { label: "c", answer: 0.125, unit: "mol/dm³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration with ratio",
                statement: "n = cV; mole ratio 1 H₂SO₄ : 2 NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "n(NaOH) = 0.20 × 0.0250.",
                working: "n = 0.20 \\times 0.0250 = 0.005",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio 1:2 → half as much H₂SO₄.",
                working: "n(H_2SO_4) = 0.005 \\times \\frac{1}{2} = 0.0025",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert acid volume and apply c = n/V.",
                working: "c = \\frac{0.0025}{0.020}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "c = 0.125 mol/dm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 0.005 mol (b) 0.0025 mol (c) 0.125 mol/dm³",
            commonErrors: ["Using a 1:1 ratio instead of 1:2 for H₂SO₄."],
          },
        },
        {
          id: "ciecy-u3-titration-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "15.0 cm³ of 0.40 mol/dm³ NaOH is neutralised by H₂SO₄ (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O). Calculate the volume of 0.10 mol/dm³ H₂SO₄ required.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration with ratio",
                statement: "n = cV; ratio 1 H₂SO₄ : 2 NaOH; V = n/c.",
              },
            ],
            steps: [
              {
                reasoning: "n(NaOH) = 0.40 × 0.0150.",
                working: "n = 0.40 \\times 0.0150 = 0.006",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio 2:1 → n(H₂SO₄) = 0.003 mol.",
                working: "n = 0.006 \\times \\frac{1}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V = n/c.",
                working: "V = \\frac{0.003}{0.10} = 0.030 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 30 cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "30 cm³",
            commonErrors: [
              "Using a 1:1 ratio — H₂SO₄ has two replaceable H⁺ ions.",
            ],
          },
        },
        {
          id: "ciecy-u3-titration-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a titration, which solution is normally placed in the burette?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The solution of known concentration" },
              { id: "b", text: "Distilled water" },
              { id: "c", text: "The indicator solution" },
              { id: "d", text: "The solution of unknown concentration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement:
                  "The burette holds the solution of known concentration (the titrant).",
              },
            ],
            steps: [
              {
                reasoning:
                  "The burette measures variable volume of the known solution.",
                working: "\\text{burette} = \\text{known}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The solution of known concentration",
            commonErrors: [
              "Putting the unknown in the burette — the pipette delivers the fixed unknown volume.",
            ],
          },
        },
        {
          id: "ciecy-u3-titration-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "The theoretical yield of a reaction is 40 g but only 30 g of product is obtained. Calculate the percentage yield.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 75, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "% yield",
                statement: "% yield = (30 ÷ 40) × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "\\frac{30}{40} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 75%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "75%",
            commonErrors: ["Giving the answer as 1.33 or 133% by inverting."],
          },
        },
        {
          id: "ciecy-u3-titration-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which expression gives the percentage yield of a reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "actual yield × theoretical yield" },
              { id: "b", text: "theoretical yield − actual yield" },
              { id: "c", text: "(actual yield ÷ theoretical yield) × 100" },
              { id: "d", text: "(theoretical yield ÷ actual yield) × 100" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "% yield",
                statement: "actual ÷ theoretical × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the formula.",
                working:
                  "\\%\\text{yield} = \\frac{\\text{actual}}{\\text{theoretical}} \\times 100",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** (actual yield ÷ theoretical yield) × 100",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "ciecy-u3-titration-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "25.0 cm³ of NaOH solution is neutralised by H₂SO₄ in the reaction H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. 20.0 cm³ of 0.10 mol/dm³ H₂SO₄ is required.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the moles of H₂SO₄ used.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Use the mole ratio to find the moles of NaOH.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Calculate the concentration of the NaOH solution in mol/dm³.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration with ratio",
                statement: "n = cV; ratio 1 H₂SO₄ : 2 NaOH; c = n/V.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Convert volume.",
                working: "20.0 \\text{cm}^3 = 0.020 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "n = c × V.",
                working: "n = 0.10 \\times 0.020 = 0.002",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Answer.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Ratio 1:2 → twice as much NaOH.",
                working: "n(NaOH) = 0.002 \\times 2",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 0.004 mol.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "State with unit.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Convert NaOH volume.",
                working: "25.0 \\text{cm}^3 = 0.025 \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "c = n/V.",
                working: "c = \\frac{0.004}{0.025}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "= 0.16 mol/dm³.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.002 mol (b) 0.004 mol (c) 0.16 mol/dm³",
            commonErrors: [
              "In (b) using a 1:1 ratio — H₂SO₄ provides 2 H⁺ per molecule.",
            ],
          },
        },
        {
          id: "ciecy-u3-titration-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows a pH curve for the titration of hydrochloric acid with sodium hydroxide using universal indicator. Use the curve to answer the questions.",
          figure: titrationCurveFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Titration",
                statement:
                  "A known volume of one solution is added to another until the reaction is just complete (endpoint).",
              },
              {
                kind: "property",
                name: "pH curve",
                statement:
                  "pH rises steeply near the endpoint; the steepest point is the equivalence point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Before the endpoint, excess acid keeps pH low; after, excess alkali raises pH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The steepest rise marks the equivalence point — moles acid = moles alkali.",
                working: "n_{\\text{acid}} = n_{\\text{alkali}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At equivalence the solution is neutral (pH ≈ 7) for strong acid + strong base.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Reading the volume at the equivalence point allows c = n/V for the unknown.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "The curve is S-shaped; the steep section is the equivalence point where moles of acid equal moles of alkali — use the volume there to calculate concentration.",
            commonErrors: [
              "Confusing the endpoint (indicator colour change) with the equivalence point (equal moles).",
              "Reading the pH value instead of the volume at the equivalence point.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u3-stoichiometry-notes",
      title: "Moles, equations and titrations — revision notes",
      summary: "n = m/Mr, n = cV, equation ratios, limiting reactant, % yield.",
      sections: [
        {
          heading: "Key formulas",
          body: "n = m/Mr; n = cV (V in dm³); gas at RTP: V = 24n dm³. Equation coefficients = mole ratios. % yield = actual/theoretical × 100.",
        },
        {
          heading: "Exam technique",
          body: "- Always convert cm³ → dm³ before n = cV.\n- Identify limiting reactant by comparing moles to equation ratio.",
        },
      ],
    },
  ],
};
