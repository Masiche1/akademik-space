import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  ballStickFigure,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson1101: Lesson = {
  id: "ciecy-u10-lesson-10-1",
  code: "10-1",
  title: "Organic Chemistry",
  goal: "I CAN describe hydrocarbons, homologous series, functional groups and common organic reactions.",
  standards: ["0654 10.1", "0654 10.2"],
  vocabulary: [
    {
      term: "Organic compound",
      definition: "Compound containing C-H bonds; based on carbon chains.",
    },
    {
      term: "Hydrocarbon",
      definition: "Compound of only C and H (alkanes, alkenes, alkynes).",
    },
    {
      term: "Alkane",
      definition:
        "Saturated hydrocarbon CnH2n+2; single bonds only (methane, ethane).",
    },
    {
      term: "Alkene",
      definition:
        "Unsaturated hydrocarbon CnH2n; contains C=C double bond (ethene, propene).",
    },
    {
      term: "Homologous series",
      definition: "Family with same general formula and similar properties.",
    },
    {
      term: "Functional group",
      definition:
        "Atom/group responsible for characteristic reactions (–OH alcohol, –COOH acid).",
    },
    {
      term: "Ethanol",
      definition: "CH₃CH₂OH — alcohol used in drinks, fuel, solvents.",
    },
    {
      term: "Ethanoic acid",
      definition: "CH₃COOH — carboxylic acid in vinegar.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u10-hydrocarbons",
      title: "Hydrocarbons and homologous series",
      skill:
        "Distinguish alkanes and alkenes and describe their properties and reactions.",
      lesson: {
        sections: [
          {
            heading: "Alkanes vs alkenes",
            figure: compareTables(
              {
                title: "Alkanes (CₙH₂ₙ₊₂)",
                columns: ["", ""],
                rows: [
                  ["Bonding", "All single C–C bonds"],
                  ["Saturated?", "Yes"],
                  ["Reactions", "Substitution, combustion only"],
                ],
              },
              {
                title: "Alkenes (CₙH₂ₙ)",
                columns: ["", ""],
                rows: [
                  ["Bonding", "One C=C double bond"],
                  ["Saturated?", "No — unsaturated"],
                  ["Reactions", "Addition: Br₂, H₂, steam, H₂O"],
                ],
              },
            ),
            body: "| | Alkane | Alkene |\n|---|---|---|\n| Formula | CnH2n+2 | CnH2n |\n| Bonds | single only (saturated) | C=C (unsaturated) |\n| Examples | methane CH₄, ethane C₂H₆ | ethene C₂H₄, propene C₃H₆ |\n| Reactivity | unreactive | undergo addition reactions |",
          },
          {
            heading: "Alkene reactions",
            figure: acctTable(
              ["Reagent", "Product", "Test/use"],
              [
                [
                  "Br₂ (bromine water)",
                  "Dibromoalkane",
                  "Orange → colourless = unsaturation test",
                ],
                ["H₂ (Ni catalyst)", "Alkane", "Hydrogenation"],
                ["Steam (H₃PO₄)", "Alcohol", "Ethanol manufacture"],
                ["H₂O (acid)", "Alcohol", "Hydration"],
              ],
              { caption: "The C=C double bond breaks to allow addition." },
            ),
            body: "- **Addition**: C=C opens → adds across (H₂, Br₂, steam).\n- **Bromine water test**: orange → colourless = unsaturated (alkene).\n- Combustion: incomplete → CO (toxic); complete → CO₂ + H₂O.",
          },
          {
            heading: "Cracking",
            figure: processFigure(
              [
                {
                  title: "Long alkane",
                  subtitle: "e.g. C₁₀H₂₂",
                  icon: "flask",
                },
                {
                  title: "Heat + catalyst",
                  subtitle: "thermal or catalytic",
                  icon: "atom",
                },
                {
                  title: "Shorter alkane + alkene",
                  subtitle: "e.g. C₆H₁₄ + C₄H₈",
                  icon: "flask-conical",
                },
              ],
              {
                layout: "row",
                caption:
                  "Cracking breaks large hydrocarbons into smaller, more useful ones.",
              },
            ),
            body: "Breaking long-chain alkanes into shorter alkanes + alkenes using heat/catalyst — makes more useful fuels (petrol) and alkenes for plastics.",
          },
        ],
        keyFormulas: [
          { name: "Alkane formula", statement: "$C_nH_{2n+2}$" },
          { name: "Alkene formula", statement: "$C_nH_{2n}$" },
        ],
        workedExample: {
          problem: "What is the molecular formula of an alkene with 4 carbons?",
          figure: ballStickFigure({
            atoms: [
              { x: 110, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 170, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 230, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 290, y: 120, label: "C", fill: "#334155", r: 16 },
            ],
            bonds: [
              [0, 1],
              [1, 2],
              [2, 3],
            ],
            width: 340,
            height: 200,
            caption: "Butene C₄H₈ — one C=C double bond makes it unsaturated.",
          }),
          solution: "CnH2n with n=4 → C₄H₈ (butene).",
        },
      },
      questions: [
        {
          id: "ciecy-u10-hydrocarbons-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkenes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CnHn" },
              { id: "b", text: "CnH2n" },
              { id: "c", text: "CnH2n+2" },
              { id: "d", text: "CnH2n-2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Alkene formula", statement: "CnH2n." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_nH_{2n}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** CnH2n",
            commonErrors: ["Confusing with alkane CnH2n+2."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the test for an unsaturated hydrocarbon.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bromine water test",
                statement: "Orange → colourless = alkene.",
              },
            ],
            steps: [
              { reasoning: "Method.", marks: 1, markCode: "M" },
              { reasoning: "Result interpretation.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Bromine water: orange colour disappears (becomes colourless) if the hydrocarbon is unsaturated (alkene).",
            commonErrors: ["Saying 'turns blue' — it decolourises."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkenes are more reactive than alkanes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkene reactivity",
                statement:
                  "C=C bond weaker/easier to break → addition reactions.",
              },
            ],
            steps: [
              {
                reasoning: "Alkenes have C=C double bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Double bond weaker than single → breaks easily.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Allows addition reactions.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The C=C double bond in alkenes is weaker and more accessible than single bonds in alkanes, allowing addition reactions — making alkenes more reactive.",
            commonErrors: [
              "Saying alkanes are 'inert' — they're just less reactive.",
            ],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe cracking and its industrial importance.",
          parts: [
            { label: "a", prompt: "Define cracking.", marks: 2 },
            { label: "b", prompt: "Explain the conditions needed.", marks: 3 },
            {
              label: "c",
              prompt: "State two products and their uses.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cracking",
                statement: "Break long alkanes → shorter alkanes + alkenes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Breaking long-chain hydrocarbons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Into shorter chains.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "High temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Catalyst (silica/alumina).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete conditions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Shorter alkanes → petrol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Alkenes → plastics/chemicals.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid uses.",
                marks: 1,
                markCode: "B",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) break long chains (b) heat+catalyst (c) short alkanes→petrol, alkenes→plastics",
            commonErrors: ["In (c) not linking products to uses."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkanes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CnH2n" },
              { id: "b", text: "CnH2n+2" },
              { id: "c", text: "CnHn" },
              { id: "d", text: "CnH2n-2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alkane formula",
                statement: "CnH2n+2.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "CnH_{2n+2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** CnH2n+2",
            commonErrors: ["Confusing with alkene CnH2n."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "An alkene has the formula CnH2n. How many hydrogen atoms are in one molecule when n = 5?",
          response: { type: "numeric", parts: [{ label: "a", answer: 10 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "Alkene formula", statement: "CnH2n." },
            ],
            steps: [
              {
                reasoning: "Substitute n = 5 into 2n.",
                working: "2 \\times 5 = 10",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "10",
            commonErrors: ["Answering 5 — the formula has 2n hydrogen atoms."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which statement describes a saturated hydrocarbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It contains only single C-C bonds" },
              { id: "b", text: "It contains oxygen" },
              { id: "c", text: "It contains a C=C double bond" },
              { id: "d", text: "It is always a gas" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Saturated",
                statement: "Only single bonds between carbon atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{saturated} = \\text{single bonds only}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It contains only single C-C bonds",
            commonErrors: ["Confusing saturated with unsaturated."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q8",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the balanced chemical equation for the complete combustion of methane.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Complete combustion",
                statement: "Hydrocarbon + O2 → CO2 + H2O.",
              },
            ],
            steps: [
              {
                reasoning: "Methane is CH4 and products are CO2 and H2O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balance carbon, hydrogen and oxygen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Give the balanced equation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CH4 + 2O2 → CO2 + 2H2O",
            commonErrors: [
              "Producing CO instead of CO2 for complete combustion.",
            ],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12 and Ar(H) = 1, calculate the percentage by mass of carbon in methane, CH4.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 75, unit: "%" }],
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
                reasoning: "Mr(CH4) = 12 + 4 = 16.",
                working: "12 + 4(1) = 16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "%C = 12/16 × 100 = 75%.",
                working: "\\frac{12}{16} \\times 100 = 75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "75%",
            commonErrors: ["Using the mass of hydrogen instead of carbon."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe a chemical test to distinguish propane from propene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine water test",
                statement: "Orange bromine water is decolourised by alkenes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add bromine water to each gas dissolved in an inert solvent or bubbled through it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Propene decolourises it; propane leaves it orange.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add bromine water: propene decolourises the orange solution, while propane does not react and the orange colour remains.",
            commonErrors: [
              "Using a test that cannot distinguish saturated and unsaturated hydrocarbons.",
            ],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which gas is produced when a hydrocarbon undergoes incomplete combustion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen" },
              { id: "b", text: "Only carbon dioxide" },
              { id: "c", text: "Nitrogen" },
              { id: "d", text: "Carbon monoxide" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Incomplete combustion",
                statement: "Limited oxygen produces CO.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{incomplete combustion} \\to \\text{CO}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Carbon monoxide",
            commonErrors: [
              "Carbon dioxide is the product of complete combustion.",
            ],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "An alkane has the formula CnH2n+2. How many hydrogen atoms are in one molecule when n = 8?",
          response: { type: "numeric", parts: [{ label: "a", answer: 18 }] },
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
                reasoning: "Substitute n = 8 into 2n + 2.",
                working: "2(8) + 2 = 18",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "18",
            commonErrors: ["Using 2n only, which is the alkene formula."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Define a homologous series and state one property shared by its members.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Homologous series",
                statement:
                  "Same general formula and similar chemical properties.",
              },
            ],
            steps: [
              {
                reasoning: "Members have the same general formula.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They show a gradual change in physical properties.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They have similar chemical properties.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A homologous series is a family of compounds with the same general formula, similar chemical properties and a gradual change in physical properties.",
            commonErrors: ["Saying all members have identical properties."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the molecular formula of an alkene containing four carbon atoms?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C4H8" },
              { id: "b", text: "C4H10" },
              { id: "c", text: "C4H6" },
              { id: "d", text: "C4H4" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Alkene formula",
                statement: "CnH2n; n = 4 gives C4H8.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute n = 4 into CnH2n.",
                working: "C_4H_{2(4)} = C_4H_8",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** C4H8",
            commonErrors: ["Using the alkane formula CnH2n+2."],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkenes undergo addition reactions but alkanes do not under the same conditions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Addition reactions",
                statement:
                  "The C=C bond can open to form two new single bonds.",
              },
            ],
            steps: [
              {
                reasoning: "Alkenes contain a C=C double bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The π bond can break and add across the double bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Alkanes have only strong single bonds and no π bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclude that addition requires an unsaturated bond.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Alkenes have a C=C double bond whose π bond can break so two atoms or groups add across it; alkanes are saturated and lack this reactive unsaturated bond.",
            commonErrors: [
              "Saying alkanes cannot react at all — they can undergo combustion or substitution under different conditions.",
            ],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12 and Ar(H) = 1, calculate the relative molecular mass of propene, C3H6.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 42, unit: "g/mol" }],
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
                reasoning: "Mr = 3(12) + 6(1).",
                working: "3(12) + 6(1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr = 36 + 6 = 42.",
                working: "36 + 6 = 42",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "42 g/mol",
            commonErrors: ["Counting hydrogen atoms as 3 instead of 6."],
          },
        },
      ],
    },
    {
      id: "ciecy-u10-functional-groups",
      title: "Functional groups: alcohols and carboxylic acids",
      skill:
        "Describe alcohols and carboxylic acids, their properties and reactions.",
      lesson: {
        sections: [
          {
            heading: "Alcohols (–OH)",
            figure: acctTable(
              ["Alcohol", "Formula", "Use"],
              [
                ["Methanol", "CH₃OH", "Solvent, fuel"],
                ["Ethanol", "C₂H₅OH", "Fuels, drinks, solvent"],
                ["Propane-1-ol", "C₃H₇OH", "Solvent"],
              ],
              {
                caption: "–OH group makes alcohols; general formula CₙH₂ₙ₊₁OH.",
              },
            ),
            body: "General formula CnH2n+1OH. Ethanol CH₃CH₂OH.\n- Uses: drinks, fuel, solvent, antiseptic.\n- Reactions: combustion, fermentation (yeast: glucose → ethanol + CO₂), oxidation → ethanoic acid.",
          },
          {
            heading: "Carboxylic acids (–COOH)",
            figure: acctTable(
              ["Acid", "Formula", "Property"],
              [
                ["Methanoic acid", "HCOOH", "Weak acid, in ant stings"],
                ["Ethanoic acid", "CH₃COOH", "Vinegar; makes esters"],
              ],
              { caption: "–COOH group: acidic, forms salts with bases." },
            ),
            body: "Ethanoic acid CH₃COOH (vinegar).\n- Weak acids (pH 4-5), react with carbonates → CO₂.\n- React with alcohols → esters (fruity smells, flavourings).",
          },
          {
            heading: "Esterification",
            figure: acctTable(
              ["Reactants", "Products"],
              [
                ["Carboxylic acid + alcohol", "Ester + water"],
                ["CH₃COOH + C₂H₅OH", "CH₃COOC₂H₅ + H₂O"],
                ["Catalyst", "Concentrated H₂SO₄"],
              ],
              {
                caption:
                  "Esterification joins an acid and alcohol, releasing water.",
              },
            ),
            body: "Carboxylic acid + alcohol → **ester + water** (catalyst: acid). E.g. ethanoic acid + ethanol → ethyl ethanoate (pear flavour).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What is produced when ethanol is oxidised?",
          figure: acctTable(
            ["Step", "Product"],
            [
              ["Ethanol C₂H₅OH", "→ Ethanal CH₃CHO"],
              ["Further oxidation", "→ Ethanoic acid CH₃COOH"],
            ],
            { caption: "Alcohols oxidise to aldehydes then carboxylic acids." },
          ),
          solution:
            "Ethanoic acid (CH₃COOH) — the –OH group oxidises to –COOH.",
        },
      },
      questions: [
        {
          id: "ciecy-u10-functional-groups-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the functional group of alcohols?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "C=C" },
              { id: "b", text: "–CHO" },
              { id: "c", text: "–OH" },
              { id: "d", text: "–COOH" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alcohol group",
                statement: "–OH hydroxyl.",
              },
            ],
            steps: [
              { reasoning: "Recall.", working: "-OH", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(c)** –OH",
            commonErrors: ["–COOH is carboxylic acid."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of ethanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ethanol uses",
                statement: "Fuel, solvent, drinks, antiseptic.",
              },
            ],
            steps: [
              { reasoning: "Any two uses.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Fuel (bioethanol), solvent, alcoholic drinks, antiseptic.",
            commonErrors: ["Only one use."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the fermentation of glucose to ethanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fermentation",
                statement: "Yeast converts glucose → ethanol + CO₂.",
              },
            ],
            steps: [
              { reasoning: "Yeast enzymes.", marks: 1, markCode: "M" },
              { reasoning: "Anaerobic conditions.", marks: 1, markCode: "M" },
              {
                reasoning: "Products: ethanol + CO₂.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Yeast enzymes ferment glucose anaerobically to produce ethanol and carbon dioxide — used in brewing and biofuel production.",
            commonErrors: ["Including oxygen — fermentation is anaerobic."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the reaction between a carboxylic acid and an alcohol.",
          parts: [
            { label: "a", prompt: "Name the reaction and products.", marks: 2 },
            { label: "b", prompt: "Give the general equation.", marks: 2 },
            { label: "c", prompt: "State two uses of esters.", marks: 2 },
            { label: "d", prompt: "Give a specific example.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Esterification",
                statement: "Acid + alcohol → ester + water.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Esterification.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ester + water.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "RCOOH + R'OH → RCOOR' + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct general equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Flavourings/fragrances.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solvents/plastics.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "Ethanoic acid + ethanol.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "→ ethyl ethanoate (pear smell).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Complete example.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) esterification→ester+water (b) RCOOH+R'OH→RCOOR'+H₂O (c) flavourings/solvents (d) ethyl ethanoate",
            commonErrors: ["In (d) wrong ester name — it's ethyl ethanoate."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the functional group present in a carboxylic acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–COOH" },
              { id: "b", text: "C=C" },
              { id: "c", text: "–OH" },
              { id: "d", text: "–CHO" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carboxylic acid group",
                statement: "–COOH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "-\\text{COOH}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** –COOH",
            commonErrors: ["–OH belongs to alcohols."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12, Ar(H) = 1 and Ar(O) = 16, calculate the relative molecular mass of ethanol, C2H6O.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 46, unit: "g/mol" }],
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
                reasoning: "Mr = 2(12) + 6(1) + 16.",
                working: "2(12) + 6(1) + 16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr = 24 + 6 + 16 = 46.",
                working: "24 + 6 + 16 = 46",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "46 g/mol",
            commonErrors: ["Using C2H5OH without counting the oxygen atom."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which conditions are required for fermentation of glucose by yeast?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen and high temperature" },
              { id: "b", text: "Concentrated acid" },
              { id: "c", text: "Sunlight and a catalyst" },
              { id: "d", text: "Anaerobic conditions and yeast" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fermentation",
                statement: "Yeast converts glucose anaerobically.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{yeast, anaerobic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Anaerobic conditions and yeast",
            commonErrors: ["Fermentation does not require oxygen."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of ethanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ethanol uses",
                statement: "Fuel, solvent, drinks and antiseptic.",
              },
            ],
            steps: [
              { reasoning: "Any two valid uses.", marks: 1, markCode: "M" },
              {
                reasoning: "Second valid use stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Any two: fuel, solvent, alcoholic drinks or antiseptic.",
            commonErrors: ["Repeating the same use twice."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the amount, in moles, of ethanol in a 92 g sample. Mr(C2H6O) = 46 g/mol.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amount of substance",
                statement: "n = mass / Mr.",
              },
            ],
            steps: [
              {
                reasoning: "n = m/Mr = 92/46.",
                working: "92 / 46",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n = 2 mol.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: ["Multiplying mass by Mr instead of dividing."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the product when ethanol is oxidised?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Methane" },
              { id: "b", text: "Ethene" },
              { id: "c", text: "Ethanoic acid" },
              { id: "d", text: "An ester" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Oxidation of ethanol",
                statement: "–OH is oxidised to –COOH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ethanol} \\to \\text{ethanoic acid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Ethanoic acid",
            commonErrors: ["Dehydration gives ethene, not oxidation."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the reaction of a carboxylic acid with a carbonate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carboxylic acid reactions",
                statement: "Acid + carbonate → salt + water + CO2.",
              },
            ],
            steps: [
              {
                reasoning: "The acid reacts with the carbonate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A salt, water and carbon dioxide are formed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Carbon dioxide causes effervescence.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The carboxylic acid reacts with the carbonate to form a salt, water and carbon dioxide; effervescence is observed.",
            commonErrors: ["Forgetting carbon dioxide as a product."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12, Ar(H) = 1 and Ar(O) = 16, calculate the relative molecular mass of ethanoic acid, CH3COOH.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 60, unit: "g/mol" }],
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
                reasoning: "Ethanoic acid is C2H4O2.",
                working: "C_2H_4O_2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr = 2(12) + 4(1) + 2(16) = 60.",
                working: "24 + 4 + 32 = 60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 g/mol",
            commonErrors: ["Counting only one oxygen atom."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the ester ethyl ethanoate, which part of the name comes from ethanol?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethanoate" },
              { id: "b", text: "Ester" },
              { id: "c", text: "Acid" },
              { id: "d", text: "Ethyl" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Ester naming",
                statement: "Alcohol part gives the first name.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ethyl} = \\text{ethanol part}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Ethyl",
            commonErrors: ["Ethanoate comes from ethanoic acid."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the conditions used for esterification of a carboxylic acid and an alcohol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Acid catalyst and heat.",
              },
            ],
            steps: [
              {
                reasoning: "An acid catalyst is used.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "The mixture is heated.", marks: 1, markCode: "M" },
              {
                reasoning: "Both conditions are required.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heat with an acid catalyst, such as concentrated sulfuric acid.",
            commonErrors: ["Using an alkali catalyst."],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Using Ar(C) = 12, Ar(H) = 1 and Ar(O) = 16, calculate the relative molecular mass of ethyl ethanoate, C4H8O2.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 88, unit: "g/mol" }],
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
                reasoning: "Mr = 4(12) + 8(1) + 2(16).",
                working: "48 + 8 + 32",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Mr = 88.", working: "88", marks: 1, markCode: "A" },
            ],
            finalAnswer: "88 g/mol",
            commonErrors: [
              "Using the molecular formula of ethanol instead of the ester.",
            ],
          },
        },
        {
          id: "ciecy-u10-functional-groups-q16",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Write a specific esterification reaction and identify the ester formed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Carboxylic acid + alcohol → ester + water.",
              },
            ],
            steps: [
              {
                reasoning: "Choose a carboxylic acid and an alcohol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write the correct reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Include water as a product.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Name the ester correctly.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Give a complete answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "For example: CH3COOH + C2H5OH → CH3COOC2H5 + H2O, forming ethyl ethanoate.",
            commonErrors: [
              "Naming the ester with the acid and alcohol parts reversed.",
            ],
          },
        },
        {
          id: "ciecy-u10-hydrocarbons-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the structure of butene. Count the bonds between the carbon atoms and use your answer to decide: (a) whether it is saturated or unsaturated; (b) which test it would give with bromine water.",
          figure: ballStickFigure({
            atoms: [
              { x: 110, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 170, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 230, y: 120, label: "C", fill: "#334155", r: 16 },
              { x: 290, y: 120, label: "C", fill: "#334155", r: 16 },
            ],
            bonds: [
              [0, 1],
              [1, 2],
              [2, 3],
            ],
            width: 340,
            height: 200,
            caption:
              "Carbon skeleton of C₄H₈ — note the double bond between C1 and C2.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Unsaturation",
                statement:
                  "A C=C double bond makes a hydrocarbon unsaturated and able to decolourise bromine water.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The figure shows one C=C double bond (plus single bonds).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Double bond → unsaturated (alkene, general formula CₙH₂ₙ).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Bromine water: orange Br₂ adds across C=C → colourless dibromoalkane.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Butene is unsaturated (one C=C); it decolourises bromine water.",
            commonErrors: [
              "Calling it saturated — a double bond always means unsaturated.",
              "Saying it stays orange — Br₂ adds across the double bond.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u10-organic-notes",
      title: "Organic chemistry — revision notes",
      summary:
        "Alkanes CnH2n+2, alkenes CnH2n, functional groups, fermentation, esterification.",
      sections: [
        {
          heading: "Key facts",
          body: "Alkane: saturated, unreactive. Alkene: C=C, addition rxns, bromine water test. Alcohol –OH, carboxylic acid –COOH. Fermentation: glucose→ethanol+CO₂ (yeast, anaerobic). Esterification: acid+alcohol→ester+water.",
        },
        {
          heading: "Exam technique",
          body: "- Match functional group to compound type.\n- Unsaturated test: bromine water decolourises.",
        },
      ],
    },
  ],
};
