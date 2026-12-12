import type { Lesson } from "../../../types.ts";
import { acctTable, processFigure } from "../figures.ts";

export const lesson132: Lesson = {
  id: "olchem-u3-lesson-3-2",
  code: "3-2",
  title: "Reacting Masses and Concentration",
  goal: "I CAN calculate reacting masses from equations and work with solution concentration.",
  standards: ["5070 3.2"],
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
      id: "olchem-u3-reacting-masses",
      title: "Reacting masses",
      skill:
        "Calculate masses of reactants and products from balanced equations.",
      lesson: {
        sections: [
          {
            heading: "Molar mass",
            figure: acctTable(
              ["Substance", "Formula", "Molar mass (g/mol)"],
              [
                ["Water", "H₂O", "18"],
                ["Carbon dioxide", "CO₂", "44"],
                ["Sulfuric acid", "H₂SO₄", "98"],
                ["Methane", "CH₄", "16"],
              ],
              {
                caption:
                  "Molar mass = sum of the Ar values of all atoms in the formula.",
              },
            ),
            body: "Molar mass = sum of Ar values.\n- H₂O: 2(1) + 16 = 18 g/mol\n- CO₂: 12 + 2(16) = 44 g/mol\n- H₂SO₄: 2(1) + 32 + 4(16) = 98 g/mol",
          },
          {
            heading: "Mass calculations",
            figure: acctTable(
              ["Substance", "Moles", "Mass (g)"],
              [
                ["H₂", "2", "4"],
                ["O₂", "1", "32"],
                ["H₂O", "2", "36"],
              ],
              {
                title: "2H₂ + O₂ → 2H₂O",
                caption: "4 g H₂ + 32 g O₂ → 36 g H₂O — mass is conserved.",
              },
            ),
            body: "From a balanced equation, the mole ratio gives mass ratio:\n\n**2H₂ + O₂ → 2H₂O**\n2 mol H₂ (4 g) + 1 mol O₂ (32 g) → 2 mol H₂O (36 g)\n\nSo 4 g H₂ reacts with 32 g O₂ to give 36 g H₂O.",
          },
          {
            heading: "Method",
            figure: processFigure(
              [
                {
                  title: "1. Balanced equation",
                  subtitle: "get the mole ratio",
                },
                { title: "2. Mass → moles", subtitle: "n = m ÷ M" },
                { title: "3. Mole ratio", subtitle: "scale to unknown" },
                { title: "4. Moles → mass", subtitle: "m = n × M" },
              ],
              { caption: "The four-step reacting-mass method." },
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
          figure: acctTable(
            ["Step", "Calculation", "Result"],
            [
              ["Moles of H₂", "4 ÷ 2", "2 mol"],
              ["Mole ratio H₂ : H₂O", "2 : 2 = 1 : 1", "2 mol H₂O"],
              ["Mass of H₂O", "2 × 18", "36 g"],
            ],
            {
              title: "2H₂ + O₂ → 2H₂O",
              caption: "Mass → moles → ratio → mass.",
            },
          ),
          solution:
            "Moles H₂ = 4/2 = 2 mol. Equation 2H₂+O₂→2H₂O gives 2 mol H₂O. Mass = 2 × 18 = 36 g.",
        },
      },
      questions: [
        {
          id: "olchem-u3-reacting-masses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar mass of CO₂? (C=12, O=16)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "32 g/mol" },
              { id: "b", text: "28 g/mol" },
              { id: "c", text: "46 g/mol" },
              { id: "d", text: "44 g/mol" },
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
                reasoning: "12 + 2(16) = 44.",
                working: "12 + 32",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 44 g/mol",
            commonErrors: ["Using 2×12 for oxygen — it's 2×16."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q2",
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
          id: "olchem-u3-reacting-masses-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the mass of oxygen needed to burn 3 g of carbon completely. (C + O₂ → CO₂; C=12, O₂=32)",
          figure: acctTable(
            ["Substance", "Moles", "Mass (g)"],
            [
              ["C", "?", "3"],
              ["O₂", "?", "?"],
              ["CO₂", "?", "?"],
            ],
            {
              title: "C + O₂ → CO₂ (1 : 1 : 1)",
              caption: "Complete the table: moles first, then mass.",
            },
          ),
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
          id: "olchem-u3-reacting-masses-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "For the reaction 2H₂ + O₂ → 2H₂O, calculate the mass of water produced from 8 g of hydrogen.",
          figure: acctTable(
            ["Substance", "Moles", "Mass (g)"],
            [
              ["H₂", "?", "8"],
              ["O₂", "?", "?"],
              ["H₂O", "?", "?"],
            ],
            {
              title: "2H₂ + O₂ → 2H₂O (2 : 1 : 2)",
              caption: "Find moles of H₂ first, then scale by the ratio.",
            },
          ),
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
          id: "olchem-u3-reacting-masses-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar mass of H₂SO₄? (H = 1, S = 32, O = 16)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "82 g/mol" },
              { id: "b", text: "100 g/mol" },
              { id: "c", text: "96 g/mol" },
              { id: "d", text: "98 g/mol" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "Add Ar values for all atoms.",
              },
            ],
            steps: [
              {
                reasoning: "2(1) + 32 + 4(16) = 98.",
                working: "2 + 32 + 64",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 98 g/mol",
            commonErrors: ["Using only one oxygen atom."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which expression gives mass from moles and molar mass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "m = n × M" },
              { id: "b", text: "m = M ÷ n" },
              { id: "c", text: "m = n + M" },
              { id: "d", text: "m = n ÷ M" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass", statement: "m = n × M." },
            ],
            steps: [
              {
                reasoning: "Mass is moles multiplied by molar mass.",
                working: "m = nM",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** m = n × M",
            commonErrors: ["Dividing moles by molar mass."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a balanced equation, the mole ratio comes from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The coefficients" },
              { id: "b", text: "The chemical formulae only" },
              { id: "c", text: "The atomic masses" },
              { id: "d", text: "The state symbols" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Equation ratios",
                statement: "Coefficients give mole ratios.",
              },
            ],
            steps: [
              {
                reasoning: "Read the coefficients before the formulas.",
                working: "\\text{coefficients} \\rightarrow \\text{ratio}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The coefficients",
            commonErrors: ["Using subscripts instead of coefficients."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar mass of methane, CH₄? (C = 12, H = 1)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "18 g/mol" },
              { id: "b", text: "13 g/mol" },
              { id: "c", text: "16 g/mol" },
              { id: "d", text: "15 g/mol" },
            ],
            correctChoiceId: "c",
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
                reasoning: "12 + 4(1) = 16.",
                working: "12 + 4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 16 g/mol",
            commonErrors: ["Using four carbons instead of one."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many moles are in 8 g of oxygen gas? (O₂ = 32)",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4 mol" },
              { id: "b", text: "0.5 mol" },
              { id: "c", text: "0.25 mol" },
              { id: "d", text: "2 mol" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "n = m/M; O₂ is diatomic.",
              },
            ],
            steps: [
              {
                reasoning: "n = 8/32 = 0.25.",
                working: "\\frac{8}{32}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** 0.25 mol",
            commonErrors: ["Using 16 g/mol for oxygen atoms."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molar mass of CaCO₃? (Ca = 40, C = 12, O = 16)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 100, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "Add all atomic masses.",
              },
            ],
            steps: [
              {
                reasoning: "40 + 12 + 3(16) = 100.",
                working: "40 + 12 + 48",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "100 g/mol",
            commonErrors: ["Using two oxygen atoms instead of three."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the mass of 2 mol of water? (H₂O = 18 g/mol)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 36, unit: "g" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass", statement: "m = n × M." },
            ],
            steps: [
              {
                reasoning: "Multiply moles by molar mass.",
                working: "2 \\times 18",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "36 g",
            commonErrors: ["Using 18 as the number of moles."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles are in 16 g of methane? (CH₄ = 16 g/mol)",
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
                working: "\\frac{16}{16}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1 mol",
            commonErrors: ["Using 12 g/mol for methane."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For C + O₂ → CO₂, 12 g of carbon reacts completely.",
          figure: acctTable(
            ["Substance", "Molar mass", "Moles", "Mass (g)"],
            [
              ["C", "12", "1", "12"],
              ["O₂", "32", "?", "?"],
              ["CO₂", "44", "?", "?"],
            ],
            {
              caption: "1:1:1 mole ratio — one mole of each species.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 44, unit: "g CO₂" },
              { label: "b", answer: 32, unit: "g O₂" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol C gives 1 mol CO₂ and needs 1 mol O₂.",
              },
            ],
            steps: [
              {
                reasoning: "12 g C = 1 mol C.",
                working: "n = \\frac{12}{12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 mol CO₂ = 44 g and 1 mol O₂ = 32 g.",
                working: "44\\text{ g and }32\\text{ g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 44 g (b) 32 g",
            commonErrors: ["In (a) using 28 g/mol for CO₂."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the method used to calculate the mass of a product from a balanced equation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Reacting masses",
                statement: "moles → mole ratio → moles → mass.",
              },
            ],
            steps: [
              {
                reasoning: "Write the balanced equation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert known mass to moles using n = m/M.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use the mole ratio and multiply by product molar mass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Balance the equation, convert the known mass to moles, apply the mole ratio, then convert product moles to mass using its molar mass.",
            commonErrors: [
              "Using masses directly without converting to moles.",
            ],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2H₂ + O₂ → 2H₂O, calculate the mass of water formed from 4 g of hydrogen. (H₂ = 2, H₂O = 18)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "n = m/M; ratio 2:2; m = n × M.",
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
                reasoning: "2 mol H₂ gives 2 mol H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = 2 × 18.",
                working: "2 \\times 18",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 36 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "36 g",
            commonErrors: ["Using a 2:1 ratio and getting 1 mol H₂O."],
          },
        },
        {
          id: "olchem-u3-reacting-masses-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "For CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, 10 g of CaCO₃ reacts with excess HCl.",
          figure: acctTable(
            ["Substance", "Coefficient", "Moles"],
            [
              ["CaCO₃", "1", "?"],
              ["HCl", "2", "excess"],
              ["CO₂", "1", "?"],
            ],
            {
              title: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂",
              caption: "CaCO₃ and CO₂ have a 1 : 1 mole ratio.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Calculate moles of CaCO₃ (Mr = 100).",
              marks: 2,
            },
            { label: "b", prompt: "State moles of CO₂ formed.", marks: 1 },
            {
              label: "c",
              prompt: "Calculate mass of CO₂ (Mr = 44).",
              marks: 3,
            },
          ],
          response: { type: "open" },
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
                part: "a",
                reasoning: "n = 10/100.",
                working: "\\frac{10}{100}",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 0.1 mol.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "1:1 ratio gives 0.1 mol CO₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "m = n × Mr.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "m = 0.1 × 44.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 4.4 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 0.1 mol (b) 0.1 mol (c) 4.4 g",
            commonErrors: [
              "In (b) using the coefficient of HCl instead of CO₂.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u3-concentration",
      title: "Concentration of solutions",
      skill: "Calculate and use concentration in mol/dm³ and g/dm³.",
      lesson: {
        sections: [
          {
            heading: "Concentration",
            figure: acctTable(
              ["Term", "Formula", "Units"],
              [
                ["Amount concentration", "c = n / V", "mol/dm³"],
                ["Mass concentration", "c = m / V", "g/dm³"],
              ],
              {
                caption: "V must be in dm³ — divide cm³ by 1000 first.",
              },
            ),
            body: "**c = n/V** where c in mol/dm³, n in mol, V in dm³.\n\n1 dm³ = 1 litre = 1000 cm³. Convert cm³ → dm³ by ÷1000.",
          },
          {
            heading: "Mass concentration",
            figure: acctTable(
              ["Quantity", "Symbol", "Unit"],
              [
                ["Mass of solute", "m", "g"],
                ["Volume of solution", "V", "dm³"],
                ["Mass concentration", "c = m/V", "g/dm³"],
              ],
              {
                caption:
                  "Same idea as mol/dm³ but using grams instead of moles.",
              },
            ),
            body: "**c = m/V** where c in g/dm³, m in g, V in dm³.",
          },
          {
            heading: "Converting between them",
            figure: acctTable(
              ["Conversion", "Calculation", "Example"],
              [
                ["mol/dm³ → g/dm³", "× molar mass", "1 × 58.5 = 58.5"],
                ["g/dm³ → mol/dm³", "÷ molar mass", "58.5 ÷ 58.5 = 1"],
              ],
              {
                title: "NaCl, M = 58.5 g/mol",
                caption: "Multiply or divide by molar mass to switch units.",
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
          figure: acctTable(
            ["Step", "Calculation", "Result"],
            [
              ["Convert volume", "250 ÷ 1000", "0.25 dm³"],
              ["c = n/V", "0.5 ÷ 0.25", "2 mol/dm³"],
            ],
            {
              caption: "Always convert cm³ to dm³ before using c = n/V.",
            },
          ),
          solution: "V = 250/1000 = 0.25 dm³. c = 0.5/0.25 = 2 mol/dm³.",
        },
      },
      questions: [
        {
          id: "olchem-u3-concentration-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the units of concentration in mol/dm³?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mol/cm³" },
              { id: "b", text: "mol/g" },
              { id: "c", text: "mol/dm³" },
              { id: "d", text: "g/dm³" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** mol/dm³",
            commonErrors: ["Using cm³ without converting."],
          },
        },
        {
          id: "olchem-u3-concentration-q2",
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
          id: "olchem-u3-concentration-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "What mass of NaCl is needed to make 250 cm³ of 0.5 mol/dm³ solution? (NaCl = 58.5 g/mol)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Volume of solution", "250 cm³ = 0.25 dm³"],
              ["Concentration needed", "0.5 mol/dm³"],
              ["Molar mass NaCl", "58.5 g/mol"],
            ],
            {
              caption: "n = c × V, then m = n × M.",
            },
          ),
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
          id: "olchem-u3-concentration-q4",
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
          id: "olchem-u3-concentration-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which expression gives concentration in mol/dm³?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "c = n ÷ V" },
              { id: "b", text: "c = V ÷ n" },
              { id: "c", text: "c = n × V" },
              { id: "d", text: "c = n + V" },
            ],
            correctChoiceId: "a",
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
                reasoning: "Concentration is moles divided by volume.",
                working: "c = \\frac{n}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** c = n ÷ V",
            commonErrors: ["Multiplying moles by volume."],
          },
        },
        {
          id: "olchem-u3-concentration-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many cm³ are in 1 dm³?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "100" },
              { id: "b", text: "1000" },
              { id: "c", text: "10 000" },
              { id: "d", text: "10" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Volume conversion",
                statement: "1 dm³ = 1000 cm³.",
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
            finalAnswer: "**(b)** 1000",
            commonErrors: ["Using 100 instead of 1000."],
          },
        },
        {
          id: "olchem-u3-concentration-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which expression gives mass concentration in g/dm³?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "c = n ÷ V" },
              { id: "b", text: "c = m + V" },
              { id: "c", text: "c = V ÷ m" },
              { id: "d", text: "c = m ÷ V" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass concentration",
                statement: "c = m/V in g/dm³.",
              },
            ],
            steps: [
              {
                reasoning: "Mass concentration uses mass, not moles.",
                working: "c = \\frac{m}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** c = m ÷ V",
            commonErrors: ["Using moles instead of mass."],
          },
        },
        {
          id: "olchem-u3-concentration-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "To convert mol/dm³ to g/dm³, you should:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "add the molar mass" },
              { id: "b", text: "multiply by molar mass" },
              { id: "c", text: "subtract the molar mass" },
              { id: "d", text: "divide by molar mass" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration conversion",
                statement: "g/dm³ = mol/dm³ × molar mass.",
              },
            ],
            steps: [
              {
                reasoning: "Moles times molar mass gives mass per volume.",
                working: "\\text{g/dm}^3 = \\text{mol/dm}^3 \\times M",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Multiply by molar mass",
            commonErrors: ["Dividing by molar mass."],
          },
        },
        {
          id: "olchem-u3-concentration-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the concentration of 0.5 mol of solute in 1 dm³ of solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 mol/dm³" },
              { id: "b", text: "2 mol/dm³" },
              { id: "c", text: "0.05 mol/dm³" },
              { id: "d", text: "0.5 mol/dm³" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Concentration", statement: "c = n/V." },
            ],
            steps: [
              {
                reasoning: "c = 0.5/1.",
                working: "\\frac{0.5}{1}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** 0.5 mol/dm³",
            commonErrors: ["Multiplying by volume unnecessarily."],
          },
        },
        {
          id: "olchem-u3-concentration-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the concentration of 1 mol of solute in 2 dm³ of solution?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.5, unit: "mol/dm³" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Concentration", statement: "c = n/V." },
            ],
            steps: [
              {
                reasoning: "Divide moles by volume.",
                working: "c = \\frac{1}{2}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.5 mol/dm³",
            commonErrors: ["Multiplying 1 by 2."],
          },
        },
        {
          id: "olchem-u3-concentration-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the mass concentration of 10 g of solute in 0.5 dm³ of solution?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20, unit: "g/dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass concentration",
                statement: "c = m/V.",
              },
            ],
            steps: [
              {
                reasoning: "Divide mass by volume.",
                working: "c = \\frac{10}{0.5}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "20 g/dm³",
            commonErrors: ["Using 10 cm³ instead of dm³."],
          },
        },
        {
          id: "olchem-u3-concentration-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What mass of NaCl is needed for 0.05 mol? (NaCl = 58.5 g/mol)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2.925, unit: "g" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass", statement: "m = n × M." },
            ],
            steps: [
              {
                reasoning: "Multiply moles by molar mass.",
                working: "m = 0.05 \\times 58.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2.925 g",
            commonErrors: ["Dividing by molar mass."],
          },
        },
        {
          id: "olchem-u3-concentration-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 250 cm³ solution has concentration 2 mol/dm³.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Volume", "250 cm³ = 0.250 dm³"],
              ["Concentration", "2 mol/dm³"],
              ["Molar mass NaCl", "58.5 g/mol"],
            ],
            {
              caption: "Find moles, then convert to mass.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.5, unit: "mol" },
              { label: "b", answer: 29.25, unit: "g NaCl" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Solution calculations",
                statement: "n = cV; m = n × M.",
              },
            ],
            steps: [
              {
                reasoning: "V = 0.250 dm³; n = 2 × 0.250 = 0.5 mol.",
                working: "2 \\times 0.250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = 0.5 × 58.5 = 29.25 g.",
                working: "0.5 \\times 58.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.5 mol (b) 29.25 g",
            commonErrors: ["In (a) using 250 cm³ directly."],
          },
        },
        {
          id: "olchem-u3-concentration-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how to prepare a solution of known concentration from a solid solute.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solution preparation",
                statement: "Weigh solute, dissolve, dilute to the mark, mix.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Calculate the mass needed using n = cV and m = n × M.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Weigh the solute and dissolve it in some distilled water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Transfer to a volumetric flask and add water to the mark, then mix.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Calculate the required mass, weigh and dissolve it, transfer to a volumetric flask, add water to the mark and invert to mix.",
            commonErrors: [
              "Filling to the mark before the solute is fully dissolved.",
            ],
          },
        },
        {
          id: "olchem-u3-concentration-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "What mass of NaOH is needed to make 500 cm³ of 0.2 mol/dm³ solution? (NaOH = 40 g/mol)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Volume", "500 cm³ = 0.500 dm³"],
              ["Concentration", "0.2 mol/dm³"],
              ["Molar mass NaOH", "40 g/mol"],
            ],
            { caption: "n = c × V gives moles; × 40 gives grams." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "n = cV; m = n × M.",
              },
            ],
            steps: [
              {
                reasoning: "V = 500/1000 = 0.500 dm³.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n = 0.2 × 0.500 = 0.100 mol.",
                working: "0.2 \\times 0.500",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "m = 0.100 × 40.", marks: 1, markCode: "M" },
              { reasoning: "= 4.0 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4.0 g",
            commonErrors: ["Using 500 cm³ without conversion."],
          },
        },
        {
          id: "olchem-u3-concentration-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "A student needs to prepare 250 cm³ of 0.1 mol/dm³ NaCl solution.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Final volume", "250 cm³ = 0.250 dm³"],
              ["Concentration", "0.1 mol/dm³"],
              ["Molar mass NaCl", "58.5 g/mol"],
            ],
            {
              caption:
                "Work out the mass to weigh, then describe the procedure.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the mass of NaCl required (NaCl = 58.5 g/mol).",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State two important steps in the procedure.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why the solution is made up to the mark.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solution preparation",
                statement: "Weigh accurately, dissolve, dilute to mark.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "n = 0.1 × 0.250 = 0.025 mol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "m = 0.025 × 58.5.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 1.46 g.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Weigh the calculated mass accurately.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Dissolve and add water to the mark in a volumetric flask.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The mark gives the exact volume, so concentration is correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 1.46 g (b) weigh accurately; dissolve and dilute to mark (c) exact volume",
            commonErrors: ["In (a) forgetting to convert 250 cm³ to dm³."],
          },
        },
        {
          id: "olchem-u3-concentration-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table shows a dilution: 25 cm³ of 2 mol/dm³ NaOH is made up to 250 cm³ with distilled water.",
          figure: acctTable(
            ["Quantity", "Concentrated", "Diluted"],
            [
              ["Volume", "25 cm³", "250 cm³"],
              ["Concentration", "2 mol/dm³", "?"],
            ],
            {
              caption:
                "The number of moles of NaOH does not change on dilution.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.05, unit: "mol NaOH" },
              { label: "b", answer: 0.2, unit: "mol/dm³" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Dilution",
                statement: "n = cV stays constant; c₂ = n/V₂.",
              },
            ],
            steps: [
              {
                reasoning: "n = 2 × 0.025 = 0.05 mol in the 25 cm³ portion.",
                working: "2 \\times 0.025",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Diluted to 0.250 dm³: c = 0.05 ÷ 0.250 = 0.2 mol/dm³.",
                working: "c = \\frac{0.05}{0.250}",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.05 mol (b) 0.2 mol/dm³",
            commonErrors: [
              "In (b) using 25 cm³ as the final volume instead of 250 cm³.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u3-masses-conc-notes",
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
