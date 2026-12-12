import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  gasJarsFigure,
  limitingReactantFigure,
} from "../figures.ts";

export const lesson133: Lesson = {
  id: "olchem-u3-lesson-3-3",
  code: "3-3",
  title: "Limiting Reactants and Chemical Formulae",
  goal: "I CAN identify limiting reactants and determine empirical and molecular formulae.",
  standards: ["5070 3.3"],
  vocabulary: [
    {
      term: "Limiting reactant",
      definition:
        "Reactant completely used up first — determines product amount.",
    },
    {
      term: "Excess reactant",
      definition:
        "Reactant present in more than needed — remains after reaction.",
    },
    {
      term: "Empirical formula",
      definition: "Simplest whole-number ratio of atoms in a compound.",
    },
    {
      term: "Molecular formula",
      definition:
        "Actual number of atoms in a molecule (multiple of empirical).",
    },
    {
      term: "Avogadro's law",
      definition: "Equal volumes of gases at same T and P contain equal moles.",
    },
    {
      term: "Molar volume",
      definition:
        "Volume of 1 mol of gas = 24 dm³ at room temperature and pressure.",
    },
    {
      term: "Percentage composition",
      definition: "Percentage by mass of each element in a compound.",
    },
    {
      term: "Hydrated salt",
      definition: "Salt with water of crystallisation, e.g. CuSO₄·5H₂O.",
    },
  ],
  concepts: [
    {
      id: "olchem-u3-limiting-reactants",
      title: "Limiting reactants",
      skill: "Identify the limiting reactant and calculate product yield.",
      lesson: {
        sections: [
          {
            heading: "The concept",
            figure: limitingReactantFigure({
              a: "H₂",
              b: "O₂",
              product: "H₂O",
              aCount: 6,
              bCount: 4,
              caption:
                "The limiting reactant is used up completely; the excess remains.",
            }),
            body: "The reaction stops when one reactant runs out. That reactant is the **limiting reactant** — it sets the maximum product. The other is in **excess**.",
          },
          {
            heading: "Identifying it",
            figure: acctTable(
              ["Substance", "Moles present", "Needed for reaction"],
              [
                ["H₂", "4", "4"],
                ["O₂", "1", "2"],
              ],
              {
                title: "2H₂ + O₂ → 2H₂O",
                caption:
                  "4 mol H₂ needs 2 mol O₂ but only 1 is available → O₂ is limiting.",
              },
            ),
            body: "Compare moles of each reactant against the equation ratio. The one that would run out first is limiting.\n\nExample: 2H₂ + O₂ → 2H₂O. If you have 4 mol H₂ and 1 mol O₂: H₂ needs 2 mol O₂ per 4 mol H₂, but only 1 available → O₂ limiting.",
          },
          {
            heading: "Product calculation",
            figure: acctTable(
              ["Substance", "Mole ratio", "Moles used"],
              [
                ["Limiting reactant", "from equation", "x"],
                ["Product", "ratio × x", "?"],
              ],
              {
                caption:
                  "Only the limiting reactant sets how much product can form.",
              },
            ),
            body: "Only the limiting reactant determines product. Calculate moles of product from limiting reactant's mole ratio.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "In 2H₂ + O₂ → 2H₂O, 2 mol H₂ reacts with 2 mol O₂. Which is limiting and how much H₂O forms?",
          figure: acctTable(
            ["Substance", "Moles present", "Moles needed"],
            [
              ["H₂", "2", "2"],
              ["O₂", "2", "1"],
            ],
            {
              title: "2H₂ + O₂ → 2H₂O",
              caption: "H₂O formed = 2 mol = 36 g; O₂ is in excess.",
            },
          ),
          solution:
            "2 mol H₂ needs 1 mol O₂; 2 mol O₂ available — O₂ in excess. H₂ limiting → 2 mol H₂O = 36 g.",
        },
      },
      questions: [
        {
          id: "olchem-u3-limiting-reactants-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the limiting reactant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reactant used up first" },
              { id: "b", text: "Reactant in excess" },
              { id: "c", text: "Product formed" },
              { id: "d", text: "Catalyst" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Limiting reactant",
                statement: "Used up first, sets product yield.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{runs out first}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Reactant used up first",
            commonErrors: ["Confusing with excess reactant."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "For N₂ + 3H₂ → 2NH₃, identify the limiting reactant when 1 mol N₂ reacts with 3 mol H₂.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limiting",
                statement: "Compare mole ratio to equation.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio needed: 1 N₂ : 3 H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Exact ratio → neither in excess; both fully used.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Neither is in excess — the amounts match the 1:3 ratio exactly, so both are fully consumed (stoichiometric mixture).",
            commonErrors: [
              "Picking one arbitrarily — exact ratio means no excess.",
            ],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O, 8 g H₂ reacts with 64 g O₂. Identify the limiting reactant. (H₂=2, O₂=32)",
          figure: acctTable(
            ["Substance", "Mass (g)", "Molar mass", "Moles"],
            [
              ["H₂", "8", "2", "?"],
              ["O₂", "64", "32", "?"],
            ],
            {
              title: "2H₂ + O₂ → 2H₂O",
              caption: "Convert to moles, then compare with the 2:1 ratio.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limiting",
                statement: "Convert to moles, compare ratio.",
              },
            ],
            steps: [
              { reasoning: "n(H₂) = 8/2 = 4 mol.", marks: 1, markCode: "M" },
              { reasoning: "n(O₂) = 64/32 = 2 mol.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "4 mol H₂ needs 2 mol O₂ — exact match; both limiting.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Both reactants are exactly in the 2:1 ratio — neither is in excess (stoichiometric mixture).",
            commonErrors: ["Assuming H₂ always limiting — check moles."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "For CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, 10 g CaCO₃ reacts with excess HCl. Calculate mass of CO₂ produced. (CaCO₃=100, CO₂=44)",
          figure: acctTable(
            ["Substance", "Coefficient", "Moles"],
            [
              ["CaCO₃", "1", "?"],
              ["HCl", "2", "excess"],
              ["CO₂", "1", "?"],
            ],
            {
              caption: "CaCO₃ is limiting — use its moles for the product.",
            },
          ),
          parts: [
            { label: "a", prompt: "Find moles of CaCO₃.", marks: 2 },
            {
              label: "b",
              prompt: "Use mole ratio to find moles of CO₂.",
              marks: 3,
            },
            { label: "c", prompt: "Calculate mass of CO₂.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1:1 mole ratio CaCO₃:CO₂.",
              },
            ],
            steps: [
              { part: "a", reasoning: "n = 10/100.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "= 0.1 mol.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Ratio 1:1 → 0.1 mol CO₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "State.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "m = 0.1 × 44.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 4.4 g.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Unit g.", marks: 1, markCode: "B" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 0.1 mol (b) 0.1 mol (c) 4.4 g",
            commonErrors: ["In (b) using wrong coefficient ratio."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which reactant is in excess?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The catalyst" },
              { id: "b", text: "The one used up first" },
              { id: "c", text: "The one that remains after the reaction" },
              { id: "d", text: "The one that forms the product" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Excess reactant",
                statement: "More than needed, so some remains.",
              },
            ],
            steps: [
              {
                reasoning: "Excess reactant is not completely used.",
                working: "\\text{excess remains}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The one that remains after the reaction",
            commonErrors: ["Confusing excess with limiting reactant."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The limiting reactant determines:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The colour of the product" },
              { id: "b", text: "The maximum amount of product" },
              { id: "c", text: "The temperature of the reaction" },
              { id: "d", text: "The catalyst used" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limiting reactant",
                statement: "It runs out first and sets yield.",
              },
            ],
            steps: [
              {
                reasoning: "Product amount depends on the limiting reactant.",
                working: "\\text{limiting} \\rightarrow \\text{yield}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The maximum amount of product",
            commonErrors: ["Saying it determines the reaction rate."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "To identify the limiting reactant, you should compare:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The moles of reactants with the equation ratio",
              },
              { id: "b", text: "The colours of the reactants" },
              { id: "c", text: "The temperature of each reactant" },
              { id: "d", text: "The masses only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Limiting reactant",
                statement: "Convert amounts to moles and compare ratios.",
              },
            ],
            steps: [
              {
                reasoning: "Moles must be compared with the equation.",
                working: "\\text{moles vs ratio}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**(a)** The moles of reactants with the equation ratio",
            commonErrors: ["Comparing masses without converting to moles."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "If reactants are present in exactly the ratio in the balanced equation, which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One reactant is always limiting" },
              { id: "b", text: "The reaction cannot occur" },
              { id: "c", text: "Neither reactant is in excess" },
              { id: "d", text: "Both reactants are in excess" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stoichiometric mixture",
                statement: "Exact ratio means no excess.",
              },
            ],
            steps: [
              {
                reasoning: "Exact ratio means both are fully used.",
                working: "\\text{exact ratio}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** Neither reactant is in excess",
            commonErrors: ["Assuming one must always be limiting."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For N₂ + 3H₂ → 2NH₃, 1 mol N₂ is mixed with 6 mol H₂. Which reactant is limiting?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NH₃" },
              { id: "b", text: "Neither reactant" },
              { id: "c", text: "N₂" },
              { id: "d", text: "H₂" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limiting reactant",
                statement: "1 mol N₂ needs only 3 mol H₂; extra H₂ is excess.",
              },
            ],
            steps: [
              {
                reasoning: "N₂ requires 3 mol H₂ but 6 mol is available.",
                working: "1:3 \\text{ needed}, 1:6 \\text{ present}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** N₂",
            commonErrors: ["Choosing H₂ because it has the larger amount."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many moles are in 4 g of hydrogen gas? (H₂ = 2)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = m/M." },
            ],
            steps: [
              {
                reasoning: "Divide mass by molar mass.",
                working: "n = \\frac{4}{2}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: ["Using 1 g/mol for H₂ instead of 2."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles are in 32 g of oxygen gas? (O₂ = 32)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "mol" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = m/M." },
            ],
            steps: [
              {
                reasoning: "Divide mass by molar mass.",
                working: "n = \\frac{32}{32}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1 mol",
            commonErrors: ["Using 16 g/mol for O₂."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "For 2H₂ + O₂ → 2H₂O, 2 mol H₂ reacts with excess O₂. How many moles of H₂O form?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equation ratio",
                statement: "2 mol H₂ gives 2 mol H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Use the 2:2 ratio.",
                working: "2\\text{ H}_2 \\rightarrow 2\\text{ H}_2\\text{O}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: ["Using 1 mol because oxygen has coefficient 1."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For N₂ + 3H₂ → 2NH₃, 1 mol N₂ reacts with 3 mol H₂.",
          figure: acctTable(
            ["Substance", "Mole ratio", "Moles present"],
            [
              ["N₂", "1", "1"],
              ["H₂", "3", "3"],
              ["NH₃", "2", "?"],
            ],
            {
              caption: "Present amounts match the equation ratio exactly.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2, unit: "mol NH₃" },
              { label: "b", answer: 0, unit: "mol excess H₂" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equation ratio",
                statement: "1:3 ratio gives 2 mol NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "1 mol N₂ with 3 mol H₂ matches the ratio.",
                working: "1:3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Product is 2 mol NH₃ and no H₂ is excess.",
                working: "2\\text{ NH}_3, 0\\text{ excess}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 mol (b) 0 mol",
            commonErrors: ["In (b) saying H₂ is limiting despite exact ratio."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how to identify the limiting reactant in a reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Limiting reactant",
                statement:
                  "Convert masses to moles and compare with equation ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Write the balanced equation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert each reactant amount to moles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The reactant that runs out first is limiting.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Balance the equation, convert reactant masses to moles, compare the mole ratio with the equation, and identify the reactant that would be used up first.",
            commonErrors: ["Comparing masses directly without conversion."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O, 4 g H₂ reacts with 32 g O₂.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limiting reactant",
                statement: "Compare moles to the 2:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning: "n(H₂) = 4/2 = 2 mol.",
                working: "\\frac{4}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(O₂) = 32/32 = 1 mol.",
                working: "\\frac{32}{32}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2 mol H₂ needs 1 mol O₂, matching the ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Neither reactant is in excess.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The amounts are in the exact 2:1 mole ratio, so neither reactant is limiting or in excess.",
            commonErrors: ["Assuming hydrogen is always limiting."],
          },
        },
        {
          id: "olchem-u3-limiting-reactants-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "For CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, 5 g CaCO₃ reacts with excess HCl.",
          figure: acctTable(
            ["Substance", "Coefficient", "Moles"],
            [
              ["CaCO₃", "1", "?"],
              ["HCl", "2", "excess"],
              ["CO₂", "1", "?"],
            ],
            {
              caption: "Which reactant limits the reaction?",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Identify which reactant is limiting.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate moles of CaCO₃ (Mr = 100).",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate mass of CO₂ formed (Mr = 44).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Limiting reactant",
                statement: "CaCO₃ is limiting because HCl is in excess.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "HCl is stated to be in excess.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "CaCO₃ is therefore limiting.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "n = 5/100.",
                working: "\\frac{5}{100}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 0.05 mol.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "1:1 ratio gives 0.05 mol CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "m = 0.05 × 44 = 2.2 g.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) CaCO₃ limiting (b) 0.05 mol (c) 2.2 g",
            commonErrors: ["In (a) choosing HCl because it has coefficient 2."],
          },
        },
      ],
    },
    {
      id: "olchem-u3-formulae",
      title: "Empirical and molecular formulae",
      skill:
        "Determine empirical and molecular formulae from composition data.",
      lesson: {
        sections: [
          {
            heading: "Empirical formula",
            figure: acctTable(
              ["Element", "% by mass", "÷ Ar", "Moles"],
              [
                ["C", "40", "12", "3.33"],
                ["H", "6.7", "1", "6.7"],
                ["O", "53.3", "16", "3.33"],
              ],
              {
                title: "% → moles → ratio",
                caption: "Divide by smallest (3.33) → 1 : 2 : 1 → CH₂O.",
              },
            ),
            body: "Simplest whole-number ratio of atoms.\n\nMethod: % composition → moles of each element → divide by smallest → whole numbers.\n\nExample: 40% C, 6.7% H, 53.3% O\nC: 40/12=3.33; H: 6.7/1=6.7; O: 53.3/16=3.33\nRatio 1:2:1 → CH₂O.",
          },
          {
            heading: "Molecular formula",
            figure: acctTable(
              ["Formula", "Mass", "Note"],
              [
                ["CH₂O (empirical)", "30", "simplest ratio"],
                ["C₂H₄O₂", "60", "= 2 × CH₂O"],
                ["C₃H₆O₃", "90", "= 3 × CH₂O"],
              ],
              {
                caption:
                  "n = molar mass ÷ empirical mass; molecular = empirical × n.",
              },
            ),
            body: "Actual atoms in molecule = empirical formula × n.\n\nFind n = molar mass ÷ empirical formula mass.\nCH₂O empirical mass = 30; if molar mass = 60 → n=2 → C₂H₄O₂.",
          },
          {
            heading: "Avogadro's law and gas volumes",
            figure: gasJarsFigure(),
            body: "Equal volumes of gases at same T,P contain equal moles. At RTP, 1 mol gas = 24 dm³.\n\nFrom equation gas ratios: 2H₂ + O₂ → 2H₂O means 2 vols H₂ + 1 vol O₂ → 2 vols H₂O(g).",
          },
        ],
        keyFormulas: [
          {
            name: "Empirical formula",
            statement: "$\\text{moles} = \\dfrac{\\% \\text{ mass}}{Ar}$",
          },
          {
            name: "Molar volume",
            statement:
              "$V_m = 24\\ \\text{dm}^3\\ \\text{mol}^{-1}\\ \\text{at RTP}$",
          },
        ],
        workedExample: {
          problem:
            "A compound is 85.7% C and 14.3% H with molar mass 56. Find molecular formula.",
          figure: acctTable(
            ["Step", "Working", "Result"],
            [
              ["Moles C", "85.7 ÷ 12", "7.14"],
              ["Moles H", "14.3 ÷ 1", "14.3"],
              ["Ratio", "÷ 7.14", "1 : 2 → CH₂"],
              ["Empirical mass", "12 + 2", "14"],
              ["n = 56 ÷ 14", "", "4 → C₄H₈"],
            ],
            {
              caption: "% → moles → empirical → × n → molecular.",
            },
          ),
          solution:
            "C: 85.7/12=7.14; H: 14.3/1=14.3. Ratio 1:2 → CH₂ (empirical mass 14). n=56/14=4 → C₄H₈.",
        },
      },
      questions: [
        {
          id: "olchem-u3-formulae-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the empirical formula of C₂H₆?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH₃" },
              { id: "b", text: "C₂H₆" },
              { id: "c", text: "CH₂" },
              { id: "d", text: "C₃H₉" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Empirical formula",
                statement: "Simplest whole-number ratio.",
              },
            ],
            steps: [
              {
                reasoning: "C₂H₆ ÷ 2 = CH₃.",
                working: "C_2H_6 \\div 2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** CH₃",
            commonErrors: ["Keeping C₂H₆ — not simplest ratio."],
          },
        },
        {
          id: "olchem-u3-formulae-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the empirical formula mass of CH₂O? (C=12, H=1, O=16)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Empirical mass",
                statement: "Sum of Ar in empirical formula.",
              },
            ],
            steps: [
              {
                reasoning: "12 + 2(1) + 16.",
                working: "12 + 2 + 16",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 30.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "30",
            commonErrors: ["Using molecular mass instead."],
          },
        },
        {
          id: "olchem-u3-formulae-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A compound is 40.0% C, 6.7% H and 53.3% O. Determine its empirical formula.",
          figure: acctTable(
            ["Element", "% by mass", "Ar", "Moles"],
            [
              ["C", "40.0", "12", "?"],
              ["H", "6.7", "1", "?"],
              ["O", "53.3", "16", "?"],
            ],
            {
              caption: "% ÷ Ar gives moles — then find the simplest ratio.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Empirical formula",
                statement: "%→moles→simplest ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Moles: C=40/12=3.33, H=6.7/1=6.7, O=53.3/16=3.33.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by smallest (3.33): 1 : 2 : 1.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Ratio.", marks: 1, markCode: "A" },
              { reasoning: "Empirical formula CH₂O.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "CH₂O",
            commonErrors: ["Not dividing by smallest mole value."],
          },
        },
        {
          id: "olchem-u3-formulae-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A hydrocarbon is 85.7% carbon and 14.3% hydrogen by mass. Its molar mass is 56 g/mol. Determine molecular formula.",
          parts: [
            { label: "a", prompt: "Find empirical formula.", marks: 4 },
            { label: "b", prompt: "Find empirical formula mass.", marks: 2 },
            { label: "c", prompt: "Find molecular formula.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Formula determination",
                statement: "%→empirical→×n→molecular.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "C: 85.7/12=7.14; H: 14.3/1=14.3.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ratio 1:2 → CH₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "14 g/mol.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "n = 56/14 = 4.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Molecular = CH₂ × 4.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "C₄H₈.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) CH₂ (b) 14 (c) C₄H₈",
            commonErrors: [
              "In (c) forgetting to multiply all subscripts by n.",
            ],
          },
        },
        {
          id: "olchem-u3-formulae-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The empirical formula gives:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The molar mass of the compound" },
              { id: "b", text: "The simplest whole-number ratio of atoms" },
              { id: "c", text: "The percentage of each element" },
              { id: "d", text: "The exact number of atoms in a molecule" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Empirical formula",
                statement: "Simplest whole-number atom ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the definition.",
                working: "\\text{empirical} = \\text{simplest ratio}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The simplest whole-number ratio of atoms",
            commonErrors: ["Confusing empirical with molecular formula."],
          },
        },
        {
          id: "olchem-u3-formulae-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A molecular formula is related to the empirical formula by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Multiplying by a whole number n" },
              { id: "b", text: "Subtracting one atom" },
              { id: "c", text: "Changing all elements" },
              { id: "d", text: "Halving every subscript" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Molecular formula",
                statement: "Molecular = empirical × n.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The molecular formula is a multiple of the empirical formula.",
                working: "\\text{molecular} = n \\times \\text{empirical}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Multiplying by a whole number n",
            commonErrors: [
              "Thinking molecular and empirical formulas are always identical.",
            ],
          },
        },
        {
          id: "olchem-u3-formulae-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the correct first step in finding an empirical formula from percentage composition?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Multiply percentages by 100" },
              { id: "b", text: "Add all percentages" },
              { id: "c", text: "Subtract oxygen from carbon" },
              { id: "d", text: "Divide percentages by Ar values" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Empirical formula",
                statement: "% mass → moles by dividing by Ar.",
              },
            ],
            steps: [
              {
                reasoning: "Convert percentages to relative moles first.",
                working: "\\text{moles} = \\frac{\\%}{Ar}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** Divide percentages by Ar values",
            commonErrors: ["Dividing by percentage instead of Ar."],
          },
        },
        {
          id: "olchem-u3-formulae-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the empirical formula mass of C₃H₈? (C = 12, H = 1)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "44" },
              { id: "b", text: "48" },
              { id: "c", text: "40" },
              { id: "d", text: "36" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Empirical mass",
                statement: "Sum Ar values in the formula.",
              },
            ],
            steps: [
              {
                reasoning: "3(12) + 8(1) = 44.",
                working: "36 + 8",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** 44",
            commonErrors: ["Using only carbon atoms."],
          },
        },
        {
          id: "olchem-u3-formulae-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "According to Avogadro's law, equal volumes of gases at the same temperature and pressure contain:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Equal volumes of liquid" },
              { id: "b", text: "Equal numbers of atoms" },
              { id: "c", text: "Equal masses" },
              { id: "d", text: "Equal numbers of molecules" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement:
                  "Equal gas volumes contain equal moles at same T and P.",
              },
            ],
            steps: [
              {
                reasoning: "Equal moles mean equal numbers of molecules.",
                working: "V \\propto n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Equal numbers of molecules",
            commonErrors: ["Omitting same temperature and pressure."],
          },
        },
        {
          id: "olchem-u3-formulae-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the empirical formula mass of C₂H₆O? (C = 12, H = 1, O = 16)",
          response: { type: "numeric", parts: [{ label: "a", answer: 46 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Empirical mass",
                statement: "Sum Ar values.",
              },
            ],
            steps: [
              {
                reasoning: "2(12) + 6(1) + 16 = 46.",
                working: "24 + 6 + 16",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "46",
            commonErrors: ["Using two oxygen atoms instead of one."],
          },
        },
        {
          id: "olchem-u3-formulae-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "An empirical formula has mass 14 and the molecular mass is 28. What is n?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molecular formula",
                statement: "n = molecular mass ÷ empirical mass.",
              },
            ],
            steps: [
              {
                reasoning: "n = 28/14.",
                working: "\\frac{28}{14}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olchem-u3-formulae-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of gas occupy 36 dm³ at RTP? (1 mol = 24 dm³)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "n = V/24 dm³ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "Divide volume by molar volume.",
                working: "\\frac{36}{24}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1.5 mol",
            commonErrors: ["Multiplying by 24."],
          },
        },
        {
          id: "olchem-u3-formulae-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For N₂ + O₂ → 2NO, 30 cm³ of N₂ reacts completely with excess O₂ at RTP.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 30, unit: "cm³ O₂" },
              { label: "b", answer: 60, unit: "cm³ NO" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas volumes",
                statement: "Gas volumes follow the mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio is 1:1:2.",
                working: "1:1:2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "30 cm³ N₂ needs 30 cm³ O₂ and forms 60 cm³ NO.",
                working: "30 \\text{ and } 60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 30 cm³ (b) 60 cm³",
            commonErrors: ["In (b) giving 30 cm³ instead of 60."],
          },
        },
        {
          id: "olchem-u3-formulae-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "A compound contains 52.2% carbon, 13.0% hydrogen and 34.8% oxygen by mass. Determine its empirical formula.",
          figure: acctTable(
            ["Element", "% by mass", "Ar"],
            [
              ["C", "52.2", "12"],
              ["H", "13.0", "1"],
              ["O", "34.8", "16"],
            ],
            {
              caption: "Divide each % by Ar, then by the smallest mole value.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Empirical formula",
                statement: "%→moles→simplest ratio.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Moles: C = 52.2/12 = 4.35; H = 13.0/1 = 13.0; O = 34.8/16 = 2.175.",
                working: "4.35 : 13.0 : 2.175",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by smallest (2.175): 2 : 6 : 1.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Empirical formula is C₂H₆O.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C₂H₆O",
            commonErrors: [
              "Not converting the decimal ratio to whole numbers.",
            ],
          },
        },
        {
          id: "olchem-u3-formulae-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A compound has empirical formula CH₂ and molar mass 56 g/mol. Determine its molecular formula.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molecular formula",
                statement: "n = molar mass ÷ empirical mass.",
              },
            ],
            steps: [
              {
                reasoning: "Empirical mass = 12 + 2(1) = 14.",
                working: "12 + 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n = 56/14 = 4.",
                working: "\\frac{56}{14}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Multiply CH₂ by 4.", marks: 1, markCode: "M" },
              {
                reasoning: "Molecular formula is C₄H₈.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C₄H₈",
            commonErrors: ["Forgetting to multiply both subscripts by n."],
          },
        },
        {
          id: "olchem-u3-formulae-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "A hydrocarbon is 80.0% carbon and 20.0% hydrogen by mass. Its molar mass is 30 g/mol.",
          figure: acctTable(
            ["Data", "Value"],
            [
              ["% C", "80.0"],
              ["% H", "20.0"],
              ["Molar mass", "30 g/mol"],
              ["Ar: C = 12, H = 1", ""],
            ],
            {
              caption: "% → moles → empirical → n → molecular formula.",
            },
          ),
          parts: [
            { label: "a", prompt: "Find the empirical formula.", marks: 3 },
            {
              label: "b",
              prompt: "Find the empirical formula mass.",
              marks: 1,
            },
            { label: "c", prompt: "Find the molecular formula.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Formula determination",
                statement: "%→empirical→×n→molecular.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "C: 80/12 ≈ 6.67; H: 20/1 = 20.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Divide by 6.67 gives 1 : 3.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Empirical formula is CH₃.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Empirical mass = 12 + 3 = 15.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "n = 30/15 = 2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Molecular formula is C₂H₆.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) CH₃ (b) 15 (c) C₂H₆",
            commonErrors: [
              "In (a) writing CH₂ because percentages were not converted to moles.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u3-gas-volumes",
      title: "Gas volumes and Avogadro's law",
      skill: "Use gas volume relationships in reactions at RTP.",
      lesson: {
        sections: [
          {
            heading: "Avogadro's law",
            figure: gasJarsFigure({
              caption:
                "At the same T and P, equal gas volumes hold equal moles.",
            }),
            body: "Equal volumes of gases at the same temperature and pressure contain equal numbers of moles.\n\nAt RTP (room temp, pressure): **1 mol gas = 24 dm³ = 24000 cm³**.",
          },
          {
            heading: "Applying to equations",
            figure: acctTable(
              ["Substance", "Coefficient", "Volume at RTP"],
              [
                ["H₂", "2", "2 vols"],
                ["O₂", "1", "1 vol"],
                ["H₂O(g)", "2", "2 vols"],
              ],
              {
                title: "2H₂ + O₂ → 2H₂O(g)",
                caption: "50 cm³ H₂ → 25 cm³ O₂ → 50 cm³ H₂O vapour.",
              },
            ),
            body: "Gas volumes in a reaction follow the mole ratio: coefficients = volume ratio.\n\n**2H₂ + O₂ → 2H₂O(g)**\n2 vols H₂ + 1 vol O₂ → 2 vols H₂O\n\nIf 50 cm³ H₂ reacts completely: needs 25 cm³ O₂, produces 50 cm³ H₂O vapour.",
          },
          {
            heading: "Calculations",
            figure: acctTable(
              ["Quantity", "Formula", "At RTP"],
              [
                ["Moles of gas", "n = V ÷ 24", "V in dm³"],
                ["Volume of gas", "V = n × 24", "dm³"],
                ["Volume ratio", "from equation", "= mole ratio"],
              ],
              {
                caption:
                  "Gas problems can be solved by moles or by volume ratios.",
              },
            ),
            body: "Moles of gas = volume ÷ 24 dm³ (at RTP). Or use volume ratios directly from equation.",
          },
        ],
        keyFormulas: [
          {
            name: "Molar volume",
            statement: "$n = \\dfrac{V}{24}\\ \\text{mol (at RTP)}$",
          },
          {
            name: "Gas volume ratio",
            statement: "$\\text{volumes} \\propto \\text{moles}$",
          },
        ],
        workedExample: {
          problem:
            "What volume of CO₂ forms when 2 mol CaCO₃ decomposes? CaCO₃ → CaO + CO₂",
          figure: acctTable(
            ["Substance", "Coefficient", "Moles", "Volume (RTP)"],
            [
              ["CaCO₃", "1", "2", "—"],
              ["CO₂", "1", "2", "48 dm³"],
            ],
            {
              title: "CaCO₃ → CaO + CO₂",
              caption: "1:1 ratio; 1 mol gas = 24 dm³ at RTP.",
            },
          ),
          solution: "1:1 ratio → 2 mol CO₂. At RTP: 2 × 24 = 48 dm³.",
        },
      },
      questions: [
        {
          id: "olchem-u3-gas-volumes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar volume of a gas at RTP?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 dm³" },
              { id: "b", text: "22.4 dm³" },
              { id: "c", text: "1 dm³" },
              { id: "d", text: "24 dm³" },
            ],
            correctChoiceId: "d",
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
                reasoning: "Recall.",
                working: "24\\ \\text{dm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 24 dm³",
            commonErrors: ["Using STP value 22.4 — O Level uses RTP 24 dm³."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Avogadro's law.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement: "Equal gas volumes → equal moles at same T,P.",
              },
            ],
            steps: [
              { reasoning: "State law.", marks: 1, markCode: "M" },
              { reasoning: "Mention same T and P.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Equal volumes of gases at the same temperature and pressure contain equal numbers of moles.",
            commonErrors: ["Omitting 'same T and P'."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O(g), 40 cm³ H₂ reacts completely. Calculate volumes of O₂ needed and H₂O formed.",
          figure: acctTable(
            ["Substance", "Coefficient", "Volume"],
            [
              ["H₂", "2", "40 cm³"],
              ["O₂", "1", "?"],
              ["H₂O(g)", "2", "?"],
            ],
            {
              title: "2H₂ + O₂ → 2H₂O(g)",
              caption: "Gas volumes follow the 2 : 1 : 2 ratio.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "Volume ratio = mole ratio 2:1:2.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio 2 vols H₂ : 1 vol O₂ : 2 vols H₂O.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "40 cm³ H₂ → 20 cm³ O₂.", marks: 1, markCode: "M" },
              { reasoning: "→ 40 cm³ H₂O.", marks: 1, markCode: "A" },
              { reasoning: "Units cm³.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "20 cm³ O₂ and 40 cm³ H₂O",
            commonErrors: ["Using mass ratio instead of volume/mole ratio."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain how gas volumes relate to moles in chemical reactions.",
          parts: [
            { label: "a", prompt: "State Avogadro's law.", marks: 2 },
            { label: "b", prompt: "State the molar volume at RTP.", marks: 2 },
            {
              label: "c",
              prompt: "Apply to N₂ + O₂ → 2NO with 60 cm³ N₂.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro",
                statement: "Equal volumes → equal moles at same T,P.",
              },
            ],
            steps: [
              { part: "a", reasoning: "State law.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Same T and P condition.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "24 dm³/mol at RTP.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Ratio 1:1:2 volumes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "60 cm³ N₂ → 60 cm³ O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "→ 120 cm³ NO.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Units.", marks: 1, markCode: "B" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) equal vols→equal moles (b) 24 dm³/mol (c) 60 O₂, 120 NO",
            commonErrors: ["In (c) doubling N₂ volume wrongly."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What volume does 1 mol of any gas occupy at RTP?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "240 cm³" },
              { id: "b", text: "24 dm³" },
              { id: "c", text: "48 dm³" },
              { id: "d", text: "12 dm³" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molar volume",
                statement: "24 dm³/mol at RTP for any gas.",
              },
            ],
            steps: [
              {
                reasoning: "Recall molar volume.",
                working: "24\\ \\text{dm}^3\\ \\text{mol}^{-1}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 24 dm³",
            commonErrors: ["Confusing with STP 22.4 dm³ — O Level uses RTP."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of gas occupy 72 dm³ at RTP?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "$n = \\dfrac{V}{24}$ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "n = 72 ÷ 24.",
                working: "n = \\frac{72}{24}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 mol",
            commonErrors: ["Multiplying by 24 instead of dividing."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Equal volumes of two different gases at the same temperature and pressure contain:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Equal numbers of moles" },
              { id: "b", text: "Equal masses" },
              { id: "c", text: "Equal numbers of atoms only" },
              { id: "d", text: "Nothing in common" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement: "Equal volumes → equal moles at same T,P.",
              },
            ],
            steps: [
              {
                reasoning: "Recall law.",
                working: "V \\propto n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Equal numbers of moles",
            commonErrors: [
              "Choosing equal masses — moles equal, masses differ by Mr.",
            ],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What volume does 0.5 mol of gas occupy at RTP?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 12, unit: "dm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "V = n × 24 dm³ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "V = 0.5 × 24.",
                working: "V = 0.5 \\times 24",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "12 dm³",
            commonErrors: ["Answering 0.5 × 24000 without converting units."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "At RTP, (a) find the moles of gas in 36 dm³, and (b) find the volume occupied by 2.5 mol of gas.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1.5, unit: "mol" },
              { label: "b", answer: 60, unit: "dm^3" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "n = V/24; V = n × 24 at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "n = 36 ÷ 24 = 1.5 mol.",
                working: "n = \\frac{36}{24}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V = 2.5 × 24 = 60 dm³.",
                working: "V = 2.5 \\times 24",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 1.5 mol (b) 60 dm³",
            commonErrors: ["In (b) dividing by 24 instead of multiplying."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O(g), 30 cm³ of O₂ reacts completely. Calculate the volumes of H₂ needed and H₂O vapour formed.",
          figure: acctTable(
            ["Substance", "Coefficient", "Volume"],
            [
              ["H₂", "2", "?"],
              ["O₂", "1", "30 cm³"],
              ["H₂O(g)", "2", "?"],
            ],
            {
              caption: "Work backwards from O₂ using the 2 : 1 : 2 ratio.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "Volume ratio = mole ratio 2:1:2.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio 2 vols H₂ : 1 vol O₂ : 2 vols H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "30 cm³ O₂ → 60 cm³ H₂ needed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "→ 60 cm³ H₂O formed.", marks: 1, markCode: "A" },
              { reasoning: "Units cm³.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "60 cm³ H₂ and 60 cm³ H₂O",
            commonErrors: ["Halving instead of doubling for the 2:1 ratio."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For N₂ + 3H₂ → 2NH₃, 30 cm³ of N₂ reacts completely. What volume of NH₃ is formed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "90 cm³" },
              { id: "b", text: "15 cm³" },
              { id: "c", text: "30 cm³" },
              { id: "d", text: "60 cm³" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "1 vol N₂ → 2 vols NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "1:2 ratio → double volume.",
                working: "30 \\times 2 = 60",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** 60 cm³",
            commonErrors: ["Using 1:3 ratio — that is N₂:H₂, not N₂:NH₃."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "CaCO₃ → CaO + CO₂. What volume of CO₂ at RTP is produced from 0.25 mol of CaCO₃?",
          figure: acctTable(
            ["Substance", "Coefficient", "Moles"],
            [
              ["CaCO₃", "1", "0.25"],
              ["CO₂", "1", "?"],
            ],
            {
              caption: "1:1 mole ratio; then V = n × 24 dm³ at RTP.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6, unit: "dm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gas stoichiometry",
                statement: "1:1 mole ratio; V = n × 24 dm³ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "1:1 ratio → 0.25 mol CO₂.",
                working: "n(\\text{CO}_2) = 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V = 0.25 × 24 = 6 dm³.",
                working: "V = 0.25 \\times 24",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "6 dm³",
            commonErrors: ["Using mass of CaCO₃ instead of moles."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why Avogadro's law only applies when gases are compared at the same temperature and pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement: "Equal volumes → equal moles only at same T and P.",
              },
            ],
            steps: [
              {
                reasoning: "Gas volume depends on T and P.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different T or P → different volume per mole.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "So mole comparison invalid unless conditions matched.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Gas volume depends on temperature and pressure; if conditions differ, equal volumes contain different numbers of moles, so the law cannot be applied.",
            commonErrors: [
              "Saying law never applies — only requires same T and P.",
            ],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q14",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "For 2CO + O₂ → 2CO₂, 80 cm³ of CO reacts completely.",
          figure: acctTable(
            ["Substance", "Coefficient", "Volume"],
            [
              ["CO", "2", "80 cm³"],
              ["O₂", "1", "?"],
              ["CO₂", "2", "?"],
            ],
            {
              title: "2CO + O₂ → 2CO₂",
              caption: "Volume ratio = coefficient ratio 2 : 1 : 2.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "State the gas volume ratio from the equation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate volumes of O₂ needed and CO₂ formed.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find the moles of CO₂ produced at RTP.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "Volumes ∝ moles; 2:1:2 ratio.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Coefficients 2:1:2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "2 vols CO : 1 vol O₂ : 2 vols CO₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "80 cm³ CO → 40 cm³ O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "→ 80 cm³ CO₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Units cm³.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "n = 80 ÷ 24000.",
                working: "n = \\frac{80}{24000}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "= 0.00333 mol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State in mol or cm³³/24.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2:1:2 (b) 40 cm³ O₂, 80 cm³ CO₂ (c) 0.0033 mol",
            commonErrors: ["In (c) using 24 dm³ with cm³ without converting."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about gas volumes at RTP is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Gas volume depends only on the identity of the gas",
              },
              {
                id: "b",
                text: "Equal volumes of gases at the same T and P contain equal moles",
              },
              { id: "c", text: "1 mol of any gas occupies 22.4 dm³" },
              { id: "d", text: "1 mol of gas occupies 1 dm³" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement: "Equal volumes → equal moles at same T,P.",
              },
            ],
            steps: [
              {
                reasoning: "Identify correct statement.",
                working: "V \\propto n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Equal volumes of gases at the same T and P contain equal moles",
            commonErrors: ["Choosing 22.4 — that is STP, not RTP."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "24 dm³ of H₂ reacts with excess O₂ in 2H₂ + O₂ → 2H₂O(g). What volume of water vapour is formed at RTP?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "24 dm³" },
              { id: "b", text: "12 dm³" },
              { id: "c", text: "36 dm³" },
              { id: "d", text: "48 dm³" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "2 vols H₂ → 2 vols H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "1:1 volume ratio H₂:H₂O.",
                working: "24 \\times \\frac{2}{2} = 24",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** 24 dm³",
            commonErrors: ["Doubling — H₂:H₂O ratio is 2:2, not 2:1."],
          },
        },
        {
          id: "olchem-u3-gas-volumes-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For the reaction 2CO + O₂ → 2CO₂, the table shows the gas volumes measured at RTP.",
          figure: acctTable(
            ["Substance", "Coefficient", "Volume measured"],
            [
              ["CO", "2", "120 cm³"],
              ["O₂", "1", "60 cm³"],
              ["CO₂", "2", "?"],
            ],
            {
              caption: "Volumes follow the 2 : 1 : 2 mole ratio at RTP.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 120, unit: "cm³ CO₂" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gas volumes",
                statement:
                  "Gas volumes in a reaction are in the same ratio as moles (coefficients).",
              },
            ],
            steps: [
              {
                reasoning:
                  "CO : CO₂ ratio is 2 : 2 = 1 : 1, so equal volumes form.",
                working: "120 \\times \\frac{2}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "120 cm³ of CO₂ is formed.",
                working: "V(\\text{CO}_2) = 120\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Check: 60 cm³ O₂ is exactly the 1-part volume needed.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "120 cm³ CO₂",
            commonErrors: [
              "Doubling to 240 cm³ — the CO:CO₂ ratio is 2:2, not 2:1.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u3-formulae-notes",
      title: "Limiting reactants and formulae — revision notes",
      summary:
        "Limiting reactant, empirical/molecular formulae, gas volumes at RTP.",
      sections: [
        {
          heading: "Key facts",
          body: "Limiting = used up first, sets yield. Empirical = simplest ratio; molecular = empirical × n. 1 mol gas = 24 dm³ at RTP. Gas volumes ∝ moles.",
        },
        {
          heading: "Exam technique",
          body: "- Empirical: %→moles→÷smallest→whole numbers.\n- n = molar mass ÷ empirical mass.\n- Gas problems: use volume ratios from equation.",
        },
      ],
    },
  ],
};
