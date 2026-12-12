import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson1102: Lesson = {
  id: "olchem-u10-lesson-10-2",
  code: "10-2",
  title: "Alkanes, Alkenes and Cracking",
  goal: "I CAN describe alkanes and alkenes, their properties and cracking.",
  standards: ["5070 10.2"],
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
      id: "olchem-u10-alkanes-alkenes",
      title: "Alkanes and alkenes",
      skill: "Compare alkanes and alkenes properties and reactions.",
      lesson: {
        sections: [
          {
            heading: "Comparison",
            figure: compareTables(
              {
                title: "Alkanes",
                columns: ["Property", "Detail"],
                rows: [
                  ["Formula", "CₙH₂ₙ₊₂"],
                  ["Bonding", "single C–C only — saturated"],
                  ["Bromine water", "no change (orange stays orange)"],
                  ["Reactions", "substitution (UV + halogen)"],
                ],
              },
              {
                title: "Alkenes",
                columns: ["Property", "Detail"],
                rows: [
                  ["Formula", "CₙH₂ₙ"],
                  ["Bonding", "one C=C double bond — unsaturated"],
                  ["Bromine water", "decolourises (orange → colourless)"],
                  ["Reactions", "addition across C=C"],
                ],
              },
              {
                caption:
                  "The C=C double bond makes alkenes far more reactive than alkanes.",
              },
            ),
            body: "| Property | Alkane | Alkene |\n|---|---|---|\n| Formula | CₙH₂ₙ₊₂ | CₙH₂ₙ |\n| Bonds | single only | C=C double |\n| Saturation | saturated | unsaturated |\n| Combustion | clean (CO₂+H₂O) | sooty (incomplete) |\n| Bromine water | no change | decolourises |\n| Addition | no | yes |",
          },
          {
            heading: "Examples",
            figure: acctTable(
              ["Alkane", "Formula", "Alkene", "Formula"],
              [
                ["Methane", "CH₄", "Ethene", "C₂H₄"],
                ["Ethane", "C₂H₆", "Propene", "C₃H₆"],
                ["Propane", "C₃H₈", "Butene", "C₄H₈"],
                ["Butane", "C₄H₁₀", "Pentene", "C₅H₁₀"],
              ],
              {
                caption:
                  "For each carbon count, the alkene has two fewer hydrogens than the alkane.",
              },
            ),
            body: "Alkanes: methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.\nAlkenes: ethene C₂H₄, propene C₃H₆, butene C₄H₈.",
          },
          {
            heading: "Reactions",
            figure: processFigure(
              [
                {
                  title: "Alkene + Br₂",
                  subtitle: "C₂H₄ + Br₂ → C₂H₄Br₂ — decolourises bromine water",
                  icon: "droplets",
                },
                {
                  title: "Hydrogenation",
                  subtitle: "C₂H₄ + H₂ → C₂H₆ (Ni catalyst)",
                  icon: "atom",
                },
                {
                  title: "Hydration",
                  subtitle: "C₂H₄ + H₂O → C₂H₅OH (H₃PO₄)",
                  icon: "flask-conical",
                },
                {
                  title: "Combustion",
                  subtitle: "complete → CO₂ + H₂O; incomplete → CO",
                  icon: "zap",
                },
              ],
              {
                layout: "row",
                caption:
                  "Key reactions of alkenes — all involve addition across C=C.",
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
              title: "Ethane (alkane)",
              columns: ["Test", "Result"],
              rows: [
                ["Bromine water", "stays orange — no reaction"],
                ["Combustion", "burns with pale blue flame"],
              ],
            },
            {
              title: "Ethene (alkene)",
              columns: ["Test", "Result"],
              rows: [
                ["Bromine water", "decolourises — C=C adds Br₂"],
                ["Combustion", "sooty flame (incomplete)"],
              ],
            },
            {
              caption:
                "Bromine water is the standard test — only the alkene reacts.",
            },
          ),
          solution:
            "Add bromine water — ethene decolourises it (addition reaction); ethane does not.",
        },
      },
      questions: [
        {
          id: "olchem-u10-alkanes-alkenes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkenes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CₙH₂ₙ₊₂" },
              { id: "b", text: "CₙH₂ₙ₋₂" },
              { id: "c", text: "CₙH₂ₙ" },
              { id: "d", text: "CₙHₙ" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** CₙH₂ₙ",
            commonErrors: ["CₙH₂ₙ₊₂ is alkanes."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q2",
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
          id: "olchem-u10-alkanes-alkenes-q3",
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
          id: "olchem-u10-alkanes-alkenes-q4",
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
          id: "olchem-u10-alkanes-alkenes-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkanes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CₙH₂ₙ₋₂" },
              { id: "b", text: "CₙH₂ₙ₊₂" },
              { id: "c", text: "CₙH₂ₙ" },
              { id: "d", text: "CₙHₙ" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Alkanes", statement: "CₙH₂ₙ₊₂." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_nH_{2n+2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** CₙH₂ₙ₊₂",
            commonErrors: ["CₙH₂ₙ is alkenes."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is an alkene?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH₄" },
              { id: "b", text: "C₄H₁₀" },
              { id: "c", text: "C₅H₁₂" },
              { id: "d", text: "C₄H₈" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Alkenes",
                statement: "CₙH₂ₙ — C₄H₈ fits.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_4H_8 = C_nH_{2n}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** C₄H₈ (butene)",
            commonErrors: ["C₄H₁₀ and C₅H₁₂ are alkanes."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many hydrogen atoms are in one molecule of butane, C₄H₁₀?",
          response: { type: "numeric", parts: [{ label: "a", answer: 10 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Butane",
                statement: "C₄H₁₀ contains 10 hydrogen atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Read the formula.",
                working: "C_4H_{10}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "10",
            commonErrors: ["Counting carbon atoms instead of hydrogens."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two differences between alkanes and alkenes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Alkane vs alkene",
                statement: "CₙH₂ₙ₊₂ single bonds vs CₙH₂ₙ with C=C.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any valid difference, e.g. general formula or saturation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second difference, e.g. alkenes undergo addition reactions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Alkanes are saturated (CₙH₂ₙ₊₂, single bonds) while alkenes are unsaturated (CₙH₂ₙ, C=C) and undergo addition reactions.",
            commonErrors: ["Only one difference given."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "When bromine water is added to an alkane, the solution:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bubbles violently" },
              { id: "b", text: "Turns colourless" },
              { id: "c", text: "Stays orange" },
              { id: "d", text: "Turns blue" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine test",
                statement: "Only alkenes decolourise bromine water.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{no change}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Stays orange",
            commonErrors: ["Alkanes do not react with bromine water."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the balanced equation for the reaction of propene (C₃H₆) with bromine.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Alkene addition",
                statement: "C₃H₆ + Br₂ → C₃H₆Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "Write reactants and products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Addition across the C=C bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balanced equation C₃H₆ + Br₂ → C₃H₆Br₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C₃H₆ + Br₂ → C₃H₆Br₂",
            commonErrors: [
              "Writing a substitution equation — alkenes do addition.",
            ],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An alkene has 7 carbon atoms. Using the general formula CₙH₂ₙ, how many hydrogen atoms does it contain?",
          response: { type: "numeric", parts: [{ label: "a", answer: 14 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Alkene formula",
                statement: "CₙH₂ₙ — n = 7 → H = 14.",
              },
            ],
            steps: [
              {
                reasoning: "H = 2 × 7 = 14.",
                working: "2 \\times 7 = 14",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "14",
            commonErrors: ["Using CₙH₂ₙ₊₂ (alkane formula) gives 16."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkanes undergo substitution reactions while alkenes undergo addition reactions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkane vs alkene reactions",
                statement:
                  "Alkanes: substitution (UV); alkenes: addition across C=C.",
              },
            ],
            steps: [
              {
                reasoning: "Alkanes have only strong single bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With UV light a C–H bond is replaced by another atom (substitution).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Alkenes have a weak C=C that opens for addition.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude different reaction types.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Alkanes have only strong single bonds, so under UV light an atom is substituted for hydrogen; alkenes have a C=C bond that opens easily, allowing atoms to add across it.",
            commonErrors: [
              "Saying alkanes cannot react — they undergo substitution with halogens in UV light.",
            ],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "The products of complete combustion of an alkane are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CO₂ and H₂O" },
              { id: "b", text: "C and H₂O" },
              { id: "c", text: "CO₂ and H₂" },
              { id: "d", text: "CO and H₂O" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Combustion",
                statement: "Complete combustion → CO₂ + H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CO}_2 + \\text{H}_2\\text{O}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** CO₂ and H₂O",
            commonErrors: ["CO is from incomplete combustion."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the hydrogenation of ethene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hydrogenation",
                statement: "C₂H₄ + H₂ → C₂H₆ over Ni catalyst.",
              },
            ],
            steps: [
              {
                reasoning: "Ethene reacts with hydrogen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Nickel catalyst; product is ethane.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ethene reacts with hydrogen in the presence of a nickel catalyst: C₂H₄ + H₂ → C₂H₆ (ethane).",
            commonErrors: ["Omitting the nickel catalyst."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student has two unlabelled gases: ethane and ethene.",
          parts: [
            {
              label: "a",
              prompt: "Describe a test to distinguish them.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Write the equation for the reaction of ethene with bromine water.",
              marks: 3,
            },
            { label: "c", prompt: "Name the organic product.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine test",
                statement:
                  "Ethene decolourises bromine water; ethane does not.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Bubble each gas through bromine water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Decolourisation → ethene.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "No change → ethane.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "C₂H₄ + Br₂ → C₂H₄Br₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Addition reaction across C=C.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Balanced.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "1,2-dibromoethane.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct name.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Br₂ water: decolourises=ethene (b) C₂H₄+Br₂→C₂H₄Br₂ (c) 1,2-dibromoethane",
            commonErrors: ["In (a) using limewater — that tests CO₂."],
          },
        },
        {
          id: "olchem-u10-alkanes-alkenes-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the reaction of methane with chlorine in the presence of ultraviolet light.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Substitution",
                statement: "CH₄ + Cl₂ → CH₃Cl + HCl (UV light).",
              },
            ],
            steps: [
              {
                reasoning: "UV light initiates the reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One H atom is replaced by Cl — substitution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products: chloromethane + hydrogen chloride.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Further substitution possible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "CH₄ + Cl₂ → CH₃Cl + HCl — a substitution reaction initiated by UV light; further substitution can give CH₂Cl₂, CHCl₃, CCl₄.",
            commonErrors: [
              "Writing an addition equation — alkanes substitute, not add.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u10-cracking",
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
                  subtitle: "e.g. C₁₀H₂₂",
                  icon: "database",
                },
                {
                  title: "Heat 400–700 °C",
                  subtitle: "+ catalyst (alumina/zeolite) or high pressure",
                  icon: "thermometer",
                },
                {
                  title: "Shorter alkane",
                  subtitle: "e.g. C₆H₁₄ — petrol-range fuel",
                  icon: "flask",
                },
                {
                  title: "Alkene",
                  subtitle: "e.g. C₄H₈ — plastics feedstock",
                  icon: "atom",
                },
              ],
              {
                layout: "row",
                caption: "Example cracking: C₁₀H₂₂ → C₆H₁₄ + C₄H₈.",
              },
            ),
            body: "Breaking long-chain hydrocarbons into shorter, more useful ones.\n\nConditions: heat (~400-700°C) + catalyst (alumina/zeolites) or high pressure.\n\nC₁₀H₂₂ → C₆H₁₄ + C₄H₈ (example)",
          },
          {
            heading: "Why needed",
            figure: compareTables(
              {
                title: "Without cracking",
                columns: ["Fraction", "Problem"],
                rows: [
                  [
                    "Long chains (heavy oil)",
                    "viscous, high boiling point, poor fuel",
                  ],
                  ["Demand", "petrol demand exceeds light-fraction supply"],
                ],
              },
              {
                title: "With cracking",
                columns: ["Product", "Use"],
                rows: [
                  ["Shorter alkanes", "petrol and other fuels"],
                  ["Alkenes", "polymers, plastics, chemicals"],
                ],
              },
              {
                caption:
                  "Cracking converts abundant heavy fractions into the products the market wants.",
              },
            ),
            body: "Crude oil fractions: long chains = high viscosity, high b.p., not very useful. Cracking produces:\n- Shorter alkanes (petrol)\n- Alkenes (for polymers, chemicals)\n\nDemand for petrol > supply of light fractions → cracking essential.",
          },
          {
            heading: "Types",
            figure: compareTables(
              {
                title: "Thermal cracking",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Conditions", "very high T (~400–900 °C) and high pressure"],
                  ["Catalyst", "none"],
                  ["Products", "mix of shorter alkanes and alkenes"],
                ],
              },
              {
                title: "Catalytic cracking",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Conditions", "lower T (~450–500 °C), lower pressure"],
                  ["Catalyst", "zeolites / alumina"],
                  [
                    "Products",
                    "more branched alkanes and alkenes (petrol, chemicals)",
                  ],
                ],
              },
              {
                caption:
                  "Catalytic cracking runs at lower temperatures and gives more useful products.",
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
                subtitle: "abundant heavy long-chain fractions",
                icon: "database",
              },
              {
                title: "Cracking",
                subtitle: "heat + catalyst breaks C–C bonds",
                icon: "thermometer",
              },
              {
                title: "Petrol + alkenes",
                subtitle: "short chains — high demand products",
                icon: "flask",
              },
            ],
            {
              layout: "row",
              caption:
                "Cracking turns surplus heavy oil into valuable light products.",
            },
          ),
          solution:
            "It converts abundant long-chain hydrocarbons into shorter, more valuable products like petrol and alkenes for plastics.",
        },
      },
      questions: [
        {
          id: "olchem-u10-cracking-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is cracking?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Distilling crude oil" },
              { id: "b", text: "Combining small molecules" },
              { id: "c", text: "Breaking long hydrocarbons into shorter ones" },
              { id: "d", text: "Making polymers" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Breaking long hydrocarbons into shorter ones",
            commonErrors: ["Confusing with fractional distillation."],
          },
        },
        {
          id: "olchem-u10-cracking-q2",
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
          id: "olchem-u10-cracking-q3",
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
          id: "olchem-u10-cracking-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the cracking process and its importance.",
          figure: processFigure(
            [
              {
                title: "Heavy fraction",
                subtitle: "long-chain alkane, e.g. C₁₀H₂₂",
                icon: "database",
              },
              {
                title: "Catalytic cracker",
                subtitle: "400–700 °C, alumina/zeolite catalyst",
                icon: "thermometer",
              },
              {
                title: "Petrol-range alkanes",
                subtitle: "shorter chains — better fuels",
                icon: "flask",
              },
              {
                title: "Alkenes",
                subtitle: "feedstock for plastics and chemicals",
                icon: "atom",
              },
            ],
            {
              layout: "row",
              caption:
                "Cracking converts surplus heavy oil fractions into petrol and chemical feedstocks.",
            },
          ),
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
          id: "olchem-u10-cracking-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Cracking produces which pair of products?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shorter alkanes and alkenes" },
              { id: "b", text: "Alcohols and esters" },
              { id: "c", text: "Two long-chain alkanes" },
              { id: "d", text: "CO₂ and water" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cracking",
                statement: "Long alkane → short alkane + alkene.",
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
            finalAnswer: "**(a)** Shorter alkanes and alkenes",
            commonErrors: ["CO₂ + H₂O is combustion, not cracking."],
          },
        },
        {
          id: "olchem-u10-cracking-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which catalyst is commonly used in catalytic cracking?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yeast" },
              { id: "b", text: "Platinum" },
              { id: "c", text: "Zeolites/alumina" },
              { id: "d", text: "Nickel" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cracking catalyst",
                statement: "Zeolites or alumina.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{zeolite}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Zeolites/alumina",
            commonErrors: ["Nickel is used in hydrogenation."],
          },
        },
        {
          id: "olchem-u10-cracking-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "C₁₀H₂₂ cracks to form C₆H₁₄ and an alkene. How many carbon atoms are in the alkene?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cracking",
                statement: "Carbon atoms are conserved.",
              },
            ],
            steps: [
              {
                reasoning: "10 − 6 = 4.",
                working: "10 - 6 = 4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Carbons cannot be created or destroyed."],
          },
        },
        {
          id: "olchem-u10-cracking-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish thermal cracking from catalytic cracking.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Cracking types",
                statement:
                  "Thermal: high T/P, no catalyst. Catalytic: catalyst, lower T.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Thermal cracking uses high temperature and pressure without catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Catalytic cracking uses a catalyst (zeolites) at lower temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Thermal cracking uses high temperature and pressure with no catalyst; catalytic cracking uses a catalyst such as zeolites and operates at lower temperature, giving more alkenes.",
            commonErrors: ["Saying both need a catalyst."],
          },
        },
        {
          id: "olchem-u10-cracking-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why cracking produces alkenes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cracking",
                statement:
                  "Breaking C–C bonds in long chains creates unsaturated products.",
              },
            ],
            steps: [
              {
                reasoning: "Long alkane chains are broken at C–C bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Breaking bonds leaves fewer hydrogens per carbon in some fragments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fragments with C=C form — alkenes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "When long chains break, some carbon atoms lose hydrogen atoms and form C=C double bonds, producing alkenes alongside shorter alkanes.",
            commonErrors: [
              "Saying alkenes are added — they are formed by bond breaking.",
            ],
          },
        },
        {
          id: "olchem-u10-cracking-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Cracking is essential in the oil industry mainly because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It makes crude oil smell better" },
              {
                id: "b",
                text: "Demand for petrol and chemicals exceeds the supply of light fractions in crude oil",
              },
              { id: "c", text: "It increases the boiling point of fractions" },
              { id: "d", text: "It removes all impurities" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cracking importance",
                statement:
                  "Converts abundant long chains into valuable short products.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{demand} > \\text{supply}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Demand for petrol and chemicals exceeds the supply of light fractions in crude oil",
            commonErrors: ["It's about product value, not purification."],
          },
        },
        {
          id: "olchem-u10-cracking-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "C₈H₁₈ cracks to form C₃H₈ and an alkene. How many carbon atoms does the alkene contain?",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cracking",
                statement: "Carbon atoms conserved.",
              },
            ],
            steps: [
              {
                reasoning: "8 − 3 = 5.",
                working: "8 - 3 = 5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "5",
            commonErrors: ["Forgetting carbon conservation."],
          },
        },
        {
          id: "olchem-u10-cracking-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the cracking of C₁₀H₂₂ into C₆H₁₄ and an alkene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cracking equation",
                statement: "C₁₀H₂₂ → C₆H₁₄ + C₄H₈.",
              },
            ],
            steps: [
              {
                reasoning: "Write equation: C₁₀H₂₂ → C₆H₁₄ + C₄H₈.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identify alkene as C₄H₈ (4 carbons).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conditions: heat ~400-700 °C + catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude balanced, carbon conserved.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "C₁₀H₂₂ → C₆H₁₄ + C₄H₈ — a shorter alkane (hexane) and an alkene (butene), under heat and a catalyst.",
            commonErrors: [
              "Unbalanced equation — check carbon and hydrogen counts.",
            ],
          },
        },
        {
          id: "olchem-u10-cracking-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which product of cracking is most valuable as a fuel?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Long-chain residue" },
              { id: "b", text: "Short-chain alkanes (petrol fraction)" },
              { id: "c", text: "Carbon soot" },
              { id: "d", text: "Heavy fuel oil only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cracking products",
                statement: "Short alkanes → petrol.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{short} \\to \\text{petrol}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Short-chain alkanes (petrol fraction)",
            commonErrors: [
              "Long chains are the starting material, not the valuable product.",
            ],
          },
        },
        {
          id: "olchem-u10-cracking-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the two main types of cracking and how their conditions differ.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Cracking types",
                statement: "Thermal vs catalytic conditions.",
              },
            ],
            steps: [
              {
                reasoning: "Thermal: high temperature/pressure, no catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Catalytic: lower temperature with zeolite/alumina catalyst.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Thermal cracking uses high temperature and pressure without a catalyst; catalytic cracking uses a catalyst (zeolites/alumina) at lower temperature.",
            commonErrors: ["Reversing the conditions."],
          },
        },
        {
          id: "olchem-u10-cracking-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A refinery cracks a long-chain fraction of crude oil.",
          parts: [
            { label: "a", prompt: "Describe the conditions used.", marks: 3 },
            {
              label: "b",
              prompt: "State the two types of products formed.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why cracking increases the value of the oil.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cracking",
                statement:
                  "Heat + catalyst; short alkanes + alkenes; higher value.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "High temperature (~400-700 °C).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Catalyst (zeolites/alumina) or high pressure for thermal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete conditions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Shorter alkanes.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Alkenes.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Long chains are abundant but less useful.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Short products = petrol, plastics feedstock.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Higher demand → higher value.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) heat+catalyst (b) short alkanes+alkenes (c) valuable products",
            commonErrors: [
              "In (c) saying oil becomes 'cheaper' — products are more valuable.",
            ],
          },
        },
        {
          id: "olchem-u10-cracking-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a longer hydrocarbon chain is less useful as a fuel than a shorter one, and how cracking helps.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fraction usefulness",
                statement:
                  "Long chains: viscous, hard to ignite. Short chains: volatile fuels.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Long chains are viscous and have high boiling points.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Short chains ignite easily — good fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cracking breaks long chains into shorter ones.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Converts less useful fractions into petrol/chemicals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Long-chain hydrocarbons are viscous with high boiling points and burn less easily; cracking breaks them into shorter, more volatile chains that make useful fuels like petrol.",
            commonErrors: [
              "Saying long chains 'cannot burn' — they are just less convenient fuels.",
            ],
          },
        },
        {
          id: "cieolc-u10-cracking-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A refinery cracks $284$ g of decane, $C_{10}H_{22}$ (Mr = 142), which reacts completely as $C_{10}H_{22} \\rightarrow C_6H_{14} + C_4H_8$ (Mr C₆H₁₄ = 100, Mr C₄H₈ = 56). (a) Calculate the moles of C₁₀H₂₂ cracked. (b) Calculate the moles of C₆H₁₄ formed. (c) Calculate the mass of C₆H₁₄ produced. (d) Calculate the mass of C₄H₈ produced.",
          figure: acctTable(
            ["Species", "Formula", "Mr", "Mole ratio"],
            [
              ["Decane", "C₁₀H₂₂", "142", "1 → 1 + 1"],
              ["Hexane", "C₆H₁₄", "100", "1 per decane"],
              ["Butene", "C₄H₈", "56", "1 per decane"],
            ],
            {
              title: "Cracking data",
              caption:
                "The equation gives a 1 : 1 : 1 mole ratio — check the carbon atoms balance (10 = 6 + 4).",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: 2 },
              { label: "c", answer: 200, unit: "g" },
              { label: "d", answer: 112, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cracking stoichiometry",
                statement: "C₁₀H₂₂ → C₆H₁₄ + C₄H₈; ratio 1 : 1 : 1.",
              },
            ],
            steps: [
              {
                reasoning: "Moles decane = 284 ÷ 142.",
                working: "n = \\frac{284}{142} = 2.0\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 : 1 ratio → 2.0 mol C₆H₁₄.",
                working: "n(C_6H_{14}) = 2.0\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass hexane = 2.0 × 100 g.",
                working: "m = 2.0 \\times 100 = 200\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass butene = 2.0 × 56 g.",
                working: "m = 2.0 \\times 56 = 112\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2.0 mol (b) 2.0 mol (c) 200 g (d) 112 g",
            commonErrors: [
              "Using a 1 : 2 ratio — the equation shows 1 mol alkane + 1 mol alkene per mol decane.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u10-alkanes-cracking-notes",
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
