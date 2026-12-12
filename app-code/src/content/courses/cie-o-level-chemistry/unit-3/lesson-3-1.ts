import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  limitingReactantFigure,
  moleConceptFigure,
  titrationApparatusFigure,
  titrationCurveFigure,
} from "../figures.ts";

export const lesson131: Lesson = {
  id: "olchem-u3-lesson-3-1",
  code: "3-1",
  title: "Moles, Equations and Titrations",
  goal: "I CAN use the mole concept, balance equations, calculate reacting masses and perform titration calculations.",
  standards: ["5070 3.1", "5070 3.2", "5070 3.3"],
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
      id: "olchem-u3-moles",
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
              ["Substance", "Coefficient", "Mole ratio"],
              [
                ["H₂", "2", "2"],
                ["O₂", "1", "1"],
                ["H₂O", "2", "2"],
              ],
              {
                title: "2H₂ + O₂ → 2H₂O",
                caption: "Coefficients give the mole ratio: 2 : 1 : 2.",
              },
            ),
            body: "Coefficients give mole ratios: 2H₂ + O₂ → 2H₂O means 2 mol H₂ : 1 mol O₂ : 2 mol H₂O. Use ratios to convert between substances.",
          },
          {
            heading: "Limiting reactant",
            figure: limitingReactantFigure({
              a: "H₂",
              b: "O₂",
              product: "H₂O",
              aCount: 6,
              bCount: 4,
              caption:
                "O₂ runs out first — it is the limiting reactant and sets the product amount.",
            }),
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
            caption: "n = m ÷ Mr = 4.0 ÷ 40 = 0.1 mol of NaOH.",
          }),
          solution: "n = 4.0 / 40 = 0.1 mol.",
        },
      },
      questions: [
        {
          id: "olchem-u3-moles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is one mole of a substance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 mole of electrons" },
              { id: "b", text: "6.02 × 10²³ particles" },
              { id: "c", text: "1 gram of substance" },
              { id: "d", text: "1 dm³ of gas" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** 6.02 × 10²³ particles",
            commonErrors: ["Confusing mole with gram."],
          },
        },
        {
          id: "olchem-u3-moles-q2",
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
          id: "olchem-u3-moles-q3",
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
          id: "olchem-u3-moles-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Calculate the mass of water produced when 2 mol of H₂ burns in excess O₂.",
          figure: acctTable(
            ["Substance", "Equation coefficient", "Moles used"],
            [
              ["H₂", "2", "2"],
              ["O₂", "1", "1"],
              ["H₂O", "2", "?"],
            ],
            {
              title: "2H₂ + O₂ → 2H₂O",
              caption: "Use the mole ratio, then m = n × Mr.",
            },
          ),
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
          id: "olchem-u3-moles-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which expression gives the number of moles of a substance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "n = Mr ÷ mass" },
              { id: "b", text: "n = mass ÷ Mr" },
              { id: "c", text: "n = mass + Mr" },
              { id: "d", text: "n = mass × Mr" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = m / Mr." },
            ],
            steps: [
              {
                reasoning: "Moles are mass divided by molar mass.",
                working: "n = \\frac{m}{M_r}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** n = mass ÷ Mr",
            commonErrors: ["Multiplying mass by Mr."],
          },
        },
        {
          id: "olchem-u3-moles-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the Avogadro constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "9.11 × 10⁻³¹" },
              { id: "b", text: "3.00 × 10²³" },
              { id: "c", text: "1.00 × 10²³" },
              { id: "d", text: "6.02 × 10²³" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Avogadro constant",
                statement: "6.02 × 10²³ particles per mole.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the value.",
                working: "N_A = 6.02 \\times 10^{23}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 6.02 × 10²³",
            commonErrors: ["Confusing it with the electron mass."],
          },
        },
        {
          id: "olchem-u3-moles-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "At RTP, what volume does 1 mol of a gas occupy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 dm³" },
              { id: "b", text: "1 dm³" },
              { id: "c", text: "24 dm³" },
              { id: "d", text: "22.4 dm³" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molar volume",
                statement: "24 dm³/mol at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "Recall RTP molar volume.",
                working: "V_m = 24\\ \\text{dm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 24 dm³",
            commonErrors: ["Using the STP value 22.4 dm³."],
          },
        },
        {
          id: "olchem-u3-moles-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a balanced equation, the coefficients represent:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mole ratios" },
              { id: "b", text: "Numbers of atoms only" },
              { id: "c", text: "Volume ratios only" },
              { id: "d", text: "Mass ratios" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Balanced equations",
                statement: "Coefficients give mole ratios.",
              },
            ],
            steps: [
              {
                reasoning: "Equation coefficients are mole ratios.",
                working: "\\text{coefficients} = \\text{mole ratio}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Mole ratios",
            commonErrors: ["Treating coefficients as masses."],
          },
        },
        {
          id: "olchem-u3-moles-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For 2H₂ + O₂ → 2H₂O, how many moles of H₂O are produced from 1 mol of O₂?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4 mol" },
              { id: "b", text: "3 mol" },
              { id: "c", text: "1 mol" },
              { id: "d", text: "2 mol" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equation ratio",
                statement: "1 mol O₂ gives 2 mol H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Use the 1:2 ratio for O₂ to H₂O.",
                working: "1\\text{ O}_2 \\rightarrow 2\\text{ H}_2\\text{O}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** 2 mol",
            commonErrors: ["Using the H₂ coefficient for O₂."],
          },
        },
        {
          id: "olchem-u3-moles-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many moles are in 12 g of carbon? (Ar of C = 12)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "mol" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = m / Mr." },
            ],
            steps: [
              {
                reasoning: "Divide mass by molar mass.",
                working: "n = \\frac{12}{12}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1 mol",
            commonErrors: ["Using 6 as the molar mass of carbon."],
          },
        },
        {
          id: "olchem-u3-moles-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the mass of 0.5 mol of NaCl? (Mr = 58.5)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 29.25, unit: "g" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass", statement: "m = n × Mr." },
            ],
            steps: [
              {
                reasoning: "Multiply moles by molar mass.",
                working: "m = 0.5 \\times 58.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "29.25 g",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olchem-u3-moles-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of gas occupy 48 dm³ at RTP?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "n = V / 24 dm³ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "Divide volume by molar volume.",
                working: "n = \\frac{48}{24}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: ["Multiplying by 24 instead of dividing."],
          },
        },
        {
          id: "olchem-u3-moles-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For 2H₂ + O₂ → 2H₂O, 2 mol of H₂ reacts completely.",
          figure: acctTable(
            ["Substance", "Mole ratio", "Moles reacted"],
            [
              ["H₂", "2", "2"],
              ["O₂", "1", "?"],
              ["H₂O", "2", "?"],
            ],
            { caption: "Complete the mole-ratio table." },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2, unit: "mol H₂O" },
              { label: "b", answer: 1, unit: "mol O₂" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equation ratio",
                statement: "2 mol H₂ needs 1 mol O₂ and forms 2 mol H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Use 2:1:2 mole ratio.",
                working:
                  "2\\text{ H}_2 : 1\\text{ O}_2 : 2\\text{ H}_2\\text{O}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So 1 mol O₂ is needed and 2 mol H₂O forms.",
                working: "1\\text{ O}_2, 2\\text{ H}_2\\text{O}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 mol (b) 1 mol",
            commonErrors: ["In (b) using 2 mol O₂ instead of 1."],
          },
        },
        {
          id: "olchem-u3-moles-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how the coefficients in a balanced equation are used in mole calculations.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equation ratios",
                statement:
                  "Coefficients give mole ratios between reactants and products.",
              },
            ],
            steps: [
              {
                reasoning: "Read the balanced equation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Coefficients show the mole ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use the ratio to convert moles of one substance to another.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The coefficients give the mole ratio, allowing moles of a known substance to be converted into moles of another substance in the reaction.",
            commonErrors: ["Using coefficients as masses directly."],
          },
        },
        {
          id: "olchem-u3-moles-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the mass of water produced when 4 g of hydrogen burns completely in oxygen. (H₂ = 2, H₂O = 18)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "n = m/Mr; use equation ratio; m = n × Mr.",
              },
            ],
            steps: [
              {
                reasoning: "Moles of H₂ = 4/2 = 2 mol.",
                working: "n = \\frac{4}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation gives 2 mol H₂O from 2 mol H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = 2 × 18.",
                working: "m = 2 \\times 18",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 36 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "36 g",
            commonErrors: ["Using Mr of H₂ instead of H₂O for the product."],
          },
        },
        {
          id: "olchem-u3-moles-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "For the reaction 2H₂ + O₂ → 2H₂O, 4 mol of hydrogen reacts with excess oxygen.",
          figure: acctTable(
            ["Substance", "Coefficient", "Moles"],
            [
              ["H₂", "2", "4"],
              ["O₂", "1", "?"],
              ["H₂O", "2", "?"],
            ],
            {
              title: "2H₂ + O₂ → 2H₂O",
              caption: "Scale the ratio to 4 mol H₂.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "State the mole ratio of H₂ : O₂ : H₂O.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the moles of O₂ needed.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the mass of water formed (Mr = 18).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "Coefficients give mole ratios; m = n × Mr.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The ratio is 2 : 1 : 2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State all three substances correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "4 mol H₂ needs half as much O₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 2 mol O₂.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "4 mol H₂ gives 4 mol H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Mass = 4 × 18 = 72 g.",
                working: "4 \\times 18 = 72",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2:1:2 (b) 2 mol O₂ (c) 72 g",
            commonErrors: ["In (c) using 4 mol but Mr of hydrogen."],
          },
        },
      ],
    },
    {
      id: "olchem-u3-titration",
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
              ["Quantity", "Mass / value"],
              [
                ["Theoretical yield", "20 g"],
                ["Actual yield", "15 g"],
                ["Percentage yield", "75%"],
              ],
              {
                caption:
                  "% yield = (actual ÷ theoretical) × 100 — always below 100%.",
              },
            ),
            body: "**% yield = (actual yield ÷ theoretical yield) × 100**. Always < 100% due to losses, side reactions, incomplete reaction.",
          },
          {
            heading: "Limiting reactant example",
            figure: limitingReactantFigure({
              a: "H₂",
              b: "O₂",
              product: "H₂O",
              aCount: 5,
              bCount: 2,
              caption:
                "5 mol H₂ needs 2.5 mol O₂ but only 2 is available → O₂ is limiting.",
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
          figure: acctTable(
            ["Quantity", "NaOH", "HCl"],
            [
              ["Volume", "25 cm³", "20 cm³"],
              ["Concentration", "0.1 mol/dm³", "?"],
              ["Moles", "0.0025 mol", "0.0025 mol"],
            ],
            {
              title: "NaOH + HCl → NaCl + H₂O (1:1)",
              caption: "n = c × V; equal moles → c(HCl) = 0.0025 ÷ 0.020.",
            },
          ),
          solution:
            "n(NaOH) = 0.1 × 0.025 = 0.0025 mol = n(HCl). c(HCl) = 0.0025/0.020 = 0.125 mol/dm³.",
        },
      },
      questions: [
        {
          id: "olchem-u3-titration-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the indicator show in a titration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The temperature" },
              { id: "b", text: "The concentration of acid" },
              { id: "c", text: "The endpoint of neutralisation" },
              { id: "d", text: "The start of the reaction" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** The endpoint of neutralisation",
            commonErrors: ["Saying 'start' — it marks completion."],
          },
        },
        {
          id: "olchem-u3-titration-q2",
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
          id: "olchem-u3-titration-q3",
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
          id: "olchem-u3-titration-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "20 cm³ of 0.5 mol/dm³ NaOH is neutralised by HCl. Calculate the HCl concentration if 25 cm³ is needed (1:1 ratio).",
          figure: acctTable(
            ["Quantity", "NaOH", "HCl"],
            [
              ["Volume", "20 cm³", "25 cm³"],
              ["Concentration", "0.5 mol/dm³", "?"],
              ["Moles", "?", "?"],
            ],
            {
              title: "NaOH + HCl → NaCl + H₂O",
              caption: "1:1 ratio — moles of NaOH = moles of HCl.",
            },
          ),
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
          id: "olchem-u3-titration-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which expression gives moles from concentration and volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "n = V ÷ c" },
              { id: "b", text: "n = c ÷ V" },
              { id: "c", text: "n = c × V" },
              { id: "d", text: "n = c + V" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles from concentration",
                statement: "n = cV with V in dm³.",
              },
            ],
            steps: [
              {
                reasoning: "Concentration is moles per volume.",
                working: "n = c \\times V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** n = c × V",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olchem-u3-titration-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the units of concentration in mol/dm³?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mol/cm³" },
              { id: "b", text: "mol/dm³" },
              { id: "c", text: "g/dm³" },
              { id: "d", text: "g/mol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Concentration",
                statement: "Moles of solute per dm³ of solution.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the unit.",
                working: "\\text{mol dm}^{-3}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** mol/dm³",
            commonErrors: ["Using mass concentration units."],
          },
        },
        {
          id: "olchem-u3-titration-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does a colour change of the indicator show in a titration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The endpoint of neutralisation" },
              { id: "b", text: "The temperature of the mixture" },
              { id: "c", text: "The mass of the acid" },
              { id: "d", text: "The start of the reaction" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Indicator",
                statement: "Colour change marks the endpoint.",
              },
            ],
            steps: [
              {
                reasoning: "The endpoint indicates neutralisation is complete.",
                working: "\\text{colour change} = \\text{endpoint}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The endpoint of neutralisation",
            commonErrors: ["Saying it shows the start of the reaction."],
          },
        },
        {
          id: "olchem-u3-titration-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Percentage yield is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "theoretical × actual" },
              { id: "b", text: "theoretical ÷ actual × 100" },
              { id: "c", text: "actual ÷ theoretical × 100" },
              { id: "d", text: "actual − theoretical" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage yield",
                statement: "actual/theoretical × 100.",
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
            finalAnswer: "**(c)** actual ÷ theoretical × 100",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "olchem-u3-titration-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many moles are in 25 cm³ of 0.2 mol/dm³ solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0.05 mol" },
              { id: "b", text: "5 mol" },
              { id: "c", text: "0.5 mol" },
              { id: "d", text: "0.005 mol" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = cV",
                statement: "Convert 25 cm³ to 0.025 dm³ first.",
              },
            ],
            steps: [
              {
                reasoning: "n = 0.2 × 0.025.",
                working: "0.2 \\times 0.025 = 0.005",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** 0.005 mol",
            commonErrors: ["Using 25 instead of 0.025 dm³."],
          },
        },
        {
          id: "olchem-u3-titration-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Calculate the moles in 100 cm³ of 0.1 mol/dm³ solution.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.01, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = cV",
                statement: "100 cm³ = 0.100 dm³.",
              },
            ],
            steps: [
              {
                reasoning: "Convert volume then multiply.",
                working: "n = 0.1 \\times 0.100",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.01 mol",
            commonErrors: ["Using 100 cm³ directly."],
          },
        },
        {
          id: "olchem-u3-titration-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the concentration of 0.02 mol of solute in 200 cm³ of solution?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.1, unit: "mol/dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "c = n/V with V in dm³.",
              },
            ],
            steps: [
              {
                reasoning: "V = 0.200 dm³; c = 0.02/0.200.",
                working: "c = \\frac{0.02}{0.200}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.1 mol/dm³",
            commonErrors: ["Using 200 cm³ without conversion."],
          },
        },
        {
          id: "olchem-u3-titration-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A reaction has theoretical yield 10 g and actual yield 8 g. What is the percentage yield?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 80, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage yield",
                statement: "(actual/theoretical) × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the yield formula.",
                working: "\\frac{8}{10} \\times 100",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "80%",
            commonErrors: ["Inverting actual and theoretical."],
          },
        },
        {
          id: "olchem-u3-titration-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In a 1:1 titration, 20 cm³ of 0.25 mol/dm³ acid is neutralised by a base.",
          figure: acctTable(
            ["Quantity", "Acid", "Base"],
            [
              ["Volume", "20 cm³", "?"],
              ["Concentration", "0.25 mol/dm³", "?"],
              ["Moles", "?", "?"],
            ],
            {
              caption:
                "1:1 mole ratio — find acid moles first, then base moles.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.005, unit: "mol acid" },
              { label: "b", answer: 0.005, unit: "mol base" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n = cV; 1:1 ratio gives equal moles.",
              },
            ],
            steps: [
              {
                reasoning: "n(acid) = 0.25 × 0.020 = 0.005 mol.",
                working: "0.25 \\times 0.020",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1:1 ratio gives 0.005 mol base.",
                working: "1:1 \\Rightarrow 0.005",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.005 mol (b) 0.005 mol",
            commonErrors: ["In (b) using a 1:2 ratio."],
          },
        },
        {
          id: "olchem-u3-titration-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the main steps in a titration to find an unknown concentration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Titration",
                statement: "Measure volumes accurately and use mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Measure a known volume of one solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Add the other solution until the indicator changes colour.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use n = cV and the equation ratio to calculate concentration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Measure a known volume, titrate with the unknown until the indicator endpoint, then use n = cV and the balanced equation to calculate concentration.",
            commonErrors: ["Stopping before the indicator changes colour."],
          },
        },
        {
          id: "olchem-u3-titration-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, 20 cm³ of 0.1 mol/dm³ NaOH is neutralised by 20 cm³ of H₂SO₄. Calculate the H₂SO₄ concentration.",
          figure: acctTable(
            ["Substance", "Coefficient", "Moles"],
            [
              ["H₂SO₄", "1", "?"],
              ["NaOH", "2", "0.002"],
            ],
            {
              title: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
              caption: "The 1 : 2 ratio halves the moles of acid.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration ratio",
                statement: "1 mol H₂SO₄ reacts with 2 mol NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "n(NaOH) = 0.1 × 0.020 = 0.002 mol.",
                working: "0.1 \\times 0.020",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio 1:2 gives n(H₂SO₄) = 0.001 mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Assuming 20 cm³ acid, V = 0.020 dm³.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c = 0.001/0.020 = 0.05 mol/dm³.",
                working: "c = \\frac{0.001}{0.020}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.05 mol/dm³",
            commonErrors: ["Using a 1:1 ratio instead of 1:2."],
          },
        },
        {
          id: "olchem-u3-titration-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "20 cm³ of 0.5 mol/dm³ NaOH is neutralised by HCl in a 1:1 reaction.",
          figure: titrationApparatusFigure({
            caption:
              "Burette delivers HCl into NaOH + indicator until the colour change.",
          }),
          parts: [
            { label: "a", prompt: "Calculate moles of NaOH.", marks: 2 },
            { label: "b", prompt: "State moles of HCl needed.", marks: 1 },
            {
              label: "c",
              prompt: "If 25 cm³ of HCl is used, calculate its concentration.",
              marks: 3,
            },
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
                reasoning: "Convert 20 cm³ to 0.020 dm³.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "n = 0.5 × 0.020 = 0.01 mol.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "1:1 ratio gives 0.01 mol HCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Convert 25 cm³ to 0.025 dm³.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "c = 0.01/0.025.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "= 0.4 mol/dm³.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.01 mol (b) 0.01 mol (c) 0.4 mol/dm³",
            commonErrors: ["In (c) forgetting to convert cm³ to dm³."],
          },
        },
        {
          id: "olchem-u3-titration-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the titration curve when 25 cm³ of 0.1 mol/dm³ NaOH is titrated with hydrochloric acid.",
          figure: titrationCurveFigure({
            startPH: 13,
            endPH: 1,
            eqPH: 7,
            eqV: 25,
            maxV: 40,
            xLabel: "volume of HCl / cm³",
            caption:
              "The steep jump marks the equivalence point at 25 cm³ of HCl.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 25, unit: "cm³ HCl" },
              { label: "b", answer: 0.0025, unit: "mol NaOH" },
              { label: "c", answer: 0.1, unit: "mol/dm³ HCl" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Titration",
                statement: "n = cV; 1:1 ratio; read V from the curve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the equivalence volume from the graph: 25 cm³ HCl.",
                working: "V_{\\text{eq}} = 25\\text{ cm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "n(NaOH) = 0.1 × 0.025 = 0.0025 mol; 1:1 ratio → n(HCl) = 0.0025 mol.",
                working: "0.1 \\times 0.025 = 0.0025",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c(HCl) = 0.0025 ÷ 0.025 = 0.1 mol/dm³.",
                working: "c = \\frac{0.0025}{0.025}",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 25 cm³ (b) 0.0025 mol (c) 0.1 mol/dm³",
            commonErrors: [
              "Using 40 cm³ (end of axis) instead of the equivalence volume.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u3-stoichiometry-notes",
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
