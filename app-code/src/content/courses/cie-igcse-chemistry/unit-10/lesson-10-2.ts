import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson1102: Lesson = {
  id: "ciecy-u10-lesson-10-2",
  code: "10-2",
  title: "Alkanes, Alkenes and Cracking",
  goal: "I CAN describe alkanes and alkenes, their properties and cracking.",
  standards: ["0654 10.2"],
  vocabulary: [
    {
      term: "Alkane",
      definition: "Saturated hydrocarbon CₙH₂ₙ₊₂ — single bonds only.",
    },
    {
      term: "Alkene",
      definition: "Unsaturated hydrocarbon CₙH₂ₙ — contains C=C double bond.",
    },
    { term: "Saturated", definition: "All single bonds — no C=C." },
    { term: "Unsaturated", definition: "Contains C=C or C≡C." },
    {
      term: "Cracking",
      definition:
        "Breaking long-chain hydrocarbons into shorter ones using heat/catalyst.",
    },
    {
      term: "Addition reaction",
      definition: "Alkene + reagent → single product (e.g. +Br₂, +H₂).",
    },
    {
      term: "Bromine water test",
      definition: "Alkenes decolourise bromine water — test for unsaturation.",
    },
    {
      term: "Fractional distillation",
      definition: "Separating crude oil by boiling point.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u10-alkanes-alkenes",
      title: "Alkanes and alkenes",
      skill: "Compare alkanes and alkenes properties and reactions.",
      lesson: {
        sections: [
          {
            heading: "Comparison",
            figure: compareTables(
              {
                title: "Alkanes",
                columns: ["", ""],
                rows: [
                  ["General formula", "CₙH₂ₙ₊₂"],
                  ["Bonds", "Single only — saturated"],
                  ["Reactions", "Combustion, substitution"],
                ],
              },
              {
                title: "Alkenes",
                columns: ["", ""],
                rows: [
                  ["General formula", "CₙH₂ₙ"],
                  ["Bonds", "One C=C — unsaturated"],
                  ["Reactions", "Addition reactions"],
                ],
              },
            ),
            body: "| Property | Alkane | Alkene |\n|---|---|---|\n| Formula | CₙH₂ₙ₊₂ | CₙH₂ₙ |\n| Bonds | single only | C=C double |\n| Saturation | saturated | unsaturated |\n| Combustion | clean (CO₂+H₂O) | sooty (incomplete) |\n| Bromine water | no change | decolourises |\n| Addition | no | yes |",
          },
          {
            heading: "Examples",
            figure: acctTable(
              ["Series", "General formula", "Example"],
              [
                ["Alkanes", "CₙH₂ₙ₊₂", "Methane CH₄ → decane C₁₀H₂₂"],
                ["Alkenes", "CₙH₂ₙ", "Ethene C₂H₄, propene C₃H₆"],
                ["Alcohols", "CₙH₂ₙ₊₁OH", "Methanol, ethanol, propanol"],
              ],
              {
                caption:
                  "Homologous series: same general formula, similar chemistry, trend in properties.",
              },
            ),
            body: "Alkanes: methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.\nAlkenes: ethene C₂H₄, propene C₃H₆, butene C₄H₈.",
          },
          {
            heading: "Reactions",
            figure: acctTable(
              ["Test", "Alkane", "Alkene"],
              [
                [
                  "Bromine water",
                  "No change (stays orange)",
                  "Decolourised → colourless",
                ],
                [
                  "Combustion",
                  "Complete → CO₂ + H₂O",
                  "Same, but soot if incomplete",
                ],
              ],
              {
                caption:
                  "The bromine water test distinguishes saturated from unsaturated hydrocarbons.",
              },
            ),
            body: "Alkanes: substitution (with halogens, UV light).\nAlkenes: addition reactions — C₂H₄ + Br₂ → C₂H₄Br₂; C₂H₄ + H₂ → C₂H₆ (hydrogenation); C₂H₄ + H₂O → C₂H₅OH (hydration).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How would you distinguish ethane from ethene?",
          figure: compareTables(
            {
              title: "Ethane C₂H₆",
              columns: ["", ""],
              rows: [
                ["Type", "Alkane — saturated"],
                ["Bromine water", "Stays orange"],
              ],
            },
            {
              title: "Ethene C₂H₄",
              columns: ["", ""],
              rows: [
                ["Type", "Alkene — C=C"],
                ["Bromine water", "Decolourised — addition occurs"],
              ],
            },
          ),
          solution:
            "Add bromine water — ethene decolourises it (addition reaction); ethane does not.",
        },
      },
      questions: [
        {
          id: "ciecy-u10-alkanes-alkenes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkenes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CₙH₂ₙ₊₂" },
              { id: "b", text: "CₙH₂ₙ₋₂" },
              { id: "c", text: "CₙHₙ" },
              { id: "d", text: "CₙH₂ₙ" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Alkenes", statement: "CₙH₂ₙ." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_nH_{2n}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** CₙH₂ₙ",
            commonErrors: ["CₙH₂ₙ₊₂ is alkanes."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What test distinguishes alkenes from alkanes?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine test",
                statement: "Alkenes decolourise bromine water.",
              },
            ],
            steps: [
              { reasoning: "Bromine water test.", marks: 1, markCode: "M" },
              {
                reasoning: "Alkene decolourises; alkane doesn't.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Bromine water — alkenes decolourise it (addition across C=C); alkanes do not react.",
            commonErrors: ["Limewater — that's CO₂ test."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the equation for ethene reacting with bromine water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Addition",
                statement: "C₂H₄ + Br₂ → C₂H₄Br₂.",
              },
            ],
            steps: [
              { reasoning: "C₂H₄ + Br₂ → C₂H₄Br₂.", marks: 1, markCode: "M" },
              {
                reasoning: "Addition across double bond.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Balanced.", marks: 1, markCode: "M" },
              { reasoning: "State.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "C₂H₄ + Br₂ → C₂H₄Br₂ (1,2-dibromoethane)",
            commonErrors: ["Writing substitution — alkenes do addition."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare alkanes and alkenes.",
          parts: [
            { label: "a", prompt: "Compare formulas and bonding.", marks: 3 },
            { label: "b", prompt: "Compare reactions.", marks: 3 },
            {
              label: "c",
              prompt: "Describe a test to distinguish them.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkane vs alkene",
                statement: "Saturated CₙH₂ₙ₊₂ vs unsaturated CₙH₂ₙ.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alkane CₙH₂ₙ₊₂ single bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Alkene CₙH₂ₙ has C=C.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Saturated vs unsaturated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alkane: substitution/combustion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Alkene: addition reactions.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Bromine water test.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Alkene decolourises.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Alkane no change.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) CₙH₂ₙ₊₂ vs CₙH₂ₙ (b) substitution vs addition (c) Br₂ water test",
            commonErrors: ["In (b) saying alkenes do substitution."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does ‘saturated’ mean for a hydrocarbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It contains oxygen" },
              { id: "b", text: "It contains only single C-C bonds" },
              { id: "c", text: "It cannot burn" },
              { id: "d", text: "It contains a C=C bond" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Saturated",
                statement: "Single bonds only.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{saturated} = \\text{single bonds}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It contains only single C-C bonds",
            commonErrors: ["A C=C bond makes a compound unsaturated."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "An alkane has the formula CnH2n+2. How many hydrogen atoms are present when n = 7?",
          response: { type: "numeric", parts: [{ label: "a", answer: 16 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Alkane formula",
                statement: "CnH2n+2.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute n = 7 into 2n + 2.",
                working: "2(7) + 2 = 16",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "16",
            commonErrors: ["Using 2n gives the alkene formula."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the substitution reaction of methane with chlorine.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Substitution",
                statement: "UV light replaces H with Cl.",
              },
            ],
            steps: [
              {
                reasoning: "Methane reacts with chlorine.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "UV light is needed.", marks: 1, markCode: "M" },
              {
                reasoning: "A hydrogen atom is replaced by chlorine.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "In UV light, methane undergoes substitution with chlorine; a hydrogen atom is replaced by a chlorine atom, forming chloromethane and hydrogen chloride.",
            commonErrors: ["Describing an addition reaction instead."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the product when propene, C3H6, reacts with bromine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C3H6Br" },
              { id: "b", text: "C3H6Br2" },
              { id: "c", text: "C3H8" },
              { id: "d", text: "C3H5Br" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Addition",
                statement: "Br2 adds across C=C without loss.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_3H_6 + Br_2 \\to C_3H_6Br_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** C3H6Br2",
            commonErrors: ["This is addition, not substitution."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12 and Ar(H) = 1, calculate the relative molecular mass of butene, C4H8.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 56, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Relative molecular mass",
                statement: "Mr = sum of relative atomic masses.",
              },
            ],
            steps: [
              {
                reasoning: "Mr = 4(12) + 8(1).",
                working: "4(12) + 8(1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr = 48 + 8 = 56.",
                working: "48 + 8 = 56",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "56 g/mol",
            commonErrors: ["Using the alkane formula C4H10 gives Mr = 58."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the balanced equation for the hydrogenation of ethene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hydrogenation",
                statement: "C2H4 + H2 → C2H6.",
              },
            ],
            steps: [
              {
                reasoning: "Ethene and hydrogen are the reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The product is ethane; equation is balanced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C2H4 + H2 → C2H6",
            commonErrors: ["Writing substitution products with chlorine."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which condition is needed for the free-radical substitution of an alkane with chlorine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Low temperature only" },
              { id: "b", text: "Water" },
              { id: "c", text: "An alkali" },
              { id: "d", text: "UV light" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "UV light initiates radical substitution.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "UV \\to \\text{substitution}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** UV light",
            commonErrors: ["UV light is not needed for alkene addition."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Propane burns completely: C3H8 + O2 → CO2 + H2O. What is the coefficient of O2 in the balanced equation?",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Combustion equation",
                statement: "C3H8 + 5O2 → 3CO2 + 4H2O.",
              },
            ],
            steps: [
              {
                reasoning: "Balance carbon and hydrogen first: 3CO2 and 4H2O.",
                working: "C_3H_8 \\to 3CO_2 + 4H_2O",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Oxygen atoms needed: 6 + 4 = 10, so 5O2.",
                working: "10 / 2 = 5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5",
            commonErrors: ["Forgetting to halve the oxygen-atom total for O2."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the observation when bromine water is added to ethene and to ethane.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine water test",
                statement: "Alkenes decolourise bromine water.",
              },
            ],
            steps: [
              {
                reasoning: "Ethene decolourises the orange bromine water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethane shows no change; solution stays orange.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ethene: orange bromine water becomes colourless. Ethane: remains orange.",
            commonErrors: ["Saying ethane turns bromine water colourless."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Using Ar(C) = 12 and Ar(H) = 1, calculate the percentage by mass of hydrogen in ethene, C2H4.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 14.3, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage composition",
                statement: "Percentage = mass of element / Mr × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Mr(C2H4) = 24 + 4 = 28.",
                working: "24 + 4 = 28",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "%H = 4/28 × 100 = 14.3%.",
                working: "\\frac{4}{28} \\times 100 = 14.3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14.3%",
            commonErrors: ["Using the carbon mass instead of hydrogen mass."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why does an alkene often burn with a sooty flame?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It contains less hydrogen than the corresponding alkane",
              },
              { id: "b", text: "It has no carbon atoms" },
              { id: "c", text: "It is always a solid" },
              { id: "d", text: "It always contains oxygen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Combustion",
                statement:
                  "Higher carbon content can give incomplete combustion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{higher C:H ratio} \\to \\text{sooty flame}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It contains less hydrogen than the corresponding alkane",
            commonErrors: ["Soot is carbon from incomplete combustion."],
          },
        },
        {
          id: "ciecy-u10-alkanes-alkenes-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the combustion of an alkane and an alkene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Combustion",
                statement:
                  "Both burn to CO2 and H2O when oxygen is sufficient.",
              },
            ],
            steps: [
              {
                reasoning: "Both are hydrocarbons and contain only C and H.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Complete combustion gives CO2 and H2O for both.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Alkenes have a higher carbon-to-hydrogen ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This can make alkene flames more likely to be sooty.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both combust to carbon dioxide and water in sufficient oxygen; alkenes have a higher C:H ratio and may burn with a more sooty flame.",
            commonErrors: [
              "Saying alkenes cannot undergo complete combustion.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u10-cracking",
      title: "Cracking hydrocarbons",
      skill: "Describe cracking and its industrial importance.",
      lesson: {
        sections: [
          {
            heading: "What is cracking",
            figure: processFigure(
              [
                {
                  title: "Long-chain alkane",
                  subtitle: "from fractional distillation",
                  icon: "flask",
                },
                {
                  title: "Break C–C bonds",
                  subtitle: "heat ~600°C + catalyst",
                  icon: "zap",
                },
                {
                  title: "Alkane + alkene mixture",
                  subtitle: "petrol-range + feedstock",
                  icon: "flask-conical",
                },
              ],
              {
                layout: "row",
                caption:
                  "Cracking converts unwanted long fractions into useful shorter ones.",
              },
            ),
            body: "Breaking long-chain hydrocarbons into shorter, more useful ones.\n\nConditions: heat (~400-700°C) + catalyst (alumina/zeolites) or high pressure.\n\nC₁₀H₂₂ → C₆H₁₄ + C₄H₈ (example)",
          },
          {
            heading: "Why needed",
            figure: acctTable(
              ["Demand", "Problem", "Solution"],
              [
                [
                  "Petrol/diesel",
                  "Short chains needed",
                  "Crack long fractions",
                ],
                [
                  "Polymers/chemicals",
                  "Need alkenes",
                  "Cracking produces alkenes",
                ],
                [
                  "Heavy fuel oil",
                  "Low demand",
                  "Cracked into more valuable products",
                ],
              ],
              {
                caption:
                  "Demand for short-chain products exceeds natural supply.",
              },
            ),
            body: "Crude oil fractions: long chains = high viscosity, high b.p., not very useful. Cracking produces:\n- Shorter alkanes (petrol)\n- Alkenes (for polymers, chemicals)\n\nDemand for petrol > supply of light fractions → cracking essential.",
          },
          {
            heading: "Types",
            figure: compareTables(
              {
                title: "Thermal cracking",
                columns: ["", ""],
                rows: [
                  ["Conditions", "~600°C, high pressure"],
                  ["Catalyst", "None"],
                  ["Products", "Wide mixture"],
                ],
              },
              {
                title: "Catalytic cracking",
                columns: ["", ""],
                rows: [
                  ["Conditions", "~500°C, lower pressure"],
                  ["Catalyst", "Zeolites"],
                  ["Products", "More alkenes, branched"],
                ],
              },
            ),
            body: "- **Thermal cracking**: high T, high pressure, no catalyst\n- **Catalytic cracking**: lower T, catalyst (zeolites) — gives more alkenes",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is cracking important for the oil industry?",
          figure: processFigure(
            [
              {
                title: "Crude oil",
                subtitle: "mostly long chains",
                icon: "droplets",
              },
              {
                title: "Fractional distillation",
                subtitle: "long fractions surplus",
                icon: "flask",
              },
              {
                title: "Cracking",
                subtitle: "makes petrol-range + alkenes",
                icon: "zap",
              },
            ],
            { layout: "row", caption: "Cracking matches supply to demand." },
          ),
          solution:
            "It converts abundant long-chain hydrocarbons into shorter, more valuable products like petrol and alkenes for plastics.",
        },
      },
      questions: [
        {
          id: "ciecy-u10-cracking-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is cracking?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Making polymers" },
              { id: "b", text: "Combining small molecules" },
              { id: "c", text: "Distilling crude oil" },
              { id: "d", text: "Breaking long hydrocarbons into shorter ones" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cracking",
                statement: "Long→short hydrocarbons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{long} \\to \\text{short}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Breaking long hydrocarbons into shorter ones",
            commonErrors: ["Confusing with fractional distillation."],
          },
        },
        {
          id: "ciecy-u10-cracking-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two conditions needed for catalytic cracking.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cracking",
                statement: "Heat + catalyst.",
              },
            ],
            steps: [
              { reasoning: "Heat (~400-700°C).", marks: 1, markCode: "M" },
              {
                reasoning: "Catalyst (zeolite/alumina).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "High temperature (~400-700 °C) and a catalyst (e.g. zeolites/alumina).",
            commonErrors: [
              "Saying 'needs oxygen' — cracking is thermal/catalytic.",
            ],
          },
        },
        {
          id: "ciecy-u10-cracking-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why cracking is economically important.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cracking",
                statement: "Makes valuable short products.",
              },
            ],
            steps: [
              {
                reasoning: "Long chains abundant in crude oil.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Short chains = petrol/chemicals.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Demand exceeds natural supply.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude economic value.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Crude oil contains mostly long-chain hydrocarbons of limited use; cracking converts them into shorter, more valuable products (petrol, alkenes for plastics) matching market demand.",
            commonErrors: [
              "Saying 'makes oil cheaper' — it's about product value.",
            ],
          },
        },
        {
          id: "ciecy-u10-cracking-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the cracking process and its importance.",
          parts: [
            { label: "a", prompt: "Define cracking.", marks: 2 },
            { label: "b", prompt: "State conditions.", marks: 3 },
            { label: "c", prompt: "Explain economic importance.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cracking",
                statement:
                  "Long→short, heat+catalyst, makes valuable products.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Long hydrocarbons→shorter.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Heat ~400-700°C.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Catalyst zeolite.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Or high pressure thermal.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Abundant long chains.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Short = petrol/alkenes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Demand exceeds supply.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) long→short (b) heat+catalyst (c) makes valuable products",
            commonErrors: ["In (b) omitting catalyst for catalytic cracking."],
          },
        },
        {
          id: "ciecy-u10-cracking-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which catalyst is commonly used in catalytic cracking?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sodium chloride" },
              { id: "b", text: "Glucose" },
              { id: "c", text: "Zeolite" },
              { id: "d", text: "Water" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Catalytic cracking",
                statement: "Zeolites or alumina act as catalysts.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{zeolite catalyst}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Zeolite",
            commonErrors: ["Water is not a cracking catalyst."],
          },
        },
        {
          id: "ciecy-u10-cracking-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many hydrogen atoms are in one molecule of C10H22?",
          response: { type: "numeric", parts: [{ label: "a", answer: 22 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hydrocarbon formula",
                statement: "The subscript gives the number of atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Read the hydrogen subscript.",
                working: "H_{22}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "22",
            commonErrors: [
              "Answering 10, which is the number of carbon atoms.",
            ],
          },
        },
        {
          id: "ciecy-u10-cracking-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Distinguish between thermal cracking and catalytic cracking.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Cracking types",
                statement:
                  "Thermal uses high T/pressure; catalytic uses a catalyst at lower T.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Thermal cracking uses high temperature and pressure without a catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Catalytic cracking uses a catalyst such as a zeolite.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Catalytic cracking can operate at a lower temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Thermal cracking uses high temperature and pressure without a catalyst; catalytic cracking uses a zeolite or alumina catalyst, often at a lower temperature.",
            commonErrors: ["Saying catalytic cracking does not need heat."],
          },
        },
        {
          id: "ciecy-u10-cracking-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which pair of products is typically formed by cracking a long-chain alkane?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only hydrogen" },
              { id: "b", text: "Only carbon dioxide" },
              { id: "c", text: "Two long-chain alkanes" },
              { id: "d", text: "A shorter alkane and an alkene" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cracking products",
                statement: "Shorter alkane + alkene.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{short alkane} + \\text{alkene}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A shorter alkane and an alkene",
            commonErrors: [
              "Cracking breaks chains; it does not only combust them.",
            ],
          },
        },
        {
          id: "ciecy-u10-cracking-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12 and Ar(H) = 1, calculate the relative molecular mass of octane, C8H18.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 114, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Relative molecular mass",
                statement: "Mr = sum of relative atomic masses.",
              },
            ],
            steps: [
              {
                reasoning: "Mr = 8(12) + 18(1).",
                working: "8(12) + 18(1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr = 96 + 18 = 114.",
                working: "96 + 18 = 114",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "114 g/mol",
            commonErrors: ["Using C8H16 gives an alkene, not octane."],
          },
        },
        {
          id: "ciecy-u10-cracking-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why the oil industry uses cracking.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Cracking",
                statement:
                  "Converts abundant long chains into useful short products.",
              },
            ],
            steps: [
              {
                reasoning: "Crude oil contains many long-chain hydrocarbons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Long chains are less useful and have high boiling points.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cracking makes petrol-range alkanes and alkenes for chemicals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Cracking converts abundant long-chain hydrocarbons into shorter, more valuable products such as petrol-range alkanes and alkenes used for fuels and plastics.",
            commonErrors: [
              "Saying cracking separates crude oil — that is fractional distillation.",
            ],
          },
        },
        {
          id: "ciecy-u10-cracking-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What approximate temperature range is used for cracking?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "400–700 °C" },
              { id: "b", text: "100–150 °C" },
              { id: "c", text: "1000–1200 °C" },
              { id: "d", text: "0–10 °C" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cracking",
                statement: "High temperature about 400–700 °C.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "400\\text{–}700^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 400–700 °C",
            commonErrors: [
              "Cracking needs much higher temperature than fractional distillation.",
            ],
          },
        },
        {
          id: "ciecy-u10-cracking-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In C10H22 → C6H14 + C4H8, how many carbon atoms are in the second product, C4H8?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molecular formula",
                statement: "The carbon subscript gives carbon atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Read C4 in C4H8.",
                working: "C_4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "There are 4 carbon atoms.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Reading the hydrogen subscript instead."],
          },
        },
        {
          id: "ciecy-u10-cracking-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe catalytic cracking.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Catalytic cracking",
                statement: "Heat plus zeolite/alumina catalyst.",
              },
            ],
            steps: [
              {
                reasoning: "Long-chain hydrocarbons are heated.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A catalyst such as zeolite or alumina is used.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shorter alkanes and alkenes are produced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Long-chain hydrocarbons are heated with a zeolite or alumina catalyst to produce shorter alkanes and alkenes.",
            commonErrors: ["Omitting the catalyst."],
          },
        },
        {
          id: "ciecy-u10-cracking-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12 and Ar(H) = 1, calculate the relative molecular mass of butene, C4H8.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 56, unit: "g/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Relative molecular mass",
                statement: "Mr = sum of relative atomic masses.",
              },
            ],
            steps: [
              {
                reasoning: "Mr = 4(12) + 8(1).",
                working: "48 + 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Mr = 56.", working: "56", marks: 1, markCode: "A" },
            ],
            finalAnswer: "56 g/mol",
            commonErrors: ["Using C4H10 gives Mr = 58."],
          },
        },
        {
          id: "ciecy-u10-cracking-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement correctly distinguishes cracking from fractional distillation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Cracking breaks C-C bonds; distillation separates by boiling point",
              },
              { id: "b", text: "Distillation breaks C-C bonds" },
              { id: "c", text: "Cracking makes crude oil" },
              { id: "d", text: "Both only separate liquids" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Cracking vs distillation",
                statement: "Chemical breaking vs physical separation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{cracking} = \\text{chemical}; \\text{distillation} = \\text{physical}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Cracking breaks C-C bonds; distillation separates by boiling point",
            commonErrors: ["Cracking is a chemical reaction, not separation."],
          },
        },
        {
          id: "ciecy-u10-cracking-q16",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Describe the cracking process and give two reasons for its industrial importance.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cracking",
                statement:
                  "Long chains → short chains using heat and catalyst.",
              },
            ],
            steps: [
              {
                reasoning:
                  "State the process: heating long-chain hydrocarbons with catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Give first reason: produces petrol-range fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Give second reason: produces alkenes for plastics/chemicals.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Link to demand exceeding natural supply.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Cracking heats long-chain hydrocarbons with a catalyst to make shorter chains; it supplies petrol-range fuels and alkenes for plastics where demand exceeds the natural supply of light fractions.",
            commonErrors: [
              "Describing fractional distillation instead of cracking.",
            ],
          },
        },
        {
          id: "ciecy-u10-cracking-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows the cracking of decane C₁₀H₂₂. A mixture of products contains an alkane and an alkene. (a) Explain why cracking produces an alkane AND an alkene together. (b) Suggest a possible pair of products and write the equation.",
          figure: processFigure(
            [
              { title: "C₁₀H₂₂", subtitle: "decane", icon: "flask" },
              {
                title: "Break C–C bond",
                subtitle: "heat + catalyst",
                icon: "zap",
              },
              {
                title: "Alkane + alkene",
                subtitle: "e.g. C₅H₁₂ + C₅H₁₀",
                icon: "flask-conical",
              },
            ],
            {
              layout: "row",
              caption:
                "Each broken bond yields one saturated and one unsaturated fragment.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cracking",
                statement:
                  "Breaking a C–C bond of an alkane yields a shorter alkane plus an alkene — hydrogen is conserved overall.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A single C–C bond break leaves two fragments; one keeps all single bonds (alkane), the other must form a C=C (alkene).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Hydrogen balance: total H conserved, so one fragment gains double bond (loses 2H worth) — paired alkane/alkene.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Possible products: C₅H₁₂ (pentane) + C₅H₁₀ (pentene).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Equation: $C_{10}H_{22} \\rightarrow C_5H_{12} + C_5H_{10}$ — atoms balance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Cracking pairs an alkane with an alkene; e.g. $C_{10}H_{22} \\rightarrow C_5H_{12} + C_5H_{10}$.",
            commonErrors: [
              "Producing two alkenes or two alkanes — the hydrogen count forces one of each.",
              "Unbalanced equations — check C and H on both sides.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u10-alkanes-cracking-notes",
      title: "Alkanes, alkenes and cracking — revision notes",
      summary:
        "Alkane vs alkene comparison, bromine test, cracking conditions.",
      sections: [
        {
          heading: "Key facts",
          body: "Alkane CₙH₂ₙ₊₂ saturated; alkene CₙH₂ₙ unsaturated C=C. Alkenes: addition reactions, decolourise Br₂ water. Cracking: heat+catalyst, long→short hydrocarbons.",
        },
        {
          heading: "Exam technique",
          body: "- Distinguish: bromine water test.\n- Cracking ≠ distillation (breaking bonds vs separating).\n- Alkenes sooty flame (incomplete combustion).",
        },
      ],
    },
  ],
};
