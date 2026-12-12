import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  moleConceptFigure,
  titrationApparatusFigure,
} from "../figures.ts";

export const lesson132: Lesson = {
  id: "ciecy-u3-lesson-3-2",
  code: "3-2",
  title: "Reacting Masses and Concentration",
  goal: "I CAN calculate reacting masses from equations and work with solution concentration.",
  standards: ["0654 3.2"],
  vocabulary: [
    {
      term: "Molar mass",
      definition:
        "Mass of one mole of a substance in g/mol — sum of Ar values.",
    },
    { term: "Ar", definition: "Relative atomic mass from the periodic table." },
    {
      term: "Concentration",
      definition: "Amount of solute per volume of solution, mol/dm³.",
    },
    {
      term: "Concentration (g/dm³)",
      definition: "Mass of solute per volume, g/dm³.",
    },
    {
      term: "Solution",
      definition: "Homogeneous mixture of solute dissolved in solvent.",
    },
    {
      term: "Stoichiometry",
      definition: "Calculating quantities from balanced equations.",
    },
    { term: "dm³", definition: "Decimetre cubed = litre = 1000 cm³." },
    {
      term: "Mole ratio",
      definition: "Ratio of moles of reactants to products from the equation.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u3-reacting-masses",
      title: "Reacting masses",
      skill:
        "Calculate masses of reactants and products from balanced equations.",
      lesson: {
        sections: [
          {
            heading: "Molar mass",
            figure: moleConceptFigure(),
            body: "Molar mass = sum of Ar values.\n- H₂O: 2(1) + 16 = 18 g/mol\n- CO₂: 12 + 2(16) = 44 g/mol\n- H₂SO₄: 2(1) + 32 + 4(16) = 98 g/mol",
          },
          {
            heading: "Mass calculations",
            figure: moleConceptFigure({
              caption:
                "mass → moles → equation ratio → moles → mass. Every stoichiometry question follows this chain.",
            }),
            body: "From a balanced equation, the mole ratio gives mass ratio:\n\n**2H₂ + O₂ → 2H₂O**\n2 mol H₂ (4 g) + 1 mol O₂ (32 g) → 2 mol H₂O (36 g)\n\nSo 4 g H₂ reacts with 32 g O₂ to give 36 g H₂O.",
          },
          {
            heading: "Method",
            figure: acctTable(
              ["Step", "Action"],
              [
                ["1", "Write the balanced equation"],
                ["2", "Convert given mass to moles (n = m/Mr)"],
                ["3", "Use the mole ratio to find moles of target"],
                ["4", "Convert back to mass (m = n × Mr)"],
              ],
              {
                caption:
                  "The four-step method works for every reacting-mass question.",
              },
            ),
            body: "1. Write balanced equation.\n2. Find moles of known substance (mass ÷ molar mass).\n3. Use mole ratio to find moles of unknown.\n4. Convert to mass (moles × molar mass).",
          },
        ],
        keyFormulas: [
          { name: "Moles", statement: "$n = \\dfrac{m}{M}$" },
          { name: "Mass", statement: "$m = n \\times M$" },
        ],
        workedExample: {
          problem:
            "What mass of water forms when 4 g of hydrogen burns in oxygen? (H₂=2, O₂=32, H₂O=18)",
          figure: moleConceptFigure({
            caption: "4 g H₂ → 2 mol H₂ → 2 mol H₂O → 36 g.",
          }),
          solution:
            "Moles H₂ = 4/2 = 2 mol. Equation 2H₂+O₂→2H₂O gives 2 mol H₂O. Mass = 2 × 18 = 36 g.",
        },
      },
      questions: [
        {
          id: "ciecy-u3-reacting-masses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar mass of CO₂? (C=12, O=16)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "46 g/mol" },
              { id: "b", text: "44 g/mol" },
              { id: "c", text: "32 g/mol" },
              { id: "d", text: "28 g/mol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "M = sum of Ar values.",
              },
            ],
            steps: [
              {
                reasoning: "12 + 2(16) = 44.",
                working: "12 + 32",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 44 g/mol",
            commonErrors: ["Using 2×12 for oxygen — it's 2×16."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the moles in 18 g of water. (H₂O = 18 g/mol)",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = m/M." },
            ],
            steps: [
              {
                reasoning: "n = 18/18.",
                working: "n = \\frac{18}{18}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1 mol",
            commonErrors: ["Dividing M by m instead of m by M."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the mass of oxygen needed to burn 3 g of carbon completely. (C + O₂ → CO₂; C=12, O₂=32)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol C needs 1 mol O₂ = 32 g.",
              },
            ],
            steps: [
              {
                reasoning: "Moles C = 3/12 = 0.25 mol.",
                working: "n = \\frac{3}{12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mole ratio 1:1 → 0.25 mol O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass O₂ = 0.25 × 32.",
                working: "m = 0.25 \\times 32",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "= 8 g.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "8 g",
            commonErrors: ["Using 16 g/mol for O₂ — it's diatomic, 32 g/mol."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "For the reaction 2H₂ + O₂ → 2H₂O, calculate the mass of water produced from 8 g of hydrogen.",
          parts: [
            { label: "a", prompt: "Find moles of H₂.", marks: 2 },
            {
              label: "b",
              prompt: "Use mole ratio to find moles of H₂O.",
              marks: 3,
            },
            { label: "c", prompt: "Calculate mass of water.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "n=m/M; mole ratio 2:2.",
              },
            ],
            steps: [
              { part: "a", reasoning: "n(H₂) = 8/2.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "= 4 mol.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Ratio 2H₂:2H₂O = 1:1.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "n(H₂O) = 4 mol.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "M(H₂O) = 18 g/mol.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "m = 4 × 18.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "= 72 g.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Unit g.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "(a) 4 mol (b) 4 mol (c) 72 g",
            commonErrors: [
              "In (b) using 2:1 ratio — check equation carefully.",
            ],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar mass of water, $\\text{H}_2\\text{O}$? $(\\text{H}=1, \\text{O}=16)$",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$20\\ \\text{g/mol}$" },
              { id: "b", text: "$18\\ \\text{g/mol}$" },
              { id: "c", text: "$16\\ \\text{g/mol}$" },
              { id: "d", text: "$17\\ \\text{g/mol}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "M = sum of Ar values.",
              },
            ],
            steps: [
              {
                reasoning: "Add two H and one O.",
                working: "2(1) + 16 = 18",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $18\\ \\text{g/mol}$",
            commonErrors: ["Using one hydrogen instead of two."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the amount in moles of $36\\ \\text{g}$ of water. $(\\text{H}_2\\text{O}=18\\ \\text{g/mol})$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "$n = m/M$." },
            ],
            steps: [
              {
                reasoning: "Divide mass by molar mass.",
                working: "n = \\frac{36}{18}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The amount is two moles.",
                working: "n = 2\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\ \\text{mol}$",
            commonErrors: ["Multiplying mass by molar mass."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the mass of carbon dioxide formed when $12\\ \\text{g}$ of carbon burns completely. $(\\text{C}=12, \\text{CO}_2=44)$",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol C gives 1 mol CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Moles of carbon = $12/12 = 1$ mol.",
                working: "n = \\frac{12}{12} = 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mole ratio C:CO₂ is 1:1, so 1 mol CO₂ forms.",
                working: "n(\\text{CO}_2) = 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass CO₂ = $1 \\times 44 = 44\\ \\text{g}$.",
                working: "m = 1 \\times 44",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$44\\ \\text{g}$",
            commonErrors: ["Using 32 g/mol for CO₂."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$, what is the mole ratio of hydrogen to oxygen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1:1$" },
              { id: "b", text: "$2:2$" },
              { id: "c", text: "$2:1$" },
              { id: "d", text: "$1:2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mole ratio",
                statement: "Coefficients give the mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Read coefficients 2 and 1.",
                working: "2 : 1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $2:1$",
            commonErrors: [
              "Reading product coefficient instead of reactant ratio.",
            ],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$, what mass of hydrogen is needed to react completely with $32\\ \\text{g}$ of oxygen? $(\\text{H}_2=2, \\text{O}_2=32)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass ratio",
                statement: "4 g H₂ reacts with 32 g O₂.",
              },
            ],
            steps: [
              {
                reasoning: "32 g O₂ is 1 mol, needing 2 mol H₂.",
                working: "n(O_2)=1 \\to n(H_2)=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass H₂ = $2 \\times 2 = 4\\ \\text{g}$.",
                working: "m = 2 \\times 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4\\ \\text{g}$",
            commonErrors: ["Using 32 g for H₂ instead of O₂."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the method used to calculate the mass of a product from a given mass of reactant.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Stoichiometric method",
                statement:
                  "Convert mass to moles, use mole ratio, convert back to mass.",
              },
            ],
            steps: [
              {
                reasoning: "Write the balanced equation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert known mass to moles using $n=m/M$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use the mole ratio to find moles of the required substance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert moles to mass using $m=nM$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Balance the equation, convert mass to moles, apply the mole ratio, then convert moles of product to mass.",
            commonErrors: [
              "Skipping the mole-ratio step and multiplying masses directly.",
            ],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance has a molar mass of $44\\ \\text{g/mol}$? $(\\text{C}=12, \\text{O}=16)$",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\text{CO}$" },
              { id: "b", text: "$\\text{C}_2\\text{H}_6$" },
              { id: "c", text: "$\\text{O}_2$" },
              { id: "d", text: "$\\text{CO}_2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "M = sum of Ar values.",
              },
            ],
            steps: [
              {
                reasoning: "$12 + 2(16) = 44$.",
                working: "12 + 32 = 44",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\text{CO}_2$",
            commonErrors: ["Choosing CO, which is $28\\ \\text{g/mol}$."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the amount in moles of oxygen in $64\\ \\text{g}$ of $\\text{O}_2$. $(\\text{O}_2=32\\ \\text{g/mol})$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "$n = m/M$." },
            ],
            steps: [
              {
                reasoning: "Use the diatomic molar mass $32\\ \\text{g/mol}$.",
                working: "n = \\frac{64}{32}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The amount is two moles.",
                working: "n = 2\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\ \\text{mol}$",
            commonErrors: ["Using $16\\ \\text{g/mol}$ for oxygen molecules."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the mass of water produced when $6\\ \\text{g}$ of hydrogen burns completely. $(\\text{H}_2=2, \\text{H}_2\\text{O}=18)$",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "2 mol H₂ gives 2 mol H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Moles H₂ = $6/2 = 3$ mol.",
                working: "n = \\frac{6}{2} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio H₂:H₂O is 1:1, so 3 mol H₂O forms.",
                working: "n(\\text{H}_2\\text{O}) = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass water = $3 \\times 18$.",
                working: "m = 3 \\times 18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = $54\\ \\text{g}$.",
                working: "m = 54\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$54\\ \\text{g}$",
            commonErrors: ["Using a 2:1 H₂:H₂O ratio instead of 1:1."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the units of molar mass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mol" },
              { id: "b", text: "$\\text{dm}^3$" },
              { id: "c", text: "g" },
              { id: "d", text: "$\\text{g/mol}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Molar mass",
                statement: "Mass per mole of substance.",
              },
            ],
            steps: [
              {
                reasoning: "Molar mass is grams per mole.",
                working: "\\text{g mol}^{-1}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\text{g/mol}$",
            commonErrors: ["Writing g instead of g/mol."],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the molar mass of sulfuric acid, $\\text{H}_2\\text{SO}_4$. $(\\text{H}=1, \\text{S}=32, \\text{O}=16)$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 98, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "M = sum of Ar values.",
              },
            ],
            steps: [
              {
                reasoning: "Add $2(1)+32+4(16)$.",
                working: "2 + 32 + 64",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Molar mass is $98\\ \\text{g/mol}$.",
                working: "M = 98",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$98\\ \\text{g/mol}$",
            commonErrors: [
              "Using $4 \\times 16 = 64$ incorrectly or forgetting hydrogens.",
            ],
          },
        },
        {
          id: "ciecy-u3-reacting-masses-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the mass of products equals the mass of reactants in a chemical reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation of mass",
                statement: "Atoms are rearranged, not created or destroyed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A chemical reaction rearranges atoms into new substances.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No atoms are created or destroyed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore total mass of atoms is unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So mass of products equals mass of reactants.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Atoms are only rearranged, so the total mass is conserved and product mass equals reactant mass.",
            commonErrors: ["Saying mass is created during bonding."],
          },
        },
      ],
    },
    {
      id: "ciecy-u3-concentration",
      title: "Concentration of solutions",
      skill: "Calculate and use concentration in mol/dm³ and g/dm³.",
      lesson: {
        sections: [
          {
            heading: "Concentration",
            figure: acctTable(
              ["Quantity", "Formula", "Units"],
              [
                ["Amount concentration", "$c = \\dfrac{n}{V}$", "mol/dm³"],
                ["Mass concentration", "$c = \\dfrac{m}{V}$", "g/dm³"],
              ],
              {
                caption:
                  "Concentration = amount (or mass) ÷ volume of solution.",
              },
            ),
            body: "**c = n/V** where c in mol/dm³, n in mol, V in dm³.\n\n1 dm³ = 1 litre = 1000 cm³. Convert cm³ → dm³ by ÷1000.",
          },
          {
            heading: "Mass concentration",
            body: "**c = m/V** where c in g/dm³, m in g, V in dm³.",
          },
          {
            heading: "Converting between them",
            figure: acctTable(
              ["Convert", "Method"],
              [
                ["mol/dm³ → g/dm³", "multiply by Mr"],
                ["g/dm³ → mol/dm³", "divide by Mr"],
                ["cm³ → dm³", "divide by 1000"],
              ],
              {
                caption:
                  "Watch the volume units — cm³ must become dm³ before using c = n/V.",
              },
            ),
            body: "mol/dm³ × molar mass = g/dm³.\nE.g. 1 mol/dm³ NaCl (M=58.5) = 58.5 g/dm³.",
          },
        ],
        keyFormulas: [
          { name: "Concentration", statement: "$c = \\dfrac{n}{V}$" },
          { name: "Mass concentration", statement: "$c = \\dfrac{m}{V}$" },
        ],
        workedExample: {
          problem:
            "What is the concentration of 0.5 mol NaCl in 250 cm³ solution?",
          figure: titrationApparatusFigure({
            caption:
              "Concentration questions measure how much solute sits in a known volume of solution.",
          }),
          solution: "V = 250/1000 = 0.25 dm³. c = 0.5/0.25 = 2 mol/dm³.",
        },
      },
      questions: [
        {
          id: "ciecy-u3-concentration-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the units of concentration in mol/dm³?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "g/dm³" },
              { id: "b", text: "mol/dm³" },
              { id: "c", text: "mol/g" },
              { id: "d", text: "mol/cm³" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Concentration",
                statement: "mol of solute per dm³ solution.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{mol/dm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** mol/dm³",
            commonErrors: ["Using cm³ without converting."],
          },
        },
        {
          id: "ciecy-u3-concentration-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the concentration of 2 mol of solute in 500 cm³ of solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "c = n/V; V in dm³.",
              },
            ],
            steps: [
              {
                reasoning: "Convert 500 cm³ = 0.5 dm³.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "c = 2/0.5 = 4 mol/dm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4 mol/dm³",
            commonErrors: ["Forgetting cm³→dm³ conversion."],
          },
        },
        {
          id: "ciecy-u3-concentration-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "What mass of NaCl is needed to make 250 cm³ of 0.5 mol/dm³ solution? (NaCl = 58.5 g/mol)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "n = c×V; m = n×M.",
              },
            ],
            steps: [
              { reasoning: "V = 0.25 dm³.", marks: 1, markCode: "M" },
              {
                reasoning: "n = 0.5 × 0.25 = 0.125 mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = 0.125 × 58.5.",
                working: "m = 0.125 \\times 58.5",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "= 7.31 g.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "7.31 g (accept 7.3 g)",
            commonErrors: ["Using cm³ directly in c=n/V."],
          },
        },
        {
          id: "ciecy-u3-concentration-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to prepare 250 cm³ of 0.1 mol/dm³ sodium chloride solution from solid.",
          parts: [
            { label: "a", prompt: "Calculate mass of NaCl needed.", marks: 3 },
            { label: "b", prompt: "Describe the procedure.", marks: 4 },
            {
              label: "c",
              prompt: "State why solution is made up to the mark.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solution prep",
                statement: "Weigh solute, dissolve, dilute to mark.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "n = c×V = 0.1 × 0.25.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 0.025 mol.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "m = 0.025 × 58.5 = 1.46 g.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Weigh 1.46 g NaCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Dissolve in some distilled water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Transfer to 250 cm³ volumetric flask.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add water to mark, invert to mix.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ensures exact volume.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct concentration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 1.46 g (b) weigh→dissolve→flask→mark→mix (c) exact volume→correct c",
            commonErrors: ["In (b) filling to mark before dissolving."],
          },
        },
        {
          id: "ciecy-u3-concentration-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which expression gives concentration in $\\text{mol/dm}^3$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$c = n/V$" },
              { id: "b", text: "$c = V/n$" },
              { id: "c", text: "$c = mV$" },
              { id: "d", text: "$c = nM$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "$c = n/V$ with $V$ in dm³.",
              },
            ],
            steps: [
              {
                reasoning: "Concentration is moles divided by volume.",
                working: "c = \\frac{n}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $c = n/V$",
            commonErrors: ["Using mass concentration formula for mol/dm³."],
          },
        },
        {
          id: "ciecy-u3-concentration-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert $250\\ \\text{cm}^3$ into $\\text{dm}^3$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.25, unit: "dm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume conversion",
                statement: "$1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3$.",
              },
            ],
            steps: [
              {
                reasoning: "Divide by 1000.",
                working: "250 \\div 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The volume is $0.25\\ \\text{dm}^3$.",
                working: "V = 0.25\\ \\text{dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.25\\ \\text{dm}^3$",
            commonErrors: ["Multiplying by 1000."],
          },
        },
        {
          id: "ciecy-u3-concentration-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the concentration of $4\\ \\text{mol}$ of solute in $2\\ \\text{dm}^3$ of solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "$c = n/V$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify $n = 4\\ \\text{mol}$ and $V = 2\\ \\text{dm}^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into the formula.",
                working: "c = \\frac{4}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Concentration is $2\\ \\text{mol/dm}^3$.",
                working: "c = 2\\ \\text{mol dm}^{-3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\ \\text{mol/dm}^3$",
            commonErrors: ["Dividing volume by moles."],
          },
        },
        {
          id: "ciecy-u3-concentration-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which solution is more concentrated: $1\\ \\text{mol}$ in $1\\ \\text{dm}^3$ or $1\\ \\text{mol}$ in $2\\ \\text{dm}^3$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The $1\\ \\text{dm}^3$ solution" },
              { id: "b", text: "Cannot be compared" },
              { id: "c", text: "The $2\\ \\text{dm}^3$ solution" },
              { id: "d", text: "They are equal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concentration",
                statement:
                  "Same moles in smaller volume gives higher concentration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Smaller volume with same moles is more concentrated.",
                working: "\\frac{1}{1} > \\frac{1}{2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The $1\\ \\text{dm}^3$ solution",
            commonErrors: ["Thinking larger volume is more concentrated."],
          },
        },
        {
          id: "ciecy-u3-concentration-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the mass concentration in $\\text{g/dm}^3$ when $10\\ \\text{g}$ of solute is dissolved in $500\\ \\text{cm}^3$ of solution.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20, unit: "g/dm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass concentration",
                statement: "$c = m/V$ with $V$ in dm³.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert $500\\ \\text{cm}^3$ to $0.5\\ \\text{dm}^3$.",
                working: "500 \\div 1000 = 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$c = 10/0.5 = 20\\ \\text{g/dm}^3$.",
                working: "c = \\frac{10}{0.5}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20\\ \\text{g/dm}^3$",
            commonErrors: ["Forgetting to convert cm³ to dm³."],
          },
        },
        {
          id: "ciecy-u3-concentration-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the mass of NaOH needed to make $500\\ \\text{cm}^3$ of $0.2\\ \\text{mol/dm}^3$ solution. $(\\text{NaOH}=40\\ \\text{g/mol})$",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "$n = cV$ then $m = nM$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert volume: $500\\ \\text{cm}^3 = 0.5\\ \\text{dm}^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles = $0.2 \\times 0.5 = 0.1\\ \\text{mol}$.",
                working: "n = 0.2 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = $0.1 \\times 40$.",
                working: "m = 0.1 \\times 40",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Mass = $4\\ \\text{g}$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$4\\ \\text{g}$",
            commonErrors: [
              "Using $500\\ \\text{cm}^3$ directly without conversion.",
            ],
          },
        },
        {
          id: "ciecy-u3-concentration-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many $\\text{cm}^3$ are in $1\\ \\text{dm}^3$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$10\\,000$" },
              { id: "b", text: "$10$" },
              { id: "c", text: "$1000$" },
              { id: "d", text: "$100$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Volume units",
                statement:
                  "$1\\ \\text{dm}^3 = 1\\ \\text{litre} = 1000\\ \\text{cm}^3$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the conversion.",
                working: "1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $1000$",
            commonErrors: ["Using 100 instead of 1000."],
          },
        },
        {
          id: "ciecy-u3-concentration-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many moles of solute are in $100\\ \\text{cm}^3$ of a $2\\ \\text{mol/dm}^3$ solution?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles from concentration",
                statement: "$n = cV$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert $100\\ \\text{cm}^3$ to $0.1\\ \\text{dm}^3$.",
                working: "V = 0.1\\ \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$n = 2 \\times 0.1 = 0.2\\ \\text{mol}$.",
                working: "n = 2 \\times 0.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.2\\ \\text{mol}$",
            commonErrors: ["Forgetting cm³→dm³ conversion."],
          },
        },
        {
          id: "ciecy-u3-concentration-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to dilute a concentrated solution to a required lower concentration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dilution",
                statement:
                  "Add water to concentrated solution; moles of solute stay constant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Measure the required volume of concentrated solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Add it to a volumetric flask containing some distilled water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Add distilled water until the mark and mix thoroughly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Moles of solute are unchanged while volume increases, lowering concentration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Take concentrated solution, dilute with distilled water to the mark in a volumetric flask, and mix; solute moles stay the same while volume increases.",
            commonErrors: ["Adding solute instead of water for dilution."],
          },
        },
        {
          id: "ciecy-u3-concentration-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How can concentration in $\\text{g/dm}^3$ be converted to $\\text{mol/dm}^3$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Divide by molar mass" },
              { id: "b", text: "Multiply by molar mass" },
              { id: "c", text: "Add molar mass" },
              { id: "d", text: "Square the molar mass" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Unit conversion",
                statement:
                  "$\\text{mol/dm}^3 = \\text{g/dm}^3 \\div \\text{molar mass}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mass concentration divided by molar mass gives molar concentration.",
                working: "\\frac{\\text{g/dm}^3}{\\text{g/mol}}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Divide by molar mass",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ciecy-u3-concentration-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the concentration in $\\text{mol/dm}^3$ of a solution containing $11.7\\ \\text{g}$ of NaCl in $200\\ \\text{cm}^3$. $(\\text{NaCl}=58.5\\ \\text{g/mol})$",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "mol/dm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "$c = n/V$ and $n = m/M$.",
              },
            ],
            steps: [
              {
                reasoning: "Moles NaCl = $11.7/58.5 = 0.2\\ \\text{mol}$.",
                working: "n = \\frac{11.7}{58.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Volume = $200\\ \\text{cm}^3 = 0.2\\ \\text{dm}^3$.",
                working: "V = 0.2\\ \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$c = 0.2/0.2 = 1\\ \\text{mol/dm}^3$.",
                working: "c = \\frac{0.2}{0.2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1\\ \\text{mol/dm}^3$",
            commonErrors: ["Using $200\\ \\text{cm}^3$ as dm³."],
          },
        },
        {
          id: "ciecy-u3-concentration-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the volume used in concentration calculations must be the volume of the solution, not just the solvent.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solution volume",
                statement: "Concentration depends on total solution volume.",
              },
            ],
            steps: [
              {
                reasoning: "A solution contains solute plus solvent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The final volume is the total volume after mixing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Using solvent volume alone ignores the volume added by solute.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore solution volume must be measured to the mark in a volumetric flask.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Concentration uses total solution volume; solvent volume alone is too small because the solute also contributes to the final volume.",
            commonErrors: ["Assuming solvent volume equals solution volume."],
          },
        },
        {
          id: "ciecy-u3-concentration-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows the titration apparatus used to find the concentration of an unknown sodium hydroxide solution. $25.0\\ \\text{cm}^3$ of $0.100\\ \\text{mol/dm}^3$ hydrochloric acid is needed to neutralise the NaOH in the flask. The reaction is 1:1. Calculate the concentration of the NaOH solution. Show your working.",
          figure: titrationApparatusFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "$c = \\dfrac{n}{V}$ with $V$ in dm³.",
              },
              {
                kind: "definition",
                name: "Titration mole ratio",
                statement:
                  "At the endpoint, moles of acid = moles of alkali for a 1:1 reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Moles of HCl used.",
                working:
                  "n = cV = 0.100 \\times 0.0250 = 2.50 \\times 10^{-3}\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1:1 ratio → moles NaOH equal moles HCl.",
                working: "n(\\text{NaOH}) = 2.50 \\times 10^{-3}\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The flask contains the full $25.0\\ \\text{cm}^3$ of NaOH.",
                working: "V = 0.0250\\ \\text{dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Concentration of NaOH.",
                working:
                  "c = \\dfrac{2.50 \\times 10^{-3}}{0.0250} = 0.100\\ \\text{mol/dm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$0.100\\ \\text{mol/dm}^3$ — the NaOH and HCl have equal concentration because equal volumes react in a 1:1 ratio.",
            commonErrors: [
              "Using $25.0\\ \\text{cm}^3$ without converting to dm³.",
              "Multiplying by 1000 instead of dividing when converting cm³ to dm³.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u3-masses-conc-notes",
      title: "Reacting masses and concentration — revision notes",
      summary: "Molar mass, mass calculations from equations, c=n/V.",
      sections: [
        {
          heading: "Key facts",
          body: "Molar mass = sum of Ar. n = m/M. Use equation mole ratio. c = n/V (V in dm³). 1 dm³ = 1000 cm³. Always convert cm³→dm³.",
        },
        {
          heading: "Exam technique",
          body: "- Write balanced equation first.\n- Mole ratio comes from equation coefficients.\n- g/dm³ = mol/dm³ × molar mass.",
        },
      ],
    },
  ],
};
