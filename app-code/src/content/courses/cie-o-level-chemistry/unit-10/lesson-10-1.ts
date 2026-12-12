import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson1101: Lesson = {
  id: "olchem-u10-lesson-10-1",
  code: "10-1",
  title: "Organic Chemistry",
  goal: "I CAN describe hydrocarbons, homologous series, functional groups and common organic reactions.",
  standards: ["5070 10.1", "5070 10.2"],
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
      id: "olchem-u10-hydrocarbons",
      title: "Hydrocarbons and homologous series",
      skill:
        "Distinguish alkanes and alkenes and describe their properties and reactions.",
      lesson: {
        sections: [
          {
            heading: "Alkanes vs alkenes",
            figure: compareTables(
              {
                title: "Alkanes",
                columns: ["Feature", "Detail"],
                rows: [
                  ["General formula", "CₙH₂ₙ₊₂"],
                  ["Bonding", "single C–C bonds only — saturated"],
                  ["Examples", "methane CH₄, ethane C₂H₆, propane C₃H₈"],
                  ["Reactivity", "unreactive — substitution only"],
                ],
              },
              {
                title: "Alkenes",
                columns: ["Feature", "Detail"],
                rows: [
                  ["General formula", "CₙH₂ₙ"],
                  ["Bonding", "one C=C double bond — unsaturated"],
                  ["Examples", "ethene C₂H₄, propene C₃H₆, butene C₄H₈"],
                  ["Reactivity", "undergo addition reactions across C=C"],
                ],
              },
              {
                caption:
                  "Alkenes have two fewer hydrogens than alkanes with the same carbon count — the C=C makes them reactive.",
              },
            ),
            body: "| | Alkane | Alkene |\n|---|---|---|\n| Formula | CnH2n+2 | CnH2n |\n| Bonds | single only (saturated) | C=C (unsaturated) |\n| Examples | methane CH₄, ethane C₂H₆ | ethene C₂H₄, propene C₃H₆ |\n| Reactivity | unreactive | undergo addition reactions |",
          },
          {
            heading: "Alkene reactions",
            figure: processFigure(
              [
                {
                  title: "C=C opens",
                  subtitle: "π bond breaks — addition across the double bond",
                  icon: "repeat",
                },
                {
                  title: "+ H₂ (Ni)",
                  subtitle: "→ alkane (hydrogenation)",
                  icon: "atom",
                },
                {
                  title: "+ Br₂",
                  subtitle: "→ dibromoalkane; orange → colourless test",
                  icon: "droplets",
                },
                {
                  title: "+ steam (H₃PO₄)",
                  subtitle: "→ alcohol (hydration)",
                  icon: "flask-conical",
                },
              ],
              {
                layout: "row",
                caption: "Addition reactions of the C=C double bond.",
              },
            ),
            body: "- **Addition**: C=C opens → adds across (H₂, Br₂, steam).\n- **Bromine water test**: orange → colourless = unsaturated (alkene).\n- Combustion: incomplete → CO (toxic); complete → CO₂ + H₂O.",
          },
          {
            heading: "Cracking",
            figure: processFigure(
              [
                {
                  title: "Long-chain alkane",
                  subtitle: "e.g. C₁₀H₂₂ from crude oil",
                  icon: "database",
                },
                {
                  title: "Heat + catalyst",
                  subtitle: "aluminium oxide / zeolite",
                  icon: "thermometer",
                },
                {
                  title: "Shorter alkane",
                  subtitle: "e.g. petrol-range fuel",
                  icon: "flask",
                },
                {
                  title: "Alkene",
                  subtitle: "e.g. ethene — feedstock for plastics",
                  icon: "atom",
                },
              ],
              {
                layout: "row",
                caption:
                  "Cracking converts long-chain alkanes into more useful shorter products.",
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
          figure: acctTable(
            ["Series", "General formula", "n = 4 gives"],
            [
              ["Alkane", "CₙH₂ₙ₊₂", "C₄H₁₀ (butane)"],
              ["Alkene", "CₙH₂ₙ", "C₄H₈ (butene)"],
            ],
            {
              caption:
                "Alkenes have two fewer hydrogens than the alkane with the same carbon count.",
            },
          ),
          solution: "CnH2n with n=4 → C₄H₈ (butene).",
        },
      },
      questions: [
        {
          id: "olchem-u10-hydrocarbons-q1",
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
          id: "olchem-u10-hydrocarbons-q2",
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
          id: "olchem-u10-hydrocarbons-q3",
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
          id: "olchem-u10-hydrocarbons-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe cracking and its industrial importance.",
          figure: processFigure(
            [
              {
                title: "Long-chain alkane",
                subtitle: "heavy fractions from crude oil",
                icon: "database",
              },
              {
                title: "Heat + catalyst",
                subtitle: "breaks C–C bonds",
                icon: "thermometer",
              },
              {
                title: "Shorter alkanes",
                subtitle: "petrol and other fuels",
                icon: "flask",
              },
              {
                title: "Alkenes",
                subtitle: "feedstock for polymers/plastics",
                icon: "atom",
              },
            ],
            {
              layout: "row",
              caption:
                "Cracking turns less useful heavy oil fractions into petrol and alkene feedstocks.",
            },
          ),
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
          id: "olchem-u10-hydrocarbons-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these compounds is an alkene?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH₄" },
              { id: "b", text: "C₄H₁₀" },
              { id: "c", text: "C₃H₆" },
              { id: "d", text: "C₂H₆" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Alkenes", statement: "CnH2n." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_3H_6 = C_nH_{2n}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** C₃H₆ (propene)",
            commonErrors: ["C₂H₆ and C₄H₁₀ are alkanes."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the general formula of alkanes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CnH2n-2" },
              { id: "b", text: "CnH2n" },
              { id: "c", text: "CnH2n+2" },
              { id: "d", text: "CnHn" },
            ],
            correctChoiceId: "c",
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
                working: "C_nH_{2n+2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** CnH2n+2",
            commonErrors: ["Confusing with alkene CnH2n."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the general formula of an alkene and name the simplest member of the series.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alkenes",
                statement: "CnH2n; simplest is ethene.",
              },
            ],
            steps: [
              {
                reasoning: "Alkene general formula CnH2n.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplest alkene is ethene, C₂H₄.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CnH2n; the simplest alkene is ethene (C₂H₄).",
            commonErrors: ["Naming methane — that is an alkane."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the balanced equation for the complete combustion of propane.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Combustion",
                statement: "Hydrocarbon + O₂ → CO₂ + H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Equation balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
            commonErrors: ["Unbalanced oxygen — check atom counts."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why incomplete combustion of a hydrocarbon can be dangerous.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Incomplete combustion",
                statement: "Limited O₂ → CO produced.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen supply is limited.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Carbon monoxide forms instead of CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CO is toxic, colourless and odourless.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "With limited oxygen the hydrocarbon burns incompletely, producing carbon monoxide — a toxic, colourless, odourless gas.",
            commonErrors: [
              "Saying 'produces more CO₂' — incomplete combustion gives CO.",
            ],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pair of products is formed when a long-chain alkane is cracked?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon + hydrogen" },
              { id: "b", text: "Longer alkanes + alcohols" },
              { id: "c", text: "CO₂ + H₂O" },
              { id: "d", text: "Shorter alkanes + alkenes" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Shorter alkanes + alkenes",
            commonErrors: ["CO₂ + H₂O is combustion, not cracking."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the hydration of ethene.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hydration",
                statement: "Ethene + steam → ethanol.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Steam reacts with ethene over a catalyst (e.g. phosphoric acid).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "C₂H₄ + H₂O → C₂H₅OH.", marks: 1, markCode: "M" },
              { reasoning: "Product is ethanol.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Ethene reacts with steam over a phosphoric acid catalyst: C₂H₄ + H₂O → C₂H₅OH (ethanol).",
            commonErrors: ["Omitting the catalyst or conditions."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alkenes undergo addition reactions while alkanes do not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkene addition",
                statement: "C=C opens to accept atoms across the bond.",
              },
            ],
            steps: [
              {
                reasoning: "Alkenes contain a C=C double bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The double bond is weaker and breaks easily.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Atoms add across the opened bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Alkanes have only stable single bonds — no addition.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Alkenes have a C=C double bond that is weaker than a single bond and can open to accept atoms across it (addition); alkanes have only strong single bonds, so no addition occurs.",
            commonErrors: [
              "Saying alkanes 'cannot react at all' — they just lack addition reactions.",
            ],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these hydrocarbons is saturated?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Propane, C₃H₈" },
              { id: "b", text: "Propene, C₃H₆" },
              { id: "c", text: "Ethene, C₂H₄" },
              { id: "d", text: "Ethyne, C₂H₂" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Saturated",
                statement: "Single bonds only, CnH2n+2.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_3H_8 = C_nH_{2n+2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Propane (C₃H₈)",
            commonErrors: ["Unsaturated means a C=C or C≡C bond is present."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of alkenes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alkene uses",
                statement: "Plastics, solvents, ethanol, ripening.",
              },
            ],
            steps: [
              {
                reasoning: "Any valid use, e.g. manufacture of plastics.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second valid use, e.g. production of ethanol or fruit ripening.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Manufacture of plastics (e.g. polyethene from ethene), production of ethanol/solvents, and ripening of fruit.",
            commonErrors: ["Only one use given."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Ethene reacts with hydrogen in the presence of a nickel catalyst. What is the product?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethanol" },
              { id: "b", text: "Methane" },
              { id: "c", text: "Ethyne" },
              { id: "d", text: "Ethane" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hydrogenation",
                statement: "C₂H₄ + H₂ → C₂H₆.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "C_2H_4 + H_2 \\to C_2H_6",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Ethane",
            commonErrors: ["Ethanol needs water (hydration), not H₂."],
          },
        },
        {
          id: "olchem-u10-hydrocarbons-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Propene (C₃H₆) is bubbled through bromine water.",
          parts: [
            { label: "a", prompt: "State the observation.", marks: 2 },
            { label: "b", prompt: "Write the balanced equation.", marks: 2 },
            { label: "c", prompt: "Name the organic product.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine test",
                statement: "Orange → colourless = unsaturated.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Orange colour disappears.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Becomes colourless.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "C₃H₆ + Br₂ → C₃H₆Br₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Equation balanced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Dibromopropane formed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "1,2-dibromopropane.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) orange → colourless (b) C₃H₆ + Br₂ → C₃H₆Br₂ (c) 1,2-dibromopropane",
            commonErrors: ["In (c) wrong name — it is 1,2-dibromopropane."],
          },
        },
      ],
    },
    {
      id: "olchem-u10-functional-groups",
      title: "Functional groups: alcohols and carboxylic acids",
      skill:
        "Describe alcohols and carboxylic acids, their properties and reactions.",
      lesson: {
        sections: [
          {
            heading: "Alcohols (–OH)",
            figure: acctTable(
              ["Property / reaction", "Detail"],
              [
                ["General formula", "CₙH₂ₙ₊₁OH"],
                ["Example", "ethanol CH₃CH₂OH"],
                ["Uses", "drinks, fuel, solvent, antiseptic"],
                ["Fermentation", "yeast: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"],
                ["Oxidation", "–OH → –COOH gives ethanoic acid"],
              ],
              {
                caption:
                  "The –OH functional group defines the alcohol homologous series.",
              },
            ),
            body: "General formula CnH2n+1OH. Ethanol CH₃CH₂OH.\n- Uses: drinks, fuel, solvent, antiseptic.\n- Reactions: combustion, fermentation (yeast: glucose → ethanol + CO₂), oxidation → ethanoic acid.",
          },
          {
            heading: "Carboxylic acids (–COOH)",
            figure: acctTable(
              ["Property / reaction", "Detail"],
              [
                ["Functional group", "–COOH"],
                ["Example", "ethanoic acid CH₃COOH (vinegar)"],
                ["Acidity", "weak acids, pH 4–5"],
                ["With carbonates", "→ salt + H₂O + CO₂"],
                ["With alcohols", "→ ester + water (esterification)"],
              ],
              {
                caption:
                  "The –COOH group gives carboxylic acids their acidic properties.",
              },
            ),
            body: "Ethanoic acid CH₃COOH (vinegar).\n- Weak acids (pH 4-5), react with carbonates → CO₂.\n- React with alcohols → esters (fruity smells, flavourings).",
          },
          {
            heading: "Esterification",
            figure: processFigure(
              [
                {
                  title: "Carboxylic acid",
                  subtitle: "e.g. ethanoic acid CH₃COOH",
                  icon: "flask",
                },
                {
                  title: "+ Alcohol",
                  subtitle: "e.g. ethanol C₂H₅OH",
                  icon: "droplets",
                },
                {
                  title: "Acid catalyst",
                  subtitle: "conc. H₂SO₄, warm",
                  icon: "thermometer",
                },
                {
                  title: "Ester + water",
                  subtitle: "e.g. ethyl ethanoate — pear flavour",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption: "Esterification: acid + alcohol → ester + water.",
              },
            ),
            body: "Carboxylic acid + alcohol → **ester + water** (catalyst: acid). E.g. ethanoic acid + ethanol → ethyl ethanoate (pear flavour).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What is produced when ethanol is oxidised?",
          figure: processFigure(
            [
              {
                title: "Ethanol",
                subtitle: "CH₃CH₂OH — contains –OH",
                icon: "flask",
              },
              {
                title: "Oxidising agent",
                subtitle: "e.g. acidified KMnO₄ / K₂Cr₂O₇",
                icon: "zap",
              },
              {
                title: "Ethanoic acid",
                subtitle: "CH₃COOH — –OH becomes –COOH",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption: "Oxidation of the alcohol converts –OH to –COOH.",
            },
          ),
          solution:
            "Ethanoic acid (CH₃COOH) — the –OH group oxidises to –COOH.",
        },
      },
      questions: [
        {
          id: "olchem-u10-functional-groups-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the functional group of alcohols?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–CHO" },
              { id: "b", text: "–COOH" },
              { id: "c", text: "–OH" },
              { id: "d", text: "C=C" },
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
          id: "olchem-u10-functional-groups-q2",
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
          id: "olchem-u10-functional-groups-q3",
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
          id: "olchem-u10-functional-groups-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the reaction between a carboxylic acid and an alcohol.",
          figure: processFigure(
            [
              {
                title: "Carboxylic acid",
                subtitle: "–COOH group",
                icon: "flask",
              },
              { title: "+ Alcohol", subtitle: "–OH group", icon: "droplets" },
              {
                title: "Esterification",
                subtitle: "acid catalyst, warm",
                icon: "thermometer",
              },
              {
                title: "Ester + H₂O",
                subtitle: "fruity-smelling ester",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption: "Esterification — condensation of acid and alcohol.",
            },
          ),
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
          id: "olchem-u10-functional-groups-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the functional group of carboxylic acids?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–COOH" },
              { id: "b", text: "–COO–" },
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
                statement: "–COOH carboxyl.",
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
            commonErrors: ["–OH is alcohol; –COO– is ester."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the functional group of esters?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "–COOH" },
              { id: "b", text: "–COO–" },
              { id: "c", text: "–OH" },
              { id: "d", text: "C=C" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ester group",
                statement: "–COO– ester linkage.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "-\\text{COO}-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** –COO–",
            commonErrors: ["–COOH is carboxylic acid, not ester."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the general formula of alcohols and give one example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "property", name: "Alcohols", statement: "CnH2n+1OH." },
            ],
            steps: [
              {
                reasoning: "General formula CnH2n+1OH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Example: ethanol CH₃CH₂OH.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "CnH2n+1OH; example ethanol (CH₃CH₂OH).",
            commonErrors: ["Giving an alkene formula — alcohols contain –OH."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the equation for the fermentation of glucose to ethanol.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fermentation",
                statement: "Glucose → ethanol + CO₂ (yeast, anaerobic).",
              },
            ],
            steps: [
              {
                reasoning: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Yeast, anaerobic conditions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (yeast, anaerobic)",
            commonErrors: ["Including oxygen — fermentation is anaerobic."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which compound is an alcohol?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH₃COOH" },
              { id: "b", text: "CH₂=CH₂" },
              { id: "c", text: "CH₄" },
              { id: "d", text: "CH₃CH₂OH" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alcohol",
                statement: "Contains –OH group.",
              },
            ],
            steps: [
              { reasoning: "Recall.", working: "-OH", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(d)** CH₃CH₂OH (ethanol)",
            commonErrors: ["CH₃COOH is a carboxylic acid, not an alcohol."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Carboxylic acids react with carbonates to produce:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrogen" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Carbon dioxide" },
              { id: "d", text: "Water only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carboxylic acid reactions",
                statement: "Acid + carbonate → salt + water + CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CO}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Carbon dioxide",
            commonErrors: ["Effervescence is due to CO₂, not H₂."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many carbon atoms are in one molecule of ethanoic acid, CH₃COOH?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ethanoic acid",
                statement: "CH₃COOH contains 2 carbon atoms.",
              },
            ],
            steps: [
              {
                reasoning: "CH₃ (1 C) + COOH (1 C) = 2.",
                working: "\\text{CH}_3 + \\text{COOH}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Counting only the CH₃ part."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two properties of carboxylic acids.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carboxylic acids",
                statement:
                  "Weak acids (pH 4-5); react with carbonates and alcohols.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any valid property, e.g. weakly acidic / reacts with carbonates giving CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second property, e.g. undergoes esterification with alcohols.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weak acids (pH around 4-5); react with carbonates to give CO₂; react with alcohols to form esters.",
            commonErrors: ["Calling them strong acids — they are weak."],
          },
        },
        {
          id: "olchem-u10-functional-groups-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what happens when ethanol is oxidised.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Oxidation of ethanol",
                statement: "–OH group oxidises to –COOH → ethanoic acid.",
              },
            ],
            steps: [
              {
                reasoning: "Ethanol is oxidised by an oxidising agent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The –OH group is converted to –COOH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Product is ethanoic acid (CH₃COOH).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ethanol (CH₃CH₂OH) is oxidised to ethanoic acid (CH₃COOH) — the –OH group becomes –COOH.",
            commonErrors: [
              "Saying ethanol becomes an ester — oxidation gives the acid.",
            ],
          },
        },
        {
          id: "olchem-u10-functional-groups-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which catalyst is used in esterification?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sodium hydroxide" },
              { id: "b", text: "Nickel" },
              { id: "c", text: "Water" },
              { id: "d", text: "Concentrated sulfuric acid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Esterification",
                statement: "Acid catalyst (conc. H₂SO₄) speeds the reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{conc. H}_2\\text{SO}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Concentrated sulfuric acid",
            commonErrors: [
              "Nickel is used for hydrogenation, not esterification.",
            ],
          },
        },
        {
          id: "olchem-u10-functional-groups-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the reaction between ethanoic acid and sodium carbonate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Acid + carbonate",
                statement: "Acid + carbonate → salt + water + CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Ethanoic acid reacts with sodium carbonate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Products: sodium ethanoate + water + carbon dioxide.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Effervescence of CO₂ observed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This is a test for acidity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂ — carbon dioxide effervesces, showing the acid reacts with carbonates.",
            commonErrors: [
              "Saying the product is an ester — carbonates give salt + CO₂, not esters.",
            ],
          },
        },
        {
          id: "olchem-u10-functional-groups-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A brewer produces ethanol by fermenting glucose.",
          figure: processFigure(
            [
              { title: "Glucose", subtitle: "C₆H₁₂O₆ in wort", icon: "leaf" },
              {
                title: "Yeast enzymes",
                subtitle: "anaerobic conditions",
                icon: "atom",
              },
              {
                title: "Ethanol + CO₂",
                subtitle: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption:
                "Fermentation — yeast converts sugar to ethanol and carbon dioxide.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "State the conditions needed for fermentation.",
              marks: 3,
            },
            { label: "b", prompt: "Write the balanced equation.", marks: 3 },
            {
              label: "c",
              prompt: "State two industrial uses of the ethanol produced.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fermentation",
                statement: "Yeast + anaerobic → ethanol + CO₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Yeast present (contains enzymes).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Anaerobic conditions (no oxygen).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Warm temperature.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct formulae.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Balanced equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Any two uses: fuel/bioethanol, solvent, drinks.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Valid uses.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) yeast, anaerobic, warm (b) C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (c) fuel, solvent, drinks",
            commonErrors: [
              "In (a) including oxygen — fermentation is anaerobic.",
            ],
          },
        },
        {
          id: "cieolc-u10-functional-groups-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A brewer ferments $36.0$ g of glucose. Fermentation follows $C_6H_{12}O_6 \\rightarrow 2C_2H_5OH + 2CO_2$ (Mr glucose = 180, Mr ethanol = 46, Mr CO₂ = 44). (a) Calculate the moles of glucose used. (b) Calculate the moles of ethanol formed. (c) Calculate the mass of ethanol produced. (d) Calculate the mass of CO₂ released.",
          figure: acctTable(
            ["Species", "Formula", "Mr", "Mole ratio"],
            [
              ["Glucose", "C₆H₁₂O₆", "180", "1 → 2 ethanol + 2 CO₂"],
              ["Ethanol", "C₂H₅OH", "46", "2 per glucose"],
              ["Carbon dioxide", "CO₂", "44", "2 per glucose"],
            ],
            {
              title: "Fermentation data",
              caption: "The balanced equation gives a 1 : 2 : 2 mole ratio.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.2 },
              { label: "b", answer: 0.4 },
              { label: "c", answer: 18.4, unit: "g" },
              { label: "d", answer: 17.6, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Fermentation stoichiometry",
                statement: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂; ratio 1 : 2 : 2.",
              },
            ],
            steps: [
              {
                reasoning: "Moles glucose = 36.0 ÷ 180.",
                working: "n = \\frac{36.0}{180} = 0.20\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 mol glucose → 2 mol ethanol.",
                working: "n(C_2H_5OH) = 0.20 \\times 2 = 0.40\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass ethanol = 0.40 × 46 g.",
                working: "m = 0.40 \\times 46 = 18.4\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass CO₂ = 0.40 × 44 g.",
                working: "m = 0.40 \\times 44 = 17.6\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.20 mol (b) 0.40 mol (c) 18.4 g (d) 17.6 g",
            commonErrors: [
              "Forgetting the 1 : 2 ratio — 1 mol glucose gives 2 mol of each product.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u10-organic-notes",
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
