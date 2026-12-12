import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson1113: Lesson = {
  id: "olchem-u11-lesson-11-3",
  code: "11-3",
  title: "Tests for Organic Compounds",
  goal: "I CAN perform chemical tests for organic compounds: unsaturation, sugars, starch, proteins and lipids.",
  standards: ["5070 11.3"],
  vocabulary: [
    {
      term: "Benedict's test",
      definition:
        "Tests for reducing sugars — blue→orange/red precipitate on heating.",
    },
    { term: "Iodine test", definition: "Tests for starch — brown→blue-black." },
    {
      term: "Biuret test",
      definition: "Tests for protein — blue→purple with NaOH + CuSO₄.",
    },
    {
      term: "Emulsion test",
      definition: "Tests for lipids — cloudy white emulsion with ethanol.",
    },
    {
      term: "Bromine water test",
      definition: "Tests unsaturation — orange→colourless.",
    },
    {
      term: "Reducing sugar",
      definition: "Sugar that reduces Benedict's reagent (glucose, maltose).",
    },
    {
      term: "Non-reducing sugar",
      definition: "Sucrose — needs hydrolysis first before Benedict's.",
    },
    {
      term: "Denaturation",
      definition:
        "Protein unfolding — Biuret still positive but structure lost.",
    },
  ],
  concepts: [
    {
      id: "olchem-u11-food-tests",
      title: "Food tests",
      skill:
        "Perform and interpret tests for starch, sugars, protein and lipids.",
      lesson: {
        sections: [
          {
            heading: "Test table",
            figure: acctTable(
              ["Substance", "Reagent", "Positive result"],
              [
                ["Starch", "iodine solution", "blue-black colour"],
                [
                  "Reducing sugar",
                  "Benedict's + heat",
                  "orange/red precipitate",
                ],
                ["Protein", "Biuret (NaOH + CuSO₄)", "purple colour"],
                ["Lipid", "ethanol + water", "cloudy white emulsion"],
                ["Unsaturation", "bromine water", "orange → colourless"],
              ],
              {
                caption:
                  "The five food tests — each reagent gives a characteristic positive result.",
              },
            ),
            body: "| Substance | Reagent | Positive result |\n|---|---|---|\n| Starch | Iodine | blue-black |\n| Reducing sugar | Benedict's + heat | orange/red ppt |\n| Protein | Biuret (NaOH+CuSO₄) | purple |\n| Lipid | Ethanol + water | cloudy emulsion |\n| Unsaturation | Bromine water | decolourises |",
          },
          {
            heading: "Benedict's detail",
            figure: acctTable(
              ["Colour observed", "Approx. sugar level"],
              [
                ["Blue (no change)", "none — negative"],
                ["Green", "trace"],
                ["Yellow", "low"],
                ["Orange", "moderate"],
                ["Brick red", "high"],
              ],
              {
                caption:
                  "Benedict's colour gradient — heating is essential for the reaction.",
              },
            ),
            body: "Blue Cu²⁺ → green → yellow → orange → red precipitate depending on sugar concentration. Must heat in water bath ~80°C. Non-reducing sugars (sucrose) give negative until hydrolysed.",
          },
          {
            heading: "Biuret detail",
            figure: processFigure(
              [
                {
                  title: "Add NaOH(aq)",
                  subtitle: "alkaline conditions",
                  icon: "droplets",
                },
                {
                  title: "Add few drops CuSO₄",
                  subtitle: "copper(II) ions",
                  icon: "flask",
                },
                {
                  title: "Purple complex",
                  subtitle: "peptide bonds coordinate Cu²⁺",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Biuret test — two reagents, purple = protein present.",
              },
            ),
            body: "Add NaOH then few drops CuSO₄. Peptide bonds form purple complex. Denatured proteins still give positive (peptide bonds intact).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A food sample turns Benedict's orange on heating and gives purple with Biuret. What does it contain?",
          figure: acctTable(
            ["Test", "Observation", "Substance identified"],
            [
              ["Benedict's + heat", "orange precipitate", "reducing sugar"],
              ["Biuret", "purple", "protein"],
              ["Iodine", "no blue-black", "no starch"],
            ],
            {
              caption:
                "Each positive observation identifies one food component.",
            },
          ),
          solution:
            "Reducing sugar (orange Benedict's) and protein (purple Biuret).",
        },
      },
      questions: [
        {
          id: "olchem-u11-food-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which reagent tests for starch?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Biuret" },
              { id: "b", text: "Iodine" },
              { id: "c", text: "Benedict's" },
              { id: "d", text: "Ethanol" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Starch test",
                statement: "Iodine → blue-black.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{iodine}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Iodine",
            commonErrors: ["Benedict's is for sugars."],
          },
        },
        {
          id: "olchem-u11-food-tests-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What colour does Benedict's turn for a positive reducing sugar test?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Benedict's",
                statement: "Blue→orange/red.",
              },
            ],
            steps: [
              { reasoning: "Colour change.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "From blue to orange/red precipitate (green/yellow intermediate depending on concentration).",
            commonErrors: ["Saying 'stays blue' — that's negative."],
          },
        },
        {
          id: "olchem-u11-food-tests-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the Biuret test for protein.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Biuret",
                statement: "NaOH+CuSO₄→purple.",
              },
            ],
            steps: [
              { reasoning: "Add NaOH first.", marks: 1, markCode: "M" },
              { reasoning: "Then few drops CuSO₄.", marks: 1, markCode: "M" },
              { reasoning: "Purple = positive.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Add sodium hydroxide then a few drops of copper(II) sulfate; a purple colour indicates peptide bonds (protein present).",
            commonErrors: ["Adding CuSO₄ first — NaOH must be first."],
          },
        },
        {
          id: "olchem-u11-food-tests-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe food tests for starch, reducing sugar, protein and lipid.",
          figure: acctTable(
            ["Substance", "Reagent", "Positive result"],
            [
              ["Starch", "iodine", "blue-black"],
              ["Reducing sugar", "Benedict's + heat", "orange/red ppt"],
              ["Protein", "NaOH + CuSO₄", "purple"],
              ["Lipid", "ethanol + water", "cloudy emulsion"],
            ],
            {
              caption:
                "Match each food component to its reagent and positive observation.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Starch and reducing sugar tests.",
              marks: 4,
            },
            { label: "b", prompt: "Protein test.", marks: 2 },
            { label: "c", prompt: "Lipid test.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food tests",
                statement: "Iodine/Benedict's/Biuret/ethanol.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Starch: iodine→blue-black.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Sugar: Benedict's+heat→orange.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "a",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Biuret: NaOH+CuSO₄→purple.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Ethanol dissolve→add water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cloudy emulsion=positive.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) iodine/Benedict's (b) Biuret purple (c) ethanol→emulsion",
            commonErrors: ["In (c) using iodine — that's starch."],
          },
        },
        {
          id: "olchem-u11-food-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which colour change shows a positive Benedict's test for reducing sugar?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Brown to blue-black" },
              { id: "b", text: "Blue to green to orange or red" },
              { id: "c", text: "Blue to purple" },
              { id: "d", text: "Colourless to cloudy white" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Benedict's test",
                statement:
                  "Reducing sugar gives orange/red precipitate on heating.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the colour sequence.",
                working: "\\text{blue} \\rightarrow \\text{orange/red}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Blue to green to orange or red",
            commonErrors: ["Choosing purple — that is the Biuret test."],
          },
        },
        {
          id: "olchem-u11-food-tests-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is the sample heated during the Benedict's test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To destroy the protein present" },
              { id: "b", text: "To test for starch" },
              { id: "c", text: "To evaporate all the water" },
              {
                id: "d",
                text: "To make the reducing reaction occur at a reasonable rate",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Benedict's test",
                statement: "Heating is required for the colour change.",
              },
            ],
            steps: [
              {
                reasoning: "Heating speeds the reaction.",
                working: "\\text{heat} \\rightarrow \\text{reaction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** To make the reducing reaction occur at a reasonable rate",
            commonErrors: ["Saying heating is only for safety."],
          },
        },
        {
          id: "olchem-u11-food-tests-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which pair of reagents is used in the Biuret test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sodium hydroxide and copper(II) sulfate" },
              { id: "b", text: "Bromine water" },
              { id: "c", text: "Iodine solution" },
              { id: "d", text: "Ethanol and water" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Biuret test",
                statement: "NaOH followed by CuSO₄ gives purple for protein.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the reagent pair.",
                working: "\\text{NaOH} + \\text{CuSO}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Sodium hydroxide and copper(II) sulfate",
            commonErrors: [
              "Confusing Biuret with Benedict's or ethanol tests.",
            ],
          },
        },
        {
          id: "olchem-u11-food-tests-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the positive observation in the emulsion test for lipid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A blue-black colour" },
              { id: "b", text: "An orange precipitate" },
              { id: "c", text: "A purple solution" },
              { id: "d", text: "A cloudy white emulsion" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Emulsion test",
                statement:
                  "Lipid gives a cloudy white emulsion with ethanol and water.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the observation.",
                working: "\\text{cloudy emulsion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A cloudy white emulsion",
            commonErrors: ["Choosing blue-black, which indicates starch."],
          },
        },
        {
          id: "olchem-u11-food-tests-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A sample gives a blue-black colour with iodine, purple with Biuret and orange with Benedict's after heating. Which food test has not been shown to be positive?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lipid" },
              { id: "b", text: "Reducing sugar" },
              { id: "c", text: "Protein" },
              { id: "d", text: "Starch" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food tests",
                statement: "Match each observation to the substance tested.",
              },
            ],
            steps: [
              {
                reasoning: "No ethanol test result is given.",
                working: "\\text{lipid test missing}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Lipid",
            commonErrors: [
              "Assuming every nutrient is present without the emulsion test.",
            ],
          },
        },
        {
          id: "olchem-u11-food-tests-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A food sample gives positive Benedict's, Biuret and emulsion tests but a negative iodine test. How many positive tests are there?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Counting results",
                statement: "Count only positive observations.",
              },
            ],
            steps: [
              {
                reasoning: "Benedict's, Biuret and emulsion are positive.",
                working: "3 \\text{ positive tests}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Counting the negative iodine test."],
          },
        },
        {
          id: "olchem-u11-food-tests-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many reagents are added during the Biuret test before the final colour is observed?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Biuret test",
                statement: "NaOH and CuSO₄ are both added.",
              },
            ],
            steps: [
              {
                reasoning: "Two reagents are used.",
                working: "\\text{NaOH} + \\text{CuSO}_4 = 2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Counting only CuSO₄ and forgetting NaOH."],
          },
        },
        {
          id: "olchem-u11-food-tests-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the test table, how many tests produce a positive colour or appearance change?",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food tests",
                statement:
                  "Each listed test has a distinct positive observation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Starch, sugar, protein, lipid and unsaturation all have positive observations.",
                working: "5 \\text{ tests}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Excluding the emulsion test because it is not a colour.",
            ],
          },
        },
        {
          id: "olchem-u11-food-tests-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Four tests are carried out on one sample. Three are positive and one is negative.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Test interpretation",
                statement:
                  "Positive and negative results can be counted separately.",
              },
            ],
            steps: [
              {
                reasoning: "Three positive results are stated.",
                working: "\\text{positive} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One negative result remains.",
                working: "\\text{negative} = 1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3 (b) 1",
            commonErrors: [
              "Adding all results together instead of separating positive and negative.",
            ],
          },
        },
        {
          id: "olchem-u11-food-tests-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why sucrose may give a negative Benedict's test even though it is a sugar.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Non-reducing sugar",
                statement:
                  "Sucrose must be hydrolysed before Benedict's can detect it.",
              },
            ],
            steps: [
              {
                reasoning: "Benedict's detects reducing sugars.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sucrose is non-reducing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hydrolysis would release reducing sugars.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sucrose is a non-reducing sugar, so it does not reduce Benedict's reagent unless it is first hydrolysed into glucose and fructose.",
            commonErrors: [
              "Saying sucrose contains no sugar — it does, but not in reducing form.",
            ],
          },
        },
        {
          id: "olchem-u11-food-tests-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how you would test an unknown food sample for starch and protein, including the observations expected for positive results.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food tests",
                statement: "Iodine detects starch; Biuret detects protein.",
              },
            ],
            steps: [
              {
                reasoning: "Add iodine solution for starch.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Blue-black is positive for starch.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add NaOH then CuSO₄ for protein.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Purple is positive for protein.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add iodine solution: blue-black shows starch. Add sodium hydroxide then copper(II) sulfate: purple shows protein.",
            commonErrors: [
              "Using Benedict's for starch or ethanol for protein.",
            ],
          },
        },
        {
          id: "olchem-u11-food-tests-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "A food sample is tested for starch, reducing sugar, protein and lipid.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the tests for starch and reducing sugar, including heating where needed.",
              marks: 2,
            },
            { label: "b", prompt: "Describe the protein test.", marks: 2 },
            {
              label: "c",
              prompt:
                "Describe the lipid test and state its positive observation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Food tests",
                statement:
                  "Iodine, Benedict's, Biuret and ethanol test different nutrients.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Iodine gives blue-black for starch.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Benedict's is heated and gives orange/red for reducing sugar.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add NaOH then a few drops of CuSO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Purple indicates protein.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Dissolve in ethanol then add water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "A cloudy white emulsion indicates lipid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) iodine/blue-black; heated Benedict's/orange-red (b) NaOH+CuSO₄/purple (c) ethanol+water/cloudy emulsion",
            commonErrors: [
              "In (c) expecting a precipitate rather than an emulsion.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u11-unsaturation-test",
      title: "Test for unsaturation",
      skill: "Use bromine water to test for C=C bonds in organic compounds.",
      lesson: {
        sections: [
          {
            heading: "The test",
            figure: compareTables(
              {
                title: "Unsaturated (C=C or C≡C)",
                columns: ["Observation", "Explanation"],
                rows: [
                  ["Bromine water", "orange → colourless"],
                  ["Reason", "Br₂ adds across the multiple bond"],
                ],
              },
              {
                title: "Saturated (single bonds only)",
                columns: ["Observation", "Explanation"],
                rows: [
                  ["Bromine water", "stays orange"],
                  ["Reason", "no multiple bond — no reaction"],
                ],
              },
              {
                caption:
                  "Decolourisation of bromine water is the test for unsaturation.",
              },
            ),
            body: "Add bromine water (orange) to compound.\n- Unsaturated (alkene/alkyne): Br₂ adds across C=C → orange colour disappears\n- Saturated (alkane): no reaction → stays orange",
          },
          {
            heading: "Chemistry",
            figure: processFigure(
              [
                {
                  title: "C₂H₄ + Br₂",
                  subtitle: "ethene meets orange bromine water",
                  icon: "atom",
                },
                {
                  title: "Addition across C=C",
                  subtitle: "π bond breaks, Br–Br splits",
                  icon: "repeat",
                },
                {
                  title: "C₂H₄Br₂",
                  subtitle: "colourless dibromoethane forms",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "The orange Br₂ is consumed — that is why the colour disappears.",
              },
            ),
            body: "C₂H₄ + Br₂ → C₂H₄Br₂ — addition reaction. The orange Br₂ colour is consumed forming colourless dibromo compound.",
          },
          {
            heading: "Distinguishing",
            figure: compareTables(
              {
                title: "Bromine water test",
                columns: ["Compound type", "Result"],
                rows: [
                  ["Alkene / alkyne", "decolourises — unsaturated"],
                  ["Alkane", "stays orange — saturated"],
                ],
              },
              {
                title: "Advantages",
                columns: ["Feature", "Why it helps"],
                rows: [
                  ["Specific", "tests C=C/C≡C directly, not combustion"],
                  ["Simple", "one reagent, clear colour change"],
                  ["Fast", "result visible in seconds"],
                ],
              },
              {
                caption:
                  "Bromine water distinguishes unsaturated from saturated compounds directly.",
              },
            ),
            body: "Bromine water distinguishes unsaturated from saturated compounds — more specific than combustion tests.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Propene decolourises bromine water but propane doesn't. Explain.",
          figure: acctTable(
            ["Compound", "Formula", "Bonds", "Bromine water"],
            [
              ["Propene", "C₃H₆", "one C=C", "decolourises — Br₂ adds"],
              [
                "Propane",
                "C₃H₈",
                "single bonds only",
                "stays orange — no reaction",
              ],
            ],
            {
              caption: "Only the unsaturated compound reacts with Br₂.",
            },
          ),
          solution:
            "Propene has C=C → Br₂ adds across it; propane saturated → no reaction.",
        },
      },
      questions: [
        {
          id: "olchem-u11-unsaturation-test-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What colour is bromine water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Blue" },
              { id: "b", text: "Green" },
              { id: "c", text: "Orange" },
              { id: "d", text: "Colourless" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Bromine water", statement: "Orange." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{orange}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Orange",
            commonErrors: ["Colourless is the positive result."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does decolourisation of bromine water indicate?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unsaturation test",
                statement: "C=C present.",
              },
            ],
            steps: [
              { reasoning: "Unsaturation indicated.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The compound is unsaturated — contains C=C or C≡C bonds that react with Br₂ by addition.",
            commonErrors: ["Saying 'contains bromine' — it consumed it."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why ethene decolourises bromine water but ethane doesn't.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Unsaturation",
                statement: "C=C allows addition of Br₂.",
              },
            ],
            steps: [
              { reasoning: "Ethene has C=C.", marks: 1, markCode: "M" },
              { reasoning: "Br₂ adds across bond.", marks: 1, markCode: "M" },
              {
                reasoning: "Ethane saturated — no C=C.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Ethene's C=C double bond undergoes addition with Br₂, consuming the orange colour; ethane is saturated (single bonds only) so no reaction occurs.",
            commonErrors: ["Saying 'ethane is weaker' — it's saturation."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe and explain the bromine water test for unsaturation.",
          figure: processFigure(
            [
              {
                title: "Add bromine water",
                subtitle: "orange solution",
                icon: "droplets",
              },
              {
                title: "Observe colour",
                subtitle: "colourless = unsaturated; orange = saturated",
                icon: "check-circle",
              },
              {
                title: "Explain",
                subtitle: "Br₂ adds across C=C, consuming the colour",
                icon: "atom",
              },
            ],
            {
              layout: "row",
              caption: "Bromine water test — observation plus explanation.",
            },
          ),
          parts: [
            { label: "a", prompt: "Describe the test.", marks: 3 },
            { label: "b", prompt: "Explain positive result.", marks: 3 },
            {
              label: "c",
              prompt: "Contrast with saturated compound.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine test",
                statement: "Orange→colourless if unsaturated.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add bromine water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Shake/observe.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Colourless=Br₂ consumed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "C=C addition reaction.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Unsaturated.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Saturated: stays orange.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "No C=C to react.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) add+observe (b) colourless=C=C addition (c) orange stays=saturated",
            commonErrors: ["In (b) not linking to addition reaction."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which compound will decolourise bromine water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Methane" },
              { id: "b", text: "Propane" },
              { id: "c", text: "Ethane" },
              { id: "d", text: "Propene" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unsaturation test",
                statement: "Alkenes contain C=C and decolourise bromine water.",
              },
            ],
            steps: [
              {
                reasoning: "Propene contains a double bond.",
                working: "\\text{propene has C=C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Propene",
            commonErrors: ["Choosing propane — it is saturated."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What happens to bromine molecules during a positive bromine water test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They form a precipitate" },
              { id: "b", text: "They evaporate" },
              { id: "c", text: "They remain unchanged" },
              { id: "d", text: "They are added across a C=C bond" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Addition reaction",
                statement: "Br₂ adds across the unsaturated bond.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The orange colour disappears because Br₂ is consumed.",
                working:
                  "\\text{C=C} + \\text{Br}_2 \\rightarrow \\text{addition}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** They are added across a C=C bond",
            commonErrors: ["Saying bromine is only adsorbed."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to orange bromine water when mixed with a saturated hydrocarbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It stays orange" },
              { id: "b", text: "It becomes colourless" },
              { id: "c", text: "It turns purple" },
              { id: "d", text: "It turns blue-black" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Saturated compounds",
                statement: "No C=C, so Br₂ is not consumed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Saturated compounds do not react with bromine water.",
                working: "\\text{orange remains}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It stays orange",
            commonErrors: [
              "Assuming every organic compound decolourises bromine water.",
            ],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which observation would NOT show that a compound is unsaturated?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bromine water becomes colourless" },
              { id: "b", text: "Bromine water remains orange" },
              { id: "c", text: "The orange Br₂ colour is consumed" },
              { id: "d", text: "A colourless dibromo product forms" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Test interpretation",
                statement:
                  "Colourless bromine water indicates unsaturation; remaining orange does not.",
              },
            ],
            steps: [
              {
                reasoning: "Orange remaining indicates no reaction.",
                working: "\\text{orange stays} = \\text{saturated}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Bromine water remains orange",
            commonErrors: ["Reversing the meaning of the observation."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "But-1-ene and butane are tested with bromine water. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only butane becomes colourless" },
              { id: "b", text: "Only but-1-ene becomes colourless" },
              { id: "c", text: "Both remain orange" },
              { id: "d", text: "Both become colourless" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alkene vs alkane",
                statement: "The C=C bond reacts with Br₂; the alkane does not.",
              },
            ],
            steps: [
              {
                reasoning: "But-1-ene is unsaturated; butane is saturated.",
                working: "\\text{but-1-ene: C=C}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Only but-1-ene becomes colourless",
            commonErrors: [
              "Choosing the alkane because both are hydrocarbons.",
            ],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For C₂H₄ + Br₂ → C₂H₄Br₂, how many moles of Br₂ react with 2 mol of ethene?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equation ratio",
                statement: "1 mol ethene reacts with 1 mol Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "Use the 1:1 ratio.",
                working:
                  "2 \\text{ mol ethene} \\rightarrow 2 \\text{ mol Br}_2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: [
              "Using a 2:1 ratio from the formula instead of the equation.",
            ],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of ethene gas are present in 48 cm³ at RTP? (1 mol gas = 24 dm³)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.002, unit: "mol" }],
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
                reasoning: "Convert cm³ to dm³ then divide by 24.",
                working: "n = \\frac{0.048}{24}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.002 mol",
            commonErrors: ["Forgetting to convert cm³ to dm³."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the product C₂H₄Br₂ formed from ethene and bromine, how many bromine atoms are present?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Addition product",
                statement: "One Br₂ molecule adds two Br atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Br₂ provides two bromine atoms.",
                working: "\\text{Br}_2 \\rightarrow 2\\text{ Br}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Counting only one bromine atom."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "1 mol of ethene reacts with excess bromine water.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1, unit: "mol product" },
              { label: "b", answer: 2, unit: "Br atoms" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Addition reaction",
                statement: "C₂H₄ + Br₂ → C₂H₄Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "1 mol ethene gives 1 mol C₂H₄Br₂.",
                working: "1 \\text{ mol product}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each product molecule contains 2 Br atoms.",
                working: "2 \\text{ Br atoms}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1 mol (b) 2",
            commonErrors: ["In (b) forgetting that Br₂ contributes two atoms."],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why both ethene and ethyne decolourise bromine water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Unsaturation",
                statement: "Multiple bonds can undergo addition with Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "Both contain carbon-carbon multiple bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Br₂ adds across the unsaturated bond(s).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Br₂ is consumed, so the orange colour disappears.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both compounds are unsaturated and contain multiple carbon-carbon bonds, so bromine adds across them and the orange bromine water becomes colourless.",
            commonErrors: [
              "Saying only double bonds react — alkynes also react.",
            ],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how bromine water can be used to distinguish ethene from ethane, including observations and an explanation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine water test",
                statement:
                  "Colourless indicates C=C; orange remaining indicates saturated.",
              },
            ],
            steps: [
              {
                reasoning: "Add bromine water to each compound.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethene decolourises the orange solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ethane leaves the solution orange.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explain by addition across C=C only in ethene.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Bromine water turns colourless with ethene because Br₂ adds across its C=C bond; with ethane it stays orange because ethane is saturated.",
            commonErrors: [
              "Not linking the observation to the presence or absence of C=C.",
            ],
          },
        },
        {
          id: "olchem-u11-unsaturation-test-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "An unknown hydrocarbon is tested with bromine water.",
          figure: acctTable(
            ["Hydrocarbon type", "Example", "Bromine water result"],
            [
              ["Alkane (saturated)", "ethane C₂H₆", "stays orange"],
              ["Alkene (unsaturated)", "ethene C₂H₄", "decolourises"],
            ],
            {
              caption:
                "The colour change tells you whether C=C bonds are present.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Describe how the test is carried out.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State the observations for an unsaturated and a saturated hydrocarbon.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the chemistry of the positive result.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Bromine water test",
                statement:
                  "Orange Br₂ water is decolourised by unsaturated compounds.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add bromine water to the compound.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Observe whether the orange colour remains or disappears.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Unsaturated: bromine water becomes colourless.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Saturated: bromine water stays orange.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Br₂ undergoes addition across C=C or C≡C.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The coloured Br₂ is consumed to form a colourless product.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) add bromine water and observe (b) colourless=unsaturated; orange=saturated (c) Br₂ adds across multiple bond",
            commonErrors: [
              "In (c) describing substitution rather than addition.",
            ],
          },
        },
        {
          id: "cieolc-u11-unsaturation-test-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Ethene reacts with bromine water according to $C_2H_4 + Br_2 \\rightarrow C_2H_4Br_2$. A student uses $0.0250$ mol of ethene gas (measured at RTP) and excess bromine water. (a) Calculate the moles of Br₂ needed for complete reaction. (b) Calculate the mass of Br₂ required (Ar Br = 80). (c) Calculate the moles of C₂H₄Br₂ formed. (d) Calculate the mass of C₂H₄Br₂ produced (Mr = 188).",
          figure: acctTable(
            ["Species", "Formula", "Mr / g mol⁻¹", "Mole ratio"],
            [
              ["Ethene", "C₂H₄", "28", "1 : 1 : 1"],
              ["Bromine", "Br₂", "160", "1 per ethene"],
              ["Dibromoethane", "C₂H₄Br₂", "188", "1 per ethene"],
            ],
            {
              title: "Bromine water test data",
              caption:
                "The addition reaction is 1 : 1 : 1 — check atoms balance (2 Br in, 2 Br out).",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.025 },
              { label: "b", answer: 4, unit: "g" },
              { label: "c", answer: 0.025 },
              { label: "d", answer: 4.7, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Addition stoichiometry",
                statement: "C₂H₄ + Br₂ → C₂H₄Br₂; 1 : 1 : 1 mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "1 : 1 ratio → 0.0250 mol Br₂.",
                working: "n(Br_2) = 0.0250\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass Br₂ = 0.0250 × 160 g.",
                working: "m = 0.0250 \\times 160 = 4.0\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 : 1 ratio → 0.0250 mol C₂H₄Br₂.",
                working: "n(C_2H_4Br_2) = 0.0250\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass product = 0.0250 × 188 g.",
                working: "m = 0.0250 \\times 188 = 4.7\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.0250 mol (b) 4.0 g (c) 0.0250 mol (d) 4.7 g",
            commonErrors: ["Using Mr = 80 (Br atom) instead of 160 for Br₂."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u11-organic-tests-notes",
      title: "Tests for organic compounds — revision notes",
      summary:
        "Iodine/Benedict's/Biuret/ethanol tests, bromine water for unsaturation.",
      sections: [
        {
          heading: "Key facts",
          body: "Starch: iodine→blue-black. Reducing sugar: Benedict's+heat→orange/red. Protein: Biuret→purple. Lipid: ethanol→emulsion. Unsaturation: Br₂ water→colourless.",
        },
        {
          heading: "Exam technique",
          body: "- Benedict's needs heating.\n- Biuret: NaOH before CuSO₄.\n- Bromine water: colourless=unsaturated.",
        },
      ],
    },
  ],
};
