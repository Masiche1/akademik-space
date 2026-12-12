import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  gasCollectionFigure,
  gasJarsFigure,
  limitingReactantFigure,
  moleConceptFigure,
} from "../figures.ts";

export const lesson133: Lesson = {
  id: "ciecy-u3-lesson-3-3",
  code: "3-3",
  title: "Limiting Reactants and Chemical Formulae",
  goal: "I CAN identify limiting reactants and determine empirical and molecular formulae.",
  standards: ["0654 3.3"],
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
      id: "ciecy-u3-limiting-reactants",
      title: "Limiting reactants",
      skill: "Identify the limiting reactant and calculate product yield.",
      lesson: {
        sections: [
          {
            heading: "The concept",
            figure: limitingReactantFigure(),
            body: "The reaction stops when one reactant runs out. That reactant is the **limiting reactant** — it sets the maximum product. The other is in **excess**.",
          },
          {
            heading: "Identifying it",
            figure: limitingReactantFigure({
              caption:
                "Compare moles needed vs moles available — the reactant that runs out first is limiting.",
            }),
            body: "Compare moles of each reactant against the equation ratio. The one that would run out first is limiting.\n\nExample: 2H₂ + O₂ → 2H₂O. If you have 4 mol H₂ and 1 mol O₂: H₂ needs 2 mol O₂ per 4 mol H₂, but only 1 available → O₂ limiting.",
          },
          {
            heading: "Product calculation",
            figure: moleConceptFigure({
              caption:
                "Always base the product amount on the limiting reactant.",
            }),
            body: "Only the limiting reactant determines product. Calculate moles of product from limiting reactant's mole ratio.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "In 2H₂ + O₂ → 2H₂O, 2 mol H₂ reacts with 2 mol O₂. Which is limiting and how much H₂O forms?",
          figure: limitingReactantFigure({
            caption:
              "2 mol H₂ needs only 1 mol O₂ — the extra O₂ is in excess.",
          }),
          solution:
            "2 mol H₂ needs 1 mol O₂; 2 mol O₂ available — O₂ in excess. H₂ limiting → 2 mol H₂O = 36 g.",
        },
      },
      questions: [
        {
          id: "ciecy-u3-limiting-reactants-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the limiting reactant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reactant used up first" },
              { id: "b", text: "Product formed" },
              { id: "c", text: "Catalyst" },
              { id: "d", text: "Reactant in excess" },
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
          id: "ciecy-u3-limiting-reactants-q2",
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
          id: "ciecy-u3-limiting-reactants-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O, 8 g H₂ reacts with 64 g O₂. Identify the limiting reactant. (H₂=2, O₂=32)",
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
          id: "ciecy-u3-limiting-reactants-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "For CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, 10 g CaCO₃ reacts with excess HCl. Calculate mass of CO₂ produced. (CaCO₃=100, CO₂=44)",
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
          id: "ciecy-u3-limiting-reactants-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which reactant determines the maximum amount of product formed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The limiting reactant" },
              { id: "b", text: "The reactant in excess" },
              { id: "c", text: "The solvent" },
              { id: "d", text: "The catalyst" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Limiting reactant",
                statement: "It is used up first and sets the product yield.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the definition.",
                working: "\\text{limiting} \\to \\text{used up first}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The limiting reactant",
            commonErrors: ["Choosing the excess reactant."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$, $28\\ \\text{g}$ of $\\text{N}_2$ reacts with $9\\ \\text{g}$ of $\\text{H}_2$. Calculate the amount of $\\text{NH}_3$ formed. $(\\text{N}_2=28, \\text{H}_2=2, \\text{NH}_3=17)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol N₂ gives 2 mol NH₃.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Moles N₂ = $28/28 = 1$ mol; H₂ = $9/2 = 4.5$ mol, so N₂ is limiting.",
                working: "n(N_2)=1, n(H_2)=4.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio N₂:NH₃ is 1:2, giving 2 mol NH₃.",
                working: "n(NH_3)=2\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\ \\text{mol}$",
            commonErrors: ["Using H₂ as limiting although it is in excess."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q7",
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
                  "Convert masses to moles and compare with the equation ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Write the balanced equation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert each reactant mass to moles using $n=m/M$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Compare mole ratio with equation; the reactant that runs out first is limiting.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Balance the equation, convert reactant masses to moles, compare the mole ratio, and identify which reactant is used up first.",
            commonErrors: [
              "Comparing masses directly without converting to moles.",
            ],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What happens to the excess reactant after the reaction stops?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Some of it remains unreacted" },
              { id: "b", text: "It is the limiting reactant" },
              { id: "c", text: "It is completely used up" },
              { id: "d", text: "It becomes the product" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Excess reactant",
                statement:
                  "Present in more than the required amount and remains after reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Excess means more than needed.",
                working: "\\text{excess} \\to \\text{remains}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Some of it remains unreacted",
            commonErrors: ["Saying the excess reactant is fully consumed."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$, $4\\ \\text{g}$ of $\\text{H}_2$ reacts with $64\\ \\text{g}$ of $\\text{O}_2$. Calculate the mass of water formed. $(\\text{H}_2=2, \\text{O}_2=32, \\text{H}_2\\text{O}=18)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 36, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "4 g H₂ gives 36 g H₂O when oxygen is in excess.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Moles H₂ = 2, moles O₂ = 2; H₂ needs 1 mol O₂, so O₂ is in excess and H₂ limits.",
                working: "n(H_2)=2, n(O_2)=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2 mol H₂ gives 2 mol H₂O = $36\\ \\text{g}$.",
                working: "m = 2 \\times 18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$36\\ \\text{g}$",
            commonErrors: [
              "Using O₂ as limiting and getting a different mass.",
            ],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$, $14\\ \\text{g}$ of $\\text{N}_2$ reacts with $10\\ \\text{g}$ of $\\text{H}_2$. Calculate the mass of ammonia produced. $(\\text{N}_2=28, \\text{H}_2=2, \\text{NH}_3=17)$",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Limiting reactant",
                statement: "Only the limiting reactant sets product mass.",
              },
            ],
            steps: [
              {
                reasoning: "Moles N₂ = $14/28 = 0.5$ mol.",
                working: "n = \\frac{14}{28}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Moles H₂ = $10/2 = 5$ mol; 0.5 mol N₂ needs 1.5 mol H₂, so N₂ is limiting.",
                working: "n(H_2)=5, \\text{needed}=1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio N₂:NH₃ is 1:2, giving 1 mol NH₃.",
                working: "n(NH_3)=1\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass NH₃ = $1 \\times 17 = 17\\ \\text{g}$.",
                working: "m = 17\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$17\\ \\text{g}$",
            commonErrors: ["Using all the hydrogen as if it fully reacts."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a reaction, which reactant is present in more than the required amount?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Excess reactant" },
              { id: "b", text: "Catalyst" },
              { id: "c", text: "Limiting reactant" },
              { id: "d", text: "Product" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Excess reactant",
                statement: "More than needed for complete reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Excess means more than the mole ratio requires.",
                working: "\\text{excess reactant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Excess reactant",
            commonErrors: ["Confusing excess with limiting."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $\\text{CaCO}_3 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2$, $20\\ \\text{g}$ of $\\text{CaCO}_3$ reacts with excess HCl. Calculate the mass of $\\text{CO}_2$ produced. $(\\text{CaCO}_3=100, \\text{CO}_2=44)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 8.8, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol CaCO₃ gives 1 mol CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Moles CaCO₃ = $20/100 = 0.2$ mol.",
                working: "n = \\frac{20}{100}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass CO₂ = $0.2 \\times 44 = 8.8\\ \\text{g}$.",
                working: "m = 0.2 \\times 44",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8.8\\ \\text{g}$",
            commonErrors: ["Using the coefficient 2 for CO₂."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$, $8\\ \\text{g}$ of $\\text{H}_2$ reacts with $48\\ \\text{g}$ of $\\text{O}_2$. Determine the limiting reactant and the mass of water formed. $(\\text{H}_2=2, \\text{O}_2=32, \\text{H}_2\\text{O}=18)$",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Limiting reactant",
                statement: "Compare mole amounts with the 2:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Moles H₂ = $8/2 = 4$ mol.",
                working: "n(H_2)=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles O₂ = $48/32 = 1.5$ mol.",
                working: "n(O_2)=1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "4 mol H₂ needs 2 mol O₂; only 1.5 available, so O₂ is limiting.",
                working: "\\text{needed } O_2 = 2 > 1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1.5 mol O₂ gives 3 mol H₂O = $54\\ \\text{g}$.",
                working: "m = 3 \\times 18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Oxygen is limiting; $54\\ \\text{g}$ of water forms.",
            commonErrors: ["Choosing H₂ as limiting without checking moles."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which quantity is set by the limiting reactant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The colour of the product" },
              { id: "b", text: "The amount of excess reactant left" },
              { id: "c", text: "The temperature of the reaction" },
              { id: "d", text: "The maximum amount of product" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limiting reactant",
                statement: "It determines the theoretical yield.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Product amount cannot exceed what limiting reactant allows.",
                working: "\\text{limiting} \\to \\text{max product}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The maximum amount of product",
            commonErrors: ["Thinking excess reactant sets the yield."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$, how many moles of $\\text{H}_2$ are needed to react completely with $0.5\\ \\text{mol}$ of $\\text{N}_2$?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol N₂ needs 3 mol H₂.",
              },
            ],
            steps: [
              {
                reasoning: "Use ratio 1:3.",
                working: "3 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Required H₂ = $1.5\\ \\text{mol}$.",
                working: "n = 1.5\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.5\\ \\text{mol}$",
            commonErrors: ["Using a 1:2 ratio."],
          },
        },
        {
          id: "ciecy-u3-limiting-reactants-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the actual yield of a reaction is often less than the theoretical yield.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Yield",
                statement:
                  "Theoretical yield assumes complete reaction; real reactions may be incomplete or lose product.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Theoretical yield is calculated from the limiting reactant assuming complete reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Some reactants may remain unreacted or product may be lost.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Side reactions or reversible reactions can reduce product formed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore actual yield is usually lower than theoretical.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Actual yield is less because reactions may be incomplete, product can be lost, or side reactions occur; theoretical yield assumes perfect conversion.",
            commonErrors: ["Saying theoretical yield is always achieved."],
          },
        },
      ],
    },
    {
      id: "ciecy-u3-formulae",
      title: "Empirical and molecular formulae",
      skill:
        "Determine empirical and molecular formulae from composition data.",
      lesson: {
        sections: [
          {
            heading: "Empirical formula",
            figure: acctTable(
              ["Step", "Calculation"],
              [
                ["1", "% ÷ Ar → moles of each element"],
                ["2", "Divide all by smallest → simplest ratio"],
                ["3", "If needed, multiply to whole numbers"],
              ],
              {
                caption:
                  "Empirical formula = simplest whole-number ratio of atoms.",
              },
            ),
            body: "Simplest whole-number ratio of atoms.\n\nMethod: % composition → moles of each element → divide by smallest → whole numbers.\n\nExample: 40% C, 6.7% H, 53.3% O\nC: 40/12=3.33; H: 6.7/1=6.7; O: 53.3/16=3.33\nRatio 1:2:1 → CH₂O.",
          },
          {
            heading: "Molecular formula",
            figure: acctTable(
              ["Formula type", "Meaning"],
              [
                ["Empirical", "Simplest ratio, e.g. CH₂"],
                ["Molecular", "Actual atoms in the molecule, e.g. C₄H₈"],
                [
                  "Link",
                  "$n = \\dfrac{\\text{molar mass}}{\\text{empirical mass}}$",
                ],
              ],
              { caption: "Molecular = empirical × n." },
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
          figure: moleConceptFigure({
            caption:
              "85.7/12 = 7.14; 14.3/1 = 14.3 → ratio 1:2 → CH₂; n = 56/14 = 4 → C₄H₈.",
          }),
          solution:
            "C: 85.7/12=7.14; H: 14.3/1=14.3. Ratio 1:2 → CH₂ (empirical mass 14). n=56/14=4 → C₄H₈.",
        },
      },
      questions: [
        {
          id: "ciecy-u3-formulae-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the empirical formula of C₂H₆?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C₂H₆" },
              { id: "b", text: "CH₂" },
              { id: "c", text: "CH₃" },
              { id: "d", text: "C₃H₉" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** CH₃",
            commonErrors: ["Keeping C₂H₆ — not simplest ratio."],
          },
        },
        {
          id: "ciecy-u3-formulae-q2",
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
          id: "ciecy-u3-formulae-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A compound is 40.0% C, 6.7% H and 53.3% O. Determine its empirical formula.",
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
          id: "ciecy-u3-formulae-q4",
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
          id: "ciecy-u3-formulae-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the empirical formula of $\\text{C}_2\\text{H}_4$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\text{C}_2\\text{H}_4$" },
              { id: "b", text: "$\\text{C}_4\\text{H}_8$" },
              { id: "c", text: "$\\text{CH}$" },
              { id: "d", text: "$\\text{CH}_2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Empirical formula",
                statement: "Simplest whole-number ratio of atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Divide subscripts by 2.",
                working: "\\text{C}_2\\text{H}_4 \\div 2 = \\text{CH}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\text{CH}_2$",
            commonErrors: ["Keeping the molecular formula unchanged."],
          },
        },
        {
          id: "ciecy-u3-formulae-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the empirical formula mass of $\\text{CH}_2$. $(\\text{C}=12, \\text{H}=1)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 14, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Empirical mass",
                statement: "Sum of Ar values in the empirical formula.",
              },
            ],
            steps: [
              {
                reasoning: "Add $12 + 2(1)$.",
                working: "12 + 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Empirical formula mass is $14\\ \\text{g/mol}$.",
                working: "M = 14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14\\ \\text{g/mol}$",
            commonErrors: ["Using the molecular mass instead."],
          },
        },
        {
          id: "ciecy-u3-formulae-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A compound contains $75.0\\%$ carbon and $25.0\\%$ hydrogen by mass. Determine its empirical formula.",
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
                reasoning: "Moles C = $75/12 = 6.25$; H = $25/1 = 25$.",
                working: "n_C=6.25, n_H=25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by smallest $6.25$: ratio $1:4$.",
                working: "\\frac{25}{6.25}=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Empirical formula is $\\text{CH}_4$.",
                working: "\\text{CH}_4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\text{CH}_4$",
            commonErrors: ["Using percentages directly as atom counts."],
          },
        },
        {
          id: "ciecy-u3-formulae-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The empirical formula of a compound is $\\text{CH}_2$ and its molar mass is $84\\ \\text{g/mol}$. What is the molecular formula?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\text{C}_3\\text{H}_6$" },
              { id: "b", text: "$\\text{C}_4\\text{H}_8$" },
              { id: "c", text: "$\\text{C}_6\\text{H}_{12}$" },
              { id: "d", text: "$\\text{C}_5\\text{H}_{10}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molecular formula",
                statement:
                  "Molecular = empirical × n where $n = M/\\text{empirical mass}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$n = 84/14 = 6$, so $\\text{CH}_2 \\times 6 = \\text{C}_6\\text{H}_{12}$.",
                working: "n=6",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $\\text{C}_6\\text{H}_{12}$",
            commonErrors: ["Using $n=5$ or $7$ instead of $6$."],
          },
        },
        {
          id: "ciecy-u3-formulae-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An empirical formula has mass $30\\ \\text{g/mol}$. The molecular formula mass is $90\\ \\text{g/mol}$. What is $n$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molecular formula",
                statement: "$n = \\text{molar mass} / \\text{empirical mass}$.",
              },
            ],
            steps: [
              {
                reasoning: "Divide molar mass by empirical mass.",
                working: "n = \\frac{90}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$n = 3$.",
                working: "n = 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$n = 3$",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ciecy-u3-formulae-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A compound has empirical formula $\\text{CH}_2\\text{O}$ (mass $30\\ \\text{g/mol}$) and molar mass $60\\ \\text{g/mol}$. Determine its molecular formula.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Molecular formula",
                statement: "Multiply empirical formula by $n$.",
              },
            ],
            steps: [
              {
                reasoning: "Find $n = 60/30 = 2$.",
                working: "n = \\frac{60}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply each subscript by 2.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Molecular formula is $\\text{C}_2\\text{H}_4\\text{O}_2$.",
                working: "\\text{CH}_2\\text{O} \\times 2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State final answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\text{C}_2\\text{H}_4\\text{O}_2$",
            commonErrors: ["Forgetting to multiply all subscripts."],
          },
        },
        {
          id: "ciecy-u3-formulae-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the simplest whole-number ratio for atoms in a compound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Molecular formula" },
              { id: "b", text: "Empirical formula" },
              { id: "c", text: "Display formula" },
              { id: "d", text: "Structural formula" },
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
                reasoning: "Empirical formula is the simplest ratio.",
                working: "\\text{empirical}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Empirical formula",
            commonErrors: ["Choosing molecular formula."],
          },
        },
        {
          id: "ciecy-u3-formulae-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A sample contains $12\\ \\text{g}$ of carbon, $2\\ \\text{g}$ of hydrogen and $16\\ \\text{g}$ of oxygen. Calculate the empirical formula mass. $(\\text{C}=12, \\text{H}=1, \\text{O}=16)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 30, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Empirical formula",
                statement: "Masses give moles in ratio $1:2:1$ → CH₂O.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Moles: C=$1$, H=$2$, O=$1$ → $\\text{CH}_2\\text{O}$.",
                working: "\\text{CH}_2\\text{O}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Empirical mass = $12+2+16=30$.",
                working: "12 + 2 + 16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30\\ \\text{g/mol}$",
            commonErrors: [
              "Using total sample mass $30\\ \\text{g}$ as molar mass.",
            ],
          },
        },
        {
          id: "ciecy-u3-formulae-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A compound is $40.0\\%$ C, $6.7\\%$ H and $53.3\\%$ O by mass. Determine its empirical formula.",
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
                  "Moles C=$40/12=3.33$, H=$6.7/1=6.7$, O=$53.3/16=3.33$.",
                working: "n_C=3.33, n_H=6.7, n_O=3.33",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by smallest $3.33$: ratio $1:2:1$.",
                working: "\\frac{6.7}{3.33}\\approx2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio gives $\\text{CH}_2\\text{O}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State empirical formula.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\text{CH}_2\\text{O}$",
            commonErrors: ["Not converting percentages to moles first."],
          },
        },
        {
          id: "ciecy-u3-formulae-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the empirical formula of benzene, $\\text{C}_6\\text{H}_6$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\text{C}_3\\text{H}_3$" },
              { id: "b", text: "$\\text{CH}$" },
              { id: "c", text: "$\\text{C}_6\\text{H}_6$" },
              { id: "d", text: "$\\text{C}_2\\text{H}_2$" },
            ],
            correctChoiceId: "b",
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
                reasoning: "Divide subscripts by 6.",
                working: "\\text{C}_6\\text{H}_6 \\div 6 = \\text{CH}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\text{CH}$",
            commonErrors: ["Stopping at $\\text{C}_3\\text{H}_3$."],
          },
        },
        {
          id: "ciecy-u3-formulae-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the empirical formula mass of $\\text{C}_3\\text{H}_6\\text{O}_2$. $(\\text{C}=12, \\text{H}=1, \\text{O}=16)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 74, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Empirical mass",
                statement: "Sum of Ar values.",
              },
            ],
            steps: [
              {
                reasoning: "Add $3(12)+6(1)+2(16)$.",
                working: "36 + 6 + 32",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = $74\\ \\text{g/mol}$.",
                working: "M = 74",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$74\\ \\text{g/mol}$",
            commonErrors: ["Using wrong subscripts."],
          },
        },
        {
          id: "ciecy-u3-formulae-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between empirical and molecular formulae.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Formulae",
                statement:
                  "Empirical is simplest ratio; molecular is actual atom count.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Empirical formula gives simplest whole-number ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Molecular formula gives actual atoms in a molecule.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Molecular = empirical × n.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Example: $\\text{CH}_2$ empirical, $\\text{C}_2\\text{H}_4$ molecular.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Empirical is the simplest ratio; molecular shows actual atoms and is a multiple of empirical.",
            commonErrors: ["Treating them as identical."],
          },
        },
      ],
    },
    {
      id: "ciecy-u3-gas-volumes",
      title: "Gas volumes and Avogadro's law",
      skill: "Use gas volume relationships in reactions at RTP.",
      lesson: {
        sections: [
          {
            heading: "Avogadro's law",
            figure: gasCollectionFigure({
              caption:
                "Equal volumes of gas at the same T and P contain equal numbers of particles.",
            }),
            body: "Equal volumes of gases at the same temperature and pressure contain equal numbers of moles.\n\nAt RTP (room temp, pressure): **1 mol gas = 24 dm³ = 24000 cm³**.",
          },
          {
            heading: "Applying to equations",
            figure: gasJarsFigure({
              caption:
                "The mole ratio in the equation becomes the gas-volume ratio at RTP.",
            }),
            body: "Gas volumes in a reaction follow the mole ratio: coefficients = volume ratio.\n\n**2H₂ + O₂ → 2H₂O(g)**\n2 vols H₂ + 1 vol O₂ → 2 vols H₂O\n\nIf 50 cm³ H₂ reacts completely: needs 25 cm³ O₂, produces 50 cm³ H₂O vapour.",
          },
          {
            heading: "Calculations",
            figure: moleConceptFigure({
              caption: "n → V: at RTP, 1 mol gas = 24 dm³.",
            }),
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
          figure: gasCollectionFigure({
            caption: "2 mol CaCO₃ → 2 mol CO₂ → 48 dm³ at RTP.",
          }),
          solution: "1:1 ratio → 2 mol CO₂. At RTP: 2 × 24 = 48 dm³.",
        },
      },
      questions: [
        {
          id: "ciecy-u3-gas-volumes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar volume of a gas at RTP?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "24 dm³" },
              { id: "b", text: "10 dm³" },
              { id: "c", text: "22.4 dm³" },
              { id: "d", text: "1 dm³" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** 24 dm³",
            commonErrors: ["Using STP value 22.4 — IGCSE uses RTP 24 dm³."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q2",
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
          id: "ciecy-u3-gas-volumes-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O(g), 40 cm³ H₂ reacts completely. Calculate volumes of O₂ needed and H₂O formed.",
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
          id: "ciecy-u3-gas-volumes-q4",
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
          id: "ciecy-u3-gas-volumes-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to Avogadro's law, equal volumes of gases at the same temperature and pressure contain:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Equal masses" },
              { id: "b", text: "Double the moles" },
              { id: "c", text: "Equal numbers of molecules" },
              { id: "d", text: "Equal numbers of atoms always" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement:
                  "Equal gas volumes at same T,P contain equal moles/molecules.",
              },
            ],
            steps: [
              {
                reasoning: "Equal volumes mean equal particle numbers.",
                working: "V_1=V_2 \\to n_1=n_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Equal numbers of molecules",
            commonErrors: ["Saying equal masses; molar masses differ."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What volume does $2\\ \\text{mol}$ of gas occupy at RTP?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 48, unit: "dm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "$1\\ \\text{mol gas} = 24\\ \\text{dm}^3$ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply moles by molar volume.",
                working: "V = 2 \\times 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Volume is $48\\ \\text{dm}^3$.",
                working: "V = 48\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$48\\ \\text{dm}^3$",
            commonErrors: ["Using 22.4 dm³ for RTP."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the volume of $0.5\\ \\text{mol}$ of carbon dioxide at RTP.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "$V = n \\times 24\\ \\text{dm}^3$ at RTP.",
              },
            ],
            steps: [
              {
                reasoning:
                  "State molar volume $24\\ \\text{dm}^3/\\text{mol}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by moles: $0.5 \\times 24$.",
                working: "V = 0.5 \\times 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Volume is $12\\ \\text{dm}^3$.",
                working: "V = 12\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12\\ \\text{dm}^3$",
            commonErrors: ["Using mass instead of moles."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a gas reaction, the volume ratio of reactants equals the:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Density ratio" },
              { id: "b", text: "Mole ratio" },
              { id: "c", text: "Mass ratio" },
              { id: "d", text: "Temperature ratio" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement: "Gas volumes are proportional to moles at same T,P.",
              },
            ],
            steps: [
              {
                reasoning: "Equal volumes contain equal moles.",
                working: "V \\propto n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Mole ratio",
            commonErrors: ["Confusing volume ratio with mass ratio."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O(g)}$, $100\\ \\text{cm}^3$ of $\\text{H}_2$ reacts completely. What volume of $\\text{O}_2$ is needed?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 50, unit: "cm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "Volume ratio H₂:O₂ = 2:1.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio is 2 volumes H₂ to 1 volume O₂.",
                working: "2 : 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$100/2 = 50\\ \\text{cm}^3$ O₂.",
                working: "V = 50\\ \\text{cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50\\ \\text{cm}^3$",
            commonErrors: ["Using 1:2 ratio and getting 200 cm³."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $\\text{N}_2 + \\text{O}_2 \\rightarrow 2\\text{NO}$, $24\\ \\text{dm}^3$ of $\\text{N}_2$ reacts completely at RTP. Calculate the volumes of $\\text{O}_2$ needed and $\\text{NO}$ formed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "Volume ratio N₂:O₂:NO = 1:1:2.",
              },
            ],
            steps: [
              { reasoning: "Ratio is 1:1:2 volumes.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "$24\\ \\text{dm}^3$ N₂ needs $24\\ \\text{dm}^3$ O₂.",
                working: "V(O_2)=24\\ \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "NO formed = $2 \\times 24 = 48\\ \\text{dm}^3$.",
                working: "V(NO)=48\\ \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both volumes with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24\\ \\text{dm}^3$ O₂ and $48\\ \\text{dm}^3$ NO",
            commonErrors: ["Doubling N₂ volume for O₂."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar volume of a gas at RTP?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$22.4\\ \\text{dm}^3$" },
              { id: "b", text: "$2.4\\ \\text{dm}^3$" },
              { id: "c", text: "$24\\ \\text{dm}^3$" },
              { id: "d", text: "$240\\ \\text{dm}^3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molar volume",
                statement: "$24\\ \\text{dm}^3$ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "Recall RTP value.",
                working: "24\\ \\text{dm}^3\\text{mol}^{-1}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $24\\ \\text{dm}^3$",
            commonErrors: ["Using STP value $22.4\\ \\text{dm}^3$."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many moles of gas occupy $12\\ \\text{dm}^3$ at RTP?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "$n = V/24$.",
              },
            ],
            steps: [
              {
                reasoning: "Divide volume by molar volume.",
                working: "n = \\frac{12}{24}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amount = $0.5\\ \\text{mol}$.",
                working: "n = 0.5\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.5\\ \\text{mol}$",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$, $30\\ \\text{cm}^3$ of $\\text{N}_2$ reacts completely. Calculate volumes of $\\text{H}_2$ needed and $\\text{NH}_3$ formed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas ratios",
                statement: "Volume ratio N₂:H₂:NH₃ = 1:3:2.",
              },
            ],
            steps: [
              { reasoning: "Ratio is 1:3:2.", marks: 1, markCode: "M" },
              {
                reasoning: "H₂ needed = $3 \\times 30 = 90\\ \\text{cm}^3$.",
                working: "V = 90\\ \\text{cm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "NH₃ formed = $2 \\times 30 = 60\\ \\text{cm}^3$.",
                working: "V = 60\\ \\text{cm}^3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both volumes.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$90\\ \\text{cm}^3$ H₂ and $60\\ \\text{cm}^3$ NH₃",
            commonErrors: ["Using mass ratio instead of volume ratio."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "At RTP, one mole of any gas occupies approximately:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$240\\ \\text{dm}^3$" },
              { id: "b", text: "$2.4\\ \\text{dm}^3$" },
              { id: "c", text: "$24\\ \\text{dm}^3$" },
              { id: "d", text: "$1\\ \\text{dm}^3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molar volume",
                statement: "$24\\ \\text{dm}^3$ at RTP.",
              },
            ],
            steps: [
              {
                reasoning: "Recall value.",
                working: "24\\ \\text{dm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $24\\ \\text{dm}^3$",
            commonErrors: ["Confusing dm³ with cm³."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For $\\text{CaCO}_3 \\rightarrow \\text{CaO} + \\text{CO}_2$, what volume of $\\text{CO}_2$ is produced at RTP from $0.5\\ \\text{mol}$ of $\\text{CaCO}_3$?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 12, unit: "dm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar volume",
                statement: "1:1 mole ratio gives $0.5\\ \\text{mol}$ CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Moles CO₂ = $0.5\\ \\text{mol}$.",
                working: "n = 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Volume = $0.5 \\times 24 = 12\\ \\text{dm}^3$.",
                working: "V = 12\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12\\ \\text{dm}^3$",
            commonErrors: ["Using 22.4 dm³ or forgetting mole ratio."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gas volumes can be used directly in mole-ratio calculations at RTP.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Avogadro's law",
                statement: "Equal gas volumes contain equal moles at same T,P.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At the same temperature and pressure, gas volume is proportional to moles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "One mole of any gas occupies $24\\ \\text{dm}^3$ at RTP.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore volume ratios equal mole ratios from the equation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This allows direct gas-volume calculations without converting to mass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Because gas volume is proportional to moles at RTP, volume ratios match mole ratios, so volumes can be used directly.",
            commonErrors: ["Applying this to solids or liquids."],
          },
        },
        {
          id: "ciecy-u3-gas-volumes-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows three gas jars at room temperature and pressure. Jar A contains $24\\ \\text{dm}^3$ of hydrogen and jar B contains $12\\ \\text{dm}^3$ of oxygen. They react completely to form water vapour: $2H_2 + O_2 \\rightarrow 2H_2O$. What volume of water vapour is produced? Show your working.",
          figure: gasJarsFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Avogadro's law",
                statement:
                  "Equal volumes of gases at the same T and P contain equal numbers of particles — mole ratio = volume ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Convert volumes to moles at RTP (24 dm³/mol).",
                working:
                  "n(H_2)=\\frac{24}{24}=1\\ \\text{mol};\\ n(O_2)=\\frac{12}{24}=0.5\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Ratio 1 mol H₂ : 0.5 mol O₂ matches 2:1 — both fully react.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2H₂ + O₂ → 2H₂O gives 1 mol H₂O per 1 mol H₂.",
                working: "n(H_2O)=1\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Volume at RTP.",
                working: "V = 1 \\times 24 = 24\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24\\ \\text{dm}^3$ of water vapour.",
            commonErrors: [
              "Assuming equal volumes of reactants — the equation ratio 2:1 must be applied.",
              "Forgetting water is a gas/vapour at RTP so it occupies 24 dm³ per mole.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u3-formulae-notes",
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
